# 药水骑士 · ChatGPT 出图清单（套装骑士造型，第五轮）

> 用户 12-25 同意「做套装骑士造型」。现在骑士只跟着上衣档位换色，穿哪一套看不出来。
> 做法：同一套穿满 7 件，骑士换成那一套的造型并发光（用户 12-25 定：穿全了才有）（光效由代码做，不用出图）。

| | 张数 | 出图次数 |
|---|---|---|
| 必须 | 8 张（4 套 × 站立、出招） | 8 次 |

## 怎么出
- 在画骑士和怪物的那个 ChatGPT 对话里出。
- **每张都要先上传要照着改的原图**，姿势和位置不能变：游戏跑动时会按固定位置切马腿，位置变了会错位。
- 顺序：先出 4 张站立（16–19），再出 4 张出招（20–23）。出招图要把同一套刚出好的站立图也传上去，两张的盔甲、披风、马衣必须一致。
- **不要画身体外面的光晕**（用户 12-25 要求厉害的套装发光，这个光由代码画，会闪动、分强弱；图里再画就叠两层）。盔甲上自带的亮裂纹、宝石可以有。
- 尺寸 1024×1024，透明背景。原图用下载按钮存，不要截图。
- 交付：推到分支 `art/chatgpt-raw` 的 `chatgpt-raw/`，在 `chatgpt-raw/说明.md` 里写清编号、文件名、问题。

## 出完先自查（不合格就重出）
1. 和原图叠在一起看，马蹄、头盔、剑尖的位置差不超过约 20 像素。
2. 朝右；头盔里只有两点红光，看不见脸。
3. 剑尖、披风、马尾没有被裁掉；背景真的透明。
4. 缩到 90 像素高，四套并排能一眼分清，也和 `art/knight-0.png` ~ `knight-3.png` 分得开（尤其魔王套和紫甲 `knight-3`）。

## 16. 墓穴套骑士 · 站立（必须）
- **文件名**：`knight-set-crypt.png`
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-crypt.png`（这一套的部件图，在 art/chatgpt-raw 分支）
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours:
CRYPT armour, matching the uploaded crypt parts: bone-white plates with moss-green enamel and gold trim, a skull on the chest and shoulders, a small lit candle on each shoulder, a bone crest on the helmet. The cape becomes tattered moss green. The horse cloth becomes dark green with a gold skull emblem; the horse armour becomes bone-white.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 17. 冰窟套骑士 · 站立（必须）
- **文件名**：`knight-set-frost.png`
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-frost.png`（这一套的部件图，在 art/chatgpt-raw 分支）
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours:
FROST armour, matching the uploaded frost parts: pale silver-blue steel with ice-crystal shoulder spikes, two curved ice horns on the helmet, a snowflake on the chest, small icicles. The cape becomes ice blue with a frosted white edge. The horse cloth becomes deep blue with a silver snowflake emblem; the horse armour becomes frosted silver.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 18. 熔岩套骑士 · 站立（必须）
- **文件名**：`knight-set-lava.png`
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-lava.png`（这一套的部件图，在 art/chatgpt-raw 分支）
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours:
LAVA armour, matching the uploaded lava parts: blackened iron with glowing orange-red cracks and gold trim, a flame-shaped crest on the helmet, a flame emblem on the chest. The cape becomes charcoal black fading to glowing orange at the torn edge. The horse cloth becomes black with an orange flame emblem; the horse armour becomes black iron with glowing cracks.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 19. 魔王套骑士 · 站立（必须）
- **文件名**：`knight-set-demon.png`
- **先上传**：`art/knight-0.png`（照着改的原图）、`chatgpt-raw/ui-set-parts-demon.png`（这一套的部件图，在 art/chatgpt-raw 分支）
- **提示词**：
```
Edit the uploaded picture of my knight on his horse. Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Change only the outfit, so that it is recognisable at 90 pixels tall by its silhouette and colours:
DEMON armour, matching the uploaded demon parts: dark purple-black steel with gold trim, big golden curved horns and a small gold crown on the helmet, spiked shoulders, a violet gem on the chest. The cape becomes deep violet. The horse cloth becomes black-purple with a gold crown emblem; the horse armour becomes dark purple with small gold horns.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 20. 墓穴套骑士 · 出招（必须）
- **文件名**：`knight-set-crypt-attack.png`
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-crypt.png`（刚出好的这一套站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Give the knight and horse EXACTLY the same CRYPT outfit as in the second uploaded picture: same armour, helmet, cape colour, horse cloth and horse armour. For reference, the outfit is: CRYPT armour, matching the uploaded crypt parts: bone-white plates with moss-green enamel and gold trim, a skull on the chest and shoulders, a small lit candle on each shoulder, a bone crest on the helmet. The cape becomes tattered moss green. The horse cloth becomes dark green with a gold skull emblem; the horse armour becomes bone-white.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 21. 冰窟套骑士 · 出招（必须）
- **文件名**：`knight-set-frost-attack.png`
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-frost.png`（刚出好的这一套站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Give the knight and horse EXACTLY the same FROST outfit as in the second uploaded picture: same armour, helmet, cape colour, horse cloth and horse armour. For reference, the outfit is: FROST armour, matching the uploaded frost parts: pale silver-blue steel with ice-crystal shoulder spikes, two curved ice horns on the helmet, a snowflake on the chest, small icicles. The cape becomes ice blue with a frosted white edge. The horse cloth becomes deep blue with a silver snowflake emblem; the horse armour becomes frosted silver.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 22. 熔岩套骑士 · 出招（必须）
- **文件名**：`knight-set-lava-attack.png`
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-lava.png`（刚出好的这一套站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Give the knight and horse EXACTLY the same LAVA outfit as in the second uploaded picture: same armour, helmet, cape colour, horse cloth and horse armour. For reference, the outfit is: LAVA armour, matching the uploaded lava parts: blackened iron with glowing orange-red cracks and gold trim, a flame-shaped crest on the helmet, a flame emblem on the chest. The cape becomes charcoal black fading to glowing orange at the torn edge. The horse cloth becomes black with an orange flame emblem; the horse armour becomes black iron with glowing cracks.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 23. 魔王套骑士 · 出招（必须）
- **文件名**：`knight-set-demon-attack.png`
- **先上传**：`art/knight-0-attack.png`（照着改的原图）、`chatgpt-raw/knight-set-demon.png`（刚出好的这一套站立图）
- **提示词**：
```
Edit the uploaded attack picture of my knight (horse rearing, sword striking down). Keep EXACTLY the same picture: same pose, same framing, same size and position of the knight and horse in the square, same sword angle, same leg positions, facing RIGHT, same chibi proportions, thick dark outline and painted shading. Keep the black T-shaped visor with two glowing RED eyes (no face visible).
Give the knight and horse EXACTLY the same DEMON outfit as in the second uploaded picture: same armour, helmet, cape colour, horse cloth and horse armour. For reference, the outfit is: DEMON armour, matching the uploaded demon parts: dark purple-black steel with gold trim, big golden curved horns and a small gold crown on the helmet, spiked shoulders, a violet gem on the chest. The cape becomes deep violet. The horse cloth becomes black-purple with a gold crown emblem; the horse armour becomes dark purple with small gold horns.
The sword stays the same red-bladed sword.
1024x1024, fully transparent background, whole figure inside the frame, nothing cut off. No glow, aura or haze around the figure, no ground, no shadow on the floor, no text, no frame, no extra characters.
```

## 图到了以后（开发做）
- 同一套满 7 件换成套装造型（战斗、跑动、出招、我的装备、掉装备弹窗都换）；同时按那一套的颜色发光，档位越高越亮（光效已先做好）。
- 不满 7 件时保持现在的样子：跟着上衣档位换色。
- 没出图之前游戏不变，不影响玩。
