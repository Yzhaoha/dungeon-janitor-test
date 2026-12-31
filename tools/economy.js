// Does the economy hold? node tools/economy.js [old|new]   (old = before the shop, 12-30)
// Three kinds of player through 700 floors: what they earn, what they can spend it on, when they run out of things to buy.
// The numbers mirror ui-test/moon.html (afterKill, arrive, rollDrop, DAILY, upCost, SHOP...). Random parts are averaged over 20 runs.
const DJ=require('../src/sim.js'), MODE=process.argv[2]||'new', NEW=MODE==='new'
const DAILY=[20,30,40,60,80,100,150], chOf=n=>Math.floor((n-1)/24)%4, COST=[20,40,90,200], HCOST={4:120,5:240}, BACK=[10,20,45,100,60,120]
const maxT=q=>q<4?3:q, next=(q,r)=>q<4?r+1:q, pcost=(q,r)=>q<4?COST[r+1]:HCOST[q]
const upCost=l=>l<10?30+20*l+10*l*l:1200+150*(l-10)
const boost=(k,l)=>Math.round((k==='luck'?25+.15*Math.min(l,240):15+.1*Math.min(l,240))/5)*5, grow=l=>NEW?Math.min(30,Math.floor(l/8)):0, SHARD=[80,80,80,80,160,300], starCost=n=>150+50*n
// stars = chance of 3/2/1 stars; side = share of side rooms visited; dbl = share of floors doubled by an ad; day = floors a day; daily = share of days the gift is taken; boosts = share of the income a player is happy to spend on supplies for one floor
const P={ '新手':{stars:[.25,.45,.30],side:.35,dbl:0,day:4,daily:.5,ddbl:0,boosts:.2}, '普通':{stars:[.55,.35,.10],side:.6,dbl:.25,day:8,daily:.8,ddbl:.3,boosts:.25}, '熟练':{stars:[.85,.13,.02],side:1,dbl:.9,day:20,daily:1,ddbl:.9,boosts:.35} }
const F=700, MARK=[6,24,48,96,150,200,300,450,700]
function run(p){ const R=Math.random, up=[0,0,0], sh=[0,0,0,0,0,0], parts=sh.map(()=>Array(7).fill(-1)), star=[0,0,0,0,0,0]; let g=0, earn=0, spent={up:0,master:0,boost:0,shard:0}, shE=0, shS=0, streak=0, wait=0, maxWait=0, allow=0; const o={at:{}}
  for (let l=1;l<=F;l++){ let inc=0; const M=DJ.mapOf(l), kind=DJ.kindOf(l), big=kind==='big', set4=()=>(l>96||R()>=.8)?Math.floor(R()*4):chOf(l), bossSet=()=>l>=193&&big?(R()<.75?5:4):(l>=97&&R()<.5?4:chOf(l))
    let luck=false, supplied=false; if (NEW) for (const k of ['luck','oil','ward'].sort(()=>R()-.5)) if (allow>=boost(k,l) && g>=boost(k,l)){ allow-=boost(k,l); g-=boost(k,l); spent.boost+=boost(k,l); supplied=true; if (k==='luck') luck=true }
    M.rooms.forEach(r=>{ if (r.main<0 && R()>p.side) return; if (r.t==='c'){ inc+=15+Math.min(45,l); return } if (r.t==='r') return
      const fin=r.t==='B', king=fin&&kind!=='n', elite=r.t==='e'; if (elite) inc+=12
      let n=Math.max(1,(king?(big?22:12):(fin?6:(elite?5:2)))+Math.floor(R()*3)-1); const q=king?bossSet():(l>=193&&big&&R()<.4?5:(l>=97&&(elite||fin)&&R()<.25?4:set4())); if (l>96&&q<4) n*=2; if (luck) n*=2; sh[q]+=n; shE+=n
      if (king){ const pr=Math.min(1,l/96), x=R(), q2=bossSet(), pp=l===6?1:(big?.7+.2*pr:.4+.45*pr); if (R()>=pp){ const m=(big?24:10)+3; sh[q2]+=m; shE+=m; return }
        const rr=q2>=4?q2:(big?((l>=72&&x<(l>=96?.6:.3))?3:(x<.8?2:1)):(x<.15+.5*pr?1:0)), s=Math.floor(R()*7); if (parts[q2][s]<rr) parts[q2][s]=rr; else { sh[q2]+=BACK[rr]; shE+=BACK[rr] } } })
    const u=R(), st=u<p.stars[0]?3:(u<p.stars[0]+p.stars[1]?2:1); let win=10+5*st+grow(l)+(big?80:(kind==='boss'?25:0)); if (R()<p.dbl) win*=2; inc+=win
    if (l===2||l===5||l===9||l===14||(l>14&&l<=75&&l%6===0)) inc+=20; if (l===80) inc+=300   // recipes, one by one
    if (l%p.day===0){ if (R()<p.daily){ inc+=DAILY[streak%7]*(R()<p.ddbl?2:1); streak++ } else streak=0 }
    g+=inc; earn+=inc; allow=Math.min(300, allow+inc*p.boosts*(Math.min(...up)>=10?1.5:1))
    for (let k=0;k<300;k++){ let b=null; for (let q=0;q<6;q++) for (let s=0;s<7;s++){ const r=parts[q][s]; if (r<maxT(q)){ const c=pcost(q,r); if (sh[q]>=c&&(!b||c<b.c)) b={q,s,c} } } if (!b) break; sh[b.q]-=b.c; shS+=b.c; parts[b.q][b.s]=next(b.q,parts[b.q][b.s]) }
    if (NEW) for (let q=0;q<6;q++) while (parts[q].every(x=>x===maxT(q)) && sh[q]>=starCost(star[q])){ sh[q]-=starCost(star[q]); shS+=starCost(star[q]); star[q]++ }
    // gold: the cheapest upgrade first; in the new shop a third of what is left goes into shards for the set in progress
    let bought=supplied; for (;;){ let i=up.indexOf(Math.min(...up)); const max=!NEW&&up[i]>=10; if (max||g<upCost(up[i])) break; const c=upCost(up[i]); g-=c; spent[up[i]<10?'up':'master']+=c; up[i]++; bought=true }
    if (NEW && Math.min(...up)>=6){ const q=[0,1,2,3].filter(q=>q*24+1<=l&&!parts[q].every(x=>x===3))[0] ?? (l>=97&&!parts[4].every(x=>x===4)?4:(l>=193&&!parts[5].every(x=>x===5)?5:-1)); if (q>=0 && g>=SHARD[q] && R()<.2){ g-=SHARD[q]; spent.shard+=SHARD[q]; sh[q]+=10; bought=true } }
    wait=bought?0:wait+1; maxWait=Math.max(maxWait,Math.min(...up)>=10&&!NEW?0:wait)
    if (!o.upDone && Math.min(...up)>=10) o.upDone=l; if (!o.setsDone && parts.every((x,q)=>x.every(v=>v===maxT(q)))) o.setsDone=l
    if (MARK.includes(l)) o.at[l]={earn,g,shE,shHold:sh.reduce((a,b)=>a+b),up:up.reduce((a,b)=>a+b),stars:star.reduce((a,b)=>a+b)} }
  return Object.assign(o,{spent,maxWait}) }
const avg=a=>{ a=a.filter(x=>x!==undefined); return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null }, out={}
for (const n in P){ const rs=[...Array(20)].map(()=>run(P[n])), r=out[n]={perFloor:avg(rs.map(x=>x.at[96].earn))/96, perDay:avg(rs.map(x=>x.at[96].earn))/96*P[n].day, upDone:avg(rs.map(x=>x.upDone)), setsDone:avg(rs.map(x=>x.setsDone)), maxWait:avg(rs.map(x=>x.maxWait)), spent:Object.fromEntries(['up','master','boost','shard'].map(k=>[k,avg(rs.map(x=>x.spent[k]))])), at:Object.fromEntries(MARK.map(m=>[m,Object.fromEntries(Object.keys(rs[0].at[m]).map(k=>[k,avg(rs.map(x=>x.at[m][k]))]))])) }
  console.log(`${MODE} ${n}: 每层 ${r.perFloor.toFixed(0)} 金币、每天 ${r.perDay.toFixed(0)}；三项升满 10 级在第 ${r.upDone} 层（约第 ${Math.round(r.upDone/P[n].day)} 天）；6 套全满在第 ${r.setsDone??'700 以后'} 层；最长 ${r.maxWait} 层买不起任何东西`)
  console.log('  花在：'+JSON.stringify(r.spent)+'\n  '+MARK.map(m=>`${m}层 赚${r.at[m].earn} 剩${r.at[m].g} 碎片剩${r.at[m].shHold} 升级${r.at[m].up} 星${r.at[m].stars}`).join('\n  ')) }
require('fs').writeFileSync(require('path').join(__dirname,'..','docs',`经济系统-${NEW?'改后':'改前'}.json`),JSON.stringify(out))
