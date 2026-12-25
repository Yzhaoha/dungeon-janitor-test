// Set collection pace: node tools/pace.js (shards per room as in afterKill, costs as SCOST in moon.html)
// Shard pacing: main path plus half the side rooms, drops as in afterKill, boss cards as shards.
const DJ=require('../src/sim.js');
const chOf=n=>Math.floor((n-1)/24)%4, COST=[20,40,90,200], HCOST={4:120,5:240}, BACK=[10,20,45,100,60,120];
const maxT=q=>q<4?3:q, next=(q,r)=>q<4?r+1:q, cost=(q,r)=>q<4?COST[r+1]:HCOST[q];
function run(seed){ const rnd=Math.random, sh=[0,0,0,0,0,0], parts=sh.map(()=>Array(7).fill(-1)), ev={}, mark=(k,l)=>{ if(!(k in ev)) ev[k]=l; };
  const set4=l=>(l>96||rnd()>=0.8)?Math.floor(rnd()*4):chOf(l);
  for (let l=1;l<=1200;l++){ const M=DJ.mapOf(l), kind=DJ.kindOf(l), big=kind==='big';
    const bossSet=()=>l>=193&&big?(rnd()<0.75?5:4):(l>=97&&rnd()<0.5?4:chOf(l));
    M.rooms.forEach(r=>{ if (r.t==='r'||r.t==='c') return; if (r.main<0 && rnd()<0.5) return;
      const fin=r.t==='B', king=fin && kind!=='n', elite=r.t==='e';
      const n=Math.max(1,(king?(big?22:12):(fin?6:(elite?5:2)))+Math.floor(rnd()*3)-1);
      const q=king?bossSet():(l>=193&&big&&rnd()<0.4?5:(l>=97&&(elite||fin)&&rnd()<0.25?4:set4(l))); sh[q]+=(l>96&&q<4)?2*n:n;
      if (king){ // boss card (rollDrop in moon.html): by chance a part of the boss's set, any slot; else shards
        const pr=Math.min(1,l/96), x=rnd(), q2=bossSet(), p=l===6?1:(big?0.7+0.2*pr:0.4+0.45*pr);
        if (rnd()>=p){ sh[q2]+=(big?24:10)+3; return; }
        const rr=q2>=4?q2:(big?((l>=72&&x<(l>=96?0.6:0.3))?3:(x<0.8?2:1)):(x<0.15+0.5*pr?1:0));
        const lk=[0,1,2,3,4,5,6].filter(i=>parts[q2][i]<0), w=[0,1,2,3,4,5,6].map(i=>lk.length===1&&i===lk[0]?0.7:1); let z=rnd()*w.reduce((a,b)=>a+b), s=0; while (s<6 && (z-=w[s])>=0) s++;
        if (parts[q2][s]<rr) parts[q2][s]=rr; else sh[q2]+=BACK[rr]; } });
    // spend greedily: cheapest next step in any set
    for (let g=0;g<200;g++){ let b=null; for (let q=0;q<6;q++) for (let s=0;s<7;s++){ const r=parts[q][s]; if (r<maxT(q)){ const c=cost(q,r); if (sh[q]>=c && (!b||c<b.c)) b={q,s,c}; } } if(!b) break; sh[b.q]-=b.c; parts[b.q][b.s]=next(b.q,parts[b.q][b.s]); }
    parts.forEach((p,q)=>{ const n=p.filter(x=>x>=0).length; if (q<4 && n>=1) mark('first part',l); if (q<4 && n>=2) mark('2 parts of a set',l); if (n>=7) mark(['crypt','frost','lava','demon','DRAGON','BLOOD'][q]+' complete',l); if (q<4 && p.every(x=>x===3)) mark('a set all purple',l); });
    if (parts.slice(0,4).every(p=>p.every(x=>x===3))) mark('all 4 purple',l);
  } return ev; }
const runs=[...Array(30)].map(run), keys=Object.keys(runs[0]);
for (const k of keys){ const v=runs.map(e=>e[k]).filter(x=>x).sort((a,b)=>a-b); const m=v[Math.floor(v.length/2)]; console.log(k.padEnd(20),'floor ~'+m, ' ≈', Math.round(m*4/60*10)/10+'h at 4 min/floor'); }
