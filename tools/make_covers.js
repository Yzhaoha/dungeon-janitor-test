// Title covers from the painted cover art (covers/cover-art-src.jpg) with the game's gold title style.
// usage (repo root): node tools/make_covers.js   -> covers/cover-1920x1080.png, cover-800x1200.png, cover-800x800.png
// then python3 tools/store_images.py for the listing sizes and icons.
const {chromium}=require('playwright'), fs=require('fs'), path=require('path')
const ROOT=path.resolve(__dirname,'..'), src='data:image/jpeg;base64,'+fs.readFileSync(path.join(ROOT,'covers/cover-art-src.jpg')).toString('base64')
// [width, height, background focus x (0..1), title size, title top]
const SIZES=[[1920,1080,0.5,150,40],[800,1200,0.3,92,40],[800,800,0.42,92,26]]
const page=(w,h,fx,ts,top)=>`<!doctype html><html><body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;background:#100b18">
<div style="position:absolute;inset:0;background:url(${src}) ${fx*100}% 60%/cover no-repeat"></div>
<div style="position:absolute;left:0;right:0;top:0;height:${Math.round(h*0.42)}px;background:linear-gradient(rgba(10,6,16,.75),rgba(10,6,16,0))"></div>
<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center;font-family:Inter,sans-serif;font-weight:900">
 <div style="font-size:${ts}px;letter-spacing:${ts*0.04}px;line-height:1;filter:drop-shadow(0 ${ts*0.06}px 0 #2a0e08) drop-shadow(0 0 ${ts*0.18}px rgba(255,90,40,.6))">
  <span style="background:linear-gradient(#fffbe0 8%,#ffe07a 40%,#d08a2a 52%,#ffd56a 70%,#fff0b0);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:${Math.max(2,ts*0.025)}px #3a1608;padding:0 8px">POTION KNIGHT</span></div>
 <div style="display:inline-block;margin-top:${ts*0.16}px;font-size:${ts*0.3}px;letter-spacing:${ts*0.04}px;color:#fff0d0;padding:${ts*0.05}px ${ts*0.4}px;background:linear-gradient(#b8302a,#6e1218);border:${Math.max(2,ts*0.025)}px solid #e2b155;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%)">SAVE THE PRINCESS</div>
</div></body></html>`
;(async()=>{ const b=await chromium.launch()
  for (const [w,h,fx,ts,top] of SIZES){ const p=await b.newPage({viewport:{width:w,height:h}}); await p.setContent(page(w,h,fx,ts,top)); await p.waitForTimeout(300)
    await p.screenshot({path:path.join(ROOT,'covers',`cover-${w}x${h}.png`)}); await p.close() }
  await b.close(); console.log('covers done') })()
