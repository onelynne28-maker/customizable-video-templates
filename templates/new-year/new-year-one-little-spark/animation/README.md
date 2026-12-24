# 15秒可编辑祝福模板

总长15秒，30fps、450帧、720×1280。0–9秒故事画面，9–15秒代码叠加；全程使用同一动态底片，不额外追加片尾。

环境：Python 3.10+、带drawtext/libfreetype的FFmpeg及FFprobe；无需pip依赖。字体Libre Baskerville及OFL许可附在fonts/。

编辑config.json中的year、title、recipient、message_lines和signature。正文最多两行；脚本实测字宽，超出版位时要求缩短，不擅自缩字号。

生成15秒动态底片并保存到video/base.mp4后运行：

```sh
python3 animation/render.py
```

也可指定外部底片与输出：

```sh
python3 animation/render.py --base /path/to/base.mp4 --output /path/to/card.mp4
```

bgm、voice默认null，当前没有配乐素材；未传音频时输出一条静音音轨。可填相对于config.json的音频路径。录音从7秒进入、最多8秒，期间BGM降低10dB。底片中的原音轨不进入合成。readability_gradient控制柔和透明深蓝渐变。

脚本拒绝不足15秒的底片，不补静帧；输出后核验450帧、分辨率、总时长与单音轨。背景是否在尾段持续运动、建筑是否避开文案区域仍需根据实际底片审阅，脚本不把这些视觉条件视为自动通过。

当前分镜是历史草稿，尚无新版正式底片或贺卡成片。

已用独立的15秒动态测试图验证默认静音合成、BGM加录音混音、无渐变分支、超宽文本拒绝与超过15秒配置拒绝。两条验证输出均为450帧、15秒、单音轨。验证片使用临时目录并已清理，不是正式样片；结果见verification.json。

更新：2027与Happy New Year固定为Great Vibes金色发光花体，含动态星点；不属于订单可改字段。仅收件人、祝福、署名可改。audio/sfx.wav为本地原创合成音效；音乐尚待费用确认。
