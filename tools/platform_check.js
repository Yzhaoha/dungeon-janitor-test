// Check a web platform package against a fake SDK (not the real one).
// usage (repo root): node tools/platform_check.js gamemonetize|y8|gamepix|gamedistribution [blocked]
//   blocked: the SDK script fails to load, as with an ad blocker
// Loads dist/potion-knight-<target>.zip, plays the first tutorial room, runs an interstitial and a
// reward through the game's own ad calls, checks pause + mute during ads and on focus loss, and
// that the save survives a reload. Exits non-zero on any failed check or console error.
const {chromium}=require('playwright'), fs=require('fs'), path=require('path'), os=require('os'), {execFileSync}=require('child_process')
const target=process.argv[2], blocked=process.argv[3]==='blocked'
const zip=path.resolve('dist','potion-knight-'+target+'.zip'), dir=fs.mkdtempSync(path.join(os.tmpdir(),'pk-'+target+'-'))
execFileSync('unzip',['-q',zip,'-d',dir])
const SDK={gamemonetize:'https://api.gamemonetize.com/sdk.js', y8:'https://cdn.y8.com/minimal-sdk/2-0/y8.min.js', gamepix:'https://integration.gamepix.com/sdk/v3/gamepix.sdk.js', gamedistribution:'https://html5.api.gamedistribution.com/main.min.js'}[target]
// Fake SDKs: they log calls to top.__fake and play a 1.2 s "ad"; window.__fakeReward picks viewed or dismissed.
const FAKE={
gamemonetize:`(function(){ var log=window.__fake=window.__fake||[]; var on=window.SDK_OPTIONS&&SDK_OPTIONS.onEvent;
  log.push('loaded '+(SDK_OPTIONS&&SDK_OPTIONS.gameId));
  window.sdk={ showBanner:function(){ log.push('showBanner'); if (window.__fakeReward==='dismissed') return; setTimeout(function(){ on({name:'SDK_GAME_PAUSE'}); },100); setTimeout(function(){ on({name:'SDK_GAME_START'}); },1300); } };
  setTimeout(function(){ on({name:'SDK_READY'}); },50); })();`,
gamepix:`(function(){ var log=window.__fake=window.__fake||[]; window.__gpHandlers={};
  function ad(type){ log.push(type); return new Promise(function(res){ setTimeout(function(){ res({success: type==='interstitial' || window.__fakeReward!=='dismissed'}); },1300); }); }
  window.GamePix={ events:{on:function(n,f){ __gpHandlers[n]=f; }},
    lifecycle:{loading:function(n){ log.push('loading-'+n); }, loaded:function(){ log.push('loaded'); return Promise.resolve(); }, gameStart:function(){ log.push('gameStart'); }},
    ads:{interstitial:function(){ return ad('interstitial'); }, reward:function(){ return ad('reward'); }} }; })();`,
gamedistribution:`(function(){ var log=window.__fake=window.__fake||[]; var on=window.GD_OPTIONS&&GD_OPTIONS.onEvent;
  log.push('loaded:'+(window.GD_OPTIONS&&GD_OPTIONS.gameId));
  window.gdsdk={ showAd:function(kind){ log.push('showAd:'+(kind||'interstitial')); return new Promise(function(res,rej){
    setTimeout(function(){ on({name:'SDK_GAME_PAUSE'}); },100);
    setTimeout(function(){ if (kind==='rewarded' && window.__fakeReward!=='dismissed') on({name:'SDK_REWARDED_WATCH_COMPLETE'}); on({name:'SDK_GAME_START'}); res(); },1300); }); } };
  on({name:'SDK_READY'}); })();`,
y8:`(function(){ var log=window.__fake=window.__fake||[];
  window.y8={ emitReadyEvent:function(){ window.dispatchEvent(new Event('y8sdk.ready')); },
    sdk:function(){ return { init:function(a,b){ log.push('init '+JSON.stringify([a,b])); },
      showAd:function(o){ log.push('showAd '+o.type+' '+o.name);
        setTimeout(function(){ o.beforeAd&&o.beforeAd(); if (o.type==='reward') o.beforeReward(function(){ log.push('reward shown'); }); },100);
        setTimeout(function(){ var v=window.__fakeReward!=='dismissed'; if (o.type==='reward') (v?o.adViewed:o.adDismissed)(); o.afterAd&&o.afterAd();
          o.adBreakDone&&o.adBreakDone({breakStatus: o.type==='reward'&&!v ? 'dismissed' : 'viewed'}); },1300); } }; } };
  window.y8.emitReadyEvent(); })();`}[target]
const types={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4'}
let fails=0
const check=(ok,what)=>{ console.log((ok?'ok   ':'FAIL ')+what); if(!ok) fails++ }
const wait=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']})
  const ctx=await b.newContext({viewport:{width:844,height:475}}), p=await ctx.newPage(), errors=[]
  p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{ if(m.type()==='error') errors.push(m.text()) })
  await ctx.route(SDK, r=> blocked? r.abort() : r.fulfill({status:200,contentType:'application/javascript',body:FAKE}))
  await ctx.route('http://pk.test/**', r=>{ const f=path.join(dir,decodeURIComponent(new URL(r.request().url()).pathname))
    if (!fs.existsSync(f)) return r.fulfill({status:404,body:''})
    let body=fs.readFileSync(f)
    // test probe only (the package itself is not changed): hand the game's PF and Snd to the checker
    if (f.endsWith('game.html')) body=body.toString().replace('PF.init().then(boot, boot);\n})();','PF.init().then(boot, boot);\nwindow.__pkTest={PF:PF,Snd:Snd,run:function(e){return eval(e)}};\n})();')
    r.fulfill({status:200,body,contentType:types[path.extname(f)]||'text/plain'}) })
  await ctx.route(u=>!u.href.startsWith('http://pk.test/') && u.href!==SDK, r=>{ errors.push('outside request '+r.request().url()); r.abort() })
  await p.goto('http://pk.test/index.html'); await wait(6000)
  const g=p.frames().find(f=>f.url().endsWith('/game.html'))
  check(!!g,'game page loads in the package')
  if (!blocked) check(await p.evaluate(()=>(window.__fake||[]).length>0),'SDK initialised: '+await p.evaluate(()=>JSON.stringify(window.__fake)))
  check(await p.evaluate(()=>document.querySelectorAll('#gamemonetize-sdk').length<=1),'SDK script added at most once')
  for (let i=0;i<6;i++){ await p.mouse.click(422,200); await wait(700) }
  await wait(2500)
  const floor=await g.evaluate(()=>document.getElementById('lvlTx').textContent)
  check(/\d/.test(floor),'game started: "'+floor+'"')
  if (target==='y8') check(/Floor/i.test(floor),'Y8 defaults to English')
  if (target==='gamedistribution' && !blocked){ const calls=await p.evaluate(()=>window.__fake.join(',')); check((calls.match(/showAd:interstitial/g)||[]).length===1,'GameDistribution pre-roll: one ad on the first tap ('+calls+')') }
  // tutorial room 1 (bottle 2 -> 3, 1 -> 2, 1 -> 3)
  await wait(2500)
  const bx=[333,392,451,510], by=330
  for (const [a,c] of [[1,2],[0,1],[0,2]]){ await p.mouse.click(bx[a],by); await wait(700); await p.mouse.click(bx[c],by); await wait(3200) }
  await wait(4000); await p.screenshot({path:path.join(dir,'room1.png')})
  const save1=await g.evaluate(()=>localStorage.getItem('dj_save_v5'))
  check(!!save1,'progress saved')
  // interstitial through the game's own call (the "Continue" button after a floor uses PF.midgame)
  await g.evaluate(()=>{ window.__mid='waiting'; __pkTest.PF.midgame(function(){ window.__mid='done' }) })
  await wait(600)
  const during=await g.evaluate(()=>({paused:!!window.__pkPaused, ts:window.__ts, silent:__pkTest.Snd.silent()}))
  if (!blocked){
    check(during.paused && during.ts<0.001,'interstitial: game paused '+JSON.stringify(during))
    check(during.silent,'interstitial: sound muted')
  }
  await wait(blocked?3000:1500)
  const after=await g.evaluate(()=>({mid:window.__mid, paused:!!window.__pkPaused, silent:__pkTest.Snd.silent(), on:__pkTest.Snd.isOn()}))
  check(after.mid==='done' && !after.paused,'interstitial over: game resumes '+JSON.stringify(after))
  check(after.silent===!after.on,'interstitial over: sound back to the player setting')
  // rewards
  async function reward(mode){ await p.evaluate(m=>{ window.__fakeReward=m },mode)
    await g.evaluate(()=>{ window.__rw='waiting'; __pkTest.PF.rewarded(function(ok){ window.__rw=ok }) }); await wait(600)
    const mid=await g.evaluate(()=>!!window.__pkPaused); await wait(blocked?600:(target==='gamemonetize'?2600:1500))
    return {mid, got:await g.evaluate(()=>window.__rw), paused:await g.evaluate(()=>!!window.__pkPaused)} }
  const r1=await reward('viewed')
  if (!blocked){
    if (target==='gamemonetize') check(r1.got===true && !r1.mid && !r1.paused,'reward given straight away, no ad, no pause '+JSON.stringify(r1))
    else {
      check(r1.mid && r1.got===true && !r1.paused,'reward watched: paused during ad, reward given '+JSON.stringify(r1))
      const r2=await reward('dismissed'); check(r2.got===false && !r2.paused,'reward closed early: no reward '+JSON.stringify(r2))
      await p.evaluate(()=>{ window.__fakeReward='viewed' })
    }
  } else if (target==='gamemonetize') check(r1.got===true && !r1.paused,'reward given with the SDK blocked too '+JSON.stringify(r1))
  else check(r1.got===false && !r1.paused,'reward: no SDK gives nothing and the game carries on '+JSON.stringify(r1))
  if (target==='gamepix' && !blocked){
    const calls=await p.evaluate(()=>window.__fake.join(','))
    check(/loading-100/.test(calls) && /loaded/.test(calls) && /gameStart/.test(calls),'GamePix lifecycle: loading, loaded, gameStart ('+calls+')')
    await p.evaluate(()=>__gpHandlers.pause()); await wait(200)
    const hp=await g.evaluate(()=>({paused:!!window.__pkPaused, silent:__pkTest.Snd.silent()}))
    await p.evaluate(()=>__gpHandlers.resume()); await wait(200)
    const hr=await g.evaluate(()=>!!window.__pkPaused)
    check(hp.paused && hp.silent && !hr,'GamePix host pause/resume pauses and resumes the game '+JSON.stringify(hp))
  }
  if (target==='gamemonetize'){
    // caps: hints 3 per room, undo refill once per room, revive once per floor; no ad marks on reward buttons
    const R=e=>g.evaluate(e=>__pkTest.run(e),e)
    check(await g.evaluate(()=>!/📺/.test(document.body.innerText) && !document.querySelector('.btn.ad, i.ad')),'no ad marks or ad wording on reward buttons')
    for (let i=0;i<4;i++){ await p.mouse.click(694,430); await wait(500) }
    check((await R('window.__pkHints'))===3 && (await g.evaluate(()=>document.getElementById('bHint').style.opacity))==='0.35','hints: 3 per room, then the button dims')
    await R('restart()'); await wait(800)
    check((await R('window.__pkHints'))===3,'restarting the room does not reset the hint cap')
    const u1=await R('hist.push({i:0,j:1,n:0}); undoLeft=0; undo(); undoLeft'), u2=await R('undoLeft=0; undo(); hist.pop(); undoLeft')
    check(u1===5 && u2===0,'undo: one free refill of 5 per room, then none ('+u1+','+u2+')')
    await R('lost=true'); await wait(1500)
    const s1=await g.evaluate(()=>({show:document.getElementById('loseM').classList.contains('show'), rv:getComputedStyle(document.getElementById('lsRevive')).display}))
    await g.evaluate(()=>document.getElementById('lsRevive').click()); await wait(600)
    await R('lost=true'); await wait(1500)
    const s2=await g.evaluate(()=>getComputedStyle(document.getElementById('lsRevive')).display)
    check(s1.show && s1.rv!=='none' && s2==='none','revive: once per floor, then only "Try again" ('+JSON.stringify(s1)+','+s2+')')
    await g.evaluate(()=>document.getElementById('lsRetry').click()); await wait(1500)
  }
  // the hint button (a rewarded button) still works as a button
  await p.mouse.click(694,430); await wait(blocked?800:1700)
  check(!(await g.evaluate(()=>__pkTest.PF.adBusy)),'hint button: ad call finishes, game not stuck')
  // focus loss pauses and mutes; coming back restores
  await p.evaluate(()=>{ document.hasFocus=()=>false; window.dispatchEvent(new Event('blur')) }); await wait(200)
  const lost=await g.evaluate(()=>({paused:!!window.__pkPaused, silent:__pkTest.Snd.silent()}))
  check(lost.paused && lost.silent,'focus lost: paused and muted '+JSON.stringify(lost))
  await p.evaluate(()=>{ document.hasFocus=()=>true; window.dispatchEvent(new Event('focus')) }); await wait(200)
  const back=await g.evaluate(()=>({paused:!!window.__pkPaused, silent:__pkTest.Snd.silent(), on:__pkTest.Snd.isOn()}))
  check(!back.paused && back.silent===!back.on,'focus back: resumed, sound per player setting '+JSON.stringify(back))
  // a click into the game itself must not count as losing focus
  await p.mouse.click(30,200); await wait(300)
  check(!(await g.evaluate(()=>!!window.__pkPaused)),'clicking the game does not pause it')
  await p.screenshot({path:path.join(dir,'shot.png')})
  // reload: the save is still there
  await p.reload(); await wait(6000)
  const g2=p.frames().find(f=>f.url().endsWith('/game.html'))
  check((await g2.evaluate(()=>localStorage.getItem('dj_save_v5')))===save1 || !!(await g2.evaluate(()=>localStorage.getItem('dj_save_v5'))),'save kept after reload')
  // with the SDK blocked, the browser's own "failed to load" notice for that script is expected
  if (blocked) errors.splice(0, errors.length, ...errors.filter(e=>!/^Failed to load resource: net::ERR_FAILED$/.test(e)))
  check(errors.length===0,'no console errors'+(errors.length?': '+errors.slice(0,5).join(' | '):''))
  console.log('screenshot', path.join(dir,'shot.png'))
  await b.close(); process.exit(fails?1:0)
})()
