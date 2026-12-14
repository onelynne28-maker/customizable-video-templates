# A Christmas Letter, Just for You · 迟到的一封圣诞信 V2

竖屏 720 × 1280，30 fps，14 秒，共 420 帧。video/base.mp4 是无声画面，preview/cover.jpg 取自第 11 秒，preview/contact.jpg 依时间顺序展示关键帧。

## 动态预览

![纸偶圣诞剧场](preview/sample.gif)

[有声完整样片](preview/sample.mp4) · [定制配置](animation/config.json)

## 定制文字

修改 animation/config.json 中的五项字符串。title 为贺卡标题，recipient 为称呼，line1 和 line2 为两行祝福，signature 为落款。每项会缩小至 451 像素宽以内。建议英文标题不超过 18 个字符，正文每行约 38 个字符。中文依赖系统回退字体。片头剧名和舞台铭牌固定在 stage.html 中。

## 本地预览与导出

在模板目录中，使用 Node.js 20 或更新版本、Google Chrome 和支持 libx264 的 FFmpeg。首次运行 `npm install --no-save playwright`。之后运行 `node render.cjs` 导出 video/base.mp4。运行 `node render.cjs 4 5 6 7 8 9 11` 可单独导出对应秒数的 JPG。实时预览可运行 `python3 -m http.server 8000 --bind 127.0.0.1`，在浏览器打开 [无声循环预览](http://127.0.0.1:8000/stage.html)。

## 舞台动作

- 0–4 秒，红幕开启，驯鹿与信封进入雪地。两根提线始终随关节运动。
- 4–6 秒，鹿鼻的星光落在雪花火漆上。封盖绕上沿翻起，露出酒红色内衬。
- 6–8 秒，对折的贺卡从口袋升起，信封降至雪坡后，卡片从中缝展开，村庄和树升起。
- 8–10 秒，第二颗星光抵达树顶，灯光从树冠逐层点亮，文字逐行出现。
- 10–14 秒，五行文字静止保留，驯鹿低头谢幕。

全部视觉元素、纸纹和运动均由 stage.html 的 Canvas 代码绘制。Great Vibes 与 Libre Baskerville 字体依照 SIL Open Font License 1.1 分发，许可与版权见 fonts 目录中的两份 OFL 文件。

## 新版配乐与导出
`preview/sample.mp4` 为带配乐的成片，`video/base.mp4` 为独立无声画面。`node render.cjs` 将重绘画面并自动混入 `audio/music-14s.mp3`。需要改音乐时替换该文件即可。

音乐由 SolGrid 的 ElevenLabs music_v2 生成，纯器乐；本次实际费用4.55 Spark。原始返回音频约15.047秒保存在audio/music-original.mp3，已截取14秒并在最后1秒淡出。音乐授权依照生成服务及账户适用条款，未标为CC0，不含艺人/现有曲目模仿。

本次视觉优化由用户指定的 gpt-6.3-astra、high 推理等级完成。全部画面仍为代码绘制。

## 包结构与上架
无声参考底片在video/，程序化叠加说明和定制配置在animation/，独立配乐及原始生成音频在audio/，样片/封面/关键帧在preview/。所有视觉都由stage.html生成，定制时重绘，不调用视频模型；无声视频仅作缓存参考。
标题：纸偶圣诞剧场·一封给你的信；一句话：A tiny paper theatre unfolds a Christmas wish just for you.
定制售价price_spark=null，待商家设定；本次上传和代码制作无新增模型费用，历史音乐生成费用4.55 Spark。
未实现用户录音和BGM上传接口，表单只开放五项文字。全片无生成画面、无儿童角色；素材和版权说明见字体许可及音乐服务条款。
