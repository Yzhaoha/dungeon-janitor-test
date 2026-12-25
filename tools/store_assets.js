// English store screenshots (1280x720) of the approved game, for platform listings.
// usage (repo root): node tools/store_assets.js   -> store/screenshot-*.png   (icons/covers: tools/store_images.py)
const {chromium}=require('playwright'), fs=require('fs'), path=require('path')
const ROOT=path.resolve(__dirname,'..'), OUT=path.join(ROOT,'store')
const types={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ogg':'audio/ogg','.mp3':'audio/mpeg'}
const W=ms=>new Promise(r=>setTimeout(r,ms))
const SL=['hat','top','glv','pnt','sho','rng','amu']
async function open(b,q,save){ const p=await b.newPage({viewport:{width:1280,height:720}}); if (save) await p.addInitScript(s=>localStorage.setItem('dj_save_v5',s),save)
  await p.route('http://pk.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));if(!fs.existsSync(f)) return r.fulfill({status:404,body:''}); let body=fs.readFileSync(f); if(f.endsWith('moon.html')) body=Buffer.from(body.toString().replace('window.__S={','window.__S={drink:doDrink, ')); r.fulfill({status:200,body,contentType:types[path.extname(f)]||'text/plain'})})
  await p.goto('http://pk.local/index.html?debug'+(save?'':'&reset')+'&lang=en&nodaily&'+q); await W(7000)
  return [p,p.frames().find(f=>f.url().includes('moon.html'))] }
;(async()=>{ fs.mkdirSync(OUT,{recursive:true}); const b=await chromium.launch(), shot=(p,n)=>p.screenshot({path:path.join(OUT,'screenshot-'+n+'.png')})
  let [p,g]=await open(b,'')
  const V=i=>g.evaluate(i=>({x:__S.V[i].x,y:__S.V[i].y}),i), sc=await p.evaluate(()=>{const r=document.querySelector('iframe').getBoundingClientRect();return {x:r.left,y:r.top,k:r.width/844}})
  const tapB=async i=>{const v=await V(i);await p.mouse.click(sc.x+v.x*sc.k,sc.y+(v.y-20)*sc.k)}
  const guide=await g.evaluate(()=>__S.L.guide)
  await tapB(guide[0][0]); await W(400); await tapB(guide[0][1]); await W(350); await shot(p,'1-pour'); await W(2500)
  for (const [a,c] of guide.slice(1)){ await tapB(a); await W(400); await tapB(c); await W(700) } await shot(p,'2-attack'); await p.close()
  ;[p,g]=await open(b,'level=6&stage=5'); await W(1500); await shot(p,'3-boss'); await p.close()
  // chapter two in a complete Frost set
  const FULL=(q,r)=>JSON.stringify({v:5,level:30,coins:640,up:{s:3,a:3,h:2},gear:Object.fromEntries(SL.map(k=>[k,r])),wear:Object.fromEntries(SL.map(k=>[k,q])),shards:[30,64,12,0,0,0],mix:{'atk+stun':1},mixTip:1,seen:{},parts:[0,1,2,3,4,5].map(i=>Object.fromEntries(SL.map(k=>[k,i===q?r:-1])))})
  ;[p,g]=await open(b,'level=30',FULL(1,2)); await W(3500); await shot(p,'4-chapter-two'); await p.close()
  // sets: a player some way in, with a few parts of two sets
  ;[p,g]=await open(b,'level=200'); await g.evaluate(()=>{ const S=__S.SAVE; S.shards=[46,64,58,31,75,40]; Object.assign(S.parts[0],{hat:2,top:2,glv:1,pnt:1,sho:1,rng:1,amu:1}); Object.assign(S.parts[1],{hat:1,top:1,glv:2,pnt:1,rng:2,amu:1});
    Object.assign(S.parts[2],{hat:1,top:2,glv:0,amu:1}); Object.assign(S.parts[3],{hat:2,top:3,glv:2,pnt:3,sho:2,rng:3,amu:2}); Object.assign(S.parts[4],{hat:4,top:4,pnt:4,rng:4}); Object.assign(S.parts[5],{glv:5,amu:5}); [['hat',0],['top',0],['pnt',0],['sho',0],['glv',0],['rng',0],['amu',0]].forEach(([k,q])=>{S.wear[k]=q;S.gear[k]=S.parts[q][k];});
    document.getElementById('gearBtn').click(); document.querySelector('#gtabs button[data-g="1"]').click(); document.querySelectorAll('#gp1 .srow')[0].querySelectorAll('canvas')[4].click(); }); await W(900); await shot(p,'5-sets'); await p.close()
  // a potion mix: two bottles sealed one after the other
  ;[p,g]=await open(b,'level=12'); await g.evaluate(()=>{ const v=__S.V[0]; __S.drink(0,v); __S.drink(4,v); }); await W(2400); await shot(p,'6-mix'); await p.close()
  await b.close(); console.log(fs.readdirSync(OUT).join(' ')) })()
