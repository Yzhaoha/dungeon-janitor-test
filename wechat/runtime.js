// The approved renderer draws into native offscreen canvases. The compositor owns
// the single WeChat display canvas and forwards touches in logical stage units.
const screen = wx.createCanvas()
const {parseHTML, Event, HTMLElement, HTMLCanvasElement} = require('./vendor/dom')
const {document} = parseHTML(require('./nodes'))
const assets = require('./assetpaths')
const device = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
const W=844, H=475, scale=Math.min(device.windowWidth/W,device.windowHeight/H)
const left=(device.windowWidth-W*scale)/2, top=(device.windowHeight-H*scale)/2
const dpr=Math.min(device.pixelRatio||1,2)
screen.width=Math.round(device.windowWidth*dpr); screen.height=Math.round(device.windowHeight*dpr)
const ctx=screen.getContext('2d')
const surfaces=new WeakMap(), bounds=new WeakMap()
function surface(el){
  let canvas=surfaces.get(el)
  if(!canvas){canvas=wx.createCanvas();surfaces.set(el,canvas)}
  const w=Number(el.width)||300,h=Number(el.height)||150
  if(canvas.width!==w)canvas.width=w
  if(canvas.height!==h)canvas.height=h
  return canvas
}
function nativeContext(el){
  const c=surface(el).getContext('2d')
  if(!c._wrapped){
    c._wrapped=true
    for(const method of ['drawImage','createPattern']){
      if(!c[method])continue
      const call=c[method].bind(c)
      c[method]=function(image,...args){return call(surfaces.get(image)||image,...args)}
    }
    if(!c.roundRect)c.roundRect=function(x,y,w,h,r){
      r=Math.min(Number(r)||0,Math.abs(w)/2,Math.abs(h)/2)
      this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r)
      this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()
    }
  }
  return c
}
// Resizing a page canvas must resize (and clear) its native canvas at once: the game keeps one
// context per scratch canvas (hero/monster sprites) and resizes it before drawing, as browsers allow.
for(const [side,fallback] of [['width',300],['height',150]])Object.defineProperty(HTMLCanvasElement.prototype,side,{
  configurable:true,
  get(){const v=Number(this.getAttribute(side));return this.hasAttribute(side)&&v>=0?v:fallback},
  set(v){this.setAttribute(side,String(Math.max(0,Math.floor(Number(v))||0)));const c=surfaces.get(this);if(c)c[side]=this[side]}
})
HTMLCanvasElement.prototype.getContext=function(){return nativeContext(this)}
HTMLCanvasElement.prototype.toDataURL=function(){const c=surface(this);return c.toDataURL?c.toDataURL('image/png'):''}
HTMLElement.prototype.getBoundingClientRect=function(){return bounds.get(this)||{left:0,top:0,width:0,height:0}}
const storage={
 getItem(k){const v=wx.getStorageSync(k);return v===''?null:typeof v==='object'?JSON.stringify(v):v},
 setItem(k,v){wx.setStorageSync(k,String(v))},removeItem(k){wx.removeStorageSync(k)}
}
const $=id=>document.getElementById(id)
const handlers={}
const win={devicePixelRatio:dpr,addEventListener(type,fn){(handlers[type]||(handlers[type]=[])).push(fn)}}
if(wx.createWebAudioContext)win.AudioContext=function(){return wx.createWebAudioContext()}
function image(){const img=wx.createImage(); return img}
function asset(name){return assets[name]||name}
// Subpackages download once each; an image whose package is not in yet waits for it.
const packs={}
function ensure(name){
  if(!packs[name])packs[name]=new Promise((success,fail)=>wx.loadSubpackage({name,success,fail})).catch(error=>{delete packs[name];throw error})
  return packs[name]
}
function load(img,name){
  const path=asset(name),pack=assets[name]&&path.split('/')[0]
  if(!pack){img.src=path;return}
  ensure(pack).then(()=>{img.src=path},()=>{if(img.onerror)img.onerror()})
}
let hits=[]
function rect(el,x,y,w,h){const r={left:x,top:y,width:w,height:h};bounds.set(el,r);return r}
function label(value,x,y,size=16,max=W-12,align='center'){
  ctx.font='bold '+size+'px sans-serif';ctx.textAlign=align;ctx.textBaseline='middle'
  ctx.strokeStyle='#211728';ctx.lineWidth=3;ctx.strokeText(value,x,y,max);ctx.fillStyle='#fff1ca';ctx.fillText(value,x,y,max)
}
function plate(x,y,w,h){ctx.fillStyle='#22364b';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#d1a25e';ctx.lineWidth=1.5;ctx.strokeRect(x,y,w,h)}
function visible(el){
  for(let n=el;n&&n.style;n=n.parentElement){
    if(n.hidden||n.style.display==='none'||n.style.visibility==='hidden')return false
    if(n.id==='cardBtns'&&!n.classList.contains('on'))return false
  }return true
}
function button(el,title,x,y,w,h){
  if(!el||!visible(el))return
  plate(x,y,w,h);label(title,x+w/2,y+h/2,15,w-5)
  const r=rect(el,x,y,w,h);if(!el.disabled)hits.push([el,r])
}
function picture(el,x,y,w,h,click=false){
  if(!el||!visible(el)||!surfaces.has(el))return
  ctx.drawImage(surface(el),x,y,w,h)
  const r=rect(el,x,y,w,h);if(click)hits.push([el,r])
}
function modal(m){
  hits=[];ctx.fillStyle='rgba(8,11,21,.90)';ctx.fillRect(0,0,W,H)
  label(m.querySelector('h2')?.textContent||'',W/2,33,24)
  const map=m.id==='mapM'?$('mapC'):null
  if(map){const w=parseFloat(map.style.width)||map.width/2,h=parseFloat(map.style.height)||map.height/2;picture(map,(W-w)/2,66,w,h,true)}
  const doll=m.querySelector('#gearDoll,#lootDoll');if(doll)picture(doll,345,57,154,136)
  const msg=m.querySelector('#wnSub,#gearInfo2,#lootSt,#dailyHint,#cardRs,#mapLg')
  if(msg)label(msg.textContent,422,207,16,724)
  if(m.id==='lootM'){
    picture($('lootOld'),235,78,74,74);picture($('lootIc'),535,78,74,74)
    label($('lootOldNm').textContent,272,170,14,140);label($('lootNm').textContent,572,170,14,140)
  }
  if(m.id==='gearM')label($('gearSum').textContent,422,178,14,640)
  if(m.id==='winM')label($('wnCoin').textContent+'   '+$('wnPath').textContent,422,130,20,650)
  if(m.id==='dailyM')label($('days').textContent,422,125,18,700)
  if(m.id==='cardM')label($('cardTimer').textContent,422,140,25)
  const controls=[...m.querySelectorAll('button,.fc,.gslot')].filter(visible)
  const cols=Math.min(4,controls.length), rows=Math.ceil(controls.length/cols)||1
  controls.forEach((el,i)=>{
    const w=Math.min(160,700/cols),r=Math.min(52,190/rows),x=(W-cols*(w+8))/2+(i%cols)*(w+8),y=235+Math.floor(i/cols)*(r+7)
    const txt=el.closest('.srow')?.textContent||el.textContent||((el.classList.contains('fc')?'宝箱 ':'装备 ')+(i+1))
    button(el,txt,x,y,w,r);const icon=el.querySelector('canvas');if(icon)picture(icon,x+2,y+2,r-4,r-4)
  })
}
function compose(){
  hits=[];ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*left,dpr*top)
  ctx.fillStyle='#161021';ctx.fillRect(0,0,W,H)
  if($('loading').style.display!=='none'){label('药水骑士 '+$('ldPct').textContent,422,238);return}
  if($('introM').style.display!=='none'&&!$('introM').classList.contains('out')){
    picture($('introC'),0,0,W,H);label($('inLogo').firstChild.textContent,422,65,32);label($('inStory').textContent,422,122);label($('inTap').textContent,422,432)
    hits.push([$('introM'),rect($('introM'),0,0,W,H)]);return
  }
  picture($('c'),0,0,W,H,true)
  if($('endM').classList.contains('show')){hits=[];picture($('endC'),0,0,W,H);label($('endT2').textContent,422,90,25);label($('endT3').textContent,422,123);if($('endGo').classList.contains('on'))button($('endGo'),$('endGo').textContent,322,407,200,42);return}
  if($('floorT').classList.contains('show')){hits=[];picture($('ftC'),242,65,360,230);label($('ftTo').textContent,422,337,26);return}
  const layers=document.querySelectorAll('.modal.show');if(layers.length){modal(layers[layers.length-1]);return}
  // Top and bottom bars use the approved web controls (tools/wechat/hud_capture.js), at the web layout.
  painted('sndBtn');painted('langBtn')
  const lvl=painted('lvl');if(lvl)label($('lvlTx').textContent,lvl.left+lvl.width/2,lvl.top+lvl.height/2,17,lvl.width-20)
  picture($('mini'),441,3,Math.min(86,parseFloat($('mini').style.width)||64),34,true)
  const dx=capsuleShift();painted('gearBtn',dx)
  if(painted('shopBtn',dx))label($('coinN').textContent,HUD.shopBtn.text.x+dx,HUD.shopBtn.text.y+HUD.shopBtn.text.h/2,16,60,'left')
  for(const id of ['sk1','sk2'])painted(id,0,{lock:.4,off:.62}[$(id).className]||1)
  const bar=painted('ebar');if(bar){const r=HUD.ebar,pct=Math.min(100,parseFloat($('ebar').firstChild.style.width)||0)/100,g=ctx.createLinearGradient(0,r.y+5,0,r.y+r.h-5)
    g.addColorStop(0,'#b4fff0');g.addColorStop(.6,'#32bdca');g.addColorStop(1,'#137b94');ctx.fillStyle=g;ctx.fillRect(r.x+16,r.y+5,(r.w-32)*pct,r.h-10)}
  for(const id of ['bUndo','bRestart','bAdd','bHint'])painted(id)
  if(visible($('bUndo'))){const n=$('undoN'),t=HUD.bUndo.text,cx=t.x+t.w/2,cy=t.y+t.h/2+12
    ctx.beginPath();ctx.arc(cx,cy,11,0,Math.PI*2);ctx.fillStyle=n.classList.contains('ad')?'#263c54':'#8a3a46';ctx.fill();ctx.strokeStyle='#e3c188';ctx.lineWidth=2;ctx.stroke()
    label(n.classList.contains('ad')?'▶':n.textContent,cx,cy+1,13,20)}
  for(const id of ['tut','banner']){const el=$(id);if(el.classList.contains('show'))label(el.textContent,422,parseFloat(el.style.top)+10||180,15,520)}
  if($('dpad').classList.contains('on'))[...$('dpad').children].filter(el=>el.tagName==='BUTTON').forEach((el,i)=>button(el,['↑','←','→','↓'][i],291+i*67,254,58,48))
}
const HUD=require('./hud'),hudArt={}
for(const id in HUD){const im=wx.createImage();im.src='hud/'+id+'.png';hudArt[id]=im}
// Draw a captured control at its web position; fall back to a plain plate until the image is in.
function painted(id,dx=0,alpha=1){
  const el=$(id),r=HUD[id],im=hudArt[id];if(!el||!r||!visible(el))return null
  const x=r.x+dx,o=parseFloat(el.style.opacity),fade=isNaN(o)?1:o
  if(im.width){ctx.globalAlpha=alpha*fade;ctx.drawImage(im,x-r.pad,r.y-r.pad,r.w+r.pad*2,r.h+r.pad*2);ctx.globalAlpha=1}else plate(x,r.y,r.w,r.h)
  const box=rect(el,x,r.y,r.w,r.h);if(!el.disabled)hits.push([el,box]);return box
}
// Move the top-right controls left if WeChat's menu capsule would cover them.
let capsule=null
try{const m=wx.getMenuButtonBoundingClientRect&&wx.getMenuButtonBoundingClientRect();if(m&&m.width)capsule={left:(m.left-left)/scale-6,bottom:(m.bottom-top)/scale}}catch(e){}
function capsuleShift(){
  if(!capsule)return 0
  const r=HUD.shopBtn;if(r.y>capsule.bottom)return 0
  return Math.min(0,capsule.left-(r.x+r.w))
}
function show(){compose();requestAnimationFrame(show)}
wx.onTouchStart(event=>{
  const p=event.changedTouches[0],x=(p.clientX-left)/scale,y=(p.clientY-top)/scale
  for(const fn of handlers.touchend||[])fn({type:'touchend'})
  for(let i=hits.length-1;i>=0;i--){
    const [el,r]=hits[i]
    if(x<r.left||x>r.left+r.width||y<r.top||y>r.top+r.height)continue
    const ev=new Event('pointerdown',{bubbles:true,cancelable:true});ev.clientX=x;ev.clientY=y
    el.dispatchEvent(ev);if(el.tagName==='BUTTON'||el.onclick)el.click();return
  }
})
for(const [wxEvent,hidden] of [['onHide',true],['onShow',false]])wx[wxEvent](()=>{document.hidden=hidden;document.dispatchEvent(new Event('visibilitychange'))})
const platform=require('./platform');platform.shareMenu()
module.exports={platform,document,window:win,localStorage:storage,navigator:{language:'zh-CN',languages:['zh-CN']},location:{search:''},innerWidth:W,innerHeight:H,Image:image,performance:{now:()=>Date.now()},addEventListener:win.addEventListener,requestAnimationFrame:fn=>requestAnimationFrame(()=>fn(Date.now())),getComputedStyle:el=>el.style,URLSearchParams:class{has(){return false}get(){return null}},deviceWidth:device.windowWidth,deviceHeight:device.windowHeight,asset,load,ensure,show}
