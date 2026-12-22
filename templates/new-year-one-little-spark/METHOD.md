# 爆款视频 → 可定制模板：制作方法

目标：视频画面生成一次、所有用户共用；用户只改叠加层（文字、色彩、照片、录音、BGM），平台按模板自动出片。

## 规矩
- 每次付费生成前先报价（工具、次数、单价、合计），用户明确同意再跑。
- 生成画面里不出现儿童；孩子只来自用户照片，放叠加层。
- 视频模型不写字；所有要定制的字由叠加层写。
- 关掉视频模型自带音频；声音只用 BGM + 音效 + 用户录音。
- BGM、音效、字体须可商用（音效用 CC0，字体用 OFL）。
- 画面不加角标、水印、页码。

## 1. 生成视频，留出叠加位置
1. 写分层分镜，每镜三列：**生成画面 / 叠加内容（用户可换）/ 留空区域**，配一张版位图。
2. 给叠加留整块干净区域（如上方 30% 天空或墙面）；礼物牌、纸条等在画面里留空白。
3. 故事靠画面讲（看得出的角色、动作、前后变化），不靠字幕。
4. 先生成关键帧图给用户确认，再用它做首帧生成视频（9:16，720P 起）。
5. 两段要连贯时，用上一段**最后一帧**做下一段首帧（同一物体、同一位置、同样大小）。
6. 避开模型做不好的：复杂手部动作（用刀等）、在容器里做大动作（会被挡住）。要角色跳舞最好给动作参考视频。
7. 注意帧率：部分模型出 24 fps，合成前统一转 30 fps。

## 2. 做叠加，出样片
- 用 ffmpeg 解码逐帧 + 代码绘制叠加（或 HTML/Canvas 录制），再编码合成。
- 常用组件：逐字手写出现、面单/礼物牌/纸条/拍立得卡片（弹入、落下、阴影）、照片位。
- 叠加物要跟随画面里的物体时：抽带网格的帧，读出几个时刻的位置，做关键帧插值。
- 用户内容集中放在一个配置里（名字、两句话、署名、色板、照片、录音）。
- 声音：音效对准画面事件，BGM 在情绪点进入；有录音时压低 BGM。
- 自检：字没被截断、没出留空区、跟随不偏、不挡脸、时长正确、只有一条音轨。

## 3. 拆文件打包
```
<template-id>/
  README.md            # 三层说明 + 时间线 + 授权
  video/               # 生成的底片（无声），每个可选版本一条
  animation/
    template.json      # 叠加层说明书
    fonts/
  audio/sfx/           # 音效；BGM 用平台曲库 id
  preview/
    sample.mp4         # 填好示例内容的样片
    cover.jpg
    timeline.png       # 分层时间线：视频 / 叠加 / 声音 / 录音
```

`template.json` 最小结构：
```json
{
  "id": "box-drop", "price_spark": 25,
  "canvas": {"width": 1080, "height": 1920, "fps": 30},
  "video_layer": {
    "segments": [{"file": "video/A.mp4", "start": 0, "dur": 6}, {"file": "video/{variant}.mp4", "start": 6, "dur": 10}],
    "variants": ["B_corgi"],
    "safe_zones": [{"id": "sky", "rect": [0, 0, 1080, 560]}]
  },
  "animation_layer": {
    "palettes": {"classic": {"head": "#C8102E", "card": "#F6EFE3", "ink": "#1E1A18"}},
    "elements": [
      {"component": "shipping-label", "appear": 4.3, "disappear": 8.8,
       "track": [[4.3, 590, 1480], [8.5, 590, 1270]], "fields": {"ship_to": "{ship_to}"}},
      {"component": "handwritten-note", "appear": 10.2, "rect": [100, 24, 960, 354],
       "lines": ["{line1}", "{line2}", "{sign}"]}
    ]
  },
  "audio_layer": {
    "bgm": {"default": "<library-id>", "in_at": 8.0},
    "sfx": [{"file": "audio/sfx/impact.wav", "at": 1.45}],
    "voice": {"at": 14.3, "max": 8, "duck_bgm_db": -10, "extend_tail": true}
  },
  "order_form": [
    {"key": "ship_to", "max": 20, "required": true},
    {"key": "line1", "max": 28, "required": true},
    {"key": "line2", "max": 28, "required": true},
    {"key": "sign", "max": 24, "required": true},
    {"key": "palette", "options": ["classic", "cream_gold", "frost", "candy"]},
    {"key": "voice", "type": "audio", "max_sec": 8, "required": false},
    {"key": "bgm", "options": ["default", "upload", "none"]}
  ],
  "qc": ["all text rendered and spelled right", "inside safe zones", "one audio track", "duration ok"]
}
```

## 4. 上传（不要自动操作）
把模板包和上架信息（标题、一句话、样片、单价、需求单字段）交给用户，由用户在平台商家后台上传，或放进热点页仓库开 PR 由用户审核。

## 交付时向用户说明
哪些是生成画面、哪些是叠加、哪些留空；实际花费 vs 报价；没做到的地方和补救办法。
