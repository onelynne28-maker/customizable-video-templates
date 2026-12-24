# 午夜来信 · Midnight Mail

一辆载着猫咪和烟花的红色汽车驶入午夜雪城。3、2、1倒计时后烟花绽放，原片的信封飞出，个性化新年信纸随后显现。

- 竖屏 9:16；源片 1080×1920、30 fps，14.533 秒；网站候选样片 720×1280 H.264/AAC。
- 用户可定制收件人、祝福、署名、照片、字体、相框及最长 5 秒的录音。
- 默认标价 50 Spark；未正式上线。
<img src="preview/sample.gif" alt="午夜来信动态预览" width="240">

- [有声样片](preview/sample.mp4) · [封面](preview/cover.jpg) · [正式工具包配置](card.json) · [兼容候选 ZIP](release/midnight-mail-candidate.zip)
- 素材保留原片声音，未新增音频模型。
- 目录：video/ 无字底片；audio/ 原片混音；animation/ 透明固定层；preview/ 示例照片和样片；card.json 为 overlay-video-card 配置。

## 复验与上架

将当前目录与原版 overlay-video-card 工具包并排放置，在正常 Chrome 环境的工具目录运行：

```sh
npm install
node scripts/card.mjs pack ../midnight-mail
```

官方 build 与 grid 已成功。官方 check 的文本排版无报错，但 Linux 测试浏览器不支持 AAC 编码，因此回退录制 VP9，正式 pack 尚未无错误通过。release 中 ZIP 为格式兼容候选包，样片通过原引擎绘制与 H.264/AAC 离线编码；发布前须正常浏览器复验。见 [验收摘要](QA.md)。作者已确认本项目素材授权及公开上传。
