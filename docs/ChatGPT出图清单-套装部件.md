# 药水骑士 · ChatGPT 出图清单（套装部件，第四轮）

> 12-21：套装徽章和碎片（第 11 号）已经接进游戏。检查时发现一个问题：4 套用的是同一组部件图，而这组图是按「档位」上色的（白板灰、绿档绿、蓝档蓝、紫档紫）。结果冰窟套的绿档手套看起来像墓穴套（绿），任何一套的紫档都像魔王套（紫），玩家分不清手上是哪一套。
> 解决办法：每套画一组自己主题的 7 件部件，颜色跟着套装走；档位改由格子底色和下面的小宝石个数表示（游戏里已经有）。
> 出图方法和交付方式同 `docs/ChatGPT出图清单.md`：在画骑士和怪物的那个 ChatGPT 对话里出，原图推到分支 `art/chatgpt-raw` 的 `chatgpt-raw/`，在 `chatgpt-raw/说明.md` 里写清编号、文件名、问题。

| | 张数 | 出图次数 |
|---|---|---|
| 必须 | 4 张（每套 1 张） | 4 次 |

## 共同要求（4 张都一样）
- **尺寸**：1536×1024（横），4 列 × 2 行，7 件 + 右下角 1 格空着；**透明背景**
- **顺序**（从左上开始）：头盔、胸甲、手套、护腿、靴子、戒指、项链
- **风格参考**（先上传）：`img/ui2/gr2-helm.webp`、`img/ui2/gr2-body.webp`（现有装备图的画法和描边）、`img/ui2/set-badge-0.webp` ~ `set-badge-3.webp`（对应那套的徽章，对齐颜色和图案）
- 7 件都是**同一档**的样子（不要灰、绿、蓝、紫四档），中等精致；游戏里档位用格子底色表示
- 每件居中、四周留足空白，互不挨着，没有文字、没有底框

## 12. 墓穴套部件（必须）
- **文件名**：`ui-set-parts-crypt.png`
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered in its own cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the CRYPT set, matching the uploaded green skull-and-candle badge: dark bone-white metal with moss-green enamel, small skull motifs, wax-candle and bone details, faint green glow.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace.
All seven at the same quality level (no grey/green/blue/purple versions). No text, no backgrounds, no frames.
```

## 13. 冰窟套部件（必须）
- **文件名**：`ui-set-parts-frost.png`
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered in its own cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the FROST set, matching the uploaded snowflake badge: pale silver-blue steel, frosted ice crystals, small icicles hanging from edges, snowflake emblems, cold light-blue glow.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace.
All seven at the same quality level (no grey/green/blue/purple versions). No text, no backgrounds, no frames.
```

## 14. 熔岩套部件（必须）
- **文件名**：`ui-set-parts-lava.png`
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered in its own cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the LAVA set, matching the uploaded flame badge: blackened iron with glowing orange-red cracks like cooling lava, ember flame motifs, warm orange glow.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace.
All seven at the same quality level (no grey/green/blue/purple versions). No text, no backgrounds, no frames.
```

## 15. 魔王套部件（必须）
- **文件名**：`ui-set-parts-demon.png`
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered in its own cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the DEMON set, matching the uploaded horned crown badge: dark purple-black steel with gold trim, curved horns and spikes, small crown motifs, violet gems, purple glow.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace.
All seven at the same quality level (no grey/green/blue/purple versions). No text, no backgrounds, no frames.
```

出完后我会：切成 28 张，套装页、穿着页、掉装备弹窗、翻牌都换成「这套自己的部件图 + 档位格子底色」；没出图之前保持现在的样子，不影响玩。
