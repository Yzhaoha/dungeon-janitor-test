// Capture the approved web HUD controls as images for the WeChat compositor.
// usage (repo root): node tools/wechat/hud_capture.js
// Writes wechat/hud/<id>.png (2x, transparent) and wechat/hud.js with each control's
// box in the 844x475 stage, plus the box of the live text drawn on top of it.
const {chromium}=require('playwright'), fs=require('fs'), path=require('path')
const ROOT=path.resolve(__dirname,'..','..'), OUT=path.join(ROOT,'wechat','hud')
const CONTROLS=['sndBtn','langBtn','gearBtn','shopBtn','lvl','sk1','sk2','ebar','bUndo','bRestart','bAdd','bHint']
const TEXT={langBtn:'langNm',shopBtn:'coinN',lvl:'lvlTx',bUndo:'undoN'}
const types={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.json':'application/json'}
;(async()=>{
  fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT,{recursive:true})
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:844,height:475},deviceScaleFactor:2})
  await p.route('http://pk.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname))
    fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'}):r.fulfill({status:404,body:''})})
  // moon.html runs inside the home page frame; at 844x475 the frame is unscaled at the origin.
  await p.goto('http://pk.local/index.html?reset&lang=zh&nodaily')
  await p.waitForSelector('iframe')
  let g; for(let i=0;i<50&&!(g=p.frames().find(f=>f.url().includes('moon.html')));i++)await p.waitForTimeout(200)
  await g.waitForFunction(()=>document.body.classList.contains('painted-ui')&&document.body.classList.contains('painted-kit'),null,{timeout:30000})
  for(let i=0;i<6;i++){await p.mouse.click(422,300);await p.waitForTimeout(700)}
  await p.waitForTimeout(2500)
  const boxes=await g.evaluate(([controls,text])=>{
    const box=el=>{const r=el.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)}}
    const out={}
    for(const id of controls){const el=document.getElementById(id);out[id]=box(el);if(text[id])out[id].text=box(document.getElementById(text[id]))}
    // Leave only the painted controls: no scene, no live numbers or names, skills shown ready.
    document.getElementById('c').style.visibility='hidden'
    document.documentElement.style.background=document.body.style.background='transparent'
    for(const id of Object.values(text))document.getElementById(id).style.visibility='hidden'
    document.getElementById('routeProgress').style.visibility='hidden'
    document.getElementById('lvlIc').style.visibility='hidden'
    for(const id of ['sk1','sk2']){const el=document.getElementById(id);el.disabled=false;el.className='rdy'}
    document.querySelector('#ebar b').style.width='0'
    return out
  },[CONTROLS,TEXT])
  for(const id of CONTROLS){
    const r=boxes[id], pad=6
    await g.evaluate(()=>{for(const el of [document.documentElement,document.body,document.getElementById('hud')])el.style.background='transparent'})
    await p.evaluate(()=>{for(const el of [document.documentElement,document.body,...document.querySelectorAll('main,iframe')])el.style.background='transparent'})
    await g.evaluate(([controls,id])=>{
      for(const other of controls)document.getElementById(other).style.visibility=other===id?'visible':'hidden'
      for(const extra of ['tut','banner','mini','dpad','toast'])if(document.getElementById(extra))document.getElementById(extra).style.visibility='hidden'
    },[CONTROLS,id])
    await p.screenshot({path:path.join(OUT,id+'.png'),omitBackground:true,clip:{x:r.x-pad,y:r.y-pad,width:r.w+pad*2,height:r.h+pad*2}})
    Object.assign(r,{pad})
  }
  fs.writeFileSync(path.join(ROOT,'wechat','hud.js'),'module.exports='+JSON.stringify(boxes)+'\n')
  console.log(Object.keys(boxes).length,'controls captured')
  await b.close()
})()
