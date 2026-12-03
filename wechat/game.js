const runtime=require('./runtime')
const packages=[...new Set(Object.values(require('./assetpaths')).map(path=>path.split('/')[0]))].sort((a,b)=>a.slice(3)-b.slice(3))
// Start play once the first art package is in; the rest follow one by one in the background.
async function boot(){
  runtime.show()
  try{
    await runtime.ensure(packages[0])
    require('./original')
  }catch(error){
    console.error('Potion Knight startup',error)
    wx.showModal({title:'资源加载失败',content:'请检查网络后重新进入游戏。',showCancel:false})
    return
  }
  for(const name of packages.slice(1)){
    try{await runtime.ensure(name)}catch(error){console.warn('Potion Knight subpackage',name,error)}
  }
}
boot()
