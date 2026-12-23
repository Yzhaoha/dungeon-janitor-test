# 上传交接 · GameDistribution（05 药水骑士）

> **这个包只是备着，现在不上传、不提交。** 用户 12-15 说「出一个这平台的版本备着吧」。真正提交前：送审前 8 项要做完（`docs/上架前8项.md`），要过总控检查，并且用户本人同意。
> 上传和填表由用户电脑上的本地会话做；正式「提交审核」由用户本人点。不替用户注册、不输密码。

## 1. 包

| 项 | 内容 |
|---|---|
| 仓库 | `Yzhaoha/dungeon-janitor-test` |
| 分支 | `claude/i18n-review`（用最新提交） |
| 文件 | `dist/potion-knight-gamedistribution.zip`（约 18.9MB；zip 根目录直接是 `index.html`） |
| 包里有什么 | `index.html`（外壳：缩放、GameDistribution SDK、广告和暂停）、`game.html`（游戏）、`img/`、`ui/`、`audio/`。没有别的平台的 SDK，没有嵌别的网站 |
| SDK | 官方 HTML5 SDK，从 `https://html5.api.gamedistribution.com/main.min.js` 加载（按 github.com/GameDistribution/GD-HTML5 的说明接入） |
| 广告 | 只在玩家点按钮时出：第一次点屏幕（开场「点一下开始」）出一次前贴片；过层点「继续」出插屏；激励视频只在玩家点「看广告」按钮时出，看完才给奖励。广告时游戏暂停并静音，广告结束恢复 |
| 检查 | `node tools/platform_check.js gamedistribution` 用假 SDK 全部通过（进游戏、前贴片一次、插屏暂停静音、激励看完给/中途关不给、失焦暂停、存档、无报错、广告被拦也能玩）。**真实 SDK 没测过**（这里连不上平台服务器） |

## 2. 游戏编号（现在是占位）

- 包里的编号现在是 `GD_GAME_ID_PLACEHOLDER`，**这样传上去出不了真广告**。
- 顺序：
  1. 本地会话在 developer.gamedistribution.com 后台点「Add New Game」，建好条目后找到这款游戏的 **Game ID（32 位的字母数字串，官方叫 game hash / gameId）**。
  2. 把这串编号发给云端会话（不是密码，可以发）。
  3. 云端会话把它填进 `tools/build_platform.py` 里 `GD_GAME_ID = '...'` 这一行，重新出包（`python3 tools/build_platform.py gamedistribution`），推到分支。
  4. 本地会话再下载新的 zip 上传。
- 后台里这款游戏要**勾上「Rewarded ads」（激励广告）开关**，否则激励视频请求不到（官方文档原话：DO NOT FORGET TO CHECK REWARDED ADS FLAG）。

## 3. 要填的内容

英文简介、操作说明、分类、标签都在 `store/LISTING.md`「通用内容」一节，直接复制：
- **Title:** Potion Knight
- **Description / Instructions / Tags:** 见 `store/LISTING.md`
- **Category:** Puzzle（后台没有就按选项选最接近的）
- **Orientation / 设备:** 横竖屏都支持，手机和电脑都能玩
- **Languages:** 11 种（见 `store/LISTING.md`）
- **是否用了 AI（如实填写）：是。**
  - 人物、怪物、场景、界面图标、封面：用 ChatGPT 生成的图片。
  - 游戏代码：用 AI 编程助手写的。
  - 音乐和音效：Kenney、OpenGameArt 上的 CC0 素材（出处 `docs/音频来源.md`），不是 AI 生成的。
  - 后台如果问得更细（比如「图片是否 AI 生成」「代码是否 AI 生成」），按上面三条逐项如实勾选。

## 4. 图片

GameDistribution 要求（质量标准页「Promo Materials」）：**只收 JPG**；必须有 512×384、512×512、200×120；最好再有 1280×720、1280×550；小图不要放游戏标题 / logo，大图可以有字；不能圆角，不能用纯截图当缩略图。按这个专门出了一套，在 `store/gamedistribution/`：

| 文件 | 尺寸 | 说明 |
|---|---|---|
| `store/gamedistribution/thumb-512x384.jpg` | 512×384 | 必须；没有字 |
| `store/gamedistribution/thumb-512x512.jpg` | 512×512 | 必须；没有字 |
| `store/gamedistribution/thumb-200x120.jpg` | 200×120 | 必须；没有字 |
| `store/gamedistribution/thumb-1280x720.jpg` | 1280×720 | 建议；带 POTION KNIGHT 标题 |
| `store/gamedistribution/thumb-1280x550.jpg` | 1280×550 | 建议；带标题 |

截图（如果后台要）：`store/screenshot-1-pour.jpg` … `screenshot-6-mix.jpg`（1280×720）。视频（如果后台要）：`submission/preview-1920x1080.mp4`。

## 5. 传完要检查什么（在后台的预览 / 上传页里）

1. 游戏能打开，看到开场画面。
2. 点一下屏幕：出一次广告（前贴片）。广告时游戏没声音、不动；广告完回到游戏。**官方要求：在上传页的 iframe 里把这个前贴片完整看一次，SDK 才会激活**（官方说审批可能要两周）。
3. 打完第 1 层点「继续」：可能出一次插屏（平台会控制频率，不一定每次都出）。
4. 点「提示」或「加瓶」旁边带广告标记的按钮：出激励视频，看完给奖励，中途关不给。
5. 切到别的标签页再回来：游戏暂停又继续。
6. 浏览器控制台没有红色报错（可以在控制台输入 `gdsdk.openConsole();` 打开官方调试条，能调假广告）。
7. 截图回报给用户和云端会话。

## 6. 质量标准对照（12-17 读了 gamedistribution.com 的质量标准页）

| 要求（原文要点） | 05 现在 | 结论 |
|---|---|---|
| 必须有英文版 | 有，另有 10 种语言 | 合格 |
| 新手好上手：短教程、操作直观、目标清楚 | 第 1 层是教学，有箭头提示；正常网速约 9 秒打出第一刀 | 合格 |
| 完整成品，不能跳转到别的网站 | 96 层 + 无尽模式；包里没有任何外链 | 合格 |
| 只能用 GD SDK 的广告；不能收集个人数据；不能有任何外链、统计、社交链接 | 包里唯一的外部地址是 `html5.api.gamedistribution.com`（SDK）；没有统计、没有链接 | 合格 |
| 品牌 / logo 适度；游戏里不能有联系方式、网址 | 只有开场标题；没有联系方式和网址 | 合格 |
| 不能有酒、毒品、色情、政治、冒犯宗教的内容 | 没有 | 合格 |
| 桌面浏览器要能缩放铺满全屏；最好也适配手机；键盘鼠标友好；全屏和 iframe 下不能被裁 | 横屏按比例缩放到窗口（上下或左右会留边），竖屏用全屏竖屏排版；鼠标点击 + 方向键 / WASD | 基本合格；横屏宽屏下会留黑边（等比缩放），**要在平台预览里确认能接受** |
| 缩略图 JPG，512×384、512×512、200×120 必须，1280×720、1280×550 建议；小图不放 logo / 文字 | 原来是 PNG、缺 200×120 和 1280×550、小图带标题 → **已补** `store/gamedistribution/` | 已改，合格 |
| 标题不超过 20 字符 | Potion Knight（13） | 合格 |
| 标签最多 5 个 | `store/LISTING.md` 里有 15 个 → GD 只填 5 个：**puzzle, color sort, knight, dungeon, rpg** | 填写时注意 |
| 简介 100–500 个词 | 244 词 | 合格 |
| 语言要全选 | 11 种都勾上 | 填写时注意 |
| 包大小、加载时间 | **这页没写**。完整版设计规范在 `static.gamedistribution.com/developer/design-guidelines.html`，那个网址本环境还没放行，没读到 | **待核实** |

已知数字：整包约 18.9MB；打开时先下约 4MB；正常网速 1–2 秒出画面，慢网（约 1.6Mbps）约 20 秒。
