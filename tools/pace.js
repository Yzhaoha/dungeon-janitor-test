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
      const q=(l>96||rnd()>=0.8)?Math.floor(rnd()*4):chOf(l); sh[q]+=n;
      if (king){ const q2=(l>96||rnd()>=0.8)?Math.floor(rnd()*4):chOf(l); sh[q2]+=(kind==='big'?24:10)+3; } });
    // spend greedily: cheapest next step in any set
    for (let guard=0;guard<200;guard++){ let best=null; for (let q=0;q<4;q++) for (let s=0;s<7;s++){ const r=parts[q][s]; if (r<3){ const c=COST[r+1]; if (sh[q]>=c && (!best||c<best.c)) best={q,s,c}; } } if(!best) break; sh[best.q]-=best.c; parts[best.q][best.s]++; }
    for (let q=0;q<4;q++){ const owned=parts[q].filter(x=>x>=0).length; if (owned>=1) mark('first part',l); if(owned>=2) mark('2 parts of a set',l); if (owned>=7) mark('7 parts set'+q,l); if (parts[q].every(x=>x===3)) mark('full purple set'+q,l); }
    if (parts.every(p=>p.every(x=>x===3))) { mark('all 4 purple',l); break; }
  } return ev; }
const runs=[...Array(30)].map(run), keys=Object.keys(runs[0]);
for (const k of keys){ const v=runs.map(e=>e[k]).filter(x=>x).sort((a,b)=>a-b); const m=v[Math.floor(v.length/2)]; console.log(k.padEnd(20),'floor ~'+m, ' ≈', Math.round(m*4/60*10)/10+'h at 4 min/floor'); }
