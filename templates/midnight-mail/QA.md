# 午夜来信 Midnight Mail — 上架候选包验收摘要

## 已完成
- 使用用户提供的 overlay-video-card-skill.zip 原版引擎及原版 card.mjs build，成功生成正式 web 文件结构。
- 官方 grid 11 / 12.8 成功；官方 check 实际执行中英文短/长/示例、五款字体、页面预览、浏览器导出。
- 官方 check 未报告文本溢出、重叠、出界、字号或素材路径问题；官方 sheet.jpg 已人工查看。
- 浏览器加载实际组件，390px 手机宽度预览成功；brief.json 来自官方组件的静态 brief 方法。
- 原版 check 报告两项失败（本机 Chrome for Testing Linux 的 AAC 编码器不可用，自动回退录制 VP9）：成片 VP9 非 H.264；网页回退警告 NotSupportedError。未经修改原版检查规则，不将此结果称为正式通过。
- 兼容样片使用同一官方引擎绘制透明叠层，以 FFmpeg 30fps 按原时基合成，保留底片音轨。720×1280，H.264/AAC，一条音轨，436帧，14.533秒，严格解码通过。音频沿用官方 build 的源混音，未新生成配乐。
- 按官方 pack 的文件命名、目录和 listing/brief/credits 结构整理候选 ZIP，ZIP CRC 和引用路径均通过；无网页引擎或作者代码混入。

## 最终上架前
- 需在支持 H.264/AAC 编码的 Google Chrome（例如作者正常 Mac Chrome）上，用原工具包运行 node scripts/card.mjs pack <卡目录>，完成真正的浏览器导出。当前 ZIP 是结构兼容候选包，不是官方 pack 无错误通过的最终发布包。
- 作者已于 2026-12-24 确认素材授权及公开上传；具体模型、音轨来源仍按实际已知信息记录。
- 当前平台说明未提供用户自行上传入口；经上述复验、授权审核后由站点同事部署。未上传及未扣 Spark。
