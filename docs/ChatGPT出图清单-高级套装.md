# 药水骑士 · ChatGPT 出图清单（高级套装，第六轮）

> 用户 12-25 同意方案（`docs/方案-高级套装和品质.md`）：96 层以后加龙王套（金）和血月套（红）。共 7 张。
> 在画骑士和怪物的那个 ChatGPT 对话里出；原图推到 `art/chatgpt-raw` 分支的 `chatgpt-raw/`，在 `说明.md` 里写清编号、文件名、问题。
> 顺序：24、25 → 26 → 27、28 → 29、30。身体外面的光晕由代码画，图里不要画。

## 自查
1. 新的两套和原来 4 套缩到 44 像素并排，一眼分得清：龙王是金配青，血月是黑配红，都不能像熔岩套（黑铁橙红）或魔王套（紫配金）。
2. 骑士图和 `art/knight-0.png`、`art/knight-0-attack.png` 叠在一起，马蹄、头盔、剑尖的位置差不超过约 20 像素。
3. 背景真的透明，没有东西被裁掉。

## 24. 龙王套部件
- **文件名**：`ui-set-parts-dragon.png`（1536×1024，透明）
- **先上传**：`chatgpt-raw/ui-set-parts-demon.png`、`chatgpt-raw/ui-set-parts-frost.png`（画法参考）
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered INSIDE its own 384x512 cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the DRAGON KING set, the reward for the hardest floors: polished gold plates shaped like dragon scales with deep teal enamel in the gaps, swept-back dragon horns, small dragon-wing ornaments, amber gems. Mostly GOLD so it is clearly different from the orange lava set.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace (draw the whole chain, not cut off).
All seven at the same quality level, clearly richer than the uploaded sets. No text, no backgrounds, no frames, no glow around the pieces.
```

## 25. 血月套部件
- **文件名**：`ui-set-parts-blood.png`（1536×1024，透明）
- **先上传**：`chatgpt-raw/ui-set-parts-demon.png`、`chatgpt-raw/ui-set-parts-frost.png`（画法参考）
- **提示词**：
```
Equipment icon sheet, 1536x1024, transparent background. A 4 by 2 grid: seven separate armour pieces and the last cell (bottom right) left empty. Each piece centered INSIDE its own 384x512 cell with generous empty space, nothing touching. Same chibi fantasy style as the uploaded equipment icons: thick dark outline, painted shading, readable at 40 pixels.
This is the BLOOD MOON set, the reward for the hardest floors: matte black steel with crimson red inlays, thin silver edges, crescent-moon shapes, crimson crystals. Mostly BLACK AND CRIMSON, no orange and no gold, so it is clearly different from the lava and demon sets.
Order: (1) helmet, (2) chest armour, (3) gauntlets, (4) leg armour, (5) boots, (6) ring, (7) amulet necklace (draw the whole chain, not cut off).
All seven at the same quality level, clearly richer than the uploaded sets. No text, no backgrounds, no frames, no glow around the pieces.
```

## 26. 两套的徽章和碎片
- **文件名**：`ui-set-badges-2.png`（1024×1024，透明）
- **先上传**：`chatgpt-raw/ui-set-badges.png`、刚出好的两张部件图
- **提示词**：
```
Four separate icons in a 2 by 2 grid, 1024x1024, transparent background, each centered in its own 512x512 cell with empty space around it. Same style as the uploaded set badges and shards.
Top left: shield-shaped badge of the DRAGON KING set: gold and teal, a dragon head. Top right: shield-shaped badge of the BLOOD MOON set: black and crimson with a crescent moon, silver edge.
Bottom left: a crystal shard in gold with teal hints. Bottom right: a crystal shard in dark crimson.
No glow arcs around the shards, no text, no frames.
```

## 27. 龙王套骑士 · 站立
- **文件名**：`knight-set-dragon.png`（正方形，透明）
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-dragon.png`
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours: DRAGON KING armour, matching the uploaded parts: polished gold dragon-scale plates with deep teal enamel, swept-back golden dragon horns and a dragon-face helmet crest, amber gem on the chest. The cape becomes a teal dragon-wing membrane with golden ribs. The horse cloth becomes deep teal with a gold dragon emblem; the horse armour becomes gold dragon scales.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow, no text, no frame, no extra characters.
```

## 28. 血月套骑士 · 站立
- **文件名**：`knight-set-blood.png`（正方形，透明）
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-blood.png`
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours: BLOOD MOON armour, matching the uploaded parts: matte black steel with crimson inlays and thin silver edges, a large upright crescent moon on the helmet, crimson crystal on the chest. The cape becomes blood red with a torn black edge. The horse cloth becomes black with a crimson crescent-moon emblem; the horse armour becomes black steel with crimson lines.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow, no text, no frame, no extra characters.
```

## 29. 龙王套骑士 · 出招
- **文件名**：`knight-set-dragon-attack.png`（正方形，透明）
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-dragon.png`（刚出好的站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Use EXACTLY the same outfit as in the second uploaded picture. For reference: DRAGON KING armour, matching the uploaded parts: polished gold dragon-scale plates with deep teal enamel, swept-back golden dragon horns and a dragon-face helmet crest, amber gem on the chest. The cape becomes a teal dragon-wing membrane with golden ribs. The horse cloth becomes deep teal with a gold dragon emblem; the horse armour becomes gold dragon scales.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow, no text, no frame, no extra characters.
```

## 30. 血月套骑士 · 出招
- **文件名**：`knight-set-blood-attack.png`（正方形，透明）
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-blood.png`（刚出好的站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Use EXACTLY the same outfit as in the second uploaded picture. For reference: BLOOD MOON armour, matching the uploaded parts: matte black steel with crimson inlays and thin silver edges, a large upright crescent moon on the helmet, crimson crystal on the chest. The cape becomes blood red with a torn black edge. The horse cloth becomes black with a crimson crescent-moon emblem; the horse armour becomes black steel with crimson lines.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow, no text, no frame, no extra characters.
```
