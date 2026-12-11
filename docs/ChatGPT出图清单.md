# 药水骑士 · ChatGPT 出图清单（美术升级第二轮）

> 用户 12-11 定：美术全部由用户本人用 ChatGPT 出图。这份清单列出 05 药水骑士还是代码画的、要换成图的地方。
> 骑士、怪物、房间背景、开场大门、通关王座和公主、瓶子玻璃、主要按钮和弹窗底板**已经是图**，不在这份清单里。

## 一共多少

| | 张数 | 出图次数 |
|---|---|---|
| 必须换 | 8 张 | 8 次 |
| 最好换 | 2 张 | 2 次 |
| **合计** | **10 张** | **10 次**（不算不满意重画） |

同一类的小图都拼在一张图里（比如 5 个药水图标放一张），我拿到后自己切开。

## 怎么出图

1. **全部在同一个 ChatGPT 对话里画**，画风才统一。最好回到当初画骑士和怪物的那个对话接着画。
2. 新开对话的话，先上传这 4 张风格参考图，再发这句：
   `These are the approved art for my game. Draw everything I ask for below in exactly this art style: same chibi fantasy look, same thick dark outlines, same warm gold-and-burgundy UI trim, same painted shading and lighting.`
   - `art/knight-0.png`（骑士）
   - `art/orc.png`（怪物）
   - `ui-test/ui/painted-ui-v1.webp`（界面按钮和底板）
   - `ui-test/ui/painted-kit-v2.webp`（瓶子和图标按钮）
3. 每张再上传表里写的「风格参考」图，然后复制「提示词」整段发过去。
4. 要透明背景的图，如果 ChatGPT 给的不是透明背景，追一句：`Make the background fully transparent and give me the PNG.` 还不行就用纯白背景，我来抠。
5. 用 ChatGPT 的下载按钮存原图，**不要截图**（截图会糊）。按表里的文件名改名（改不了名也没关系，发图时说一声是第几号）。

## 出完怎么交给我

直接在这个会话里发图片就行，一次发一张或几张都可以，说一句「第 N 号」。
我负责：存进仓库 `art/`、切开拼图、接进游戏、出试玩版链接给你看。线上试玩（main）不会动，先在单独分支上出试玩版。

---

## 必须换

### 1. 药水图标 + 液体质感（必须）
- **用在哪里**：瓶子里每一格药水上的剑、盾、心、闪电、骷髅图标，以及药水液体本身（现在是纯色方块）。整局一直盯着看，最优先。
- **尺寸**：1536×1024（横），3 列 × 2 行，6 格；**透明背景**
- **风格参考**：`ui-test/ui/painted-kit-v2.webp`、`ui-test/ui/painted-ui-v1.webp`
- **文件名**：`ui-potion-icons.png`
- **提示词**：
```
Game UI icon sheet, 1536x1024, transparent background. A 3 by 2 grid of six separate items, evenly spaced, each centered in its own cell with generous empty space around it, nothing touching or overlapping. Same painted chibi fantasy style as the uploaded UI sheets: thick dark outlines, warm gold trim, soft painted shading.
Row 1: (1) a short broadsword pointing up-right, (2) a heater shield, (3) a plump heart.
Row 2: (4) a lightning bolt, (5) a cartoon skull, (6) a horizontal glossy liquid band, as wide as a cell and one third as tall, in plain light grey (it will be recoloured in the game), with a bright highlight streak along the top edge and slightly darker bottom.
Icons 1-5 are cream white with a dark outline and a soft inner shadow, so they read clearly when placed on top of red, blue, green, yellow or purple liquid. No text, no frames, no backgrounds behind the icons.
```

### 2. 门、地上洞口、方向箭头（必须）
- **用在哪里**：打完一个房间后，战斗画面里通向下一个房间的门（现在是代码画的两根石柱 + 亮灯），往下走时地上的洞口，以及药瓶区中间的方向盘箭头。门灯的颜色游戏里会按「那边是什么」自动变色。
- **尺寸**：1536×1024（横），3 格横排；**透明背景**
- **风格参考**：`art/room-arch.png`、`art/gate.png`
- **文件名**：`ui-doors.png`
- **提示词**：
```
Game asset sheet, 1536x1024, transparent background, three separate items side by side with empty space between them. Same chibi dungeon art style as the uploaded room and gate pictures.
(1) Left: a front-facing dungeon doorway: two short stone pillars with an iron lantern glowing white on top of each, a stone lintel with a small blank round plaque in the middle, and a bright glowing opening between the pillars (white-gold light). Full item visible, bottom of pillars flat on the bottom edge of its cell.
(2) Middle: a round hole in a stone floor seen from slightly above, with broken stone edges and a few steps going down into the dark, soft white glow rising from it.
(3) Right: one chunky arrow button pointing right: a gold-trimmed burgundy leather square tile with a big cream arrow, matching the uploaded UI buttons.
Lights should be neutral white so the game can tint them. No text.
```

### 3. 地图图标（必须）
- **用在哪里**：右上角小地图和点开后的大地图（房间格子、问号、对勾、Boss 骷髅），也用在门上的小圆牌。
- **尺寸**：1536×1024（横），4 列 × 3 行，12 格；**透明背景**
- **风格参考**：`ui-test/ui/painted-ui-v1.webp`、`art/ogre.png`、`art/dragon.png`
- **文件名**：`ui-map-icons.png`
- **提示词**：
```
Game map icon sheet, 1536x1024, transparent background. A 4 by 3 grid of twelve separate icons, each centered in its own cell with empty space around it, nothing overlapping. Same painted chibi fantasy UI style as the uploaded sheets: thick dark outline, gold trim, soft shading. Every icon readable at 32 pixels.
Row 1: (1) a square stone room tile with a thin gold rim, empty, dark slate grey, (2) the same tile in dark blood red with a slightly thicker gold rim (boss room), (3) a cream question mark, (4) a green tick mark.
Row 2: (5) a small crossed sword (normal monster), (6) a purple glowing skull (elite monster), (7) a small campfire (rest stop), (8) a small gold treasure chest.
Row 3: (9) a white skull wearing a small gold crown (mini boss), (10) a red horned bull skull (boss), (11) a red horned bull skull with a gold crown and small bat wings (big boss), (12) the knight's helmet head with red visor glow, matching the uploaded knight.
No text, no backgrounds.
```

### 4. 换层动画背景（必须）
- **用在哪里**：过一层后全屏的过场：骑士骑马走下楼梯。现在楼梯、墙、火把、拱门都是代码画的，只有骑士是图。骑士我会自己放上去，**图里不要画骑士**。
- **尺寸**：1536×1024（横）；**不透明**（整张场景）
- **风格参考**：`art/room-arch.png`、`art/room-door.png`
- **文件名**：`scene-stairs.png`
- **提示词**：
```
A dungeon staircase scene, 1536x1024, full background, no characters. Same chibi dungeon art style, colours and lighting as the uploaded room pictures.
Side view of a wide stone staircase going down diagonally from the upper left to the lower right, with big clear flat steps (a rider on a horse will walk down them). Dark blue-grey stone brick wall behind, two wall torches with warm flames, at the bottom right a glowing stone archway leading to the next floor with warm orange light. Slight mist near the floor. Leave the steps uncluttered. No text, no frame.
```

### 5. Boss 翻牌的牌背和牌面（必须）
- **用在哪里**：打赢 Boss 后翻牌的那 4 张牌。牌背现在是代码画的暗红格纹；牌面是翻开后放奖励的底板（奖励图标我自己放上去，按稀有度给牌面加不同颜色的光）。
- **尺寸**：1024×1024（方），左右两张牌；**透明背景**
- **风格参考**：`ui-test/ui/painted-ui-v1.webp`、`art/ogre.png`
- **文件名**：`ui-cards.png`
- **提示词**：
```
Two playing cards side by side, 1024x1024, transparent background, both upright, same size, portrait ratio about 5:7, with empty space between and around them. Same painted fantasy UI style as the uploaded sheet: gold trim, burgundy leather, thick dark outline.
(1) Left: card back: deep blood-red with an ornate gold border, a gold diamond emblem in the centre holding a red horned bull skull with a small gold crown, subtle dark pattern filling the rest.
(2) Right: card front: the same gold border, the inside is a plain warm parchment with a soft lighter centre, completely empty (an item will be placed in the middle).
No text.
```

### 6. 装备图标：白、绿两档（必须）
- **用在哪里**：「我的装备」里 7 个部位的格子，以及掉装备弹窗里的装备图（现在是黑色剪影）。
- **尺寸**：1024×1024（方），4 列 × 4 行；**透明背景**
- **风格参考**：`art/knight-0.png`、`art/knight-1.png`
- **文件名**：`ui-gear-1.png`
- **提示词**：
```
Equipment icon sheet, 1024x1024, transparent background. A 4 by 4 grid of separate item icons, each centered in its own cell with empty space around it, nothing overlapping. Same chibi fantasy style as the uploaded knight: thick dark outline, painted shading, readable at 48 pixels.
Rows 1-2: plain grey-steel common versions (simple, worn). Rows 3-4: green-tinted uncommon versions with thin gold edges.
In each half, in this order: helmet, chest armour, gauntlets, leg armour, boots, ring, amulet necklace. That is 7 items per half; leave the last cell of row 2 and the last cell of row 4 empty.
No text, no backgrounds, no frames.
```

### 7. 装备图标：蓝、紫两档（必须）
- **用在哪里**：同上，高级装备。
- **尺寸**：1024×1024（方），4 列 × 4 行；**透明背景**
- **风格参考**：`ui-gear-1.png`（第 6 号画好的那张）、`art/knight-2.png`、`art/knight-3.png`
- **文件名**：`ui-gear-2.png`
- **提示词**：
```
Same layout and same item order as the previous equipment sheet, 1024x1024, transparent background, 4 by 4 grid.
Rows 1-2: rare blue versions: blue steel with gold edges, small spikes, blue gems. Rows 3-4: epic purple versions: dark purple steel, bigger gold trim, horns or spikes, glowing purple gems.
Order in each half: helmet, chest armour, gauntlets, leg armour, boots, ring, amulet necklace; leave the last cell of row 2 and row 4 empty.
No text, no backgrounds, no frames.
```

### 8. 封面主图（必须，上架用）
- **用在哪里**：平台封面、图标、商店截图的主视觉。现在的封面是用旧的代码画法画的。标题字我自己加，**图里不要字**。
- **尺寸**：1536×1024（横）；**不透明**
- **风格参考**：`art/knight-0-attack.png`、`art/dragon.png`、`art/room-arch.png`
- **文件名**：`cover-art.png`
- **提示词**：
```
Game cover illustration, 1536x1024, same chibi fantasy art style as the uploaded knight and dragon. The knight on his armoured black horse charges in from the left with his red sword raised; on the right a big dragon breathes fire toward him. In the lower foreground a row of five glowing glass potion tubes (red, blue, green, yellow, purple). Dark dungeon background with warm torchlight and blue shadows. Leave the top third calm and darker so a title can be placed there. Dramatic, bright, high contrast, readable as a small thumbnail. No text, no logo.
```

---

## 最好换

### 9. 界面小图标（最好）
- **用在哪里**：血条两头的勇者 / 怪物头像圈、「剑 ×1.5」的小剑、怪物头上的倒计时圈、广告标记、金币、胜利的星星、失败的碎心、每日签到的宝箱、商店升级的剑 / 盾 / 心。
- **尺寸**：1024×1024（方），4 列 × 4 行；**透明背景**
- **风格参考**：`ui-test/ui/painted-kit-v2.webp`、`ui-test/ui/painted-ui-v1.webp`
- **文件名**：`ui-small-icons.png`
- **提示词**：
```
Small UI icon sheet, 1024x1024, transparent background. A 4 by 4 grid of separate icons, each centered in its own cell with empty space around it, nothing overlapping. Same painted fantasy UI style as the uploaded sheets: thick dark outline, gold trim, soft shading, readable at 32 pixels.
Row 1: (1) round gold-rimmed badge with a red heart (hero), (2) round gold-rimmed badge with a purple skull (monster), (3) small sword with a faint glow, (4) empty round gold-rimmed ring with a dark purple centre (a number goes inside).
Row 2: (5) small play-button tag on a burgundy leather plate (watch ad), (6) a gold coin with a star, (7) a big gold star, (8) an empty dark grey star.
Row 3: (9) a red heart cracked in two, (10) a gold-and-wood treasure chest, slightly open with light, (11) a pile of gold coins, (12) a round gold-rimmed badge with a red sword.
Row 4: (13) a round gold-rimmed badge with a blue shield, (14) a round gold-rimmed badge with a green heart, (15) a gold padlock, (16) a gold tick in a circle.
No text, no backgrounds.
```

### 10. 战斗特效（最好）
- **用在哪里**：怪物锁瓶子时的铁链和挂锁、盾的护罩、砍中的火花、回血的光点、中毒的毒雾、眩晕的星星、暴击的爆光、打败怪物的金币爆开。
- **尺寸**：1536×1024（横），4 列 × 2 行；**透明背景**
- **风格参考**：`ui-test/ui/painted-kit-v2.webp`、`art/knight-0-attack.png`
- **文件名**：`fx-sheet.png`
- **提示词**：
```
Game effects sheet, 1536x1024, transparent background. A 4 by 2 grid of eight separate effects, each centered in its own cell with empty space around it, nothing overlapping. Same bright painted chibi fantasy style as the uploaded pictures.
Row 1: (1) a dark iron chain wrapped in an X shape with a gold padlock in the middle, (2) a round translucent blue magic shield bubble with a bright rim, (3) a white-orange slash spark burst, (4) soft green healing sparkles with small plus signs.
Row 2: (5) a purple poison cloud with tiny skulls, (6) a ring of small yellow spinning stars, (7) a big bright yellow-white critical hit starburst, (8) a burst of gold coins flying outward.
No text, no backgrounds.
```

---

## 不在这份清单里的

- **字体**：现在用系统字体。要换成有风格的标题字，得用能免费商用、11 种语言都能显示的字体，不是 ChatGPT 画得出来的，另外再定。
- **骑士其他部位换装**：现在只有胸甲换整套骑士图，帽子、手套、鞋等只加数值。要让每个部位都改外观，骑士图要多画好几十张，暂不列入。
- **商店截图、预览视频**：不用出图。新图接进游戏后，我从游戏里重新截图、录视频。
- **备用的代码画法**：骑士、怪物、背景另有一套代码画的备用版，只在图片加载失败时出现，正常玩看不到，不用换。
