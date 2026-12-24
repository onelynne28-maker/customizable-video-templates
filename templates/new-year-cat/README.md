# 小猫新年舞会 · Dancing Cats New Year

<img src="preview/sample.gif" width="240" alt="完整动态样片">

[有声样片](preview/sample.mp4) · [封面](preview/cover.jpg) · [时间线](preview/timeline.png) · [模板包](dist/new-year-cat.zip)

按 METHOD.md 从历史源工程重新拆分。720×1280，30fps，默认12秒。可修改内容仅为收件人名字（20字）、结尾祝福（60字）和可选语音（最长8秒）。语音10.45秒进入，超过原片尾时保持最后画面至语音结束，最长18.45秒；语音期间背景声降低10dB。

## 三层与时间线

视频层：HappyWan 跳舞原片0–8秒，空白卡原片8–12秒；video/ 均无声、无个性化文字。卡片中央留空用于祝福；上方天空用于固定金色发光2027及HAPPY NEW YEAR。

动画层：固定标题1.15秒淡入，收件人和祝福10.45秒渐显。文字只绘制一次，固定透视平面，仅透明度变化。固定标题保留v5原稿，非可编辑项。没有照片、署名、颜色或字体选项。

声音层：preview/sample.mp4保留用户指定v5样片。reference/sample-mix.m4a为该用户文件的既有声音，供本地复现；没有新增音乐或音效。平台BGM曲库ID尚未提供，template.json中明确标记为待选择，不伪造曲库ID；没有声称该混音是CC0。独立音效列表为空。

## 使用

依赖Python3、Pillow、numpy、opencv-python、ffmpeg。修改animation/config.json，运行 `python render.py animation/config.json preview/custom.mp4`。voice为本地音频绝对路径或null。平台对接使用animation/template.json，价格沿用50 Spark。

## 授权和交付边界

画面来自本项目历史HappyWan生成素材；样片和声音来自用户提供的v5文件，仅沿用已有素材使用授权，不据此证明平台商用音乐授权。Patrick Hand字体为SIL OFL 1.1，许可证随包；固定标题为历史代码生成的PNG。正式上架前需配置已授权的平台BGM。此次无付费生成，新增生成费用0 Spark。覆盖GitHub由用户明确授权；未操作商家后台。
