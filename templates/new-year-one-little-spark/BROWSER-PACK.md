# 网页可填写贺卡包 · 新规范

正式上架包：browser/new-year-one-little-spark.zip。解压得到card.json、base.mp4、base.mp3、still/、listing.json、brief.json、cover.jpg、sample.mp4、LICENSES.md，无渲染代码。50 Spark为本次提供文档的默认导出价格，并非生成成本或已发生扣费。

## 固定与可编辑
- 固定：2027 / Happy New Year金色发光花体、动态星点、底片和15秒总长。固定图形由现有代码合成进入video/title-base.mp4，不是模型生成文字；原始无字底片video/base.mp4仍保留。该做法采用文档允许的“固定标题直接画进底片”。
- 可编辑：to收件人、msg一整句祝福、sign署名；祝福自动折行缩放，不拆成两个输入框。支持中文与英文，五种正文字体。
- 无照片、无配色选项，不向客户开放固定标题。可选录音10秒开始，最长5秒，播放时背景降低。
- 10.65秒起依次显示可编辑文案，约11.5秒全部到齐，末尾至少3秒清晰可读。无额外片尾停顿，总长15秒。

## 共用引擎
browser/engine-runtime.zip是用户提供工具包中原版video-card.js与fonts/的独立归档，所有卡共用，勿塞入正式卡片ZIP。部署到站点/video-card/后使用：

```html
<script src="/video-card/video-card.js"></script>
<solgrid-video-card src="/cards/new-year-one-little-spark/card.json" lang="en"></solgrid-video-card>
```

登录、扣费与分享需要网站接入，静态仓库不会自动收款，也没有发布到Solgrid网站。

## 重建与验证
使用此次用户提供的overlay-video-card-skill.zip解压工具包，在工具目录运行：

```sh
npm install
node scripts/card.mjs build /path/to/new-year-one-little-spark
node scripts/card.mjs look /path/to/new-year-one-little-spark
node scripts/card.mjs check /path/to/new-year-one-little-spark
node scripts/card.mjs pack /path/to/new-year-one-little-spark
```

card.json是网页唯一配置源。web/、check/、dist/为本地生成目录，不提交GitHub；验证后将正式ZIP复制到browser/，把样片和检查图复制到preview/。原FFmpeg脚本作为历史兼容渲染方式保留，网页无需执行它。

## 检查与限制
已用本机Chrome在390像素手机视口测试中英文、最长/最短/示例文案、五款字体，并实际浏览器导出H.264有声MP4；检查图见preview/web-check-sheet.jpg。尚未用实体手机Safari/Edge实测。商业授权以Solgrid对应生成服务及账户条款为准，未独立核实不限客户复用许可；生成音效不标记CC0，credits已如实注明。
