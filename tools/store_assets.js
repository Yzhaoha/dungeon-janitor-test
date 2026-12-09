// English store screenshots (1280x720) of the approved game, for platform listings.
// usage (repo root): node tools/store_assets.js   -> store/screenshot-*.png   (icons/covers: tools/store_images.py)
const {chromium}=require('playwright'), fs=require('fs'), path=require('path')
const ROOT=path.resolve(__dirname,'..'), OUT=path.join(ROOT,'store')
const types={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4'}
const W=ms=>new Promise(r=>setTimeout(r,ms))
async function open(b,q){ const p=await b.newPage({viewport:{width:1280,height:720}})
  await p.route('http://pk.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'}):r.fulfill({status:404,body:''})})
  await p.goto('http://pk.local/index.html?debug&reset&lang=en&nodaily&'+q); await W(7000)
  return [p,p.frames().find(f=>f.url().includes('moon.html'))] }
;(async()=>{ fs.mkdirSync(OUT,{recursive:true}); const b=await chromium.launch(), shot=(p,n)=>p.screenshot({path:path.join(OUT,'screenshot-'+n+'.png')})
  let [p,g]=await open(b,'')
  const V=i=>g.evaluate(i=>({x:__S.V[i].x,y:__S.V[i].y}),i), sc=await p.evaluate(()=>{const r=document.querySelector('iframe').getBoundingClientRect();return {x:r.left,y:r.top,k:r.width/844}})
  const tapB=async i=>{const v=await V(i);await p.mouse.click(sc.x+v.x*sc.k,sc.y+(v.y-20)*sc.k)}
  const guide=await g.evaluate(()=>__S.L.guide)
  await tapB(guide[0][0]); await W(400); await tapB(guide[0][1]); await W(350); await shot(p,'1-pour'); await W(2500)
  for (const [a,c] of guide.slice(1)){ await tapB(a); await W(400); await tapB(c); await W(700) } await shot(p,'2-attack'); await p.close()
  ;[p,g]=await open(b,'level=6&stage=4'); await W(1500); await shot(p,'3-boss'); await p.close()
  ;[p,g]=await open(b,'level=30'); await W(1500); await shot(p,'4-chapter-two')
  await g.evaluate(()=>document.getElementById('gearBtn').click()); await W(1200); await shot(p,'5-gear'); await p.close()
  ;[p,g]=await open(b,'level=50'); await W(1500); await shot(p,'6-deeper'); await p.close()
  await b.close(); console.log(fs.readdirSync(OUT).join(' ')) })()
