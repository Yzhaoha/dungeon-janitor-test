// Gameplay preview videos (silent): landscape 1920x1080 and portrait 1080x1620, about 20 seconds of real play.
// usage (repo root): node tools/make_video.js   -> submission/preview-1920x1080.mp4, preview-1080x1620.mp4 (needs ffmpeg)
const {chromium}=require('playwright'), fs=require('fs'), path=require('path'), {execFileSync}=require('child_process')
const ROOT=path.resolve(__dirname,'..'), OUT=path.join(ROOT,'submission'), TMP=fs.mkdtempSync(path.join(require('os').tmpdir(),'pkvid-'))
const types={'.html':'text/html','.webp':'image/webp','.png':'image/png','.ogg':'audio/ogg','.mp3':'audio/mpeg','.mp4':'video/mp4'}
const W=ms=>new Promise(r=>setTimeout(r,ms))
async function rec(b,w,h,outW,outH,name){
  const ctx=await b.newContext({viewport:{width:w,height:h},recordVideo:{dir:TMP,size:{width:w,height:h}}}), p=await ctx.newPage()
  await p.route('http://pk.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname)); fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'}):r.fulfill({status:404,body:''})})
  // the hero wears a complete Frost set, so the video shows a set's look
  const SL=['hat','top','glv','pnt','sho','rng','amu'], all=v=>Object.fromEntries(SL.map(k=>[k,v]))
  await p.addInitScript(s=>localStorage.setItem('dj_save_v5',s),JSON.stringify({v:5,level:12,coins:640,up:{s:0,a:0,h:0},gear:all(1),wear:all(1),shards:[30,64,12,0,0,0],mix:{},mixTip:1,parts:[0,1,2,3,4,5].map(i=>all(i===1?1:-1))}))
  const t0=Date.now(); await p.goto('http://pk.local/index.html?debug&lang=en&nodaily&nointro&level=12&stage=1'); await W(7500)
  const g=p.frames().find(f=>f.url().includes('moon.html'))
  // play the solver's line at a watchable pace for ~20 s
  await g.evaluate(async()=>{ const sol=__DJ.solve(__S.B.map(x=>x.slice()))||[]; const end=performance.now()+20000
    for (const m of sol){ if (performance.now()>end || __S.won || __S.lost) break; for(let k=0;k<60&&__S.anims.length;k++) await new Promise(z=>setTimeout(z,50)); await new Promise(z=>setTimeout(z,380)); __S.tap(m[0]); await new Promise(z=>setTimeout(z,260)); __S.tap(m[1]); }
    await new Promise(z=>setTimeout(z,2500)); })
  const skip=((Date.now()-t0)/1000-0)>0 ? 7.5 : 0
  const v=p.video(); await ctx.close(); const webm=await v.path()
  execFileSync('ffmpeg',['-y','-loglevel','error','-ss',String(skip),'-i',webm,'-t','24','-vf',`scale=${outW}:${outH}:flags=lanczos,fps=30`,'-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','22','-movflags','+faststart',path.join(OUT,name)])
  console.log(name, (fs.statSync(path.join(OUT,name)).size/1e6).toFixed(1)+'MB') }
;(async()=>{ fs.mkdirSync(OUT,{recursive:true}); const b=await chromium.launch()
  await rec(b,1280,720,1920,1080,'preview-1920x1080.mp4'); await rec(b,720,1080,1080,1620,'preview-1080x1620.mp4')
  await b.close(); fs.rmSync(TMP,{recursive:true,force:true}) })()
