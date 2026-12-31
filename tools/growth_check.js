// Does every growth item really help? node tools/growth_check.js  -> table on stdout, docs/成长内容实测.json
// Runs in the real game page: for each item it writes the save, lets the game build the fight itself (loadLevel -> __S.F), then plays
// the solver's line, with one wasted pour for every two good ones as a person would play, through the same rooms with and without the item and compares. Random hits use the same seeds on both sides.
const {chromium}=require('playwright'), fs=require('fs'), path=require('path')
const ROOT=path.resolve(__dirname,'..'), types={'.html':'text/html','.webp':'image/webp','.ogg':'audio/ogg','.mp3':'audio/mpeg','.png':'image/png'}
const SL=['hat','top','glv','pnt','sho','rng','amu'], none=()=>Object.fromEntries(SL.map(k=>[k,-1]))
const base=()=>({v:5,level:1,coins:0,up:{s:0,a:0,h:0},gear:none(),wear:Object.fromEntries(SL.map(k=>[k,0])),shards:[0,0,0,0,0,0],mix:{},mixTip:1,k1:1,k2:1,parts:[0,1,2,3,4,5].map(none),star:[0,0,0,0,0,0],buy:{}})
const wear=(s,q,r,n)=>{ SL.slice(0,n).forEach(k=>{ s.parts[q][k]=r; s.wear[k]=q; s.gear[k]=r; }); return s }
const T=[]; const add=(group,name,floor,off,on)=>T.push({group,name,floor,off,on})
for (const [k,n] of [['s','宝剑升级'],['a','铠甲升级'],['h','回血升级']]) for (const [a,b] of [[0,3],[0,10]]) add('金币升级',`${n} ${a}→${b} 级`,b===3?12:48,base(),Object.assign(base(),{up:{s:0,a:0,h:0,[k]:b}}))
const SN=['帽子','上衣','手套','裤子','鞋','戒指','佩饰'], TN=['白','绿','蓝','紫','金','红']
SL.forEach((k,i)=>{ for (const r of [0,3,5]){ const deep=r===5?{s:10,a:10,h:10}:(r===3?{s:4,a:4,h:4}:{s:0,a:0,h:0}), s=Object.assign(base(),{up:deep}), q=r===5?5:0; s.parts[q][k]=r; s.wear[k]=q; s.gear[k]=r; add('单件部件',`${SN[i]}（${TN[r]}）`,r===0?6:(r===3?48:200),Object.assign(base(),{up:deep}),s) } })
const QN=['墓穴','冰窟','熔岩','魔王','龙王','血月']
// a set bonus alone: the same parts, once as a set and once mixed (every part from another set, so no bonus counts)
// shop and endless sinks (tools/economy.js): oil and ward are bought for every floor played here
{ const U=u=>Object.assign(base(),{up:{s:u,a:u,h:u}}), W=(u,q,r)=>wear(U(u),q,r,7)
  for (const [k,n] of [['oil','剑油'],['ward','护身符']]) for (const [fl,u] of [[12,3],[60,8],[216,12]]) add('商店补给',n,fl,U(u),Object.assign(U(u),{buyAll:k}))
  add('大师等级','三项 大师 0→10',216,W(10,4,4),W(20,4,4)); add('套装星级','龙王套 ★0→★10',216,W(12,4,4),Object.assign(W(12,4,4),{star:[0,0,0,0,10,0]})) }
for (let q=0;q<6;q++) for (const n of [2,4,7]){ const r=q<4?2:q, u=[2,4,6,8,10,10][q], on=wear(Object.assign(base(),{up:{s:u,a:u,h:u}}),q,r,n); add('套装效果',`${QN[q]}套 ${n} 件`,q<4?q*24+18:(q===4?120:216),{strip:true,s:on},on) }
;(async()=>{ const b=await chromium.launch(), out=[]
  const work=async()=>{ const p=await b.newPage({viewport:{width:844,height:475}})
    await p.route('http://pk.local/**',r=>{ const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname)); fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:types[path.extname(f)]||'text/plain'}):r.fulfill({status:404,body:''}) })
    await p.goto('http://pk.local/index.html?debug&reset&nointro&nodaily'); await p.waitForTimeout(2500); const g=p.frames().find(f=>f.url().includes('moon.html')); let t
    while ((t=T.shift())){ const res=await g.evaluate(async({floor,off,on})=>{
      const seeded=a=>()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296 }
      const KEYS=['psnMul','skullHeal','comboMul','heavyMul','guard','firstX','atkHeal','mixTwice'], real=Math.random
      const run=(sv,strip)=>{ const S=__S.SAVE; Object.assign(S,JSON.parse(JSON.stringify(sv))); const o={rooms:0,kill:0,lost:0,dead:0,turns:0,first:null}
        for (let fl=floor;fl<floor+6;fl++){ S.level=fl; S.buy=sv.buyAll? {[sv.buyAll]:fl} : {}; const M=__DJ.mapOf(fl)
          M.rooms.forEach((R,i)=>{ if (R.t!=='f'&&R.t!=='e'&&R.t!=='B') return; Math.random=real; __S.load(fl,false,i,null,0,R.t)
            let F0=__S.F; if (strip){ // same parts, set bonuses off: tell the game every part comes from a different set
              const w=Object.assign({},S.wear); Object.keys(w).forEach((k,j)=>{ S.wear[k]=100+j }); __S.load(fl,false,i,null,0,R.t); F0=__S.F; S.wear=w }
            if (!o.first) o.first=Object.fromEntries(['atk','heroMax','heal','def','crit','cd','interval','stun','psn'].concat(KEYS).map(k=>[k,F0[k]]))
            const sol=__DJ.solve(__S.B.map(x=>x.slice()))||[]
            for (let seed=1;seed<=4;seed++){ Math.random=seeded(seed*977+i*31+fl); const F=JSON.parse(JSON.stringify(F0)), B=__S.B.map(x=>x.slice()), max=F.heroMax; F.hHp=max; let t=0, got=0, done=false, dead=false; const turn=()=>{ const ev=__DJ.monsterTurn(F); t++; if (ev.hit) got+=ev.hit; if (F.mHp<=0) done=true; else if (F.hHp<=0) dead=true }
              for (const [a,c] of sol){ if (!__DJ.canPour(B,a,c)) break; __DJ.pour(B,a,c)
                if (B[c].length && __DJ.done(B[c])) __DJ.drink(F,B[c][0]); turn(); if (!done && !dead && Math.random()<0.5) turn(); if (done||dead) break }
              if (done) F.hHp+=__DJ.leftover(F,B)
              o.rooms++; o.turns+=t; o.lost+=1-Math.max(0,F.hHp)/max; o.got=(o.got||0)+got; if (dead) o.dead++ } }) }
        Math.random=real; return {first:o.first, pours:o.turns/o.rooms, lost:100*o.lost/o.rooms, got:o.got/o.rooms, dead:100*o.dead/o.rooms} }
      return {off:off.strip? run(off.s,true) : run(off,false), on:run(on,false)} },{floor:t.floor,off:t.off,on:t.on})
      out.push({group:t.group,name:t.name,floor:t.floor,...res}) } await p.close() }
  const order=T.map(t=>t.name); await Promise.all([1,2,3,4].map(work)); await b.close(); out.sort((a,c)=>order.indexOf(a.name)-order.indexOf(c.name))
  for (const r of out){ const d=Object.keys({...r.off.first,...r.on.first}).filter(k=>r.off.first[k]!==r.on.first[k]).map(k=>`${k} ${r.off.first[k]??'-'}→${r.on.first[k]}`).join(', ')
    console.log(`${r.group} | ${r.name} | 第${r.floor}层起 | 打死怪要倒 ${r.off.pours.toFixed(1)}→${r.on.pours.toFixed(1)} 次 | 每房间挨打 ${r.off.got.toFixed(1)}→${r.on.got.toFixed(1)} | 打完少了 ${r.off.lost.toFixed(1)}%→${r.on.lost.toFixed(1)}% 血 | 死亡 ${r.off.dead.toFixed(0)}%→${r.on.dead.toFixed(0)}% | ${d}`) }
  fs.writeFileSync(path.join(ROOT,'docs/成长内容实测.json'),JSON.stringify(out)) })()
