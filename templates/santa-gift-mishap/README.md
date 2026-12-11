# Santa’s Christmas Surprise / 圣诞老人的礼盒惊喜

圣诞老人拆礼物时意外碰落礼盒，散落的贺卡展开为专属圣诞祝福。

![圣诞老人的礼盒惊喜完整动态预览](preview/sample.gif)

[有声原片 · 15 秒](preview/sample.mp4)

## 三层结构
- video/base.mp4：生成一次共用的无声 happywan 底片，720×1280、30 fps、15秒。
- animation/template.json：照片透视、英文居中文字、透明渐变。animation/config.json 集中保存用户内容；照片完整显示，不裁切人物。
- audio/original.m4a：从确认底片无损分离的原音轨。用户明确要求保留，覆盖 METHOD 的“关掉模型音频”默认规则。默认以 stream copy 合回，只有一条音轨。

## 时间线
0–1.5秒建立环境；1.5–3秒拆丝带；3–5.5秒误碰并试图接住；5.5–7.5秒落盒；7.5–11.1秒贺卡展开；10.2秒文字淡入；11.1–11.5秒照片淡入；11.5–15秒动态祝福展示。

## 使用
安装 Python 3 与支持 drawtext/perspective/libx264 的 FFmpeg。修改 animation/config.json 的 recipient、title、greeting、signature 和 photo，然后执行 `python3 render.py`。输出 preview/sample.mp4。当前配置为英文，超过表单长度上限需重新校验排版。照片可换，无需重新调用视频模型。

## 授权与上架
字体 Great Vibes、Libre Baskerville 为 SIL OFL，许可证随附。底片与原模型音频未重新取得独立音乐/音效商用授权，不能声称 CC0；商用前由上架方核验模型条款和音频权利。用户示例照片仅作本私人仓库示例，不附加再分发授权。无新增BGM或音效。
生成本底片实际花费195 Spark。price_spark 为 null：销售单价尚未指定，不把生成成本当售价。
标题：Santa’s Christmas Surprise；一句话：An unexpected Christmas gift, made personal.
需求单字段：收件人、标题、两行祝福、署名、照片。保留原音频；录音/BGM替换暂未实现，表单不提供这些选项。

## 方法差异
保留现有已确认视频而不重新生成；底片转30fps，原音频独立保留。在线平台接口/订单服务未实现，本包为可调用渲染模板与说明书。上传私人GitHub由用户本轮明确授权。
