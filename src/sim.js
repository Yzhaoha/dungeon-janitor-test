// ===== SIM START =====
// v0.8 — Potion Brawl: sort potions; every bottle you complete is drunk by the hero and becomes a move
// (attack / shield / heal / stun / poison) against the monster, which strikes back every few pours.
// Pure logic (node can run it): level generator (always solvable), move rules, solver for hints.
var DJ = (function(){
'use strict';
var CAP = 4, MAXC = 12;
function rnd(s){ return function(){ s|=0; s=s+0x6D2B79F5|0; var t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
// A floor is several rooms in a row: 3 on a normal floor, 5 on a boss floor (every 6th), 7 on a great-boss floor (every 24th).
// Only the last room of a boss floor holds the boss; the hero's health carries from room to room.
function kindOf(l){ return l%24===0 ? 'big' : (l%6===0 ? 'boss' : 'n'); }
function stagesOf(l){ return {n:3, boss:5, big:7}[kindOf(l)]; }
// who waits in a room: t is the room type from the floor map ('f' fight, 'e' elite, 'B' the floor's boss room:
// a mini boss on a normal floor, the boss or the great boss on boss floors)
function roleOf(l,s,t){ return t==='B' ? (kindOf(l)==='n' ? 'mini' : kindOf(l)) : (t==='e' ? 'mini' : 'min'); }
function isKing(l){ return kindOf(l)!=='n'; }
function colorsFor(l,s,t){
  if (l===1) return s===0 ? 2 : 3;
  var steps=[[1,3],[2,4],[3,5],[6,6],[11,7],[17,8],[27,9],[41,10],[61,11]], c=3, r=roleOf(l,s||0,t);
  steps.forEach(function(q){ if (l>=q[0]) c=q[1]; });
  if (r==='boss') c+=1; else if (r==='big') c+=2; else if (t==='B' && l>=3) c+=1; else if (kindOf(l)!=='n') c-=2;   // the rooms before a boss are quick ones
  return Math.max(3, Math.min(MAXC, c));
}
// mystery layers: only the top of each bottle is known until it is uncovered
function hiddenFor(l,s,t){ return l>=10 && roleOf(l,s||0,t)==='min' && (l+(s||0))%3===2; }
// The floor map is a small grid of rooms joined by doors, like a dungeon crawler's minimap. A winding main corridor of
// stagesOf(l) rooms runs from the entrance to the boss room (no shortcuts); side rooms hang off it: an elite, or a plain
// fight guarding a chest or a resting place. Rooms: {x,y,t,links,main}.
function mapOf(l){
  var n=stagesOf(l), W= n<=3 ? 3 : (n<=5 ? 4 : 5), H= l===1 ? 1 : (n<=3 ? 2 : 3), r, rooms, grid, path, at;
  var D=[[1,0],[0,1],[0,-1],[-1,0]], free=function(x,y){ return x>=0 && y>=0 && x<W && y<H && grid[y*W+x]==null; };
  for (var tries=0; tries<200; tries++){ r=rnd(l*4513+tries*7717+99); grid=[]; path=[];
    var walk=function(x,y){ grid[y*W+x]=path.length; path.push([x,y]);
      if (path.length===n){ if (x===W-1) return true; }
      else { var ds=D.slice(0,3).sort(function(){ return r()-0.5; }); if (r()<0.75){ ds.sort(function(p,q){ return q[0]-p[0]; }); }
        for (var i=0;i<ds.length;i++) if (free(x+ds[i][0],y+ds[i][1]) && walk(x+ds[i][0],y+ds[i][1])) return true; }
      path.pop(); grid[y*W+x]=null; return false; };
    if (walk(0, Math.floor(r()*H))) break; }
  rooms=path.map(function(p,i){ return {x:p[0], y:p[1], t:i===n-1?'B':'f', main:i, links:[]}; });
  for (at=0; at<n-1; at++){ rooms[at].links.push(at+1); rooms[at+1].links.push(at); }
  var add=function(from,x,y,t){ var id=rooms.length; grid[y*W+x]=id; rooms.push({x:x, y:y, t:t, main:-1, links:[from]}); rooms[from].links.push(id); return id; };
  var spots=function(id){ return D.map(function(d){ return [rooms[id].x+d[0], rooms[id].y+d[1]]; }).filter(function(q){ return free(q[0],q[1]); }); };
  for (var k=0, sides= l===1 ? 0 : (n<=3 ? 1 : (n<=5 ? 2 : 3)); k<sides; k++){
    var cand=[]; for (at=0; at<n-1; at++) if (spots(at).length) cand.push(at);
    if (!cand.length) break; var from=cand[Math.floor(r()*cand.length)], sp=spots(from), q=sp[Math.floor(r()*sp.length)];
    if (r()<0.5) add(from,q[0],q[1],'e');
    else { var g=add(from,q[0],q[1],'f'), sp2=spots(g); if (sp2.length){ var q2=sp2[Math.floor(r()*sp2.length)]; add(g,q2[0],q2[1], r()<0.5?'c':'r'); } else rooms[g].t='e'; } }
  return {w:W, h:H, n:n, rooms:rooms};
}

function top(b){ return b[b.length-1]; }
function uniform(b){ for (var i=1;i<b.length;i++) if (b[i]!==b[0]) return false; return true; }
function done(b){ return b.length===0 || (b.length===CAP && uniform(b)); }
function solved(B){ for (var i=0;i<B.length;i++) if (!done(B[i])) return false; return true; }
function canPour(B,i,j){ var a=B[i], b=B[j]; return i!==j && a.length>0 && b.length<CAP && (b.length===0 || top(b)===top(a)); }
function run(b){ var n=1; for (var i=b.length-2;i>=0 && b[i]===top(b);i--) n++; return n; }
function pourN(B,i,j){ return Math.min(run(B[i]), CAP-B[j].length); }
function pour(B,i,j){ var n=pourN(B,i,j), c=top(B[i]); for (var k=0;k<n;k++){ B[i].pop(); B[j].push(c); } return n; }
// moves worth trying (skips the pointless ones)
function moves(B){
  var out=[], emptySeen;
  for (var i=0;i<B.length;i++){ var a=B[i]; if (!a.length || (a.length===CAP && uniform(a))) continue; emptySeen=false;
    for (var j=0;j<B.length;j++){ if (!canPour(B,i,j)) continue;
      if (B[j].length===0){ if (emptySeen || uniform(a)) continue; emptySeen=true; out.push([i,j,1]); }
      else { if (pourN(B,i,j)<run(a) && uniform(a)) continue; out.push([i,j,0]); } } }
  out.sort(function(x,y){ return x[2]-y[2]; });
  return out;
}
function key(B){ return B.map(function(b){ return b.join(','); }).sort().join('|'); }
// depth-first search with a node budget; returns a list of [from,to] or null
function solve(B0, budget){
  var B=B0.map(function(b){ return b.slice(); }), seen={}, path=[], nodes=0, lim=budget||60000;
  function dfs(){
    if (solved(B)) return true;
    if (++nodes>lim) return false;
    var k=key(B); if (seen[k]) return false; seen[k]=1;
    var ms=moves(B);
    for (var m=0;m<ms.length;m++){ var i=ms[m][0], j=ms[m][1], n=pour(B,i,j); path.push([i,j]);
      if (dfs()) return true;
      path.pop(); var c=top(B[j]); for (var q=0;q<n;q++){ B[j].pop(); B[i].push(c); }
      if (nodes>lim) return false; }
    return false;
  }
  return dfs() ? path : null;
}
// how often a careless player (random sensible pours) fails to finish this layout: 0 = can't go wrong, 1 = a real trap
function trapRate(B0, steps, r){
  var fails=0, N=16;
  for (var t=0;t<N;t++){ var B=B0.map(function(b){ return b.slice(); }), ok=false;
    for (var m=0;m<steps*3+10;m++){ if (solved(B)){ ok=true; break; } var ms=moves(B); if (!ms.length) break; var mv=ms[Math.floor(r()*ms.length)]; pour(B,mv[0],mv[1]); }
    if (!ok) fails++; }
  return fails/N;
}
// Several shuffles are tried and the trickier ones are kept: early floors take a middling one, later floors the nastiest.
function gen(level, stage, lane, type){
  stage=stage||0; lane=lane||0; var nc=colorsFor(level,stage,type), cands=[], want= level<3 ? 1 : 7;
  for (var att=0; att<90 && cands.length<want; att++){
    var r=rnd(level*7919+stage*15485863+lane*31337+att*104729+17), units=[], i, c;
    for (c=0;c<nc;c++) for (i=0;i<CAP;i++) units.push(c);
    for (i=units.length-1;i>0;i--){ var j=Math.floor(r()*(i+1)), t=units[i]; units[i]=units[j]; units[j]=t; }
    var B=[]; for (c=0;c<nc;c++) B.push(units.slice(c*CAP,(c+1)*CAP));
    B.push([]); B.push([]);
    if (B.some(function(b){ return b.length && uniform(b); })) continue;        // nothing pre-sorted
    var sol=solve(B, 40000); if (!sol) continue;
    if (level>1 && sol.length<nc*2) continue;                                   // too easy, reshuffle
    cands.push({B:B, steps:sol.length, trap: want>1 ? trapRate(B, sol.length, r) : 0});
  }
  if (!cands.length) return null;
  cands.sort(function(x,y){ return (x.trap-y.trap) || (x.steps-y.steps); });
  var pick=cands[Math.min(cands.length-1, Math.floor((cands.length-1)*Math.min(1, 0.35+level/30)+0.5))];
  var L={level:level, stage:stage, stages:stagesOf(level), kind:kindOf(level), role:roleOf(level,stage,type), final:type==='B', colors:nc, hidden:hiddenFor(level,stage,type), bottles:pick.B, steps:pick.steps, trap:pick.trap};
  L.king=L.role==='boss'||L.role==='big'; L.elite=L.role==='mini';
  L.fight=fight(L); L.fight.mHp=L.fight.mMax; return L;
}
// ---------- fight ----------
// what a full bottle of each colour does (same order as the palette in game.js)
// ordered so that from 4 colours on there are always at least two attack potions (a fight is never one hit long)
var ROLE=['atk','shd','heal','atk','stun','psn','atk','shd','atk','heal','stun','psn'];
// The monster's hit is sized so that a whole floor, played along the solver's line with no upgrades, costs less than the hero's
// 100 health: each room gets a share of that budget (the boss room the biggest one).
function fight(L){
  var na=0, i; for (i=0;i<L.colors;i++) if (ROLE[i]==='atk'||ROLE[i]==='psn') na++;
  var ATK=25, interval=L.level<4?6:5, hits=Math.ceil(L.steps*1.4/interval)+1;
  var w= L.kind==='n' ? (L.final? 0.85 : 0.55) : (L.kind==='boss' ? (L.role==='boss'?1.05:0.3) : (L.role==='big'?1.1:0.22));
  if (L.elite && !L.final) w*=1.4;
  // endless mode keeps growing for a while (floor 97 on, for players in better gear), then levels off at floor 240
  var e=Math.max(0, Math.min(1, (L.level-96)/144)); var x=Math.max(0,(L.level-240)/400); w*=(1+1.6*e)*(1+0.7*x);
  var hpK=1.3*Math.min(2,1+0.01*(L.level-1))*(L.role==='big'?1.3:(L.role==='boss'?1.1:(L.role==='mini'?1.15:1)))*(1+1.2*e)*(1+x);
  return {atk:ATK, heroMax:100, hHp:100, shield:0, heal:35, stun:4, psn:3, poison:0, def:0, crit:0, par:L.steps, moves:0, strikes:0, heavy:L.role!=='min',
    mMax:Math.max(20, Math.round(ATK*na*hpK/5)*5), mHp:0, interval:interval, cd:interval, mDmg:Math.max(4, Math.ceil(100*w/hits))};
}
// Fewer pours = harder hits: every room starts at x1.5 power and slides to normal by the time the solver's own
// number of pours is used up.
function power(F){ return Math.max(1, Math.min(1.5, 1.5-0.5*F.moves/F.par)); }
// bosses, mini bosses and elites wind up a heavy blow on every third strike (a shield still stops it)
function isHeavy(F, n){ return !!F.heavy && n%3===0; }
function nextHeavy(F){ return isHeavy(F, (F.strikes||0)+1); }
// a completed bottle of colour c is drunk
function drink(F, c){
  var r=ROLE[c], ev={role:r, c:c};
  if (r==='atk'){ ev.v=Math.round(F.atk*power(F)); if (F.crit>0 && Math.random()<F.crit){ ev.v*=2; ev.crit=true; } if (F.firstX && !F.struck){ ev.v=Math.round(ev.v*F.firstX); ev.first=true; } F.struck=true; F.mHp-=ev.v; if (F.atkHeal){ ev.sh=Math.max(0,Math.min(F.atkHeal, F.heroMax-F.hHp)); F.hHp+=ev.sh; } } else if (r==='psn'){ F.poison+=F.psn; } else if (r==='shd'){ F.shield++; }
  else if (r==='heal'){ ev.v=Math.min(F.heal, F.heroMax-F.hHp); F.hHp+=ev.v;
    // healing gained from gear and upgrades is never wasted: what does not fit turns into a ward that soaks up hits
    var w=Math.min(Math.round((F.heal-ev.v)*Math.max(0,F.heal-35)/F.heal), Math.round(F.heroMax*0.6)-(F.ward||0)); if (w>0){ F.ward=(F.ward||0)+w; ev.ward=w; } } else if (r==='stun'){ F.cd+=F.stun; }
  if (r==='psn' && F.skullHeal){ ev.sh=Math.min(F.skullHeal, F.heroMax-F.hHp); F.hHp+=ev.sh; }
  // potion mixing: a second bottle sealed within 3 pours of the last one blends with it into a combo (both are used up)
  var P=F.pours||0, ls=F.lastSeal;
  if (ls && P-ls.at<=3){ ev.combo=mix(F, ls.r, r); if (F.mixTwice){ var c2=mix(F, ls.r, r); ['dmg','heal','cd','psn','shd'].forEach(function(k){ if (c2[k]) ev.combo[k]=(ev.combo[k]||0)+c2[k]; }); ev.combo.twice=true; } F.lastSeal=null; } else F.lastSeal={r:r, at:P};
  return ev;
}
var MIX={'atk+atk':{dmg:0.8}, 'atk+stun':{dmg:0.3, cd:2}, 'atk+psn':{psnX:1}, 'atk+shd':{dmg:0.5}, 'atk+heal':{dmg:0.3, leech:1},
  'heal+shd':{heal:20}, 'heal+heal':{healK:0.6}, 'shd+shd':{shd:1}, 'stun+stun':{cd:3}, 'psn+psn':{psn:2},
  'shd+stun':{cd:2}, 'psn+shd':{psn:1}, 'heal+stun':{heal:15, cd:1}, 'heal+psn':{heal:10, psn:1}, 'psn+stun':{psn:1, cd:1}};
function mixKey(a,b){ return [a,b].sort().join('+'); }
function mix(F, a, b){
  var id=mixKey(a,b), m=MIX[id], o={id:id}, mul=F.comboMul||1;
  if (m.dmg){ o.dmg=Math.round(F.atk*m.dmg*power(F)*mul); F.mHp-=o.dmg; }
  if (m.leech) o.heal=o.dmg;
  if (m.heal) o.heal=Math.round(m.heal*mul);
  if (m.healK) o.heal=Math.round(F.heal*m.healK*mul);
  if (o.heal){ o.heal=Math.min(o.heal, F.heroMax-F.hHp); F.hHp+=o.heal; }
  if (m.cd){ o.cd=m.cd; F.cd+=m.cd; }
  if (m.psn){ o.psn=Math.round(F.psn*m.psn*mul); F.poison+=o.psn; }
  if (m.psnX){ o.psn=Math.round(F.poison*mul); F.poison+=o.psn; }
  if (m.shd){ o.shd=m.shd; F.shield+=m.shd; }
  return o;
}
// after every pour: poison ticks, the countdown drops, the monster may strike
function monsterTurn(F){
  var ev={}; F.moves++; F.pours=(F.pours||0)+1;
  if (F.mHp<=0) return ev;
  if (F.poison>0){ ev.psn=Math.round(F.poison*(1+(F.psnMul||0))); F.mHp-=ev.psn; if (F.mHp<=0) return ev; }
  // sword wind: attack and double-hit chance beyond the bare hero (25, 0) also cut the monster a little on every pour
  F.qi=(F.qi||0)+Math.max(0,F.atk-25)*0.1+(F.crit||0)*F.atk*0.14; if (F.qi>=4){ ev.qi=Math.floor(F.qi); F.qi-=ev.qi; F.mHp-=ev.qi; if (F.mHp<=0) return ev; }
  F.cd--; if (F.cd<=0){ F.cd=F.interval; F.strikes=(F.strikes||0)+1; ev.heavy=isHeavy(F, F.strikes);
    if (F.shield>0){ F.shield--; ev.blocked=true; } else { ev.hit=Math.max(1,Math.round((ev.heavy? 1.8*(F.heavyMul||1) : 1)*F.mDmg)-(F.def||0)); if (F.ward>0){ ev.ward=Math.min(F.ward,ev.hit); F.ward-=ev.ward; ev.hit-=ev.ward; } F.hHp-=ev.hit;
      if (F.hHp<=0 && F.guard>0){ F.guard--; F.hHp=1; ev.saved=true; } } }
  return ev;
}
// monster down before the bottles are sorted: the healing colours still on the table are drunk on the way out
function leftover(F,B){ var n=0; B.forEach(function(b){ if (done(b)) return; b.forEach(function(c){ if (ROLE[c]==='heal') n++; }); }); return Math.max(0,Math.min(F.heroMax-F.hHp, Math.round(F.heal*0.8*n/CAP))); }
function hint(B){ var s=solve(B, 40000); return s && s.length ? s[0] : null; }
function stuck(B){ if (solved(B)) return false; for (var i=0;i<B.length;i++) for (var j=0;j<B.length;j++) if (canPour(B,i,j)) return false; return true; }
return {ROLE:ROLE, MIX:MIX, mixKey:mixKey, power:power, nextHeavy:nextHeavy, drink:drink, monsterTurn:monsterTurn, CAP:CAP, MAXC:MAXC, gen:gen, solve:solve, hint:hint, solved:solved, done:done, canPour:canPour, pourN:pourN, pour:pour, top:top, run:run, uniform:uniform, stuck:stuck,
  colorsFor:colorsFor, isKing:isKing, hiddenFor:hiddenFor, kindOf:kindOf, stagesOf:stagesOf, roleOf:roleOf, mapOf:mapOf, leftover:leftover};
})();
if (typeof module!=='undefined') module.exports=DJ;
// ===== SIM END =====
