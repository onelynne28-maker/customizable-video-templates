# 圣诞礼盒里的祝福信 / Christmas Letter Surprise

## 效果预览

![开盒与分段祝福动态预览](preview/preview.gif)

[查看有声完整样片](preview/sample.mp4) · [原音频](audio/original.m4a) · [编辑配置](animation/config.json)

动图静音循环，有声样片保留原音频。

圣诞礼盒打开后，一封冬青红果装饰的专属祝福信从盒内升起。

## 三层与时间线
| 时间 | 生成画面 | 可定制叠加 | 留空/版位 |
|---|---|---|---|
| 0–6.75秒 | 圣诞老人、礼物堆、落盒 | 无 | 保持原片 |
| 6.75–7秒 | 盒盖打开 | 无 | 盒内出场点 |
| 7–7.8秒 | 原视频继续动态 | 信纸淡入、升起、放大 | 由盒内过渡至[60,680,600,470] |
| 7.8–10.08秒 | 雪景、人物持续运动 | 信纸内标题/称呼/两行正文/署名 | 信纸内居中 |

video/base.mp4 为无声共用底片，720×1280、30fps；animation/ 为代码叠加与OFL字体；audio/original.m4a 为用户成片的原音轨。按用户明确要求保留原音频，覆盖 METHOD 中关闭模型音频的默认规则。无顶部文字、无背景遮罩、不延长原片。

## 使用与需求单
编辑 animation/config.json，然后运行 `python3 render.py`。仅依赖Python3标准库与支持drawtext/perspective/libx264的FFmpeg。输出preview/sample.mp4。标题、收件人、两行祝福、署名可独立替换；每项单行，字符上限见表单。默认英文；更换语言或过宽字形需重新检查排版。原音轨stream copy合回，不重生成画面。

## 上架与授权
标题：圣诞礼盒里的祝福信；一句话：An unexpected Christmas gift becomes a letter just for you.
price_spark=null，售价待商家设置。本次只做本地代码合成，无新增付费生成，费用0；输入成片生成成本未知。
字体 Great Vibes 与 Libre Baskerville 为SIL OFL，许可随附。冬青与边框为本次代码绘制。用户输入底片及原音频按用户授权用于此私人仓库，不声称CC0或另行授予公共再分发许可，商业上架前需核验其权利。未添加新BGM或音效。
不提供录音/BGM替换字段，因为本渲染器未实现该功能；在线订单与服务部署未包含。本包是可由平台调用的参数化模板。此次GitHub上传由用户明确授权，使用本机Git登录。

## 分段文字动画
7秒信纸升起，7.65秒标题、7.85秒称呼、8.10秒正文第一行、8.35秒第二行、8.65秒署名依次出现。每段0.45秒smoothstep淡入并上浮8像素，随信纸层共同运动；10.08秒结束。输出preview/sample.mp4。原音频独立存放于audio/original.m4a，并无损合回样片。
