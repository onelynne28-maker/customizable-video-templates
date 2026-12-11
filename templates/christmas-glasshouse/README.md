# 圣诞花房的魔法回信

一句话：小姜饼人在梦幻雪夜寄信，魔法回信展开成专属祝福与合影。

![圣诞花房的魔法回信完整动态预览](preview/sample.gif)

[有声原片 · 15 秒](preview/sample.mp4)

## 三层结构
- 生成画面：video/base.mp4，720×1280、30fps、15秒、无声。角色、环境、寄信、回信和背景飘雪固定，所有订单共用，不再次生成。
- 可编辑叠加：信纸纹样、收信人、两段正文、署名、日期、配色、照片与注释；打字机与拍立得淡入均由代码制作。
- 声音：移除原模型全部音频。默认播放 audio/happywan-original.m4a（原视频的混合BGM与音效），用户明确要求保留。它并非CC0，商用及多客户模板交付授权尚未单独确认。可上传替换音频及最长4秒录音，录音进入时自动压低默认音轨。原BGM与原音效无法分别关闭。独立CC0铃声默认关闭，extra_sfx=true时启用。

## 使用
安装 requirements.txt 与 ffmpeg。编辑 animation/config.json，在模板根目录运行 `python animation/validate.py`，通过后运行 `python animation/render.py`。结果为 preview/sample.mp4。图片/音频路径相对模板根目录。字体已附OFL许可，无需系统字体。英文正文每段最多两行、每行30字符；支持拉丁字母，中文需另配OFL中文字体并重新验版。

## 分层分镜 / 时间线
|时间|生成画面|用户叠加|留空区|
|---|---|---|---|
|0–3|小姜饼人走向信箱|无|无定制版位|
|3–5|投信|无|无|
|5–6.5|空手等待、亮光|无|无|
|6.5–8|回信滑出|CC0铃声|无|
|8–10.75|信封飞近、柔焦|无|中心逐渐留空|
|10.75–15|纸张与动态圣诞背景|平整信笺、逐字文字、照片、可选录音|x72 y153 w576 h921|

详见 preview/layout.png、preview/timeline.png。平整信纸采用固定版位与淡入、颜色遮罩修补，不是通用自动跟踪模板；替换底片必须重新标定。实际底片已生成一次，未重新按首尾帧链路生成，保留现有镜头，不承诺可换角色或环境。

## 授权与限制
字体 Libre Baskerville：OFL，见 animation/fonts/OFL.txt。原创合成铃声：CC0，见 audio/sfx/LICENSE.txt。附带用户指定保留的HappyWan原音轨；其独立商用授权状态未确认，平台曲库ID留空。样例合影由用户提供，仅演示，运营前请替换为用户有权使用的照片并取得人物必要授权；不作为模板公共授权素材。生成底片使用权以SolGrid/Alibaba服务条款及账户授权为准，本包不虚构独占或免版权证明。按用户后续明确指示保留模型原始音轨为独立默认音频，覆盖METHOD中仅采用独立BGM/SFX的要求；底片本身仍无声。本包不自动上传平台。

## 费用与上架
本次封装无新增模型调用费用。复用底片历史生成报价195 Spark，实际195 Spark。template.json 的 price_spark 为null，代表商家定制售价待设置，不能把历史底片成本作为每单模型费用。上架字段：recipient、line1、line2、sign、salutation、title、kicker、date、caption、photo、palette、voice、bgm。样片 preview/sample.mp4，封面 preview/cover.jpg。请用户自行上传商家后台。

## 默认音频配置更新
bgm 默认 audio/happywan-original.m4a；设为 null 关闭全部默认BGM/原音效，或填入上传音频相对路径替换。extra_sfx 默认 false。不将原音轨标注为CC0或已获商用授权。
