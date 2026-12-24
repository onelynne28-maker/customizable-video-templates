# 圣诞老人把礼物送出大屏

接住从雪夜巨屏飞出的红礼盒，让一张合影和一句祝福留在掌心。

[样片](preview/sample.mp4) · [封面](preview/cover.jpg) · [版位](preview/layout.png) · [分层时间线](preview/timeline.png) · [配置](animation/config.json)

720 × 1280，30 fps，11 秒。单价由商家填写，price_spark 暂为 null。

![圣诞老人把礼物送出大屏完整动态预览](preview/sample.gif)

[有声原片 · 11 秒](preview/sample.mp4)

## 制作与定制

| 时间 | 生成画面 | 可换叠加 | 版位 |
|---|---|---|---|
| 0–5 秒 | HappyWan 夜景、圣诞老人探身抛礼、手接稳礼盒 | 无 | 保留抛接路径 |
| 5–7.05 秒 | 举住礼盒，圣诞老人挥手 | 可选录音从 6 秒开始 | 上方留出脸和手 |
| 7.05–8.45 秒 | 原机位缓推，礼盒闭合 | 拍立得渐显、微升，照片下写收件人 | x 110–610，y 530–970 |
| 8.45–11 秒 | 雪花和灯光继续，礼盒留在画面中 | 祝福语、9 秒淡入署名、底部渐变 | x 32–688，y 1130–1240 |

- 底片层使用 video/base.mp4，已完成变速和缓推处理，静音，所有订单共享。
- 叠加层使用 animation/template.json 定义的时间和颜色。photo 建议横版合影，按约 1.53:1 居中偏上裁切。caption 最多 20 字，message 最多 52 字，sign 最多 28 字，均为单行。palette 可选 classic、frost、rose。
- 音频层默认直接复用参考入场版 AAC 混音。bgm 传 default、audio/original.m4a、自备音频路径或 none。更换时替换整条混音。voice 可传最长 5 秒的录音路径，录音期间原混音降低 10 dB，音频合成单轨。

安装 Python 3.10+、Pillow 和可用的 ffmpeg、ffprobe。复制配置后修改字段，媒体路径相对于模板根目录，也可以用本机绝对路径。

```sh
python3 -m pip install -r requirements.txt
cp animation/config.json order.json
python3 animation/render.py order.json output.mp4
```

## 授权及交付

本模板使用项目已生成的 HappyWan 底片和用户提供的示例合影。照片只在叠加层使用，订单使用有权使用的照片和声音。原片混音包含用户提供的小熊视频配乐和原场景声，用户已确认音乐和录音可上传私库并用于商业模板复用。随包保留此混音，未分配曲库 ID。Libre Baskerville 和 Noto Serif SC 依 SIL OFL 分发，许可见 animation/fonts。样片按 OFL 字体重新排版。历史底片重生成实际费用 143 Spark，本次封装 0 Spark。
