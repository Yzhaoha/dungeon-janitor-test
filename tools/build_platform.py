"""Web platform packages built from the approved game (ui-test/moon.html), game rules and art unchanged.

usage (repo root): python3 tools/build_platform.py [gamemonetize] [gamepix] [y8] [gamedistribution]      (no argument: all)
-> dist/potion-knight-<target>.zip, with at its root:
   index.html   the stage shell (scales the 844x475 game to the window, as the Pages homepage does),
                the platform SDK and the ad / pause bridge for that platform
   game.html    the game, loaded by index.html from the same package (no other site is embedded)
   img/ ui/     art the game loads by path
   audio/       sounds and music the game loads by path

The game's own platform wrapper (PF) is replaced by a small one that asks index.html for ads, so the
package holds no other platform's SDK or code. URL test switches, the debug hooks, the floor picker and
the on-screen error box are taken out. tools/build.py still packages the older src/ game; it is not used here.
"""
import json, re, shutil, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
TITLE = 'Potion Knight'
TARGETS = ['gamemonetize', 'gamepix', 'y8', 'gamedistribution']
# GameDistribution: the game's 32-character hash from developer.gamedistribution.com, shown once the game has been
# added there ("Add New Game"). Until then the package carries this placeholder and can not show real ads.
GD_GAME_ID = 'GD_GAME_ID_PLACEHOLDER'
GM_GAME_ID = '2f9116o6rambqzbsgvnrdy1p3iqhh4zh'
Y8_APP_ID, Y8_GAME_ID = '6b0c19c9b31b1fa21a824f83', '296525'
# GameMonetize has no rewarded ads. What a "watch an ad for a reward" button does there is the founder's
# call: 'off' (no reward, "no ad right now", as the game does today without ads), 'free' (give it), or
# 'interstitial' (show one interstitial; give the reward only if an ad really played).
GM_REWARD = 'free'  # founder (12-10, final): give rewards straight away, with per-floor / per-room caps (gm_rewards)


def sub(s, old, new, count=1):
    if old not in s:
        raise SystemExit('build_platform: pattern not found: ' + old[:80])
    return s.replace(old, new, count)


# ---------------------------------------------------------------- the game page
PF_GAME = r"""// ---------------- platform wrapper (web platform package) ----------------
// Ads and pausing are run by index.html (window.parent.__PKP); without it there are no ads.
var PF = (function(){
  var P=null; try{ if (window.parent!==window) P=window.parent.__PKP||null; }catch(e){}
  var why={};
  // pause (freeze the game clock and card countdown) and mute for every reason that applies: ad, focus lost
  window.__pkPause=function(r,on){ if (on) why[r]=1; else delete why[r]; var any=false; for (var k in why) any=true;
    window.__pkPaused=any; window.__ts=any?1e-6:1; if (typeof Snd!=='undefined') Snd.mute(any); };
  return {
    kind:P?P.kind:'none', playing:false, adBusy:false, locale:null,
    init:function(){ if (P) P.attach(window); return Promise.resolve(); },
    loaded:function(){ if (P&&P.loaded) P.loaded(); },
    setPlaying:function(on){ if (on!==this.playing && P && P.playing) P.playing(on); this.playing=on; },
    happy:function(){},
    midgame:function(cb){ var self=this; if (self.adBusy) return; if (!P){ cb&&cb(); return; }
      self.adBusy=true; P.interstitial(function(){ self.adBusy=false; cb&&cb(); }); },
    rewarded:function(cb){ var self=this; if (self.adBusy) return; if (!P){ toast(tl('noAd')); cb(false); return; }
      self.adBusy=true; P.reward(function(ok){ self.adBusy=false; if (!ok) toast(tl('noAd')); cb(!!ok); }); },
    saveData:function(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
    loadData:function(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  };
})();
"""


def game_page(target, html):
    html = sub(html, "<script>if (window.top === window.self) location.replace('../index.html' + location.search + location.hash);</script>\n", '')
    html = re.sub(r'<title>.*?</title>', '<title>' + TITLE + '</title>', html, count=1)
    html = re.sub(r'^/\* Poki pill.*\n.*pf-poki.*\n.*pf-poki.*\n', '', html, count=1, flags=re.M)
    html = sub(html, '<div id="adfake"></div>', '')
    html = re.sub(r'#adfake\{[^}]*\}', '', html)
    if 'pf-poki' in html:
        raise SystemExit('build_platform: Poki layout styles left in the game page')
    a = html.index('<script id="gamesrc" type="text/plain">') + len('<script id="gamesrc" type="text/plain">')
    b = html.index('</script>', a)
    s = html[a:b]
    # platform wrapper -> the package bridge
    p0 = s.index('// ---------------- platform wrapper ----------------')
    p1 = s.index('\n};\n', s.index('var PF = {', p0)) + 4
    s = s[:p0] + PF_GAME + s[p1:]
    # no URL test switches, debug hooks, floor picker or on-screen error box
    s = re.sub(r"^window\.addEventListener\('error',function\(e\)\{ if\(window\.PokiSDK\|\|window\.CrazyGames\) return;.*$\n", '', s, count=1, flags=re.M)
    s = sub(s, "var QS = new URLSearchParams(location.search), DEBUG = QS.has('debug');", "var QS = new URLSearchParams(''), DEBUG = false;")
    s = sub(s, "if(localStorage.getItem('dj_debug')==='1') DEBUG=true;", '')
    # the test-build ad placeholder text (only the replaced wrapper showed it)
    s = re.sub(r"^\s*adTest:\[.*\],?\s*\n", '', s, count=1, flags=re.M)
    if 'adTest' in s:
        raise SystemExit('build_platform: adTest still referenced in the game')
    s = re.sub(r"^  if \(DEBUG\)\{ window\.__DJ=DJ;.*$\n", '', s, count=1, flags=re.M)
    s = s[:s.index('function mountFloorPicker()')] + s[s.index('function boot2()'):]
    s = sub(s, "  try{ var q=new URLSearchParams(location.search).get('lang'); if(q&&CODES.indexOf(q)>=0) return q; }catch(e){}\n", '')
    s = re.sub(r'\bpoki\b', 'pfTop', s)
    # the card countdown also stops while the game is paused
    s = sub(s, "if ($('lootM').classList.contains('show') || cardLeft<=0) return;", "if ($('lootM').classList.contains('show') || cardLeft<=0 || window.__pkPaused) return;")
    if target == 'gamemonetize' and GM_REWARD == 'free':
        s = gm_rewards(s)
    if target == 'y8':  # English unless the player picked a language
        s = sub(s, "  var c=[pfLocale, navigator.language].concat(navigator.languages||[]);\n  for (var i=0;i<c.length;i++){ var n=(c[i]||'').slice(0,2).toLowerCase(); if(CODES.indexOf(n)>=0) return n; }\n", '')
    s = s.replace("'../img/", "'img/").replace("'../audio/", "'audio/")
    html = html[:a] + s + html[b:]
    if target == 'gamemonetize' and GM_REWARD == 'free':  # no ad marks on the reward buttons
        html = sub(html, '<button id="bAdd">🧪<i class="ad">📺</i></button>', '<button id="bAdd">🧪</button>')
        html = sub(html, '<button id="bHint">💡<i class="ad">📺</i></button>', '<button id="bHint">💡</button>')
        html = html.replace('<button class="btn ad" id="wnDbl">📺 ×2</button>', '<button class="btn" id="wnDbl">×2</button>')
        html = html.replace('<button class="btn ad" id="dailyDbl">📺 ×2</button>', '<button class="btn" id="dailyDbl">×2</button>')
        html = html.replace('<button class="btn ad" id="cardAgain"', '<button class="btn" id="cardAgain"').replace('<button class="btn ad" id="lsRevive"', '<button class="btn" id="lsRevive"')
        if '📺' in html[:html.index('<script id="gamesrc"')]:
            raise SystemExit('build_platform: ad mark left on a GameMonetize button')
    return html


def gm_rewards(s):
    """GameMonetize, founder's choice: the reward buttons give their reward with no ad, no ad wording, and caps
    so the game keeps its difficulty: revive once per floor; undo refill (5 more) once per room; hints 3 per
    room; extra bottles stay 2 per room; floor double coins, one more card and the daily double are once by design.
    A room is its floor, map cell and type, so restarting the room does not reset the caps."""
    a, b = s.index('// ===== I18N ====='), s.index('// ===== I18N END =====')
    s = s[:a] + s[a:b].replace("'📺 ", "'") + s[b:]
    s = sub(s, "function undo(){", "function pkRoom(){ return L.level+'/'+curStage+'/'+curLane+'/'+curType; }\nfunction undo(){")
    s = sub(s, "  if (undoLeft<=0){ PF.rewarded(function(ok){ if (ok){ undoLeft=5; updHud(); } }); return; }",
           "  if (undoLeft<=0){ if (window.__pkUndo===pkRoom()) return; window.__pkUndo=pkRoom(); undoLeft=5; updHud(); return; }")
    s = sub(s, "  PF.rewarded(function(ok){ if (!ok) return; flush(); var m=nextHint();",
           "  if (window.__pkHintRoom!==pkRoom()){ window.__pkHintRoom=pkRoom(); window.__pkHints=0; } if (window.__pkHints>=3) return; window.__pkHints++; updHud();\n"
           "  PF.rewarded(function(ok){ if (!ok) return; flush(); var m=nextHint();")
    s = sub(s, "$('undoN').textContent = undoLeft>0 ? undoLeft : '📺'; $('undoN').classList.toggle('ad', undoLeft<=0);",
           "$('undoN').textContent = undoLeft>0 ? undoLeft : (window.__pkUndo===pkRoom() ? 0 : '+'); "
           "$('bHint').style.opacity = window.__pkHintRoom===pkRoom() && window.__pkHints>=3 ? 0.35 : 1;")
    s = sub(s, "$('lsRevive').disabled=false; $('loseM').classList.add('show');",
           "$('lsRevive').disabled=false; $('lsRevive').style.display = window.__pkRevive===L.level ? 'none' : ''; $('loseM').classList.add('show');")
    s = sub(s, "$('lsRevive').onclick=function(){ var b=this; b.disabled=true; PF.rewarded(function(ok){ if (!ok){ b.disabled=false; return; }",
           "$('lsRevive').onclick=function(){ var b=this; if (window.__pkRevive===L.level) return; b.disabled=true; PF.rewarded(function(ok){ if (!ok){ b.disabled=false; return; } window.__pkRevive=L.level;")
    if '📺' in s.replace("var EMO={'📺':'ad',", ''):  # the emoji-to-icon map itself shows nothing
        raise SystemExit('build_platform: ad mark left in the GameMonetize game text')
    return s


# ---------------------------------------------------------------- the shell page
SHELL = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
%(head)s<style>
  html,body { margin:0; height:100%%; background:#1a1220; overflow:hidden; }
  body { display:grid; place-items:center; box-sizing:border-box;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
  main { position:relative; width:100%%; height:100%%; overflow:hidden; }
  iframe { position:absolute; left:50%%; top:50%%; width:844px; height:475px; border:0;
    transform:translate(-50%%,-50%%) scale(var(--scale)); }
</style>
</head>
<body>
<main id="stage"></main>
<script>
// Ad and pause bridge for the game in game.html (same package). The game asks for ads through
// window.__PKP; the shell pauses and mutes it while an ad runs or the page loses focus.
(function(){
  var game=null, waiting=[];
  function pause(reason,on){ if (game && game.__pkPause) game.__pkPause(reason,on); else waiting.push([reason,on]); }
  // focus: clicking into the game moves focus to its frame, which still counts as focused here
  function focusCheck(){ setTimeout(function(){ pause('focus', document.hidden || !document.hasFocus()); }, 0); }
  document.addEventListener('visibilitychange', focusCheck);
  window.addEventListener('blur', focusCheck);
  window.addEventListener('focus', focusCheck);
  var P=window.__PKP={
    kind:'%(kind)s',
    attach:function(w){ game=w; w.addEventListener('blur', focusCheck); w.addEventListener('focus', focusCheck);
      waiting.splice(0).forEach(function(a){ pause(a[0],a[1]); }); focusCheck(); },
    loaded:function(){},
    playing:function(){},
    pause:pause,
    interstitial:function(done){ done(); },
    reward:function(done){ done(false); }
  };
%(bridge)s
})();
</script>
<script>
{
  const stage = document.getElementById('stage');
  const game = document.createElement('iframe');
  game.title = '%(title)s';
  game.allow = 'autoplay; fullscreen';
  // a portrait window gets the game's own full-screen portrait layout; a landscape one keeps the 844x475 stage, scaled to fit
  function fitGame() {
    const w = stage.clientWidth, h = stage.clientHeight, tall = h > w * 1.1;
    game.style.width = tall ? w + 'px' : '844px';
    game.style.height = tall ? h + 'px' : '475px';
    stage.style.setProperty('--scale', tall ? 1 : Math.min(w / 844, h / 475));
  }
  fitGame();
  new ResizeObserver(fitGame).observe(stage);
  game.src = 'game.html';
  stage.appendChild(game);
}
</script>
</body>
</html>
"""

GM_BRIDGE = r"""  // GameMonetize: one SDK script; SDK_GAME_PAUSE pauses and mutes, SDK_GAME_START resumes. Interstitials only
  // when the player presses a button (the game asks on "Continue" after a cleared floor).
  var gmDone=null, gmShown=false, gmTimer=0;
  function gmFinish(){ clearTimeout(gmTimer); var d=gmDone, played=gmShown; gmDone=null; gmShown=false; if (d) d(played); }
  window.SDK_OPTIONS={ gameId:'%(gm_id)s', onEvent:function(a){ switch(a.name){
    case 'SDK_GAME_PAUSE': gmShown=true; clearTimeout(gmTimer); pause('ad',true); break;
    case 'SDK_GAME_START': pause('ad',false); gmFinish(); break;
    case 'SDK_READY': break; } } };
  if (!document.getElementById('gamemonetize-sdk')){
    var s=document.createElement('script'); s.id='gamemonetize-sdk'; s.src='https://api.gamemonetize.com/sdk.js'; document.head.appendChild(s);
  }
  // no ad comes (blocked or none ready): carry on after a short wait
  P.interstitial=function(done){
    if (typeof sdk==='undefined' || !sdk.showBanner){ done(false); return; }
    gmDone=done; gmTimer=setTimeout(function(){ if (!gmShown) gmFinish(); }, 2500);
    try{ sdk.showBanner(); }catch(e){ gmFinish(); }
  };
  var REWARD='%(gm_reward)s';
  P.reward=function(done){
    if (REWARD==='free') done(true);
    else if (REWARD==='interstitial') P.interstitial(function(played){ done(!!played); });
    else done(false);
  };
"""

GP_HEAD = ('<script>window.GamePixConfig={lifecycle:"manual"};</script>\n'
           '<script src="https://integration.gamepix.com/sdk/v3/gamepix.sdk.js"></script>\n')
GP_BRIDGE = r"""  // GamePix v3, manual lifecycle (as the Pogo Post GamePix build): report loading done when the game has
  // loaded, gameStart once real play begins; host pause/resume events pause the game; ads return {success}.
  var gp=window.GamePix, gpReady=false, gpStarted=false;
  if (gp) try{
    gp.events.on('pause', function(){ pause('host',true); });
    gp.events.on('resume', function(){ pause('host',false); });
  }catch(e){ gp=null; }
  P.loaded=function(){ if (!gp) return;
    try{ gp.lifecycle.loading(100); Promise.resolve(gp.lifecycle.loaded()).then(function(){ gpReady=true; }, function(){}); }catch(e){} };
  P.playing=function(on){ if (on && gpReady && !gpStarted){ gpStarted=true; try{ gp.lifecycle.gameStart(); }catch(e){} } };
  function gpAd(kind, done){
    if (!gpReady){ done(false); return; }
    pause('ad',true);
    var call; try{ call=kind==='reward'? gp.ads.reward() : gp.ads.interstitial(); }catch(e){ call=Promise.reject(e); }
    Promise.resolve(call).then(function(r){ return !!(r && r.success===true); }, function(){ return false; })
      .then(function(ok){ pause('ad',false); done(ok); });
  }
  P.interstitial=function(done){ gpAd('interstitial', function(){ done(); }); };
  P.reward=function(done){ gpAd('reward', done); };
"""

Y8_HEAD = '<script src="https://cdn.y8.com/minimal-sdk/2-0/y8.min.js" async></script>\n'
Y8_BRIDGE = r"""  // Y8: init on y8sdk.ready; ads only through y8Sdk.showAd, pause and mute in beforeAd, resume in afterAd.
  // No preroll. Interstitial ('next') only when the player presses "Continue"; rewards only for a watched ad.
  var y8Sdk=null;
  function y8Init(){ if (y8Sdk || !window.y8 || !window.y8.sdk) return;
    try{ y8Sdk=window.y8.sdk();
      y8Sdk.init({appId:'%(y8_app)s', autoLogin:true}, {gameId:'%(y8_game)s', preloadAdBreaks:'on', sound:'on'});
    }catch(e){ y8Sdk=null; } }
  window.addEventListener('y8sdk.ready', y8Init); document.addEventListener('y8sdk.ready', y8Init);
  function show(opts, done){
    if (!y8Sdk || !y8Sdk.showAd){ done(false); return; }
    var fin=false, viewed=false;
    function end(){ if (fin) return; fin=true; pause('ad',false); done(viewed); }
    var o={ type:opts.type, name:opts.name,
      beforeAd:function(){ pause('ad',true); }, afterAd:function(){ pause('ad',false); },
      adBreakDone:function(info){ if (info && info.breakStatus==='viewed' && opts.type==='reward') viewed=true; end(); } };
    if (opts.type==='reward'){ o.beforeReward=function(showAdFn){ showAdFn(); }; o.adViewed=function(){ viewed=true; }; o.adDismissed=function(){ viewed=false; }; }
    try{ y8Sdk.showAd(o); }catch(e){ end(); }
  }
  P.interstitial=function(done){ show({type:'next', name:'next-floor'}, function(){ done(); }); };
  P.reward=function(done){ show({type:'reward', name:'reward'}, done); };
  if (window.y8 && window.y8.emitReadyEvent) window.y8.emitReadyEvent();
  // the SDK script is async: if it arrives after this point and its ready event was missed, ask again
  window.addEventListener('load', function(){ if (!y8Sdk && window.y8 && window.y8.emitReadyEvent) window.y8.emitReadyEvent(); });
"""


GD_BRIDGE = r"""  // GameDistribution HTML5 SDK (github.com/GameDistribution/GD-HTML5 wiki): SDK_GAME_PAUSE pauses and mutes,
  // SDK_GAME_START resumes; ads only on player input and outside play: a pre-roll on the first tap (the intro's
  // "tap to start"), a mid-roll on "Continue" after a floor, rewarded ads only when the player asks and only
  // given on SDK_REWARDED_WATCH_COMPLETE.
  var gdWatched=false;
  window.GD_OPTIONS={ gameId:'%(gd_id)s', onEvent:function(e){ switch(e && e.name){
    case 'SDK_GAME_PAUSE': pause('ad',true); break;
    case 'SDK_GAME_START': pause('ad',false); break;
    case 'SDK_REWARDED_WATCH_COMPLETE': gdWatched=true; break; } } };
  (function(d,s,id){ var js, fjs=d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return;
    js=d.createElement(s); js.id=id; js.src='https://html5.api.gamedistribution.com/main.min.js'; fjs.parentNode.insertBefore(js,fjs); }(document,'script','gamedistribution-jssdk'));
  function gdReady(){ return typeof gdsdk!=='undefined' && gdsdk && typeof gdsdk.showAd==='function'; }
  function gdShow(kind, done){
    if (!gdReady()){ done(false); return; }
    var fin=false; function end(ok){ if (fin) return; fin=true; pause('ad',false); done(ok); }
    try{ Promise.resolve(kind? gdsdk.showAd(kind) : gdsdk.showAd()).then(function(){ end(true); }, function(){ end(false); }); }catch(e){ end(false); }
  }
  P.interstitial=function(done){ gdShow(null, function(){ done(); }); };
  P.reward=function(done){ gdWatched=false; gdShow('rewarded', function(){ var ok=gdWatched; gdWatched=false; done(ok); }); };
  // pre-roll: once, on the player's first tap in the game
  var preDone=false, attach0=P.attach;
  P.attach=function(w){ attach0(w); w.addEventListener('pointerup', function(){ if (preDone) return; preDone=true; gdShow(null, function(){}); }, {capture:true}); };
"""


def shell(target):
    if target == 'gamedistribution':
        return SHELL % {'title': TITLE, 'head': '', 'kind': target, 'bridge': GD_BRIDGE % {'gd_id': GD_GAME_ID}}
    if target == 'gamemonetize':
        head, bridge = '', GM_BRIDGE % {'gm_id': GM_GAME_ID, 'gm_reward': GM_REWARD}
    elif target == 'gamepix':
        head, bridge = GP_HEAD, GP_BRIDGE
    else:
        head, bridge = Y8_HEAD, Y8_BRIDGE % {'y8_app': Y8_APP_ID, 'y8_game': Y8_GAME_ID}
    return SHELL % {'title': TITLE, 'head': head, 'kind': target, 'bridge': bridge}


# ---------------------------------------------------------------- package
def build(target):
    html = (ROOT / 'ui-test/moon.html').read_text()
    game = game_page(target, html)
    src = game[game.index('<script id="gamesrc"'):]
    meta = json.JSONDecoder().raw_decode(src, src.index('var ART_META=') + len('var ART_META='))[0]
    # art the game loads by path: every image named in ART_META or quoted in the source
    used = [p for p in sorted((ROOT / 'img').iterdir()) if p.stem in meta or "'img/" + p.name + "'" in src]
    out = DIST / ('potion-knight-' + target + '.zip')
    DIST.mkdir(exist_ok=True)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('index.html', shell(target))
        z.writestr('game.html', game)
        for p in used:
            z.write(p, 'img/' + p.name)
        for p in sorted((ROOT / 'img/ui2').iterdir()):  # second batch of painted UI art
            if re.match(r'gr[123]-', p.name):  # replaced by the set parts (sp*), no longer loaded
                continue
            z.write(p, 'img/ui2/' + p.name)
        for p in sorted((ROOT / 'ui-test/ui').iterdir()):
            z.write(p, 'ui/' + p.name)
        for p in sorted((ROOT / 'audio').rglob('*')):  # recorded sounds and music (CC0)
            if p.is_file():
                z.write(p, 'audio/' + p.relative_to(ROOT / 'audio').as_posix())
    print(out.relative_to(ROOT), out.stat().st_size // 1024, 'KB,', len(used), 'images')
    return out


if __name__ == '__main__':
    for t in sys.argv[1:] or TARGETS:
        if t not in TARGETS:
            raise SystemExit('unknown target ' + t)
        build(t)
