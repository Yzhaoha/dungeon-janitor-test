// Check wechat/platform.js reward logic against a fake WeChat ad object.
// usage (repo root): node tools/wechat/smoke/ad_check.js wechat
const Module=require('module'),path=require('path'),dir=path.resolve(process.argv[2]||'wechat')
const run=(mode)=>new Promise(res=>{
  for(const k of Object.keys(require.cache))delete require.cache[k]
  const ls={close:[],error:[]}
  global.wx={createRewardedVideoAd:()=>({onClose:f=>ls.close.push(f),offClose:f=>ls.close=ls.close.filter(x=>x!==f),onError:f=>ls.error.push(f),offError:f=>ls.error=ls.error.filter(x=>x!==f),
    load:()=>Promise.resolve(),show:()=>{ if(mode==='fail')return Promise.reject('x'); setTimeout(()=>{ if(mode==='error')ls.error.forEach(f=>f({errCode:1004})); else ls.close.forEach(f=>f(mode==='legacy'?undefined:{isEnded:mode==='full'})) },5); return Promise.resolve()}}),
    showShareMenu(){},onShareAppMessage(){},onShareTimeline(){}}
  require.cache[path.join(dir,'adconfig.js')]={id:'x',filename:'x',loaded:true,exports:{rewardedAdUnitId:'adunit-test'}}
  const p=require(path.join(dir,'platform.js'))
  let started=false; p.rewarded(()=>started=true,(ok,why)=>res(mode+': ok='+ok+' why='+why+' started='+started))
})
;(async()=>{
  const want={full:'ok=true',skip:'ok=false',legacy:'ok=true',error:'ok=false',fail:'ok=false'};let bad=0
  for(const m of Object.keys(want)){const r=await run(m);const good=r.includes(want[m]);bad+=!good;console.log(good?'ok  ':'FAIL',r)}
  process.exit(bad?1:0)
})()
