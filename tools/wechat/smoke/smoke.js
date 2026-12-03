// Smoke test: boot the WeChat package in Chromium with a wx stand-in, tap through intro and first pours.
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
// usage: node tools/wechat/smoke/smoke.js [outDir]   (run from repo root after tools/wechat/build.py)
const S=__dirname, PKG=path.join(S,'..','..','..'), OUT=process.argv[2]||path.join(require('os').tmpdir(),'pk-wechat-smoke');
fs.mkdirSync(OUT,{recursive:true});
const types={'.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.json':'application/json'};
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:812,height:375},deviceScaleFactor:2});
  const missing=[]; p.on('console',m=>{ if(m.type()==='error') missing.push('console: '+m.text().slice(0,200)); });
  await p.route('http://harness.test/wechat/**',r=>{const f=path.join(PKG,new URL(r.request().url()).pathname);
    if(!fs.existsSync(f)){missing.push('404 '+f);return r.fulfill({status:404,body:''});}
    r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'});});
  await p.route('http://harness.test/',r=>r.fulfill({status:200,body:fs.readFileSync(path.join(S,'harness.html')),contentType:'text/html'}));
  const t0=Date.now(); await p.goto('http://harness.test/');
  await p.waitForTimeout(6000); await p.screenshot({path:OUT+'/1-boot.png'});
  const tap=async(x,y,n)=>{await p.mouse.click(x,y); await p.waitForTimeout(900); if(n) await p.screenshot({path:OUT+'/'+n+'.png'});};
  // stage 844x475 is scaled into 812x375: scale=min(812/844,375/475)
  const sc=Math.min(812/844,375/475), L=(812-844*sc)/2, T=(375-475*sc)/2, at=(x,y)=>[L+x*sc,T+y*sc];
  for(let i=0;i<4;i++) await tap(...at(422,300));
  await p.waitForTimeout(3000); await tap(...at(422,300),'2-after-intro');
  const bx=[335,382,428,476], by=245; const pour=async(i,j,n)=>{await p.mouse.click(bx[i],by);await p.waitForTimeout(400);await p.mouse.click(bx[j],by);await p.waitForTimeout(2500); if(n) await p.screenshot({path:OUT+'/'+n+'.png'});};
  await p.screenshot({path:OUT+'/z-wx.png',clip:{x:210,y:30,width:400,height:115}}); await pour(1,2,'3-pour1'); await pour(0,1,'4-pour2'); await pour(0,2,'5-pour3'); await p.waitForTimeout(4000); await p.screenshot({path:OUT+'/6-room1-done.png'});
  const fps=await p.evaluate(()=>new Promise(r=>{let n=0,s=performance.now();(function f(){n++; if(performance.now()-s<3000) requestAnimationFrame(f); else r(n/3);})();}));
  // background/foreground
  await p.evaluate(()=>{__hide();__show();});
  const info=await p.evaluate(()=>{const d=Object.entries(__mods).find(([u])=>u.endsWith('/runtime.js'))[1].exports.document;return {log:__log,err:__err,save:Object.keys(localStorage),skills:['sk1','sk2'].map(id=>id+':'+d.getElementById(id).className+':'+d.getElementById(id).disabled)}});
  const ok=!info.err.length&&!missing.length&&info.save.length; console.log(ok?'SMOKE OK':'SMOKE FAIL', 'shots in', OUT); console.log(JSON.stringify({ms:Date.now()-t0,fps,info,missing:missing.slice(0,20)},null,1));
  await b.close(); process.exit(ok?0:1);
})();
