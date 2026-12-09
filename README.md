# 地牢·倒药水打怪（暂名 Dungeon Tavern，仓库沿用 dungeon-janitor）

玩法：勇者入座点啤酒/烤肉，你端过去、捡钱、擦桌子，攒钱加桌子、开烤架、雇哥布林。详见 docs/云端交接.md。

试玩（测试版，左下角显示帧率）：https://yzhaoha.github.io/dungeon-janitor-test/
平台版也可以直接打开：`/poki/`、`/crazygames/`（不在平台域名下时 SDK 走本地模拟广告）。

## 目录
- `src/`：源码。`head.html`（样式 + HUD）、`sim.js`（分色解谜纯逻辑，node 可跑）、`i18n.js`（11 种语言）、`game.js`（2D 画布渲染、UI、平台包装 `PF`）
- `src/platform/*.head.html`：Poki / CrazyGames 的 SDK script
- `tools/build_platform.py`：**网页平台包（GameMonetize、Y8）**，从正式版 `ui-test/moon.html` 出包到 `dist/potion-knight-<平台>.zip`；`node tools/platform_check.js <平台>` 用假 SDK 检查
- `tools/build.py`（旧，打包的是 `src/` 旧版游戏，别再用来出平台包）：拼出根目录测试版 `index.html`、`poki/`、`crazygames/`，以及 `dist/dungeon-janitor-{poki,crazygames}.zip`（zip 里只有一个 index.html）
- `tools/bot.js`：机器人数值模拟（`node tools/bot.js`）
- `tools/cover.html` + `tools/save_server.py`：生成封面 `covers/cover-1920x1080.png / 800x1200 / 800x800`（封面上只有标题文字）

## 调试参数
`?debug`（暴露 `__G` `__PF`，SDK 调用记在 `window.__pflog`）、`?reset`、`?lang=xx`、`?q=-1..2`（固定画质，不自动降级）、`?fps`、`?cover`

## 画质
2：全效果 → 1：去火把点光源 → 0：去阴影 → -1：0.75 倍分辨率。每 2 秒测帧率，<40 自动降一级并记在 `dj_q`；降到 0 以下后，下次打开会关掉抗锯齿。
