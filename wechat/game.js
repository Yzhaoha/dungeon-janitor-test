const sim = require('./sim')
const screen = wx.createCanvas()
const ctx = screen.getContext('2d')
const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
const width = info.windowWidth
const height = info.windowHeight
const ratio = Math.min(info.pixelRatio || 1, 2)
screen.width = Math.round(width * ratio)
screen.height = Math.round(height * ratio)
ctx.scale(ratio, ratio)
const assets = {}
const colors = ['#d93843','#3277c7','#68ad45','#dab034','#875eb6','#617239','#d06037','#387e82','#ab4648','#58aa75','#806bb2','#989044']
const key = 'dj_save_v5'
let save = {v:5, level:1, coins:0}
try {
  const raw = wx.getStorageSync(key)
  const prior = typeof raw === 'string' ? JSON.parse(raw) : raw
  if (prior && prior.v === 5 && Number.isInteger(prior.level) && prior.level >= 1) save = prior
} catch (_) {}
let stage = 0, room, bottles, selected, feedback, striking = false
function enter() {
  const boss = stage + 1 === sim.stagesOf(save.level)
  room = sim.gen(save.level, stage, 0, boss ? 'B' : 'f')
  if (!room) return
  bottles = room.bottles
  selected = -1
  feedback = '点选药瓶，再点目标瓶'
  draw()
}
function image(name,x,y,w,h) {
  if (assets[name]) ctx.drawImage(assets[name],x,y,w,h)
}
function text(value,x,y,size) {
  ctx.fillStyle = '#fff1ce'
  ctx.font = 'bold '+size+'px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(value,x,y)
}
function draw() {
  ctx.fillStyle = '#1a2535'
  ctx.fillRect(0,0,width,height)
  image('moon-room',0,0,width,height)
  if (!room) {text('关卡生成失败，点击重试',width/2,height/2,18);return}
  image('room-arch',width*.14,height*.08,width*.72,height*.39)
  image(striking?'knight-0-attack':'knight-0',width*(striking?.28:.24),height*.14,width*.16,height*.30)
  image('goblin',width*.63,height*.18,width*.13,height*.24)
  text('第 '+save.level+' 层 · 房间 '+(stage+1),width/2,height*.065,16)
  text('骑士 '+room.fight.hHp+'       敌人 '+Math.max(0,room.fight.mHp),width/2,height*.46,14)
  text(feedback,width/2,height*.55,15)
  const slot=width*.88/bottles.length
  const w=Math.min(slot*.74,height*.14), h=height*.31
  bottles.forEach((b,i)=>{
    const x=width*.06+(i+.5)*slot-w/2, y=height*.94-h-(i===selected?height*.03:0)
    ctx.fillStyle='#182c4099';ctx.fillRect(x,y,w,h)
    b.forEach((color,j)=>{ctx.fillStyle=colors[color];ctx.fillRect(x+2,y+h-(j+1)*h/4,w-4,h/4-1)})
    ctx.strokeStyle='#adcfe1';ctx.strokeRect(x,y,w,h)
    image('glass-rim',x-w*.07,y-h*.05,w*1.14,h*.09)
    image('glass-foot',x-w*.07,y+h*.95,w*1.14,h*.09)
  })
}
function touch(e) {
  const p=e.changedTouches[0]
  if (!room) {enter();return}
  const fight=room.fight
  if (fight.mHp<=0) {
    if (++stage>=room.stages){stage=0;save.level++;wx.setStorageSync(key,JSON.stringify(save))}
    enter();return
  }
  if (fight.hHp<=0 || sim.solved(bottles) || sim.stuck(bottles)){enter();return}
  if (p.clientY<height*.59 || p.clientY>height*.98) return
  const i=Math.floor((p.clientX-width*.06)/(width*.88/bottles.length))
  if (i<0 || i>=bottles.length) return
  if (selected>=0 && selected!==i && sim.canPour(bottles,selected,i)) {
    sim.pour(bottles,selected,i)
    feedback='倒药完成'
    if (bottles[i].length===sim.CAP && sim.uniform(bottles[i])) {
      const result=sim.drink(fight,sim.top(bottles[i]))
      feedback=result.role==='atk'?'骑士攻击 −'+result.v:'药水已生效'
      if(result.role==='atk'){striking=true;setTimeout(()=>{striking=false;draw()},450)}
    }
    sim.monsterTurn(fight)
    if(fight.mHp<=0) feedback+=' · 胜利，点击继续'
    else if(fight.hHp<=0 || sim.solved(bottles) || sim.stuck(bottles)) feedback+=' · 点击重试'
    selected=-1
  } else selected=selected!==i && bottles[i].length && !sim.done(bottles[i])?i:-1
  draw()
}
enter()
for(const name of ['moon-room','room-arch','knight-0','knight-0-attack','goblin','glass-rim','glass-foot']){
  const img=wx.createImage()
  img.onload=()=>{assets[name]=img;draw()}
  img.src='assets/'+name+'.webp'
}
wx.onTouchEnd(touch)
wx.onShow(draw)
