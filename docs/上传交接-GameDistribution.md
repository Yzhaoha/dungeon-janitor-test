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

都在 `store/`。**GameDistribution 要的尺寸没查到**（下面第 6 节），先按后台提示从这些里选：

| 文件 | 尺寸 |
|---|---|
| `store/cover-512x384.png` | 512×384 |
| `store/cover-512x512.png` | 512×512 |
| `store/cover-1280x720.jpg` | 1280×720 |
| `store/cover-1920x1080.jpg` | 1920×1080 |
| `store/cover-800x1200.jpg` | 800×1200 |
| `store/icon-512x512.png` | 512×512（只有骑士，没有字） |
| `store/screenshot-1-pour.jpg` … `screenshot-6-mix.jpg` | 1280×720，6 张 |
| `submission/preview-1920x1080.mp4`、`preview-1080x1620.mp4` | 玩法视频，约 23 秒，无声 |

后台要的尺寸这里没有的话，告诉云端会话尺寸，云端补出。

## 5. 传完要检查什么（在后台的预览 / 上传页里）

1. 游戏能打开，看到开场画面。
2. 点一下屏幕：出一次广告（前贴片）。广告时游戏没声音、不动；广告完回到游戏。**官方要求：在上传页的 iframe 里把这个前贴片完整看一次，SDK 才会激活**（官方说审批可能要两周）。
3. 打完第 1 层点「继续」：可能出一次插屏（平台会控制频率，不一定每次都出）。
4. 点「提示」或「加瓶」旁边带广告标记的按钮：出激励视频，看完给奖励，中途关不给。
5. 切到别的标签页再回来：游戏暂停又继续。
6. 浏览器控制台没有红色报错（可以在控制台输入 `gdsdk.openConsole();` 打开官方调试条，能调假广告）。
7. 截图回报给用户和云端会话。

## 6. 质量标准对照（没查完）

- 官方质量标准页 https://gamedistribution.com/developers/quality-guidelines/ **这里打不开**（本环境网络没放行 gamedistribution.com），所以包大小上限、加载时间要求、图片尺寸、上传表单字段都**没核对**，不凭记忆填。
- 已知的数字，给核对时用：
  - 整包约 18.9MB；打开时先下载约 4MB，后面章节的怪物和音乐用到再下。
  - 加载：正常网速 1–2 秒出画面；慢网（约 1.6Mbps）约 20 秒。
  - 新玩家正常网速约 9 秒打出第一刀。
- 放行后要补：逐条对照质量标准，不合格的列出来再改。
