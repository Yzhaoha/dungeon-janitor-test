const {chromium}=require('playwright'),fs=require('fs'),path=require('path');// Screenshots for the user manual from the web build. usage (repo root): node tools/filing/shoot.js OUT_DIR
const ROOT=path.resolve(__dirname,'..','..'),OUT=path.resolve(process.argv[2]||'filing-out')+'/shots/';fs.mkdirSync(OUT,{recursive:true});
const types={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4'};
async function open(b,q){const p=await b.newPage({viewport:{width:844,height:475},deviceScaleFactor:2});
 await p.route('http://pk.local/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'}):r.fulfill({status:404,body:''})});
 await p.goto('http://pk.local/index.html?'+q);await p.waitForTimeout(7000);return [p,p.frames().find(f=>f.url().includes('moon.html'))]}
const shot=(p,n)=>p.screenshot({path:OUT+n+'.png'});
const W=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();const log=[];
 let [p,g]=await open(b,'reset&lang=zh&nodaily'); await shot(p,'01-intro'); await p.mouse.click(422,300);await W(1500);await shot(p,'01b-intro2');await p.close();
 [p,g]=await open(b,'debug&reset&lang=zh&nodaily'); await shot(p,'02-battle');
 const bottle=async i=>{const v=await g.evaluate(i=>({x:__S.V[i].x,y:__S.V[i].y}),i);await p.mouse.click(v.x,v.y-20);};
 log.push(await g.evaluate(()=>JSON.stringify(__S.L.guide)+' V0='+JSON.stringify({x:__S.V[0].x,y:__S.V[0].y})));
 const guide=await g.evaluate(()=>__S.L.guide);
 await bottle(guide[0][0]);await W(500);await shot(p,'03-select');await bottle(guide[0][1]);await W(400);await shot(p,'04-pour');await W(2000);
 for(const [a,c] of guide.slice(1)){await bottle(a);await W(400);await bottle(c);await W(700);} await shot(p,'05-drink');await W(5000);await shot(p,'06-cleared');
 for(const [id,n] of [['mini','07-map'],['gearBtn','08-gear'],['shopBtn','09-shop'],['langBtn','10-lang']]){try{await g.evaluate(id=>{const e=document.getElementById(id);(e.click?e.click():0);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));},id);await W(1200);await shot(p,n);await g.evaluate(()=>document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show')));await W(400);}catch(e){log.push(n+' '+e.message)}}
 for(const [fn,n] of [['daily','11-daily'],['cards','12-cards'],['win','13-win']]){try{await g.evaluate(fn=>{__S[fn]()},fn);await W(2500);await shot(p,n);await g.evaluate(()=>document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show')));await W(400);}catch(e){log.push(n+' '+e.message)}}
 await p.close();
 [p,g]=await open(b,'debug&reset&lang=zh&nodaily&level=6&stage=4'); await W(1500); await shot(p,'14-boss');
 [p,g]=await open(b,'debug&reset&lang=zh&nodaily&level=30'); await W(1500); await shot(p,'15-chapter2');
 try{await g.evaluate(()=>{__S.lost=true;__S.VS.hHp=0;__S.F.hHp=0;});await W(3500);await shot(p,'16-lose');}catch(e){log.push('lose '+e.message)}
 console.log(log.join('\n'));await b.close()})()
