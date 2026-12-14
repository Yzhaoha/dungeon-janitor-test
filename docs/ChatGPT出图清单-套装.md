# 药水骑士 · ChatGPT 出图清单（套装和碎片，第三轮）

> 12-14：药水连调和套装收集已经做进游戏（分支 `claude/i18n-review`）。现在套装徽章和碎片是代码画的彩色小菱形，需要一张正式图来换。
> 出图方法和交付方式同 `docs/ChatGPT出图清单.md`：在画骑士和怪物的那个 ChatGPT 对话里出，原图推到分支 `art/chatgpt-raw` 的 `chatgpt-raw/` 文件夹，在 `chatgpt-raw/说明.md` 里写清编号、文件名、有没有问题。

| | 张数 | 出图次数 |
|---|---|---|
| 必须 | 1 张 | 1 次 |

## 11. 套装徽章 + 碎片（必须）
- **用在哪里**：
  - 第 1 行是 4 个套装徽章：装备格右上角的小标、「套装」页每一行开头、翻牌翻到碎片时的牌面。
  - 第 2 行是 4 种碎片：每打完一个房间飘出的「+3 ◆」，以及界面上碎片数量旁边的小图。
  - 4 套的颜色是固定的：墓穴＝绿，冰窟＝浅蓝，熔岩＝橙红，魔王＝紫，和游戏里一致。
- **尺寸**：1536×1024（横），4 列 × 2 行，8 格；**透明背景**
- **风格参考**（先上传）：`ui-test/ui/painted-kit-v2.webp`、`art/knight-0.png`、`img/ui2/gr3-helm.webp`（紫档头盔，用来对齐金边的画法）
- **文件名**：`ui-set-badges.png`
- **提示词**：
```
Game icon sheet, 1536x1024, transparent background. A 4 by 2 grid of eight separate icons, each centered in its own cell with generous empty space around it, nothing touching or overlapping. Same painted chibi fantasy style as the uploaded pictures: thick dark outline, warm gold trim, soft painted shading, readable at 24 pixels.
Row 1, four set emblems, each a small heraldic shield-shaped badge with a gold rim:
(1) Crypt set: green enamel badge with a cream skull and a small candle flame,
(2) Frost set: pale ice-blue enamel badge with a white snowflake and icicles,
(3) Lava set: orange-red enamel badge with a glowing ember flame,
(4) Demon set: purple enamel badge with small curved horns and a gold crown.
Row 2, four matching magic crystal shards, each a single sharp gem shard with a soft glow, same colours as the badge above it:
(5) green shard, (6) pale ice-blue shard, (7) orange-red glowing shard, (8) purple shard.
No text, no backgrounds, no frames around the cells.
```

出完后我会：把 8 格切开，替换装备格角标、套装页行首、碎片翻牌和掉碎片时的飘字；没出图之前，游戏里先用代码画的彩色菱形顶着，不影响玩。
