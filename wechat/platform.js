// WeChat services the game uses: rewarded video ads and sharing.
const {rewardedAdUnitId}=require('./adconfig')
const SHARE={title:'倒药水打怪，你能救出公主吗？',imageUrl:'share.jpg'}

let video=null
function rewardedVideo(){
  if(!video&&rewardedAdUnitId&&wx.createRewardedVideoAd)video=wx.createRewardedVideoAd({adUnitId:rewardedAdUnitId})
  return video
}
// Show one rewarded video; done(true) only when the player watched it to the end.
function rewarded(onStart,done){
  const ad=rewardedVideo()
  if(!ad){done(false,'none');return}
  let settled=false
  const finish=(ok,why)=>{if(settled)return;settled=true;ad.offClose(close);ad.offError(error);done(ok,why)}
  const close=res=>finish(!res||res.isEnded!==false,'closed')
  const error=()=>finish(false,'error')
  ad.onClose(close);ad.onError(error)
  ad.show().then(onStart,()=>ad.load().then(()=>ad.show()).then(onStart)).catch(error)
}
function shareMenu(){
  try{
    wx.showShareMenu({withShareTicket:false,menus:['shareAppMessage','shareTimeline']})
    wx.onShareAppMessage(()=>SHARE)
    if(wx.onShareTimeline)wx.onShareTimeline(()=>({title:SHARE.title,imageUrl:SHARE.imageUrl}))
  }catch(e){console.warn('Potion Knight share menu',e)}
}
module.exports={rewarded,shareMenu,hasRewarded:()=>!!rewardedVideo()}
