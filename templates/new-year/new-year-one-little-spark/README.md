# One Little Spark · 2027元旦可定制视频模板

[有声样片](preview/sample.mp4) · [封面](preview/cover.jpg) · [版位](preview/layout.png) · [分层时间线](preview/timeline.png)

720×1280、9:16、30fps、15秒、450帧，H.264视频与单条AAC混音。

![2027元旦祝福动态预览](preview/sample.gif)

## 三层结构
- 共用底片：video/base.mp4，无字、无声，15秒；金光穿过节日雪街、钟楼午夜、烟花与城市上空结尾固定。所有订单复用底片，不重新生成。
- 代码叠加：9–15秒固定2027与Happy New Year金色花体、柔光和闪烁星点；仅收件人、两行祝福和署名作为客户定制字段。代码固定标题，配置无法修改它们。
- 独立声音：audio/music.mp3与audio/sfx/内三条Solgrid音效；audio/final-mix.wav为15秒默认混音。4.8秒钟声，6.2秒烟花段，9秒轻钟；音乐在钟声段压低。所有声音均与底片分离。

## 使用
Python 3.10+、FFmpeg（drawtext/libfreetype）与FFprobe，无需pip依赖。编辑animation/config.json的recipient、message_lines、signature，然后在包根目录运行：

```sh
python3 animation/render.py --output preview/custom.mp4
```

英文和拉丁字母姓名；收件人最多24字符，正文最多两行且每行38字符，署名最多28字符。实际字宽由脚本测量，超宽直接报错。默认Olivia与Emma仅为示例姓名。bgm、voice等为技术配置；客户表单不开放标题、年份、配色或时长。可选录音接口是内部能力，不属于本版上架字段。

## 分层时间线
| 时间 | 生成画面 | 叠加与声音 | 留空区 |
|---|---|---|---|
|0–4秒|金光穿梭节日雪街|轻微风声、配乐|无定制版位|
|4–6秒|钟楼迎来午夜|4.8秒重钟，音乐压低|无定制版位|
|6–9秒|多组烟花、升高镜头|烟花声、配乐高潮|逐渐留出上方天空|
|9–15秒|城市上空与光河，背景继续运动|固定花体标题、可编辑文案、轻钟、音乐收尾|中央天空；详见版位图|

## 授权及METHOD差异
字体Libre Baskerville和Great Vibes附OFL许可证。视频由Solgrid HappyWan生成；音乐和三个音效由Solgrid ElevenLabs生成，使用权以对应服务条款和账户授权为准。没有平台曲库ID，不将模型生成音乐或音效虚称CC0或无版权。

用户明确要求音效通过Solgrid生成，此指示优先于METHOD中音效使用CC0的默认选择。本包附独立生成素材和许可状态说明，不包含原参考视频音轨、原截图、旧本地合成音效或外部示例照片。商业上架前应按实际账户授权核实可复用范围，不附虚构授权证明。

生成时直接使用批准的六宫格作图像参考完成一条视频，并未逐格生成独立首尾帧链路；如更换城市、镜头或底片，需要重新制作。原始模型输出24fps，交付底片已统一30fps与15秒。

## 费用与上架
实际制作费208.455 Spark（两张分镜4.68、视频195、声音8.775），本次代码修改和封装没有新增模型费用。定制销售价格待商家设置，listing.json与template.json中price_spark为null。制作成本不等于每单定制成本。

本包仅本地交付，不自动上传或发布。records/production-costs.json保留脱敏运行ID与实际费用，不含签名下载URL、base64或凭证。

## 可选语音条（最长8秒）
在animation/config.json的voice填入录音文件路径（相对于配置文件，也支持绝对路径），不加录音则为null。录音从第7秒播放至最晚15秒，背景混音降低10dB。超过8秒的文件会报错，请先裁剪。成片总长仍为15秒；姓名、两行祝福、署名可编辑，2027 / Happy New Year固定不可修改。

本目录按METHOD.md分层交付，不包含网页card.json、共享引擎或网页上架ZIP。
