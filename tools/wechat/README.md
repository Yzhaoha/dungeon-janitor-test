# 微信小游戏开发候选

开发者工具选择「小游戏」，导入解压后含 game.js、game.json 的目录，并使用项目方确认的 AppID。仓库不写入正式账号标识或密钥。仅在 platform/wechat-dev 分支构建。

在仓库根运行 python tools/wechat/build.py，同步 ui-test/moon.html 中的原版规则、战斗、画布渲染及素材。微信入口先加载美术分包，再运行游戏。runtime.js 将触摸坐标换算到原版 844×475 画布，通过 wx 存储保留 dj_save_v5，并用原生画布合成界面。弹窗及按钮采用微信布局。没有广告位时，激励广告操作提示暂不可用。完整结局优先走 wx.createVideo，播放器失败时走原版动画。

素材来自正式源 d8bb8708b933875c43933242150bb2c12a74d18d。vendor/dom.js 使用 linkedom 0.18.12 的 worker 构建，只用于选择节点和分派事件。项目不加载网页或 WebView。

核验官方环境时，重点检查首次加载五个分包、前后台切换、微信胶囊避让、原生音频、结局视频层级、低内存设备和已有微信存档。浏览器原有 localStorage 与微信存储物理隔离。

## 12-03 补充
- 分包按需要的先后：art1（前几层用的图，约 2.4MB）下完就开局，art2（后面章节的怪和 Boss）、art3–5（三张大背景）、art6（结局视频）开局后在后台依次下；还没下到的图会等它的分包。
- 顶部和底部按钮用网页版画好的样子：`node tools/wechat/hud_capture.js` 从 `ui-test/moon.html` 截图到 `wechat/hud/`，位置写在 `wechat/hud.js`。网页版按钮改了要重跑。右上角按钮会自动让开微信胶囊。
- 激励视频：在 `wechat/adconfig.js` 填流量主后台的激励视频广告位 ID 即可；空着时点看广告的按钮提示「暂时没有广告」，游戏照常玩。只给看完的奖励，中途关掉不给。
- 分享：右上角菜单可转发给朋友和朋友圈，卡片图 `wechat/share.jpg`（`python3 tools/wechat/share_image.py` 生成）。
- 检查：`node tools/wechat/smoke/smoke.js`（浏览器里假装微信跑一遍第 1 个房间）、`node tools/wechat/smoke/ad_check.js wechat`（广告奖励逻辑）。都不是真微信，真机和开发者工具还要测。
