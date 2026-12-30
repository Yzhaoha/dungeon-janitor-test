# Potion Knight — 海外网页平台建条目内容

英文内容可直接复制。图片都在本目录（`store/`）。各平台对图片尺寸、简介字数、分类名称的要求以后台页面为准，标【待核实】的先看后台再填。

## 通用内容（四个平台都可用）

**Title:** Potion Knight

**Short description（一句话）:**
Sort the potions, let the knight drink every full bottle, and fight your way down 96 dungeon floors to save the princess.

**Description:**
Potion Knight is a colour-sorting puzzle with turn-based battles. Tap a bottle, then tap another to pour: only the same colour, or an empty bottle, can take it. Fill a bottle with a single colour and the knight drinks it at once — swords attack, shields block the next hit, hearts heal, lightning stuns and skulls poison.

Every pour brings the monster closer to striking back, so plan your pours: the fewer moves you take, the harder the knight hits. Fill two bottles within three moves and the potions mix into one of fifteen combo moves, such as Thunder Slash or Holy Shield — find them all for your recipe book. Clear room after room, pick your path through each floor's map, find chests and resting spots, and face a boss at the end of every floor. Unlock the Blade Storm and Magic Hand skills, and upgrade your sword, armour and healing with gold. Every fight drops shards of an armour set: Crypt, Frost, Lava and Demon on the way down, Dragon King and Blood Moon in endless mode. Craft and upgrade their seven parts, and wear 2, 4 or all 7 pieces of a set to unlock its bonuses. A complete set gives your knight a new look and a glow.

- 96 hand-tuned floors across four chapters, with endless play afterwards
- Bosses and great dragons with their own skills
- 15 potion mixes to discover
- 6 armour sets × 7 parts in 6 qualities, with 2/4/7-piece set bonuses; a complete set gives the knight its own look and glow, and two of the sets only drop in endless mode
- Every room is guaranteed solvable
- Progress saves automatically
- 11 languages

**Controls / How to play:**
Mouse or touch. Tap a bottle, then tap another bottle to pour the top colour into it. A full single-colour bottle is drunk by the knight: sword = attack, shield = block, heart = heal, lightning = stun, skull = poison. After clearing a room, tap a glowing door (or use the arrow keys / WASD) to move on. Buttons at the bottom: Undo, Restart room, Extra bottle, Hint.

**Category:** Puzzle（备选：Strategy / RPG，按后台选项）

**Tags:** puzzle, color sort, water sort, potion, knight, dungeon, fantasy, rpg, turn based, boss, casual, brain, logic, sorting, adventure

**Orientation:** Both — landscape and portrait（横竖屏都支持，竖屏有自己的排版）

**Languages:** English, French, Italian, German, Spanish, Turkish, Chinese, Japanese, Korean, Portuguese, Russian

## 图片
| 文件 | 尺寸 | 用途 |
|---|---|---|
| `store/icon-512x512.png` | 512×512 | 图标（骑士，无文字） |
| `store/icon-256x256.png` | 256×256 | 小图标 |
| `store/cover-512x512.png` | 512×512 | 方形封面（带标题） |
| `store/cover-512x384.png` | 512×384 | 4:3 缩略图（GameMonetize 常用尺寸【待核实】） |
| `store/cover-1280x720.jpg` | 1280×720 | 16:9 封面 |
| `store/cover-1920x1080.jpg` | 1920×1080 | 16:9 大封面 |
| `store/cover-800x1200.jpg` | 800×1200 | 竖版封面 |
| `store/screenshot-1-pour.jpg` … `screenshot-6-mix.jpg` | 1280×720 | 游戏截图 6 张（英文界面）：倒药水、出招、Boss、第二章、套装、药水连调 |
| `submission/preview-1920x1080.mp4` | 1920×1080，约 23 秒，无声 | 横屏玩法视频 |
| `submission/preview-1080x1620.mp4` | 1080×1620，约 24 秒，无声 | 竖屏玩法视频 |

截图和视频 12-31 重录（新界面、6 套装备、套装骑士造型）。封面 12-14 按新美术重做：封面用 ChatGPT 画的主图加金色标题（`node tools/make_covers.js` → `python3 tools/store_images.py`），截图 `node tools/store_assets.js`，视频 `node tools/make_video.js`。

## 是否用了 AI（各平台都照实填）
- 图片：用 ChatGPT 生成，再裁切、接进游戏。
- 代码：用 AI 编程助手写的。
- 音乐和音效：CC0 素材，不是 AI 生成的（出处 `docs/音频来源.md`）。
- 各语言文字：机器翻译，没经母语者校对。

## 各平台
### Y8（条目 Y8-296525: Potion Knight，Draft）
- 上传包：`dist/potion-knight-y8.zip`
- App ID / Game ID 已写进包里。默认英文；不请求 preroll。
- 缩略图尺寸要求【待核实】：先传 `cover-512x384.png` 和 `icon-512x512.png`，后台要别的尺寸再说。

### GameMonetize（条目已建，NEW）
- 上传包：`dist/potion-knight-gamemonetize.zip`
- Game ID 已写进包里。看广告拿奖励的按钮：直接给奖励，按钮上没有广告标记，有次数上限（12-10 用户定）。
- 缩略图：`cover-512x384.png`【尺寸待核实】。

### GamePix（还没建条目）
- 上传包：`dist/potion-knight-gamepix.zip`
- 用 GamePix v3 SDK，手动生命周期（加载完成 → 真正开始玩时 gameStart），宿主暂停/恢复事件会暂停游戏。
- 图片尺寸要求【待核实】。

### Playgama（还没建条目）
- **包还没做**：等 Playgama 的接入要求文档或 Pogo Post 的 Playgama 包。上面的通用内容和图片可以先用来建条目。
