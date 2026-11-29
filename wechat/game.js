const runtime=require('./runtime')
const packages=[...new Set(Object.values(require('./assetpaths')).map(path=>path.split('/')[0]))]
async function boot(){
  runtime.show()
  try{
    for(const name of packages){
      await new Promise((success,fail)=>wx.loadSubpackage({name,success,fail}))
    }
    require('./original')
  }catch(error){
    console.error('Potion Knight startup',error)
    wx.showModal({title:'资源加载失败',content:'请重新进入游戏重试。',showCancel:false})
  }
}
boot()
