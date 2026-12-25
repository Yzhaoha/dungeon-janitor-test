// Set collection pace: node tools/pace.js (shards per room as in afterKill, costs as SCOST in moon.html)
// Shard pacing: main path plus half the side rooms, drops as in afterKill, boss cards as shards.
const DJ=require('../src/sim.js');
const chOf=n=>Math.floor((n-1)/24)%4, COST=[20,40,90,200];
function run(seed){ let rnd=Math.random; const sh=[0,0,0,0]; const parts=[[],[],[],[]].map(()=>Array(7).fill(-1));
  const ev={}; const mark=(k,l)=>{ if(!(k in ev)) ev[k]=l; };
  for (let l=1;l<=600;l++){ const M=DJ.mapOf(l), kind=DJ.kindOf(l);
    M.rooms.forEach((r,i)=>{ if (r.t==='r'||r.t==='c') return; if (r.main<0 && rnd()<0.5) return;
      const king=r.t==='B' && kind!=='n', fin=r.t==='B', elite=r.t==='e';
      let n=Math.max(1,(king?(kind==='big'?22:12):(fin?6:(elite?5:2)))+Math.floor(rnd()*3)-1);
      const q=king?chOf(l):((l>96||rnd()>=0.8)?Math.floor(rnd()*4):chOf(l)); sh[q]+=n;
      if (king){ // boss card (rollDrop in moon.html): by chance a part of the chapter's set, any slot; else shards of it
        const pr=Math.min(1,l/96), x=rnd(), q2=chOf(l), big=kind==='big', p=l===6?1:(big?0.7+0.2*pr:0.4+0.45*pr);
        if (rnd()>=p){ sh[q2]+=(big?24:10)+3; return; }
        const rr=big?((l>=72&&x<(l>=96?0.6:0.3))?3:(x<0.8?2:1)):(x<0.15+0.5*pr?1:0), lk=[0,1,2,3,4,5,6].filter(i=>parts[q2][i]<0), w=[0,1,2,3,4,5,6].map(i=>lk.length===1&&i===lk[0]?0.7:1); let z=rnd()*w.reduce((a,b)=>a+b), s=0; while (s<6 && (z-=w[s])>=0) s++;
        if (parts[q2][s]<rr) parts[q2][s]=rr; else sh[q2]+=[10,20,45,100][rr]; } });
    // spend greedily: cheapest next step in any set
    for (let guard=0;guard<200;guard++){ let best=null; for (let q=0;q<4;q++) for (let s=0;s<7;s++){ const r=parts[q][s]; if (r<3){ const c=COST[r+1]; if (sh[q]>=c && (!best||c<best.c)) best={q,s,c}; } } if(!best) break; sh[best.q]-=best.c; parts[best.q][best.s]++; }
    for (let q=0;q<4;q++){ const owned=parts[q].filter(x=>x>=0).length; if (owned>=1) mark('first part',l); if(owned>=2) mark('2 parts of a set',l); if (owned>=7) mark('7 parts set'+q,l); if (parts[q].every(x=>x===3)) mark('full purple set'+q,l); }
    if (parts.every(p=>p.every(x=>x===3))) { mark('all 4 purple',l); break; }
  } return ev; }
const runs=[...Array(30)].map(run), keys=Object.keys(runs[0]);
for (const k of keys){ const v=runs.map(e=>e[k]).filter(x=>x).sort((a,b)=>a-b); const m=v[Math.floor(v.length/2)]; console.log(k.padEnd(20),'floor ~'+m, ' ≈', Math.round(m*4/60*10)/10+'h at 4 min/floor'); }
