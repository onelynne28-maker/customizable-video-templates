# 一点星光 · 2027网页可填写元旦贺卡

[下载网页上架ZIP](browser/new-year-one-little-spark.zip) · [有声样片](preview/sample.mp4) · [网页填写配置](card.json) · [接入与重建说明](BROWSER-PACK.md)

![动态预览](preview/sample.gif)

15秒、720×1280、30fps。金光穿过节日雪街，钟楼午夜与壮观烟花迎接新年。固定金色发光花体“2027 / Happy New Year”和动态星点；用户可编辑收件人、整句祝福、署名，浏览器实时预览、自动排字并导出带声音的MP4。

## 三层结构
- video/base.mp4：原始无字无声共用底片。video/title-base.mp4：用现有代码加入固定标题与星点的共享底片，不含用户内容；网页使用这一版。固定标题直接进入底片采用本次文档允许的方式，无法通过表单更改。
- card.json：唯一网页配置源，fields为to、msg、sign。祝福是一个完整输入框，自动折行缩放；支持中英文、五款正文字体。无照片和配色选项。
- audio/final-mix.wav：独立15秒配乐与写实钟声、烟花、风声混音。可选录音从10秒开始、最多5秒，录音期间自动降低背景声音。

## 上架包
browser/new-year-one-little-spark.zip由附件工具的pack命令生成并通过检查，约11.7MB。内含card.json、base.mp4、base.mp3、still/、listing.json、brief.json、cover.jpg、sample.mp4、LICENSES.md，不含Python或网页引擎代码。

browser/engine-runtime.zip为所有卡共用的原版引擎与字体包，单独部署；接入方式见BROWSER-PACK.md。GitHub上传不等于已上架Solgrid网站。

## 表单与时序
- to：收件人，最多20个英文字母。
- msg：整句祝福，最多70个英文字母，中文按工具六成长度规则；附中英文各三句可选祝福。
- sign：署名，最多24个英文字母。
- 固定标题9秒起出现；为避开烟花中央亮区，下方文案10.65秒起依次出现，约11.5秒全部到齐，片尾至少3秒稳定可读。总长15秒，不追加停顿。

[检查图](preview/web-check-sheet.jpg) · [坐标图11.5秒](preview/grid-11.5.jpg) · [坐标图14秒](preview/grid-14.jpg) · [验证记录](records/browser-validation.json)

已在本机Chrome的390像素手机视口完成中英文、长短及示例文案、五款字体测试，并真实导出H.264有声MP4。无检查错误或警告；尚未使用实体手机Safari/Edge实测。

## 价格、来源与许可
导出售价按此次文档默认50 Spark，保存在card.json及包内listing.json；这不是新发生的制作扣费。历史制作实际208.455 Spark，本次重新封装没有新增模型调用。

底片由Solgrid HappyWan生成；配乐为ElevenLabs Music v2，三个音效为ElevenLabs SFX v3，经Solgrid生成。生成资产商业使用以服务条款及账户授权为准，未附独占或不限客户复用证明，不把生成音效标成CC0。字体附OFL许可，详见LICENSES.md与包内credits。原参考视频音轨和截图不在包中。

## 历史代码兼容
animation/render.py与animation/config.json保留原FFmpeg定制方式，属于历史兼容入口；网页不执行它们，也不使用旧message_lines两个元素作为两个输入框。网页重建使用附件overlay-video-card工具包和根目录card.json，命令见BROWSER-PACK.md。web/、check/、dist/是本地构建目录，未提交仓库。
