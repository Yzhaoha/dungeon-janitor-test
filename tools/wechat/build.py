"""Build the WeChat candidate from the approved game source, without a WebView."""
from pathlib import Path
import base64,json,re,shutil
root=Path(__file__).resolve().parents[2]
out=root/'wechat'
s=(root/'ui-test/moon.html').read_text()
body=s.split('<body>',1)[1].split('<script id="gamesrc"',1)[0]
(out/'nodes.js').write_text('module.exports='+json.dumps('<html><head></head><body>'+body+'</body></html>'))
s=s.split('<script id="gamesrc" type="text/plain">',1)[1].split('</script>',1)[0]
images=json.loads(re.search(r'var moonImages=(.*?);\n',s)[1])
m={}
for name,data in images.items():
 p='materials/'+name+'.webp'
 (out/p).parent.mkdir(exist_ok=True)
 (out/p).write_bytes(base64.b64decode(data.split(',')[1]));m[name]=p
s=re.sub(r'var moonImages=.*?;\n','var moonImages='+json.dumps(m)+';\n',s,count=1)
# Subpackages in download order: art1 holds what the first floors draw (started before play),
# art2 the chapter monsters and bosses the game loads later, then each large backdrop and the
# ending film alone. The rest download in the background; runtime.load waits for any not yet in.
lazy=set(re.findall(r'(\w+):\{h:',re.search(r'var NHI=\{.*?\};',s)[0]))|{'necro','bonedragon','frostgiant','icedragon','demon','demonking','demonking-aura'}
big=['chapter-wall-study.png','final-seal-hall.png','four-chambers.png','crystal-key-ending.mp4']
def pack_of(p):
 if p.name in big:return 'art'+str(3+big.index(p.name))
 return 'art2' if re.sub('-attack$','',p.stem) in lazy else 'art1'
for old in out.glob('art[0-9]*'):shutil.rmtree(old)
paths={}
for p in sorted((root/'img').glob('*')):
 folder=pack_of(p);(out/folder).mkdir(exist_ok=True)
 shutil.copyfile(p,out/folder/p.name);paths[p.name]=folder+'/'+p.name
packs=sorted(set(paths[n].split('/')[0] for n in paths),key=lambda n:int(n[3:]))
shutil.copytree(root/'ui-test/ui',out/'ui',dirs_exist_ok=True)
(out/'assetpaths.js').write_text('module.exports='+json.dumps(paths))
(out/'game.json').write_text(json.dumps({'deviceOrientation':'landscape','subpackages':[{'name':n,'root':n+'/'} for n in packs]},indent=2))
s=s[:s.index('function mountFloorPicker()')]+s[s.index('function boot2()'):]
s=s.replace('emoWatch();','')
a=s.index("  if (DEBUG && QS.has('ending'))");b=s.index('  requestAnimationFrame(function(n){ last=n;',a)
s=s[:a]+"  $('loading').style.display='none'; PF.loaded(); playIntro(maybeDaily);\n"+s[b:]
s=s.replace("var QS = new URLSearchParams(location.search)","var QS = new URLSearchParams('')").replace("if(localStorage.getItem('dj_debug')==='1') DEBUG=true;","")
a=s.index('function playEnding(done)');b=s.index('function playSpriteEnding',a)
s=s[:a]+"""function playEnding(done){
  if(!wx.createVideo){playSpriteEnding(done);return;}
  var modal=$('endM'), button=$('endGo'), film;
  try{film=wx.createVideo({x:0,y:0,width:env.deviceWidth,height:env.deviceHeight,src:env.asset('crystal-key-ending.mp4'),autoplay:true,controls:false,objectFit:'contain'});}
  catch(e){playSpriteEnding(done);return;}
  modal.classList.add('show'); PF.setPlaying(false);
  var closed=false;
  function clear(){if(closed)return false;closed=true;film.destroy();return true;}
  film.onError(function(){if(clear())playSpriteEnding(done);});
  film.onEnded(function(){if(!clear())return;
    $('endT2').textContent=tl('endSaved');$('endT3').textContent=tl('endSub',{n:FINAL,c:SAVE.coins});
    button.textContent=tl('endGo');button.className='btn on';
    button.onclick=function(){modal.classList.remove('show');if(done)done();};
  });
  film.play();
}
"""+s[b:]
s=s.replace("var f=$('adfake');", "cb(false);return; var f=$('adfake');") if False else s
s=s.replace("'../img/'+n+'.webp'", "env.asset(n+'.webp')")
s=re.sub(r"'\.\./img/([^']+)'",lambda m:"env.asset("+repr(m[1])+")",s)
s=re.sub(r"(\w+)\.src=env\.asset\(",r"env.load(\1,",s)
s=re.sub(r"    // test build: placeholder.*?1200\);", "    toast(tl('noAd')); done(false);",s,flags=re.S)
s=re.sub(r"^if \(!CanvasRenderingContext2D.*$", "", s, flags=re.M)
for prop,dimension in [('naturalWidth','width'),('naturalHeight','height')]:
 s=re.sub(r'\b(\w+)\.'+prop+r'(?!\s*=)',lambda m:'('+m[1]+'.'+prop+'||'+m[1]+'.'+dimension+')',s)
for package in packs:
 (out/package/'game.js').write_text('// Art-only WeChat subpackage.\n')
# Rewarded video goes through WeChat's ad (wechat/platform.js); the old no-ad toast stays the fallback.
s=s.replace("      if (self.kind==='cg') return CrazyGames.SDK.ad.requestAd('rewarded'","      if (env.platform.hasRewarded()){ Snd.mute(true); return env.platform.rewarded(function(){ Snd.mute(true); },function(ok,why){ if(!ok&&why==='error') toast(tl('noAd')); done(ok); }); }\n      if (self.kind==='cg') return CrazyGames.SDK.ad.requestAd('rewarded'",1)
assert 'env.platform.rewarded' in s
s=s.replace(" if (QS.has('level')) SAVE.level=Math.max(1,+QS.get('level')||1);","")
s=s.replace("Math.min(DJ.stagesOf(SAVE.level), +QS.get('stage')||0)", "0")
head="""const env=require('./runtime')
const {window,document,localStorage,navigator,location,innerWidth,innerHeight,Image,performance,addEventListener,requestAnimationFrame,getComputedStyle,URLSearchParams}=env
"""
(out/'original.js').write_text(head+s)
