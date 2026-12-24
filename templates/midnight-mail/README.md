# 午夜来信 · METHOD分层模板

[有声样片](preview/sample.mp4) · [配置](animation/config.json) · [版位](preview/layout.jpg) · [时间线](preview/timeline.svg)

红色汽车驶入午夜雪城，倒计时后烟花绽放，信封飞出并展开新年祝福。源片1080×1920、30fps、14.533秒；交付样片720×1280、30fps、H.264/AAC单音轨。

## 三层结构
- video/base.mp4为共用无字底片，所有订单复用。
- animation/透明PNG与scene.json控制固定倒计时、标题和信纸；客户可修改recipient、message、signature、photo。保留可替换照片位，祝福为整句自动折行。
- audio/background.m4a为独立原片配乐与音效混音；可加最多8秒录音，从6.5秒起播放，背景降低10dB，成片不加长。此时间会经过烟花段，背景整体降低，不能把原混音内音乐与音效单独分离。

## 使用
安装Node18+、FFmpeg、FFprobe与Google Chrome。在animation/runtime目录运行npm install。编辑animation/config.json，voice可为null或相对于该配置文件的录音路径。

```sh
node animation/render.mjs
# 或指定另一份配置
node animation/render.mjs /path/to/config.json
```

结果preview/custom.mp4。运行时web/、check/与根目录card.json为临时中间文件，不属于上架网页包；核心分层入口为animation/template.json、scene.json、config.json和render.mjs。runtime是附带渲染依赖，保留原引擎及OFL字体许可，不依赖外部工具包路径。

## 时序
0–2.87秒固定倒计时；2.87–7.91秒固定新年标题与烟花；8.82秒信纸淡入并上移，9.47秒后稳定显示收件人、整句祝福和署名；片尾至少2秒可读。

## 来源与许可
沿用仓库原credits：作者提供底片，具体生成模型未记录；音轨为原片音乐和音效混音，具体来源未记录。原记录说明作者于2026-12-24确认素材授权及上传，未新增生成、未额外获取曲库素材或虚构授权。示例照片恢复为原作者提供的AI生成成年人物。原LICENSES.md保留历史来源记录；字体为SIL OFL，见runtime/engine/fonts/OFL.txt。语音由客户提供并确认有权使用。

本次无新增模型费用。price_spark为null，商家定制售价待设置；历史网页默认50 Spark不代表METHOD定制售价。仅覆盖midnight-mail，不发布到Solgrid网站。

## 可替换及调整照片
config.json的photo填照片路径（相对于配置文件），photo_box为信纸内部[x,y,宽,高]，默认[70,228,650,365]，frame可选none、paper、gold、polaroid。保留照片原比例，按区域适配，不拉伸；调整区域限制在信纸照片位内，避免遮挡文案。示例照片为原作者提供的AI生成成年人物，沿用原许可记录。
