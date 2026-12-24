/* SolGrid 视频贺卡引擎 <solgrid-video-card>，由 engine/build.mjs 从 engine/src/ 合成，别直接改这个文件 */
(() => {
'use strict';
const CSS_TEXT = ":host{display:block;position:fixed;inset:0;z-index:var(--card-z,40);background:#000;color-scheme:dark;overscroll-behavior:none;contain:layout style}\n:host([hidden]){display:none}\n#app{--lime:#d8fc61;--on:#1b2112;--field:#1e2125;--line:#3a3e44;--ink:#f4f4f5;--dim:#a5a9b1;--safe:env(safe-area-inset-bottom,0px)}\n*{box-sizing:border-box;margin:0;padding:0;min-width:0;-webkit-tap-highlight-color:transparent}\n[hidden]{display:none!important}\n#app{font:15px/1.4 Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-text-size-adjust:100%}\nbutton,input,textarea{font:inherit;color:inherit;border:0;background:none;outline:none;-webkit-appearance:none;appearance:none}\nbutton{cursor:pointer;touch-action:manipulation}\nbutton:focus-visible{box-shadow:0 0 0 2px #000,0 0 0 4px var(--lime)}\nbutton:active{opacity:.8}\ninput,textarea{-webkit-user-select:text;user-select:text}\n#app{position:absolute;left:0;top:0;width:100%;height:var(--h,100%);overflow:hidden;overflow:clip;background:#000;text-align:left}\n#blur{position:absolute;inset:-40px;background-position:center;background-size:cover;filter:blur(28px) brightness(.42);transition:background-image .4s}\n#stage{position:absolute;inset:0}\n#card{position:absolute;left:0;top:0;width:100px;transform-origin:0 0;transition:transform .55s cubic-bezier(.3,.8,.25,1);will-change:transform}\n.still #card{transition:none}\n#hole{position:absolute;overflow:hidden}\n.edge{position:absolute;left:0;top:-97%;width:100%;height:100%;transform:scaleY(-1);filter:blur(14px)}.low{top:97%}\n#pic{position:absolute;background:#111}\n#pic>*,#frame{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:fill}\n#still2,#film{opacity:0}\n#still2{transition:opacity .35s}\n#still2.on,#film.on{opacity:1}\n#film::-webkit-media-controls{display:none!important}\n#forname{position:absolute;left:4%;right:4%;top:86.6%;height:11%;display:flex;align-items:center;justify-content:center;white-space:nowrap;color:#2b2622}\nheader{position:absolute;left:0;right:0;top:0;padding:10px 14px 46px;background:linear-gradient(rgba(0,0,0,.96) calc(100% - 48px),transparent);pointer-events:none;transition:opacity .25s}\nheader>*{pointer-events:auto}\n#bar{display:flex;align-items:center;gap:12px;height:40px}\n#back{flex:none;width:40px;height:40px;margin-left:-8px;border-radius:50%}\n#back svg{display:block;width:24px;margin:auto;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}\n#prog{flex:1;display:flex;gap:5px;list-style:none}\n#prog li{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.28)}\n#prog .on{background:var(--lime)}\nh1{margin-top:8px;text-align:center;font-size:clamp(25px,7.6vw,31px);font-weight:750;line-height:1.2;letter-spacing:.01em}\n#sub{margin-top:4px;text-align:center;font-size:14px;color:rgba(255,255,255,.82)}\n.typing h1,.typing #sub{display:none}\n.typing header{padding-bottom:14px}\n.tight header{visibility:hidden}\nfooter{position:absolute;left:0;right:0;bottom:0;padding:44px 16px calc(18px + var(--safe));background:linear-gradient(transparent,rgba(0,0,0,.86) 44px,#000);transition:transform .4s cubic-bezier(.2,.8,.2,1)}\n.typing footer{padding-bottom:10px;padding-top:14px;background:rgba(0,0,0,.92)}\n.playing footer{transform:translateY(105%)}\n.playing header{background:none}.r:not(:focus-within) em{display:none}\n.playing header h1,.playing #sub,.playing #prog,.playing #back{visibility:hidden}\n.block{display:flex;border-radius:14px;overflow:hidden;background:var(--field);border:1px solid var(--line)}\n.rows{flex:1}\n.r{display:flex;align-items:center;min-height:54px}\n.r+.r{border-top:1px solid var(--line)}\n.r span{flex:none;width:68px;padding-left:14px;font-size:13px;color:var(--dim)}\n.r input{flex:1;height:54px;padding-right:8px;font-size:17px}\n.r em,.tip em{flex:none;padding-right:12px;font:13px/1 Inter,sans-serif;color:var(--dim)}\n.full{color:var(--lime)!important}\n.r.bad{animation:nope .3s linear;background:rgba(216,252,97,.14)}\n@keyframes nope{25%{transform:translateX(-7px)}50%{transform:translateX(7px)}75%{transform:translateX(-3px)}}\n::placeholder{color:#7d828b;opacity:1}\n.ok{flex:none;width:96px;background:var(--lime);color:var(--on);font-size:17px;font-weight:700}\n.big{display:block;width:100%;height:52px;border-radius:26px;background:var(--lime);color:var(--on);font-size:17px;font-weight:700}\n.gift{margin-top:10px;font-size:14px;line-height:20px;text-align:center;color:var(--dim)}\n.two{display:flex;gap:10px;margin-top:10px}\n.two button{flex:1;height:50px;border-radius:25px;border:1px solid var(--line);background:var(--field);font-size:16px}\n.two .main{flex:1.7;background:var(--lime);border-color:var(--lime);color:var(--on);font-weight:700}\n.wishes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.wishes button{min-height:78px;padding:8px 12px;border-radius:14px;background:var(--field);border:1px solid var(--line);font-size:15px;line-height:1.32;text-wrap:balance}\n.wishes .on{background:var(--lime);border-color:var(--lime);color:var(--on)}\n.own{width:100%;height:48px;margin-top:10px;border-radius:24px;border:1px solid rgba(255,255,255,.5);font-size:16px}\n.tip{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:15px}\n.tip em{margin-left:10px;padding:0;flex:1}.tip button{height:32px;margin:-6px 0;padding:0 13px;border-radius:16px;background:var(--field);border:1px solid var(--line);font-size:14px}\ntextarea{display:block;width:100%;height:76px;padding:12px 14px;font-size:17px;line-height:1.4;resize:none}\n.photo{display:flex;align-items:center;gap:12px;padding:10px 14px}\n.photo img{flex:none;width:52px;height:52px;border-radius:8px;object-fit:cover}\n.photo p{flex:1;font-size:14px;color:var(--dim)}\n.tone{flex:none;height:32px;padding:0 12px;border:1px solid var(--line);border-radius:16px;background:none;color:inherit;font:inherit;font-size:13px;white-space:nowrap}\n.photo+.rows{border-top:1px solid var(--line)}\n.col{flex-direction:column}\n.mic{display:flex;align-items:center;gap:14px;padding:12px 14px;min-height:84px}\n.mic button{flex:none;width:60px;height:60px;border-radius:50%;background:var(--lime);color:var(--on)}\n.mic svg{display:block;width:26px;margin:auto;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.mic div{flex:1}\n.mic b{font-size:16px;font-weight:600}\n.mic small{display:block;font-size:13px;color:var(--dim)}\n.mic i{display:block;height:4px;margin-top:8px;border-radius:2px;background:linear-gradient(var(--lime),var(--lime)) 0/var(--p,0%) 100% no-repeat rgba(255,255,255,.16)}\n.rec button{background:#ff5247;color:#fff}\n.look{display:grid;grid-template-columns:36px 1fr;gap:10px 6px;align-items:center}\n.look p{font-size:13px;color:var(--dim)}\n.strip{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}\n.strip button{padding:0 0 5px;border-radius:10px;background:var(--field);border:1px solid var(--line);overflow:hidden;font-size:12px;line-height:1.3;color:var(--dim)}\n.strip .on{border-color:var(--lime);box-shadow:inset 0 0 0 1px var(--lime);color:var(--ink)}\n.strip span{display:block;white-space:nowrap}\n.strip b{display:block;height:40px;line-height:42px;font-weight:400;font-size:23px;color:var(--ink);white-space:nowrap}\n.strip u{position:relative;display:block;height:60px;margin:6px auto 4px;aspect-ratio:9/16;background-size:cover;background-position:center;text-decoration:none}\n.strip u img{position:absolute;inset:0;width:100%;height:100%}\n.strip s{display:block;width:20px;height:20px;border-radius:50%;border:1px solid rgba(255,255,255,.4)}\n.palette button{display:flex;align-items:center;justify-content:center;gap:7px;height:36px;padding:0;font-size:13px}\n.chips{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:8px;margin-bottom:12px}\n.chips button{height:44px;border-radius:12px;background:var(--field);border:1px solid var(--line);font-size:15px;white-space:nowrap}\n.chips.n5{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.chips.n6{grid-template-columns:repeat(3,1fr)}\n.go{display:flex;align-items:center;justify-content:center;gap:10px}\n.go small{font-size:14px;font-weight:600;opacity:.75}\n.pay{text-align:center;margin-bottom:14px}.pay b{display:block;font-size:19px}.pay p{margin-top:2px;font-size:14px;color:var(--dim)}\n#mk,#out{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;visibility:hidden}\n.making #mk,.got #out{visibility:visible}\n.making #prog,.got #prog{visibility:hidden}\n#hand,#pick{position:absolute;opacity:0;pointer-events:none;transition:opacity .2s}#hand.on,#pick.on{opacity:1}#app:not(.making) :is(#hand,#pick){opacity:0}\n#hand{width:0;height:0;transform:scale(var(--z,1))}#hand svg{position:absolute;left:-4px;top:-3px;width:26px;height:26px;fill:var(--lime);stroke:#111;stroke-width:1.6;stroke-linejoin:round;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))}\n#hand b{position:absolute;left:19px;top:18px;max-width:150px;padding:0 9px;border-radius:12px;overflow:hidden;background:var(--lime);color:var(--on);font-size:13px;font-weight:650;line-height:24px;text-overflow:ellipsis;white-space:nowrap}#hand b:empty{display:none}#hand.flip b{left:auto;right:-4px;top:24px}\n#pick{border:1.5px solid var(--lime);border-radius:4px}\n.job{padding:16px;border:1px solid var(--line);border-radius:20px;background:var(--field)}\n.by{display:flex;align-items:center;gap:12px;min-height:44px;font-size:17px;font-weight:650;line-height:1.3}\n.by b,.by img{flex:none;width:44px;height:44px;border-radius:12px;object-fit:cover}.by.on b,.by.on img{border-radius:50%}\n.by b{background:var(--lime);color:var(--on);font-size:21px;line-height:44px;text-align:center}\n.by span{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}\n.num{display:flex;align-items:baseline;justify-content:space-between;margin:10px 0 8px}.num b{font:700 46px/1 Inter,-apple-system,sans-serif;font-variant-numeric:tabular-nums}.num span{font-size:14px;color:var(--dim)}.full .num span{visibility:hidden}\n.bar{position:relative;height:12px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.16)}\n.bar i{position:relative;display:block;width:0;min-width:12px;height:100%;border-radius:6px;overflow:hidden;background:var(--lime)}\n.bar i:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,transparent 25%,rgba(255,255,255,.6) 50%,transparent 75%);transform:translateX(-80%);animation:run 1.4s linear infinite}.full .bar i:after{display:none}\n@keyframes run{to{transform:translateX(80%)}}@keyframes slide{to{transform:translateX(194%)}}\n#skip{position:absolute;right:14px;bottom:calc(20px + var(--safe));height:38px;padding:0 18px;border-radius:19px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.4);font-size:14px}\n.two.even button{display:flex;align-items:center;justify-content:center;gap:7px;flex:1}.share svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.job.idle .num{display:none}.job.idle .bar{margin-top:12px}.job.idle .bar i{width:34%;animation:slide 1.1s ease-in-out infinite alternate}\n.link{display:block;width:100%;height:48px;padding:0 16px;border:1px solid var(--line);border-radius:14px;background:var(--field);color:inherit;font-size:16px;text-overflow:ellipsis;cursor:pointer}\n.main.done{display:flex;align-items:center;justify-content:center;gap:7px}.main.done svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\n.replays{display:flex;justify-content:center;gap:10px;margin:-42px 0 18px}.replays .replay{margin:0}\n.replay{display:block;margin:-42px auto 18px;height:36px;padding:0 18px;border-radius:18px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.4);font-size:14px}\n#toast{position:absolute;left:50%;bottom:calc(270px + var(--safe));z-index:9;transform:translate(-50%,8px);padding:10px 18px;border-radius:20px;background:#fff;color:#111;font-size:14px;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}\n#toast.on{opacity:1;transform:translate(-50%,0)}\n.up{animation:up .35s both cubic-bezier(.2,.9,.3,1)}\n@keyframes up{from{opacity:0;transform:translateY(18px)}}\n@media (max-height:700px) and (max-width:899px){.strip b{height:34px;line-height:36px;font-size:21px}.strip u{height:48px}.look{gap:7px 6px}.two{margin-top:8px}}\n@media (max-height:600px){.wishes button{min-height:62px;font-size:14px}h1{font-size:23px}footer{padding-top:30px}header{padding-bottom:30px}}\n@media (min-width:900px){\n:host{position:relative;inset:auto;z-index:auto;height:var(--card-height,100dvh);min-height:600px}\n.strip b{height:46px;line-height:48px;font-size:26px}.strip u{height:76px}.look{gap:14px 8px}.two{margin-top:18px}\n#stage{left:max(0px,calc(50% - 600px));right:50%}#blur{filter:blur(40px) brightness(.2)}\nheader,footer{left:calc(50% + 40px);right:auto;width:min(432px,calc(50% - 64px));background:none;padding:0 0 0}\nheader{top:calc(50% - 236px)}\nfooter{top:calc(50% - 92px);bottom:auto}\nh1{text-align:left;font-size:34px;margin-top:22px}#sub{text-align:left;font-size:15px}\n.playing footer{transform:none;visibility:hidden}\n#skip{right:auto;left:calc(50% + 40px);bottom:50%}\n.replay{margin:0 0 14px}.replays{justify-content:flex-start;margin:0 0 14px}.edge{display:none}.pay{text-align:left}\n#toast{left:calc(50% + 256px);right:auto;transform:translate(-50%,8px);bottom:60px}#toast.on{transform:translate(-50%,0)}\n}\n@media (prefers-reduced-motion:reduce){#card,footer,#still2{transition:none}.up,.r.bad,.bar i:after{animation:none}.job.idle .bar i{animation-duration:3s}}\n@media (max-width:374px){.chips button{font-size:13px;padding-left:0;padding-right:0}}", HTML_TEXT = "<div id=\"app\"><div id=\"blur\"></div><div id=\"stage\"><div id=\"card\"><img class=\"edge\" alt=\"\"><img class=\"edge low\" alt=\"\"><div id=\"hole\"><div id=\"pic\"><img id=\"still\" alt=\"\"><img id=\"still2\" alt=\"\"><video id=\"film\" playsinline preload=\"auto\"></video><canvas id=\"ink\" width=\"1080\" height=\"1920\"></canvas></div></div><img id=\"frame\" alt=\"\" hidden><p id=\"forname\" hidden></p><canvas id=\"mk\" width=\"720\" height=\"1280\"></canvas><i id=\"pick\"></i><div id=\"hand\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 2.5 20 11l-7 2.2L9.6 20z\"/></svg><b></b></div><video id=\"out\" playsinline></video></div></div><header><div id=\"bar\"><button id=\"back\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\"/></svg></button><ol id=\"prog\"></ol></div><h1 id=\"title\"></h1><p id=\"sub\"></p></header><footer id=\"foot\"></footer><button id=\"skip\" type=\"button\" hidden></button><p id=\"toast\" role=\"status\"></p></div>";
// 中文字体切片表（tools/fonts.py 生成）：第几片里有哪些字。后面 more 是繁体，只有楷体有。
const CJK_CUT = ['，。！？、；：“”‘’（）《》—…·～圣诞快乐平安喜新年好运亲爱的爸妈爷奶外公婆姐妹哥弟老宝贝朋友同学师愿你我他她们一起过冬天雪花礼物幸福健康温暖想念谢永远陪伴吃饭团圆回家抱笑开心祝片用动个不上成出在图和面时是字画到点人后文发作卡下与有标预节里品数色格线分览可示头能本页视只场镜自做件中子手写生来每实机对布单要小工定接行落按方景具版前频配合这条大变光例间进地照复结音体题入关纸全第主词转现制内拍模感次三最台选从收放产日段原效换目么加提位或价','着带两张了口约给门风为重把报看表解型窗案名化打代户明部层已电路板说再键都秒整包推事类者认交计多参笔亮长规录先度道网据改以式无并屏码那比法逐排牌尾会号没果热英器影步读态调幕形完需量印信素程核角设被什边容经创签就剪讲传流墨白真切游帧理火费星空确句意高材语源水环装话','像通翻未月桌留己商指美记去短样项适元款直气考向索持二停问技查检种首正置框贺觉盘支证走叠封底达飞站展验套组当块系弹告立灯期更背测等算贴状越满叶由静保南构付途取列旅载书任声随周清辑求几连拉建戏恩份红折应导车反编修得搜架也注派圈演章闻海各请毛速夜四脚万力情试沿压黑瓜','端志慢扫差刻称统批界之评它房城性十值跟还库盒相队集轮移播使其五处级增见金怎务缓描默失故身课升拖令命档存所奏引何序住鸡区活则树波义如跑别于论右客止哪教限独绿染售木西免冷知市链准控质常特双跳击掉国盖针倒玩断插近东滚众依缩径菜渲资拼藏锁低审顶找少显输筹冲功钟球科息旧','即旁典顺但季竖围权账餐备焦管续零普刷广墙必候利错史官深充彩始颗补拆额左观尺厂术积皮绘占超稿穿让朱替半拿缺侧因硬孩服许虚眼送终致识总室承丝局待淡历粉及率箱群否杯订供截另业呈浏退议透才估余优滑歌船世含划厨基匹败栏宣附专蓝须轻仓料填缝互帖消固媒吸斜决营际卖屋而铺店货','社云寸销扇座启离降抽黄束除六简轨干暗粒草触阶颜轴太邮距联纹共爆漫聚判择邀响晚池答骤曲闪微刀挑然票士密往循旋阅橙油廊挂根属归扣执齐今散靠舞借强险呼坐汇剧苹言砸衣谁将拟至细纯偏克很悬秋造员幅托航副浮铁述混灰异些战略又址揭早钮射投返均策范露摆摇钱街马卷烤绕州追举闭授','倍护北末浪横弧暂境脸米阳博符延足误便百势买扩斗维夹映胶土突赛仍司糖蔓倾抓奖寄七石且受巾登股此柱泡斯详负删戳操破宠析该非枫艺扁旗谱瑞宽串校荐覆习研鼠雨孔跨堆桥精蜡古晕监痕叙摘膜掌灵财剩母磁释继询极液碎顾搭拢遮雕智飘女碰隔渐牛绪伸唯撕欧象槽班私协练院儿冰寓络陈椅域','尘撞骨仅绝遍乱莓馈奇忆坡盏稳赖难兵融京粘绣软册食厅擎璃玻享八训阵探摄递烟税杀汽听允潮山拽朝杂柔避政俯初括楼跌剖龙办助岸易瓶钩千猫九民炸裂锅塔守宫毡亿促壳渠献纪军居漂纳镇兼冒振沉责律璋贡河裁歪谜驱抖铅罩访励林虹吉晨腰滴禁筒麦尖燕减塞帮螺血领争死踪青春晃某刚糊蒸鸟','假垫挡帽绳采急暴湿钉防隐德辉钻匀挤箭迁抠松洗勾味园够庭残睡聊诗赞碑缘脑舍获介仪漆珠购醒凭署袋珀琥疑职勺惯辨婚沙神思摩瞬织陶伞汁港壁酒铃顿恢熟芯遥握攻晓竞震杆概槛豪刺望冻帝蹈紫谅迹馆坏峰擦究筛江雾尔盟绑警钥亚华滤玉饰弦浅甩储况叫烧羽脉叉巧招瓷赢踩邻尼紧戴午汤洪溢','痛丁丢尚橱久净岛严乎匣床涂若饮驻咖宿渡狗琴遇啡楚治碗荷赤寻械父王胡诉鹿幻撑涨诺却怀挪撤棵田童谷阻堂廓柴祥肉吊宾炉闸骑侣咔唱粗薄鼓佣掠柜砖察梯氛崩巨村梦闹伤抬拒武累虎鞋临扭敲晒李础综羊荧椒耗弱竹贵趋朗湖肤较障函岁枚橡睛缕契拥搬栈棒烫雷偷兜徐抢涌病诀迭饱卦币朵省磨','筑蒙裹野俗塑胸衬饼凝惠拱损皇祖臂跷毯眨译医弃篇衰雄懂盯耳讯迟钢锚香央惊涟漪漏澳赶征抵棉盐般钨陷乡伙吗姿施溃辆匙寿昏殿腾辈麻培宋梗甜罐兄吐奔搞激簧绒辞卜妆岗嵌巴欢添燃矩威幂弯敷森荡凑喂柄柬湾绍药跃逃孤宜抉捏涉炮牙猜逻坊摊栋灶男疗鉴阴仰侦傍夏愈披拦泻焰盲缀蛋彼棕渍','溅贯遵噪岔帜救族棚洞穗迷酱雅仙伏刹坠尽拨捕榄橄浸租笆篱脱芥蓄薯卫纵绩莱垂庄晰杏植烁烛眉纤锂隧颈兴吹啪恐恒扬担旺浓眠稀缉茶袖诚驯魔伦似宗巡怨仿捆梁砍绷谋铛丑勒吧姓宴履徒敛泥篷育脖腿陆吻孙憋抄抹棱泪洋瞳肖脊誉银阈敬瀑翼袱豆偶坑帐抛攒泛罗耙莉衔铸伍券嘴屿旬洲烘爬蹲韩','鱼凉徽扑撮晾炼申盗秘糯衫凤富屑扔携枝泵益睁肩苗迎镂鞘劳奥尸拓挥敢瓣舒荣郎阿俩厌哈尊废忙昼晶氏粮迪铜霓髓哭喻嘉坛宏帘府弊怪悚榜污遗陌凿叛哲扳摸桃汉汗泄灭熨筝逊休伪养屈幽撒敏棋疾矛蛇裱辅龄予凌刊坞嫌尝希席拙挨捡掷栅舰苦襄谈趁趣逆郑囊枯檐洒溶瓦睑稚笼箔绸郭隆霜黏危柠','桶毒润滩熊盾良赚蹦逗逝乘俄兰凶喝嚓峙拴捧氧牢牵硅稠苏虑驰丘丰俏割卸厚委娱忧榨檬淮症篮纲裙赠铬铲陵驾企兔匠咨善喊嗒宇扮扰暮柯毕洁淀狼耐胜逢靴鲜丫僵彰扉扶拾搡沾盛磕簇菊藤迫锡锯阁驶丙亡伟唤塌夕婴恋敌曾梭毁甲皱砂筐腕莫踢违逼锦魂佩刘咬圳宙川忽怕怖梢椭榻济涡熄禅纽罢膨','蔚铭削吴哑壶悄捞摞既曝曼桩潜濠狠盆碍纶芦袭褐鄱铝锋丽佳傻厕咚哼妇娃宅屉幼惨抗捷掩擀曹枕淘烬狐矮簿糕聘舟艾葫蒲薛蛙褪踮酬阱鲁兑兽农冥吵哒埋姜帅悉愚慌拧拷掀搅枪洇浇烈煌熔狭秤笺缎翅膝袜讨诊诏趴跋锈锹驳黎齿仗伐催凸勤厢坚墩妥娘届庙御拎拔搁朔杰沈炊烊狮狸玫罪耦茂薪蝴蝶','谓谣谥辟雏丸丹乌傅劲厄囚堵害帚弩徙戒拳措旨杖欣炖烹窄罚肯膀蒂貌踏迸遘遭铳锤霞饪饵龟仁侄刮勋募召叮唇喷夫夸庐戚旦梳殃沟涤狂瑭疏矢秦糟翘艘萨葱阔鸦井侠凹剑努匾呢困寺帕彻抚押拇揉斑晴焙煮珍盔砌祭秆稍纠纨纫绔绵缴胀胞艇茨虽衡辛镭闷饿佐俱刨叭君咒喇嘱嘲囱垛尤尿廉彦忠慎撰','昭晋楷津淋渗溯烯熬瑰畅疫砧笨籽繁纺耀腥蚁蜜襟谨赭锐锥镑闲颁颤鼻丞党凳剥劣吞堡夺妨姚娅宁宕弄忍惦捉揣援敞斤桂歉歧汐汴泰澄焊煽犬犯疼眩矫秃缆脏舱芒芳芹董诈豁赏躬钴锣馨魄亏亦侵俘偿勃卧叹咪唐姆帆役扛摔撇擅旷昨晦枭欲洼洽滥灾炫烦煎爵珊瑚番竟籍腔莲著蛛蜘裤诱趟邓郁靶鞠骗','骸鹜乳伊侃僧冠刃劈劝勿厘县嗓垒姑廷捐掺梨棣毫沧涿漠狱猛玄盈睦磅絮臣艮芽茄虾蚂蜂袍讼诡谎谐赵跤酸钛陡革鞭鳅乏亭凡剔卓厉吱哗啵嘀圜垄妻岭崖巫庸弑弓怒恰悔悲愁愉慈慰懒戊扎拐挖挣搓撼杉棂橇欠泼泽洛浆涸滞烂爽牧猪瑜甚疯皆眶秀稻箫纱绎翁胆脆腮腻舀芭苟萝蓟蕾辫辽邦钓铰阑霉靛','颠骼鼾丈伯傲凯勇勉叔叨吓咯哄嘟壮夷奢妙婉岩岳峡崇庆庶弥恶戈抑拣挺昂朕杭桠梅椋殊汰泸浙浴涵淤漕澡炭玛琶疲硫祯秩糙纬绽缄缠耶聋肠胁膈舅芬茬萌蛊蛮褶赂赌践躲躺辊辜铂镲阏骰鸣丛乙亥仇伽佛倦儒刑匈匿咕啦嗡嗤嘘圾垃垮塘墟奴妫嫁宸寰巷帷弗恨您扯拜掖掰攀敦斥斩昌朴杠杪栽椽楞橹','檀氨沫泊淆淇淹溪滕瀛炽烙焉牲牺玲琐璧畸眦瞌瞎穷窃窥竭粥羞翠肃肋肥胖膳舌莎菌菲葵虫蚀诅诠贩贸赃赐跪蹭轰辐迈迥郊酵隙韦韧骂骄鬼鲸鸢鸭鹅丧乃仆佬侈倚倩兀兹冈匪匮叼呀呐呵咽哀哽唠唰啃啥喘嘛坤坦埂堤墓奋妖媳嫖嫱孟寇寒尬尴屁屡巍弈徕忌怡恭悠悦惋惜愣挲捎捣捺掘撬擂桑棍楔槟歇','殖毋沪泳渊渴渺溜漉澈澹濒灌烷爪狄狈琅琉琳癖眯督睹硼碳祠笛篝纷缅罄耕聪胎胺腹芝苍茫荒荫菱葩蔽蕉薰藉讶讽诸谍豫贬赴趾蹄蹑轿辙辩迅遂郡酰酷醋钳铆锌镀阐顷馀馋驮驴驼髻魏亘仲侮债僚兆冗冯刿剂卉卑卯卵吕吭吼咆咎咸咻哇哔哦哨哮哺啊啤嗖嘎嘶噗噬噱噼嚼坍坨埙堪堰壬妃妄娇婿媲孕孝','孵宪寂寨屯岂峭峻崎崛庞廿弘彗彷徨忘悖患惑惕惟惧惮愤憾懦戌戮抒抿拗拭挠挫掂掏掸揍搂昵暇朦札杜杨柏栌株桁桅桐棘榫樯欺氢沃沐泣浣涩渔渣溟漩漯焚熏熵狩猎獭琵瓮痣瘦瘾皓眷眸眺瞒矗矶硕碌碟碾祀禾秣稷穴穹窒窝笈笏筋粹粽绗绚绡缢缭羿翰耽肚肢肾胃胧脂腐膏臭舆舵艳苇苔莞菇萄萎萤葡','葬蒋蔬藓藻蘑虞蛟蝉衍衙裔褒褚誓谊贪贫贿赁赦赫躯辰辱逸邪酯酿釜鎏钝钞闰闺隅隶雌雍霸靖颂颅颖飙馅馏骏魅鳞鸿鹤鹩鹪鼎丌丐丕丨丬丶丿乇乍乒乓乔乖乜乞乩乾亍亓亟亠亢亨亩亳亵亻仂仃仄仉仑仔仕仝仞仟仡仨仫仳仵伉伎伛伢伥伧伫伲伶伺佃佑佗佘佚佝佞佟佤佥佧佯佰佴佶佻佼佾侉侍侏侑侔','侗侥侨侩侪侬侯俅俊俎俐俑俚俜俞俟俣俦俨俪俭俳俸俺俾倌倏倔倘倜倡倥倨倪倬倭倮偃偈偌偎偕偬偻偾傀傈傣傥傧傩傺僖僦僬僭僮僳僻儆儇儋儡兕兖兢兮冀冁冂冉冕冖冢冤冫冱冶冼冽凄凇凋凛凫凰凵凼刁刂刈刍刎刖刭刳刽剀剁剃剌剐剜剞剡剽剿劁劂劐劓劢劫劬劭劾勐勖勘勰勹匆匍匏匐匕匚匝匡匦','卅卒卞卟卢卣卤卩卮卺卿厍厝厣厥厦厩厮厶叁叟叩叱叵叻叽吁吆吏吒吖吝吟吠吡吣吨吩吮吲吾呃呆呋呒呓呔呕呖呗呙呛呜呤呦呱呲呶呷呸呻咀咂咄咋咏咐咙咛咝咣咤咦咧咩咫咭咱咳咴咿哂哆哉哌哎哏哐哓哕哙哚哜哝哞哟哧哩哳哿唁唆唉唏唑唔唛唢唣唧唪唬唳唷唼唾唿啁啄啉啐啕啖啜啧啬啭啮啶啷','啸啻啼啾喀喁喃喈喉喋喏喑喔喙喟喧喱喳喵喹喽喾嗄嗅嗉嗌嗍嗑嗔嗜嗝嗟嗣嗥嗦嗨嗪嗫嗬嗯嗲嗳嗵嗷嗽嗾嘁嘈嘌嘏嘞嘣嘤嘧嘬嘭嘹嘻嘿噌噍噎噔噘噙噜噢噤噩噫噶噻嚅嚆嚎嚏嚣嚯嚷囔囗囝囟囡囤囫囵囹囿圃圄圉圊圩圪圬圭圮圯圹圻坂坌坎坜坝坟坩坪坫坭坯坳坶坷坻坼垅垆垌垓垠垡垢垣垤垦垧垩垭','垲垴垸埃埏埒埔埕埘埚埝埠埤埭埯埴埸埽堀堇堋堍堑堕堙堞堠塄塍塥塬塾墀墁墅墉墒墚墼壅壑壕壤壹夂夔夙夤夥夭夯夼奁奂奄奈奉奎奕奘奚奠奸妁妊妍妒妓妗妞妣妤妩妪妮妯妲妾姊姒姗姘姝姣姥姨姬姹姻娄娆娈娉娌娑娓娜娟娠娣娥娩娲娴娶娼婀婊婕婢婧婪婵婶婷婺媚媛媪媵媸媾嫂嫉嫒嫔嫘嫜嫠嫡','嫣嫦嫩嫫嬉嬖嬗嬲嬴嬷孀孑孓孚孛孜孢孥孪孬孰孱孳孺孽宀宄宓宛宥宦宰宵寅寐寝寞寡寤寥寮尉尕尜尢尥尧尹尻屎屐屙屠屣屦屮屹屺岈岌岍岐岑岖岘岙岚岜岢岣岫岬岱岵岷岽岿峁峄峋峒峤峥峦峨峪崂崃崆崔崞崤崦崧崭崮崴崽崾嵇嵊嵋嵘嵛嵝嵩嵫嵬嵯嵴嶂嶙嶝嶷巅巛巢巩巯巳巽帏帑帔帙帛帱帻帼幄','幌幔幛幞幡幢幺庀庇庋庑庖庚庠庥庳庵庹庾廑廒廖廛廨廪廴廾弁弋弛弪弭弼彀彐彖彘彝彡彤彪彬彭彳徂徇徉徊後徘徜徭徵徼忄忉忏忐忑忒忖忝忡忤忪忭忮忱忸忻忾忿怂怃怄怅怆怊怍怏怔怙怛怜怠怦怩怫怯怵怼怿恁恂恃恍恕恙恚恝恣恤恧恪恫恬恳恸恹恺恻恼恽恿悃悌悍悒悛悝悟悫悭悯悱悴悸悻悼惆','惘惚惝惩惫惬惭惰惴惶惹惺愀愆愍愎愕愠愦愧愫慊慑慕慝慧慨慵慷憎憔憝憧憨憩憬憷懈懊懋懑懔懵懿戆戋戍戎戕戗戛戟戡戢戤戥戬戽戾扃扈扌扒扦扪扼抟抡抨抻拂拄拈拊拌拘拚拮拯拶挈挎挚挛挝挞挟挢挹挽捂捃捅捋捌捍捩捭捱捶捻掇掊掎掐掣掬掭掮掳掴掼掾揄揆揎揖揞揠揩揪揲揶揸揽揿搀搋搌搏','搐搔搛搠搦搪搴搽搿摁摅摈摒摧摭摹摺撂撄撅撖撙撩撵撷撸撺擐擒擗擘擞擢擤攉攘攥攫攮攴攵攸敉敕敖敝敫斋斌斐斓斛斟斡斧斫於旃旄旆旌旎旒旖旭旮旯旰旱昀昃昆昊昔昕昙昝昧昱昴昶晁晌晏晔晖晗晟晡晤晷暄暌暑暝暧暨暹暾曙曛曜曦曩曰曳曷朊朐朽杈杌杓杞杩杲杳杵杷杼枇枉枋枘枞枢枣枥枧枨','枰枳枵枷枸柁柃柑柒柘柙柚柝柞柢柩柰柳柽柿栀栉栊栎栓栖栗栝栩栲栳栾桀桄桉桊桎桓桔桕桡桢桤桦桧桨桫桴桷梃梆梏梓梧梵棠棰棹棺棼椁椎椐椟椠椤椰椴椹椿楂楗楝楠楣楦楫楮楱楸楹榀榆榇榈榉榍榔榕榘榛榧榭榱榴榷槁槊槌槎槐槔槠槭槲槿樊樗樘樟樨樱樵樽樾橐橘橛橥橼檄檎檑檗檠檩檫欤欷欹','歃歆歙歹歼殁殂殄殆殇殉殍殒殓殚殛殡殪殳殴殷毂毅毓毖毗毙毪毳毵毹毽氅氆氇氍氐氓氕氖氘氙氚氟氡氤氦氩氪氮氯氰氲氵氽汀汆汊汔汕汛汜汝汞汨汩汪汲汶汹汾沁沂沅沆沌沏沓沔沛沣沤沥沦沩沭沮沱沲沸沼沽泅泉泌泐泓泔泖泗泞泠泫泮泯泱泶泷泺泾洄洌洎洙洚洧洫洮洱洳洵洹浃浈浊浍浑浒浔浚','浜浞浠浦浩浯浼涅涎涑涓涔涕涛涝涞涠涣涧涪涫涮涯淄淅淌淑淖淙淝淞淠淦淫淬淳淼渌渎渑渖渚渝渤渥渫渭湃湄湍湎湓湔湘湛湟湫湮溆溉溏溘溥溧溱溲溴溷溺溻溽滁滂滇滋滏滓滔滗滟滠滢滦滨滹漓漤漭漱漳漶漾潆潇潋潍潘潞潢潦潭潲潴潸潺潼澉澌澍澎澜澧澶濂濉濑濞濡濮濯瀚瀣瀵瀹灏灞灬灸灼灿','炀炅炎炒炔炕炙炜炝炬炯炱炳炷炻烀烃烨烩烽焐焓焕焖焘焯焱煅煊煜煞煤煦煨煲煳煸煺熘熙熠熳熹燎燔燠燥燧燮燹爝爨爰爹爻爿牍牒牖牝牟牡牦牮牯牾牿犀犁犄犊犋犍犏犒犟犭犰犴犷犸犹狁狃狍狎狒狙狞狡狨狯狰狲狳狴狷狺狻猁猃猊猓猕猖猗猝猞猡猢猥猩猬猱猴猷猸猹猾猿獍獐獒獗獠獬獯獾玎玑','玖玟玢玮玳玷玺珂珈珉珏珐珑珙珞珥珧珩珲琊琏琚琛琢琦琨琪琬琮琰琼瑁瑕瑗瑙瑛瑟瑶瑷瑾璀璁璇璎璐璜璞璨璩璺瓒瓞瓠瓢瓤瓯瓴瓿甄甍甏甑甓甘甙甥甫甬甭甯甸町甾畀畈畋畎畏畔畚畛畜畦畲畴畹畿疃疆疋疒疔疖疙疚疝疟疠疡疣疤疥疬疮疰疱疳疴疵疸疹疽痂痃痄痈痉痊痍痒痔痖痘痞痢痤痦痧痨痪','痫痰痱痴痹痼痿瘀瘁瘃瘅瘊瘌瘐瘕瘗瘘瘙瘛瘟瘠瘢瘤瘥瘩瘪瘫瘭瘰瘳瘴瘵瘸瘼瘿癀癃癌癍癔癜癞癣癫癯癸皂皈皋皎皑皖皙皤皲皴皿盂盅盍盎盥盱盹盼眄眇眈眍眙眚眢眭眵睃睇睐睚睢睥睨睫睬睽睾睿瞀瞄瞅瞍瞑瞟瞠瞢瞥瞧瞩瞪瞰瞵瞻瞽瞿矍矜矣矧矬矸矽矾矿砀砉砑砒砗砘砚砜砝砟砣砥砦砩砬砭砰砷','砹砺砻砼砾硇硌硎硐硒硖硗硝硪硭硷碇碉碓碘碚碛碜碡碣碥碧碱碲碴碹磉磊磋磐磔磙磬磲磴磷磺礁礅礓礞礤礴礻祁祆祈祉祓祗祚祛祜祟祢祧祷祸祺禀禄禊禚禧禳禹禺禽秉秕秧秫秭秸秽稂稃稆稔稗稞稣稹稼稽穆穑穰穸窀窆窈窍窑窕窖窘窜窟窠窦窨窬窭窳窿竣竦竺竽竿笃笄笊笋笕笙笞笠笤笥笪笫笮笱','笳笸笾筅筇筌筏筘筚筠筢筮筱筲筵筷筻箅箍箐箕箜箝箢箦箧箨箩箪箬箴箸篁篆篌篑篓篙篚篡篥篦篪篼篾簋簌簏簖簟簦簪簸籀籁籴籼粑粕粜粝粞粟粢粤粪粱粲粳粼糁糅糇糈糌糍糗糜糠糨糸紊絷綦綮縻繇纂纛纟纡纣纥纩纭纰纾绀绁绂绅绉绊绋绌绐绛绞绠绢绥绦绨绫绮绯绰绱绲绶绺绻绾缁缂缃缇缈缋缌','缍缏缑缒缔缗缙缚缛缜缟缡缣缤缥缦缧缨缪缫缬缮缯缰缱缲缳缵缶缸罂罅罔罕罘罟罡罨罱罴罹罾羁羌羔羚羝羟羡羧羯羰羲羸羹羼翊翌翎翔翕翟翡翥翦翩翮翱翳耄耆耋耍耒耔耖耘耜耠耢耥耧耨耩耪耱耵耷耸耻耿聂聃聆聍聒聩聱聿肀肄肆肇肌肓肘肛肜肝肟肪肫肭肮肱肴肷肺肼肽肿胂胄胍胗胙胚胛胝胤','胥胨胩胪胫胬胭胯胰胱胲胳胴胼脍脎脐脒脓脔脘脞脬脯脲脶脾腆腈腊腋腌腑腓腙腚腠腧腩腭腱腴腺腼腽膂膊膑膘膛膣膦膪膺膻臀臁臃臆臊臌臧臬臻臼臾舁舂舄舐舔舛舜舡舢舣舨舫舭舯舳舴舶舷舸舻舾艄艉艋艏艚艟艨艰艴艹艽艿芄芈芊芋芍芎芏芑芗芘芙芜芟芡芤芨芩芪芫芮芰芴芷芸芾苁苄苈苊苋苌','苎苑苒苓苕苘苛苜苞苠苡苣苤苫苯苴苷苻茁茅茆茇茈茉茌茎茏茑茔茕茗茚茛茜茧茭茯茱茳茴茵茸茹茺茼荀荃荆荇荏荑荔荚荛荜荞荟荠荤荥荦荨荩荪荬荭荮荸荻荼荽莅莆莒莘莛莜莠莨莩莪莰莳莴莶莸莹莺莼莽菀菁菅菏菔菖菘菝菟菠菡菥菩菪菰菸菹菽萁萃萆萋萍萏萑萘萜萦萧萱萸萼葆葑葙葚葛葜葭葳','葶葸葺蒇蒈蒉蒌蒎蒗蒜蒡蒯蒴蒹蒺蒽蒿蓁蓉蓊蓍蓐蓑蓓蓖蓠蓣蓥蓦蓬蓰蓼蓿蔌蔑蔗蔟蔡蔫蔷蔸蔹蔺蔻蔼蕃蕈蕊蕖蕙蕞蕤蕨蕲蕴蕹蕺蕻薅薇薏薜薤薨薮薷薹藁藐藕藜藩藿蘅蘖蘧蘩蘸蘼虍虏虐虔虢虬虮虱虺虻虼虿蚊蚋蚌蚍蚓蚕蚜蚝蚣蚤蚧蚨蚩蚪蚬蚯蚰蚱蚴蚵蚶蚺蛀蛄蛆蛉蛎蛏蛐蛑蛔蛘蛞蛤蛩蛭蛰蛱蛲','蛳蛴蛸蛹蛾蜀蜃蜇蜈蜉蜊蜍蜒蜓蜕蜗蜚蜞蜢蜣蜥蜩蜮蜱蜴蜷蜻蜾蜿蝇蝈蝌蝎蝓蝗蝙蝠蝣蝤蝥蝮蝰蝻蝼蝽蝾螂螃螅螈螋螓螗螟螨螫螬螭螯螳螵螽蟀蟆蟊蟋蟑蟒蟓蟛蟠蟥蟪蟮蟹蟾蠃蠊蠓蠕蠖蠛蠡蠢蠲蠹蠼衄衅衢衤衩衮衲衷衽衾衿袁袂袄袅袈袒袢袤袷袼裆裉裎裒裕裘裟裢裣裥裨裰裳裴裸裼裾褂褊褓褙褛','褡褥褫褰褴襁襞襦襻覃觅觇觊觋觌觎觏觐觑觖觚觜觞觥觫觯觳訇訾詈詹誊謇謦譬讠讣讥讦讧讪讫讳讴讵讷讹诂诃诋诌诎诒诓诔诖诘诙诛诜诟诣诤诧诨诩诫诬诮诰诲诳诵诶诹诼诽诿谀谂谄谆谇谌谏谑谒谔谕谖谗谘谙谚谛谝谟谠谡谤谦谧谩谪谫谬谭谮谯谰谲谳谴谵谶豇豉豌豕豚豢豳豸豹豺貂貅貉貊貔','貘贞贤贮贰贱贲贳贶贷贻贼贽贾赀赅赆赇赈赉赊赋赍赎赓赔赕赘赙赜赝赡赣赧赳趄趑趔趱趵趸趺趼趿跄跆跎跏跖跗跚跛跞跣跫跬跸跹跺跻跽踅踉踊踌踔踝踞踟踣踬踯踱踵踹踺踽蹀蹁蹂蹇蹉蹊蹋蹒蹙蹩蹬蹯蹰蹴蹶蹼蹿躁躅躇躏躐躔躜躞軎轧轩轫轭轱轲轳轵轶轷轸轹轺轼轾辁辂辄辇辋辍辎辏辔辕辖辗','辘辚辣辶迂迄迓迕迢迤迦迨迩迮迳逄逅逋逍逑逖逛逞逡逦逭逮逯逵逶逾遁遄遏遐遑遒遛遢遣遨遴遽邂邃邈邋邑邕邗邙邛邝邡邢邬邯邰邱邳邴邵邶邸邹邺邾郄郅郇郏郐郓郗郛郜郝郢郦郧郫郯郴郸郾鄂鄄鄙鄞鄢鄣鄯鄹酃酆酉酊酋酌酎酏酐酗酚酝酞酡酢酣酤酥酩酪酮酲酴酶酹酽酾醅醇醉醌醍醐醑醚醛醢','醣醪醭醮醯醴醵醺釉銎銮鋈錾鍪鏊鏖鐾鑫钅钆钇钊钋钌钍钎钏钐钒钔钕钗钙钚钜钠钡钣钤钦钧钪钫钬钭钯钰钲钵钶钷钸钹钺钼钽钾钿铀铄铈铉铊铋铌铍铎铐铑铒铕铖铗铘铙铞铟铠铡铢铣铤铥铧铨铩铪铫铮铯铱铴铵铷铹铼铽铿锃锄锆锇锉锊锍锎锏锑锒锓锔锕锖锗锘锛锝锞锟锢锨锩锪锫锬锭锰锱锲锴','锵锶锷锸锺锻锼锾锿镁镄镅镆镉镊镌镍镎镏镐镒镓镔镖镗镘镙镛镝镞镟镡镢镣镤镥镦镧镨镩镪镫镬镯镰镱镳镶闩闫闯闱闳闵闶闼闽闾阀阂阃阄阆阉阊阋阌阍阎阒阕阖阗阙阚阜阝阡阢阪阮阼阽陀陂陇陉陋陔陕陛陟陧陨陬陲陴隈隋隍隗隘隰隳隹隼隽雀雁雇雉雎雒雠雩雯雳雹霁霄霆霈霍霎霏霖霪霭霰霹','霾靓靡靥靳靼鞅鞍鞑鞒鞔鞣鞫鞯鞲鞴韪韫韬韭韵韶顸顼顽颀颃颇颉颊颌颍颏颐颓颔颚颛颞颟颡颢颥颦颧飑飒飓飕飚飧飨餍餮饔饕饣饥饧饨饩饫饬饯饲饴饶饷饺饽馁馄馇馊馍馐馑馒馓馔馕馗馘馥驭驵驷驸驹驺驽驿骀骁骅骆骇骈骊骋骐骒骓骖骘骚骛骜骝骞骟骠骡骢骣骥骧骱骶骷骺髀髁髂髅髋髌髑髟髡','髦髫髭髯髹鬃鬈鬏鬓鬟鬣鬯鬲鬻魁魃魇魈魉魍魑鱿鲂鲅鲆鲇鲈鲋鲍鲎鲐鲑鲒鲔鲕鲚鲛鲞鲟鲠鲡鲢鲣鲤鲥鲦鲧鲨鲩鲫鲭鲮鲰鲱鲲鲳鲴鲵鲶鲷鲺鲻鲼鲽鳃鳄鳆鳇鳊鳋鳌鳍鳎鳏鳐鳓鳔鳕鳖鳗鳘鳙鳜鳝鳟鳢鸠鸥鸨鸩鸪鸫鸬鸯鸱鸲鸳鸵鸶鸷鸸鸹鸺鸽鸾鹁鹂鹃鹄鹆鹇鹈鹉鹊鹋鹌鹎鹏鹑鹕鹗鹘鹚鹛鹞鹣鹦鹧鹨鹫','鹬鹭鹰鹱鹳鹾麂麇麈麋麒麓麝麟麴麸麽麾黉黍黔黛黜黝黟黠黢黥黧黩黪黯黹黻黼黾鼋鼍鼐鼗鼙鼢鼬鼯鼷鼹鼽齄齑龀龃龅龆龇龈龉龊龋龌龚龛龠'],
  CJK_MORE = ['內勻弔戶冊朮氾丟亙伕伋兇吋汙汍汎佇佔佈兌別刪呎吳呂吶囪壯夾妝抆杗決沖沒沍沘災牠禿見貝車迆釆阬並亞來併侖佺兒兩劻協卹姍妳姅屆岡彿拋昇東枓歿況沬泜爭狀玨玥甽秈糾羋臥芣軋長門俠侶係侷兗冑剎剋則勁卻奐姪姦屍帥帟彥恆昤柵枴洶洸洩為炤牴疢盃祇紂紅紀紉紇約紆耑苧觔計訂訃貞負','軍軌郃閂韋頁風飛倣倖倆們倀個倫倉凍剛剝員堉娛孫屘宮峽島崁峴師庫徑恥悅挾時晉晅書栘氣涇浬涊浹浥烏狹狽玆珮珪畝皰砠砲祕祐紡紗紋純紐紕級紜納紙紛脅脈芻荊茲衹記訐討訌訕訊託訓訖訏訑豈財貢軒軔軏迺迴釘針釗釙閃陣陝陘陞隻飢馬鬥偺偽偉偵側偯偭務動區參啞問唸啣啗國堅堊執夠婁婦','專將屜屝崢崑崙崗帶帳張強彫從徠悽悵惇捲掃掛捫掄掙採捨敗啟敘敔斬晝晞勗桿梱棄梔條梟梡梂殺毬氫涼淺淵淒淚淪淨牽猙現琍產畢異眾硃絆絃統紮紹紼絀細紳組終紲紱缽習脣脫脩脰脤莢莖莊莧處術袞覓規訪訝訣訥許設訟訛訢販責貫貨貪貧軛軟這連逕釵釦釣釧釭釩閉陳陸陰頂頃魚鳥鹵麥傢備傑傖','傘傚凱剴創勞勝勛喪單喲喚喬喫圍堯場報堝壺媧尋嵐幀幃幾廁廂廄復惡悶愜惻惱愒揀揮換揚揹棗棟棧棲棻欽殘殼氬湧湊減渦湯測渾渙湣湲湩無焜猶琺琯甦畫痙痠發盜睏硯稈稅筆筍絞結絨絕絲絡給絢絰絳肅腎脹華菴萊萇虛視註詠評詞証詁詔詛詐詆訴診訶詖貯貼貳貽賁費賀貴買貶貿貸軻軸軼週進郵鄉','鈔鈕鈣鈉鈞鈍鈐鈇鈑閔閏開閑間閒閎隊階陽隄雲韌項順須飪飯飩飲飭馮馭黃亂傭債傳僅傾傷傯僇剷勦勢勣匯嗎嗇嗚嗆園圓塗塚塭塊塢塒塋奧媽媼幹廈弒彙徬愛慄慍愾愴愷搾損搶搖搗搆暉暈暘暍會業極楊楨楓楛歲毀溝滅溼溫準滄煙煩煉煬煥煆煖爺獅瑯琿當痲痺痳盞睞睪睜硿祿萬稜稟節筧粵經絹綑綁','綏絛義羨聖腸腳腫腦葷葦葉萵虜號蛻蜆補裝裡裊覜詫該詳試詩詰誇詼詣誠話誅詭詢詮詬詻詨賊資賈賄貲賃賂賅跡跦較載軾輊農運遊達違過鄒鄗鈷鉗鈸鈽鉀鈾鉛鉋鉤鉑鈴鉉鉍鉅鈹鈿鉚閘隕雋雊電預頑頓頊頒頌飼飴飽飾馳馱馴鳩僥僕僑僱僎僩劃匱厭嘗嘔嘆嘍嘖嘐嗶團圖塵墊塹塽壽夢奪奩嫗寧實寢對屢','嶄嶇幣幗彆徹慇態慣慟慚慘摟摑摻暢榮槓構槍榦槃榣氳滾漬漢滿滯漸漲漣滬漁滲滌滷熒爾犖獄瑤瑣瑪瘧瘍瘋瘉瘓盡監碩禎禍種稱窪窩箋箏箇箄綻綰綜綽綾綠緊綴網綱綺綢綿綵綸維緒緇綬罰聞臺與蓆蒞蓋蓀蒐蒼蝕製裯誦誌語誣認誡誤說誥誨誘誑誚誧貍賓賑賒趙趕跼輔輒輕輓遠遜遙遞遝鄘鉸銀銅銘銖','鉻銓銜銨鉼銑閡閨閩閣閥閤際頗領颯颱餃餅餌餉駁骯鳴鳶鳳麼齊億儀價儂儈儉儅凜劇劉劍劊厲嘮嘩噓噴嘯嘰墳墜墮墦奭嫻嬋嫵嬌嬈寬審寫層嶔幟廢廚廟廝廣廠彈慶慮憂慼慫慾憐憫憚憤憮摯撲撈撐撥撓撫撚撢撳敵數暫暱樣槨樁樞標樓槳樂樅樑歐歎殤毆漿潑潔澆潛潰潤澗潯潠潟熱犛獎瑩瘡皚皺盤瞇瞋','確碼穀窯窮範箠締練緯緻緘緬緝編緣線緞緩綞緙緲緹罵罷膠膚蓮蔭蔣蔔蔥蔆蝦蝸蝨衛衝複褕誼諒談諄誕請諸課諉諂調誰論諍誶誹諛豎豬賠賞賦賤賬賭賢賣賜質賡踫踐踡輝輛輟輩輦輪輜輞輥適遷鄰鄭鄧醃鋅銻銷鋪銬鋤鋁銳銼鋒鋇鋰銲閭閱鞏頡頫頜颳養餓餒餘駝駐駟駛駑駕駒駙髮鬧魷魯鴆鴉鴃麩齒儘','儔儐儕冪劑勳噹噸噥噯墾壇奮嬝學導彊憲憑憊懍憶戰擁擋撻據擄擇撿擔撾曆曉曄曇暸樸樺橫樹橢橋機橈歷澱濃澤濁澦澠澴熾燉燐燒燈燙燜燄獨璣璘璟甌瘺盧瞞磚磧禦積穎穌穋窺簑築篤篛篩縊縑縈縛縣縞縝縉縐膩興艙蕩蕭蕪螞螢褲親覦諦諺諫諱謀諜諧諮諾謁謂諷諭諳諶諼豭貓賴踴輻輯輸輳辦選遲遼','遺鄴錠錶鋸錳錯錢鋼錫錄錚錐錦錡錕錮錙閻隨險霑靜靦頰頸頻頷頭頹頤館餞餛餡餚駭駢駱鬨鮑鴕鴣鴦鴨鴒鴛龍龜優償儲勵嚀嚐嚇壓壎嬰嬪嬤尷屨嶼嶺嶽嶸幫彌應懇戲擊擠擰擬擱擭斂斃曖檔檢檜櫛檣橾歜殮毚氈濘濱濟濛濤濫澀濬濩濕濰營燦燭燬燴牆獰獲環璦癆療盪瞭矯磯禪簍篠糞糢糝縮績繆縷縲繃','縫總縱繅縴縹繈縵縿縯聲聰聯聳膿膽臉膾臨舉艱薑薔薊虧螻蟈褻褸褽覬謎謗謙講謊謠謝謄謐谿賺賽購賸賻趨轄輾轂轅輿還邁醞醜鍍鎂錨鍵鍊鍥鍋錘鍾鍬鍛鍰鍚鍔闊闋闌闈闆隱隸雖韓顆颶餵騁駿鮮鮫鮪鮭鴻鴿點齋叢嚕嚮壙壘嬸懣擴擲擾攆擺擻擷斷檳櫃檻檸櫂檮檯歟歸殯瀉瀋濾瀆濺瀏燻燼燾燸獷獵璿','甕癘癒瞼礎禮穡穢穠竄竅簫簞簣簡糧織繕繞繚繡繒繙罈翹職聶臍臏舊薩藍薺薦蟯蟬蟲覲觴謨謹謬謫豐贅蹣蹤蹟蹕軀轉轍邇醫醬釐鎔鎊鎖鎢鎳鎮鎬鎰鎘鎚鎗闔闖闐闕離雜雙雛雞霤鞦韹額顏題顎顓颺餾餿餽騎鬆魎鯊鯉鯽鯈鯀鵑鵝鵠鼕儳嚥壞壟壢寵龐廬懲懷懶攏曠櫥櫝櫚櫓瀟瀨瀝瀕瀘爍牘犢獸獺璽瓊疇','癟癡矇礙禱穫穩簾簽簷繫繭繹繩繪羅繳羶臘藝藪藥藷蟻蠅蠍襠襖譁譜識證譚譎譏譆譙贈贊蹺轔轎辭邊醱鏡鏑鏟鏃鏈鏜鏝鏢鏍鏘鏤鏗鏨關隴難霧韜韻類願顛颼饅饉騖騙鬍鯨鯧鯖鯛鶉鵡鵲鵪鵬麗勸嚨嚶嚴孃寶巉懸懺攔攙朧櫬瀾瀰瀲爐獻瓏癢癥礦礪礬礫竇競籌籃糰辮繽繼罌臚艦藹藺蘆蘋蘇蘊蠔襤覺觸議','譯譟譫贏贍躉躂釋鐘鐃鏽闡飄饒饑騫騰騷騵鰓鰍鹹麵黨齟齣齡儷儸囁囀囂屬懼懾攝攜斕櫻欄櫺殲爛犧瓖瓔癩矓籐纏續蘗蘭蘚蠣蠟襪襬覽譴護譽贓躊躍躋轟辯鐮鐳鐵鐺鐸鐲鐫闢響顧顥饗驅驃驀騾髏鰭鰥鶯鶴鷂鶸齜齦齧儼儻囈囉孿巔巒彎攤權歡灑灘玀疊癮癬籠籟聾聽臟襲襯觼讀贖贗躑躓轡酈鑄鑑鑒霽','韃韁顫驕驍髒鬚鱉鰱鰾鰻鷓鷗鼴齬齪龔囌巖戀攣攪曬欐瓚竊籤籣籥纓纖纔臢蘿蠱變邐邏鑣鑠鑤靨顯饜驚驛驗體鱔鱗鱖鷥黴囑壩攬癱癲羈蠶讓讒讖艷贛釀鑪靂靈靄韆顰驟鬢魘鱟鷹鷺鹼鹽鼇齷齲廳欖灣籬籮蠻觀躡釁鑲鑰顱饞髖黌灤矚讚鑷韉驢驥纜讜躪釅鑽鑾鑼鱷鱸黷豔鑿鸚驪鬱鸛鸞籲'];

// 照 card.json 里的 layers 把字、照片、图画到底片上。预览和导出用的是同一份代码，所以看到什么就导出什么。
// 坐标都在 card.json 的 canvas 尺寸里；时间都是片子的第几秒。

/* ---------- 字体 ---------- */
// 固定字体：[英文, 配哪款中文]。layer.font 写左边的名字；写 user 或不写，就跟着用户在“样式”那一步挑的走
const FACE = {
  serif: ['vc-bask', 'XM Song'], script: ['vc-vibes', 'XM Xing'], hand: ['vc-kalam', 'XM Kai'], round: ['vc-patrick', 'XM Yuan'], caveat: ['Caveat', 'XM Kai'], dancing: ['Dancing Script', 'XM Mao'], elegant: ['Cormorant', 'XM Song'],
  bold: ['vc-barlow', 'XM Yuan'], semi: ['vc-barlow-semi', 'XM Yuan'], mono: ['vc-plex', 'XM Song'],
};
const FONT_FILES = [['vc-patrick', 'PatrickHand.ttf'], ['vc-vibes', 'GreatVibes.ttf'], ['vc-bask', 'LibreBaskerville.ttf'], ['vc-kalam', 'Kalam.ttf'], ['vc-barlow', 'BarlowCondensed-ExtraBold.ttf'], ['vc-barlow-semi', 'BarlowCondensed-SemiBold.ttf'], ['vc-plex', 'IBMPlexMono-Bold.ttf'],
  ['Caveat', 'Caveat-500-normal.woff2'], ['Dancing Script', 'DancingScript-500-normal.woff2'], ['Great Vibes', 'GreatVibes.ttf'], ['Cormorant', 'CormorantGaramond-500-italic.woff2']];
// 五款中文各切成五十来片，浏览器只下载写到的字在的那几片
const CJK_ALL = new Set(CJK_CUT.join(''));
function registerFonts(base) {
  if (registerFonts.done) return; registerFonts.done = 1; const add = (f, file, d) => document.fonts.add(new FontFace(f, `url(${base}fonts/${file})`, d)), range = s => [...s].map(c => 'U+' + c.codePointAt(0).toString(16)).join();
  FONT_FILES.forEach(([f, file]) => add(f, file)); const cut = CJK_CUT.map(range);
  [['XM Xing', 'xing'], ['XM Mao', 'mao'], ['XM Song', 'song'], ['XM Kai', 'kai'], ['XM Yuan', 'yuan']].forEach(([f, k]) => cut.forEach((r, i) => add(f, `cjk/${k}-${i}.woff2`, { unicodeRange: r })));
  CJK_MORE.forEach((s, i) => add('XM Kai', `cjk/kai-${CJK_CUT.length + i}.woff2`, { unicodeRange: range(s) }));
}

/* ---------- 小工具 ---------- */
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => (b > a ? clamp((t - a) / (b - a)) : +(t >= a)), DEG = Math.PI / 180;
const ease = x => 1 - (1 - x) ** 3, smooth = x => x * x * (3 - 2 * x), back = (x, s = 1.7) => { x -= 1; return x * x * ((s + 1) * x + s) + 1; };
const hasCJK = s => /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(s);
const sizeOf = i => [i.naturalWidth || i.width, i.naturalHeight || i.height], layer = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const scaleOf = ctx => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) || 1; };
const nameOf = to => (hasCJK(to) ? `送给 ${to}` : `For ${to}`);
// {to} 填的字；{to|dear} Dear Emma, ／ 亲爱的小雨：；{to|for} For Emma ／ 送给 小雨；{to|to} To Emma ／ 送给 小雨
const CALL = { dear: s => (hasCJK(s) ? `亲爱的${s}：` : `Dear ${s},`), for: s => (hasCJK(s) ? `送给 ${s}` : `For ${s}`), to: s => (hasCJK(s) ? `送给 ${s}` : `To ${s}`), upper: s => s.toUpperCase() };
const wording = (x, cj) => (typeof x === 'string' ? x : x ? (cj ? x.zh || x.en : x.en || x.zh) || '' : '');
const fillIn = (tpl, v, cj) => wording(tpl, cj).replace(/\{(\w+)(?:\|(\w+))?\}/g, (_, k, m) => { const s = v[k] === undefined ? '' : String(v[k]); return m && s.trim() ? (CALL[m] || (x => x))(s) : s; });

/* ---------- 排字：整句自动折行，在留好的格子里用放得下的最大字号 ---------- */
const STYLE = { fam: 'Caveat', cjk: 'XM Kai', ke: 1, kc: 1, own: false }; // 用户挑的字体；own = 自己挑过；ke、kc 把各款字的个头调成一样大
const REST = '"XM Kai","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';
function face(l, s) { const user = !l.font || l.font === 'user' || (l.follow && STYLE.own); if (user) return [STYLE.fam, STYLE.cjk, hasCJK(s) ? STYLE.kc : STYLE.ke]; const f = FACE[l.font] || FACE.serif; return [f[0], f[1], 1]; }
const setFont = (ctx, f, z) => { ctx.font = `${z * f[2]}px "${f[0]}","${f[1]}",${REST}`; };
const WORD = /\s+|[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef][，。！？、；：”’）》…]*|[^\s\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+/g;
function flow(ctx, s, w) { // 英文按词、中文按字，标点不落在行首
  const out = []; for (const part of String(s).split('\n')) { let cur = ''; for (const x of part.trim().match(WORD) || []) { if (cur && !/^\s/.test(x) && ctx.measureText((cur + x).trimEnd()).width > w) { out.push(cur.trimEnd()); cur = x; } else if (cur || !/^\s/.test(x)) cur += /^\s/.test(x) ? ' ' : x; } if (cur.trim()) out.push(cur.trimEnd()); }
  return out;
}
const CUT = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;
function breakCJK(ctx, s, w, n) { // 中文按词断行，尽量断在标点后面，几行长短差不多；断不成就返回 null
  if (!CUT || n < 2 || s.includes('\n')) return null; const u = [];
  for (const { segment: x } of CUT.segment(s)) { if (u.length && (/^[\s，。！？、：；…—～”’）》,.!?:;)]+$/.test(x) || /[“‘（《(]$/.test(u[u.length - 1]))) u[u.length - 1] += x; else u.push(x); }
  const N = u.length; if (N < n) return null; const wide = (i, j) => ctx.measureText(u.slice(i, j).join('').trim()).width, aim = wide(0, N) / n, memo = {};
  const best = (i, k) => { const id = i + '/' + k; if (memo[id]) return memo[id]; let r = [1e9, []]; for (let j = i + 1; j <= N - k + 1; j++) { if (k === 1) j = N; const x = wide(i, j); if (x > w) break; const c = ((x - aim) / aim) ** 2 + (j === N || /[，。！？、；,.!?;]\s*$/.test(u[j - 1]) ? 0 : .12), q = k === 1 ? [0, []] : best(j, k - 1); if (c + q[0] < r[0]) r = [c + q[0], [u.slice(i, j).join('').trim(), ...q[1]]]; } return (memo[id] = r); };
  const r = best(0, n); return r[0] < 1e8 ? r[1] : null;
}
const LAID = new Map(), TIGHT = new Set(); // LAID：同一句话不用每帧重算，字体加载好以后要清掉。TIGHT：缩到最小还放不下的，给检查脚本看
function lay(ctx, l, s) {
  const f = face(l, s), [, , w, h] = l.box, lh = l.line || 1.2, one = l.lines === 1, min = l.min || Math.max(12, l.size * .32), key = [...f, s, w, h, l.size, min, lh, one].join('|'); if (LAID.has(key)) return LAID.get(key); let z = l.size, a = [], ok = false;
  for (; z >= min; z -= 1) { setFont(ctx, f, z); a = one ? [s.replace(/\s*\n\s*/g, ' ').trim()] : flow(ctx, s, w); if ((one || a.length * z * lh <= h) && a.every(x => ctx.measureText(x).width <= w)) { ok = true; break; } } z = Math.max(z, min); setFont(ctx, f, z);
  if (!ok) { TIGHT.add(s); if (one) { z *= Math.min(1, w / ctx.measureText(a[0]).width); setFont(ctx, f, z); } } const nice = !one && hasCJK(s) && breakCJK(ctx, String(s).trim(), w, a.length);
  if (nice) a = nice; else if (a.length > 1) { let p = w * .3, q = w; for (let i = 0; i < 8; i++) { const m = (p + q) / 2, r = flow(ctx, s, m); if (r.length <= a.length && r.every(x => ctx.measureText(x).width <= m)) q = m; else p = m; } a = flow(ctx, s, q); } // 英文把几行调得差不多长
  const r = { z, l: a, f, step: z * lh, ok }; if (LAID.size > 500) LAID.clear(); LAID.set(key, r); return r;
}
function put(ctx, s, x, y, side) { // x 按左中右对，y 是这一行的正中
  const m = ctx.measureText(s), a = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent, d = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent; ctx.textAlign = side; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y + (a - d) / 2);
}
function wipe(ctx, s, x, y, side, p, f, z, paint) { // 手写：从左往右软边擦出
  if (p <= 0 || !s) return; setFont(ctx, f, z); if (p >= 1) { paint(ctx); return put(ctx, s, x, y, side); } const w = ctx.measureText(s).width, S = scaleOf(ctx), pad = z, left = side === 'right' ? x - w : side === 'center' ? x - w / 2 : x, c = layer((w + pad * 2) * S, z * 3 * S), g = c.getContext('2d'); g.scale(S, S);
  setFont(g, f, z); paint(g); put(g, s, pad, z * 1.5, 'left'); const e = pad + (w + 40) * p, m = g.createLinearGradient(e - 40, 0, e, 0); m.addColorStop(0, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(0, 0, w + pad * 2, z * 3); ctx.drawImage(c, left - pad, y - z * 1.5, w + pad * 2, z * 3);
}

/* ---------- 照片 ---------- */
// 照片框跟着照片的比例变，放进给定的区域居中；差得不多就修一点边填满，最多修掉 trim；上下要修时多留头顶那边。trim=1 就是照着框裁满
function slot(img, x, y, w, h, trim = .15) {
  if (!img) return { x, y, w, h }; const [iw, ih] = sizeOf(img), r = iw / ih, R = w / h, t = trim >= 1 ? R : r < R ? Math.min(R, r / (1 - trim)) : Math.max(R, r * (1 - trim)), sw = Math.min(iw, ih * t), sh = Math.min(ih, iw / t), fw = Math.min(w, h * t), fh = fw / t;
  return { x: x + (w - fw) / 2, y: y + (h - fh) / 2, w: fw, h: fh, sx: (iw - sw) / 2, sy: (ih - sh) * .3, sw, sh };
}
function mount(ctx, img, s, r = 0) { // 四边压一圈很淡的影子，照片就陷进纸里
  if (!img) return; ctx.save(); ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, r); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, s.sx, s.sy, s.sw, s.sh, s.x, s.y, s.w, s.h);
  const e = Math.min(s.w, s.h) * .035; for (const [x0, y0, x1, y1, a] of [[s.x, s.y, s.x, s.y + e, .24], [s.x, s.y, s.x + e, s.y, .16], [s.x, s.y + s.h, s.x, s.y + s.h - e, .07], [s.x + s.w, s.y, s.x + s.w - e, s.y, .07]]) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(48,28,14,${a})`); g.addColorStop(1, 'rgba(48,28,14,0)'); ctx.fillStyle = g; ctx.fillRect(s.x, s.y, s.w, s.h); }
  ctx.restore();
}

/* ---------- 进场、退场、跟着底片走 ---------- */
// in.kind：fade 淡入 · rise 往上浮出 · drop 从上面落下 · pop 弹出 · zoom 由小变大 · stamp 盖章 · write 一行行写出来 · type 打字（后两种只给字用）
function moving(ctx, l, t, [cx, cy, h], fn) {
  const a = l.in, z = l.out; let al = l.alpha ?? 1, dy = 0, k = 1;
  if (a) { const p = seg(t, a.at, a.at + (a.for ?? .5)); if (p <= 0) return; if (a.kind === 'rise') { al *= smooth(p); dy = (1 - smooth(p)) * (a.from ?? 12); } else if (a.kind === 'drop') dy = -(1 - ease(p)) * (a.from ?? cy + h / 2 + 20); else if (a.kind === 'pop') { k = back(p); al *= Math.min(1, p * 4); } else if (a.kind === 'zoom') { k = .25 + .75 * ease(p); al *= Math.min(1, p * 2.5); } else if (a.kind === 'stamp') { k = 1.6 - .6 * ease(p); al *= Math.min(1, p * 3); } else if (!/write|type/.test(a.kind)) al *= smooth(p); }
  if (z) { const q = seg(t, z.at, z.at + (z.for ?? .4)); if (q >= 1) return; al *= 1 - q; }
  ctx.save(); ctx.globalAlpha *= al; if (dy || k !== 1 || l.rotate) { ctx.translate(cx, cy + dy); if (l.rotate) ctx.rotate(l.rotate * DEG); ctx.scale(k, k); ctx.translate(-cx, -cy); } fn(); ctx.restore();
}
// 四个角：corners 写 [左上, 右上, 左下, 右下] 四个点，一组东西就按透视贴进去；会动就写 track，每行 [秒, 四个角的 x y 共 8 个数]
function quadAt(l, t) {
  const T = l.track; if (l.corners) return l.corners; if (!T || !T.length || T[0].length < 9) return null; const full = r => [0, 1, 2, 3].map(i => [r[1 + i * 2], r[2 + i * 2]]); if (t <= T[0][0]) return full(T[0]); const i = T.findIndex(r => r[0] > t); if (i < 0) return full(T[T.length - 1]);
  const a = full(T[i - 1]), b = full(T[i]), p = seg(t, T[i - 1][0], T[i][0]); return a.map((v, j) => [v[0] + (b[j][0] - v[0]) * p, v[1] + (b[j][1] - v[1]) * p]);
}
function warp(ctx, c, Q) { // 透视：切成小格，每格用两个三角形贴上去
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = Q, dx1 = x1 - x3, dx2 = x2 - x3, sx = x0 - x1 + x3 - x2, dy1 = y1 - y3, dy2 = y2 - y3, sy = y0 - y1 + y3 - y2, D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, h = (dx1 * sy - sx * dy1) / D, N = Math.abs(g) + Math.abs(h) < .02 ? 1 : 8, W = c.width, H = c.height;
  const at = (u, v) => { const w = g * u + h * v + 1; return [((x1 - x0 + g * x1) * u + (x2 - x0 + h * x2) * v + x0) / w, ((y1 - y0 + g * y1) * u + (y2 - y0 + h * y2) * v + y0) / w]; };
  const tri = (p, s) => { const [a, b, d] = p, [q, r, e] = s, den = (r[0] - q[0]) * (e[1] - q[1]) - (e[0] - q[0]) * (r[1] - q[1]), mx = (a[0] + b[0] + d[0]) / 3, my = (a[1] + b[1] + d[1]) / 3, m = i => [((b[i] - a[i]) * (e[1] - q[1]) - (d[i] - a[i]) * (r[1] - q[1])) / den, ((d[i] - a[i]) * (r[0] - q[0]) - (b[i] - a[i]) * (e[0] - q[0])) / den], X = m(0), Y = m(1);
    ctx.save(); ctx.beginPath(); p.forEach(([x, y], i) => { const l = Math.hypot(x - mx, y - my) || 1, k = 1 + .7 / l; ctx[i ? 'lineTo' : 'moveTo'](mx + (x - mx) * k, my + (y - my) * k); }); ctx.closePath(); ctx.clip(); ctx.transform(X[0], Y[0], X[1], Y[1], a[0] - X[0] * q[0] - X[1] * q[1], a[1] - Y[0] * q[0] - Y[1] * q[1]); ctx.drawImage(c, 0, 0); ctx.restore(); };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = i / N, v = j / N, U = (i + 1) / N, V = (j + 1) / N, A = at(u, v), B = at(U, v), C = at(u, V), E = at(U, V), a = [u * W, v * H], b = [U * W, v * H], d = [u * W, V * H], e = [U * W, V * H]; tri([A, B, C], [a, b, d]); tri([B, E, C], [b, e, d]); }
}
function spot(l, t) { // track：[[秒, 中心x, 中心y, 缩放, 角度]…]，中间匀速补；没有 track 就用 center / scale / rotate
  const T = l.track; if (!T || !T.length) return [...l.center, l.scale ?? 1, l.rotate ?? 0]; const full = r => [r[1], r[2], r[3] ?? 1, r[4] ?? 0]; if (t <= T[0][0]) return full(T[0]); const i = T.findIndex(r => r[0] > t); if (i < 0) return full(T[T.length - 1]);
  const a = full(T[i - 1]), b = full(T[i]), p = seg(t, T[i - 1][0], T[i][0]); return a.map((v, j) => v + (b[j] - v) * p);
}
const shade = (ctx, s, S) => { if (!s) return; const o = s === true ? {} : s; ctx.shadowColor = o.color || 'rgba(0,0,0,.35)'; ctx.shadowBlur = (o.blur ?? 14) * S; ctx.shadowOffsetX = (o.x ?? 0) * S; ctx.shadowOffsetY = (o.y ?? 6) * S; }; // canvas 的影子不跟着缩放，要自己乘

const DRAW = {
  text(ctx, l, t, v, A) {
    let s = fillIn(l.text, v, A.cj); if (l.upper) s = s.toUpperCase(); if (!s.trim()) return; const [x, y, w, h] = l.box, side = l.align || 'center', m = lay(ctx, l, s), all = m.l.length * m.step, top = l.valign === 'top' ? y : l.valign === 'bottom' ? y + h - all : y + (h - all) / 2, px = side === 'left' ? x : side === 'right' ? x + w : x + w / 2, S = scaleOf(ctx);
    const p = l.in && /write|type/.test(l.in.kind) ? seg(t, l.in.at, l.in.at + (l.in.for ?? 1)) : 1, paint = g => { g.fillStyle = A.col(l.color); if (l.shadow) shade(g, l.shadow, scaleOf(g)); };
    if (A.seen) { const wide = Math.max(...m.l.map(q => (setFont(ctx, m.f, m.z), ctx.measureText(q).width))); A.seen({ text: s, z: m.z, ok: m.ok, lines: m.l.length, box: [side === 'left' ? px : side === 'right' ? px - wide : px - wide / 2, top, wide, all], key: typeof l.text === 'string' ? l.text : l.text.en }); }
    moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => {
      if (l.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = A.col(l.glow); setFont(ctx, m.f, m.z); for (const b of [48, 30, 14]) { ctx.shadowColor = A.col(l.glow); ctx.shadowBlur = b * S; m.l.forEach((q, i) => put(ctx, q, px, top + (i + .5) * m.step, side)); } ctx.restore(); }
      if (p < 1 && l.in.kind === 'write') { setFont(ctx, m.f, m.z); const len = m.l.map(q => ctx.measureText(q).width), sum = len.reduce((a, b) => a + b, 0); let go = p * sum; m.l.forEach((q, i) => { wipe(ctx, q, px, top + (i + .5) * m.step, side, len[i] ? clamp(go / len[i]) : 0, m.f, m.z, paint); go -= len[i]; }); return; }
      setFont(ctx, m.f, m.z); paint(ctx); let n = p < 1 ? Math.floor(m.l.join('').length * p) : 1e9; m.l.forEach((q, i) => { const part = q.slice(0, Math.max(0, n)); n -= q.length; if (part) put(ctx, part, px, top + (i + .5) * m.step, side); });
    });
  },
  photo(ctx, l, t, v, A) { // box 是连纸边在内最多占多大；paper 是照片外面那圈纸；tall 是竖照片可以往上多占多少
    let [x, y, w, h] = l.box; if (A.photo && l.tall) { const [iw, ih] = sizeOf(A.photo), more = l.tall * clamp((1 - iw / ih) / .2); y -= more; h += more; } const p = l.paper || {}, e = p.side ?? 0, top = p.top ?? e, bot = p.bottom ?? e, s = slot(A.photo, x + e, y + top, w - 2 * e, h - top - bot, l.fit === 'fill' ? 1 : .15), pw = Math.max(s.w + 2 * e, p.min || 0), ph = s.h + top + bot, px = s.x + s.w / 2 - pw / 2, py = s.y - top, S = scaleOf(ctx);
    moving(ctx, l, t, [px + pw / 2, py + ph / 2, ph], () => {
      if (p.color) { ctx.save(); shade(ctx, l.shadow, S); ctx.fillStyle = A.col(p.color); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, p.radius || 0); ctx.fill(); ctx.restore(); if (p.stroke) { ctx.strokeStyle = A.col(p.stroke); ctx.lineWidth = p.width || 2; ctx.stroke(); } }
      mount(ctx, A.photo, s, l.radius || 0); if (l.caption) DRAW.text(ctx, { font: 'user', color: '#2b2622', ...l.caption, in: null, box: [px + 14, s.y + s.h + 4, pw - 28, bot - 8], lines: l.caption.lines ?? 1 }, t, v, A);
    });
  },
  image(ctx, l, t, v, A) { const i = A.img[l.file.replace('{palette}', v.palette)], [x, y, w, h] = l.box; if (i) moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => { shade(ctx, l.shadow, scaleOf(ctx)); ctx.drawImage(i, x, y, w, h); }); },
  rect(ctx, l, t, v, A) { // fill 可以是一个颜色，也可以是 [上面的颜色, 下面的颜色]
    const [x, y, w, h] = l.box; moving(ctx, l, t, [x + w / 2, y + h / 2, h], () => { ctx.beginPath(); ctx.roundRect(x, y, w, h, l.radius || 0); if (l.fill) { ctx.save(); shade(ctx, l.shadow, scaleOf(ctx)); if (Array.isArray(l.fill)) { const g = ctx.createLinearGradient(0, y, 0, y + h); l.fill.forEach((c, i) => g.addColorStop(i / (l.fill.length - 1), A.col(c))); ctx.fillStyle = g; } else ctx.fillStyle = A.col(l.fill); ctx.fill(); ctx.restore(); } if (l.stroke) { ctx.setLineDash(l.dash || []); ctx.strokeStyle = A.col(l.stroke); ctx.lineWidth = l.width || 2; ctx.stroke(); ctx.setLineDash([]); } });
  },
  line(ctx, l, t, v, A) { const [x0, y0] = l.from, [x1, y1] = l.to; moving(ctx, l, t, [(x0 + x1) / 2, (y0 + y1) / 2, 0], () => { ctx.setLineDash(l.dash || []); ctx.strokeStyle = A.col(l.color); ctx.lineWidth = l.width || 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]); }); },
  group(ctx, l, t, v, A) { // 一组东西当成一张纸：里面的坐标从这张纸的左上角算；整张可以跟着底片里的东西走
    const quad = quadAt(l, t); if (quad) { // 贴在有透视的面上（翻开的卡、斜放的信）
      const [w, h] = l.size, S = scaleOf(ctx), side = Math.max(...[[0, 1, w], [2, 3, w], [0, 2, h], [1, 3, h]].map(([a, b, n]) => Math.hypot(quad[a][0] - quad[b][0], quad[a][1] - quad[b][1]) / n)), Q = Math.max(.2, S * side), xs = quad.map(p => p[0]), ys = quad.map(p => p[1]), x = Math.min(...xs) - 2, y = Math.min(...ys) - 2, W = Math.max(...xs) - x + 2, H = Math.max(...ys) - y + 2;
      return moving(ctx, l, t, [x + W / 2, y + H / 2, H], () => { const c = layer(w * Q, h * Q), g = c.getContext('2d'); g.scale(c.width / w, c.height / h); paintLayers(g, l.layers, t, v, { ...A, seen: A.seen && (b => A.seen({ ...b, in: [w, h], on: b.on || l, k: side * (b.k || 1) })) }); const o = layer(W * S, H * S), q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; warp(q, c, quad.map(([a, b]) => [(a - x) * S, (b - y) * S])); shade(ctx, l.shadow, S); ctx.drawImage(o, x, y, W, H); });
    }
    const [w, h] = l.size, [cx, cy, k, deg] = spot(l, t), S = scaleOf(ctx), Q = S * Math.max(k, .2);
    moving(ctx, { ...l, rotate: 0 }, t, [cx, cy, h * k], () => { const c = layer(w * Q, h * Q), g = c.getContext('2d'); g.scale(Q, Q); paintLayers(g, l.layers, t, v, { ...A, seen: A.seen && (b => A.seen({ ...b, in: [w, h], on: b.on || l, k: k * (b.k || 1) })) }); ctx.save(); if (l.clip) { ctx.beginPath(); ctx.rect(...l.clip); ctx.clip(); } ctx.translate(cx, cy); ctx.rotate(deg * DEG); shade(ctx, l.shadow, S); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, -w * k / 2, -h * k / 2, w * k, h * k); ctx.restore(); });
  },
};
// A：{ photo 照片, img 卡片自带的图, col(颜色名或色值), cj 用户写的是不是中文, seen 检查时回报每段字排成什么样 }
function paintLayers(ctx, layers, t, v, A) { for (const l of layers) { if (l.when && !String(v[l.when] || '').trim()) continue; const f = DRAW[l.type]; if (f) f(ctx, l, t, v, A); } }

/* ---------- 照片颜色自动往卡片靠一点；脸和景物都不改，用户随时能点“用原色” ---------- */
// tone 写在照片那一项里：{ paper 纸色（照片最亮处）, ink 墨色（最暗处）}，或者 'sepia' 旧报纸，或者 'none' 不调
const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// 看一眼照片：最暗、中间、最亮在哪，整张有没有偏色。只看缩略图，几毫秒
function readPhoto(img) {
  const [iw, ih] = sizeOf(img), k = Math.min(1, 160 / Math.max(iw, ih)), c = layer(iw * k, ih * k), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
  const p = g.getImageData(0, 0, c.width, c.height).data, h = new Uint32Array(256), sum = [0, 0, 0]; let n = p.length / 4, wt = 0, chroma = 0;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], gr = p[i + 1], b = p[i + 2], mx = Math.max(r, gr, b), mn = Math.min(r, gr, b), l = 0.299 * r + 0.587 * gr + 0.114 * b; h[Math.round(l)]++; chroma += mx - mn;
    if (l > 30 && mx < 250) { const w = (1 - (mx - mn) / (mx + 1)) ** 2; sum[0] += r * w; sum[1] += gr * w; sum[2] += b * w; wt += w; } // 越接近灰的地方越能说明光的颜色
  }
  const at = q => { let s = 0; for (let i = 0; i < 256; i++) if ((s += h[i]) >= n * q) return i; return 255; }, avg = (sum[0] + sum[1] + sum[2]) / 3 || 1;
  return { lo: at(0.01), mid: at(0.5), hi: at(0.985), cast: wt ? sum.map(v => v / avg) : [1, 1, 1], gray: chroma / n < 6 };
}
// 每一步都有上限：和纸色差得多才修偏色，最多一成二，暖光留着；提亮看的是照片里最亮的地方，不看人脸，免得把肤色改浅
function printPhoto(img, tone) {
  let m = printPhoto.done.get(img); if (!m) printPhoto.done.set(img, (m = {})); const key = JSON.stringify(tone); if (m[key]) return m[key];
  const s = m.read ||= readPhoto(img), [iw, ih] = sizeOf(img), k = Math.min(1, 1100 / Math.max(iw, ih)), c = layer(iw * k, ih * k), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data, sepia = tone === 'sepia', [paper, ink] = [tone.paper || '#ffffff', tone.ink || '#000000'].map(hex3);
  const pa = (paper[0] + paper[1] + paper[2]) / 3, warm = paper.map(v => 1 + (v / pa - 1) * 1.6);
  const lo = Math.min(24, Math.max(0, s.lo - 6) * 0.6), up = clamp(244 / Math.max(1, s.hi), 1, 1.28), dark = s.mid < 48 && s.hi < 215 ? 0.86 : s.mid > 205 ? 1.14 : 1;
  const lut = [0, 1, 2].map(ch => { const off = s.cast[ch] - warm[ch], fix = s.gray ? 1 : clamp(1 - Math.sign(off) * Math.max(0, Math.abs(off) - 0.08) * 0.6, 0.88, 1.12), t = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const v = clamp(((i - lo) * 255 / (255 - lo)) * fix * up / 255), q = v ** dark, deep = ink[ch] * 0.45; t[i] = sepia ? q * 255 : deep + q * (paper[ch] - deep); } return t; });
  for (let i = 0; i < p.length; i += 4) {
    const r = lut[0][p[i]], gr = lut[1][p[i + 1]], b = lut[2][p[i + 2]], l = 0.299 * r + 0.587 * gr + 0.114 * b;
    if (sepia) { p[i] = Math.min(255, l * 0.88 + 30); p[i + 1] = l * 0.82 + 18; p[i + 2] = l * 0.68; } else { p[i] = l + (r - l) * 1.04; p[i + 1] = l + (gr - l) * 1.04; p[i + 2] = l + (b - l) * 1.04; }
  }
  g.putImageData(d, 0, 0); return (m[key] = c);
}
printPhoto.done = new WeakMap();

// 相框：卡片画面缩进中间的洞里，外面一圈换样式。画布 1080×1920，inner = [x, y, w, h] 是放画面的洞。
// 商家自己的相框：card.json 的 frames 里写 { id, name, inner, file }，file 是中间透明的 PNG 或 SVG（1080×1920）
const { FRAMES, frameSVG } = (function () {
  const W = 1080, H = 1920;
  const hole = ([x, y, w, h], r = 0) => `M0 0H${W}V${H}H0Z M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const rng = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F = {
    none: { name: { zh: '不加', en: 'None' }, inner: [0, 0, W, H], svg: () => '' },
    polaroid: { name: { zh: '拍立得', en: 'Instant' }, inner: [64, 64, 952, 1560], svg: o => {
      return `<defs><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf8f1"/><stop offset="1" stop-color="#efe9dc"/></linearGradient></defs>
      <path d="${hole([64, 64, 952, 1560], 6)}" fill="url(#pp)" fill-rule="evenodd"/>
      <rect x="64" y="64" width="952" height="1560" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="3"/>`; } },
    paper: { name: { zh: '卡纸', en: 'Mat' }, inner: [90, 90, 900, 1740], svg: () => `
      <path d="${hole([90, 90, 900, 1740], 4)}" fill="#f4efe4" fill-rule="evenodd"/>
      <rect x="90" y="90" width="900" height="1740" rx="4" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="5"/>
      <rect x="66" y="66" width="948" height="1788" fill="none" stroke="#b9ab90" stroke-width="2"/>` },
    gold: { name: { zh: '金边', en: 'Gold' }, inner: [96, 96, 888, 1728], svg: () => `
      <path d="${hole([96, 96, 888, 1728], 10)}" fill="#0c0a07" fill-rule="evenodd"/>
      <rect x="36" y="36" width="1008" height="1848" rx="20" fill="none" stroke="#d8b46a" stroke-width="5"/>
      <rect x="62" y="62" width="956" height="1796" rx="14" fill="none" stroke="#d8b46a" stroke-width="2" opacity=".8"/>
      <rect x="94" y="94" width="892" height="1732" rx="12" fill="none" stroke="#f3d99a" stroke-width="3"/>
      ${[[62, 62], [1018, 62], [62, 1858], [1018, 1858]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="16" fill="#0c0a07" stroke="#d8b46a" stroke-width="3"/><path d="M0 -9L2.6 -2.6L9 0L2.6 2.6L0 9L-2.6 2.6L-9 0L-2.6 -2.6Z" fill="#f3d99a"/></g>`).join('')}
      <g transform="translate(540 50)"><path d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill="#f3d99a"/></g>` },
    candy: { name: { zh: '拐杖糖', en: 'Candy' }, inner: [78, 78, 924, 1764], svg: () => `
      <defs><pattern id="cs" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="64" height="64" fill="#fffaf5"/><rect width="30" height="64" fill="#d42a2f"/><rect x="30" width="6" height="64" fill="#1f7a4a"/></pattern></defs>
      <path d="${hole([78, 78, 924, 1764], 18)}" fill="url(#cs)" fill-rule="evenodd"/>
      <rect x="78" y="78" width="924" height="1764" rx="18" fill="none" stroke="#fffaf5" stroke-width="10"/>` },
    pine: { name: { zh: '松枝', en: 'Pine' }, inner: [92, 92, 896, 1736], svg: () => {
      const r = rng(11); let g = '';
      const sprig = (x, y, a, s) => { let p = ''; for (let i = 0; i < 9; i++) { const t = i / 8, px = x + Math.cos(a) * 90 * s * t, py = y + Math.sin(a) * 90 * s * t;
        for (const d of [-1, 1]) { const b = a + d * 1.0; p += `<line x1="${px}" y1="${py}" x2="${px + Math.cos(b) * 26 * s * (1 - t * .5)}" y2="${py + Math.sin(b) * 26 * s * (1 - t * .5)}"/>`; } }
        return `<g stroke="${r() < .5 ? '#2e7d4f' : '#3f9a63'}" stroke-width="${5 * s}" stroke-linecap="round"><line x1="${x}" y1="${y}" x2="${x + Math.cos(a) * 90 * s}" y2="${y + Math.sin(a) * 90 * s}"/>${p}</g>`; };
      const edge = []; for (let x = 40; x < W; x += 70) { edge.push([x, 46, .3], [x, H - 46, -.3]); } for (let y = 110; y < H - 60; y += 70) { edge.push([46, y, 1.2], [W - 46, y, 1.9]); }
      edge.forEach(([x, y, a]) => { g += sprig(x, y, a + (r() - .5) * 1.4, .7 + r() * .5); });
      let berries = ''; [[90, 90], [990, 90], [90, 1830], [990, 1830]].forEach(([cx, cy]) => { for (let i = 0; i < 5; i++) berries += `<circle cx="${cx + (r() - .5) * 60}" cy="${cy + (r() - .5) * 60}" r="${11 + r() * 6}" fill="#c8202a" stroke="#7d1016" stroke-width="2"/>`; });
      let snow = ''; for (let i = 0; i < 160; i++) { const side = i % 4, t = r(); const x = side === 0 ? t * W : side === 1 ? t * W : side === 2 ? r() * 88 : W - r() * 88, y = side === 0 ? r() * 88 : side === 1 ? H - r() * 88 : t * H;
        snow += `<circle cx="${x}" cy="${y}" r="${1.5 + r() * 3.5}" fill="#fff" opacity="${.5 + r() * .5}"/>`; }
      return `<path d="${hole([92, 92, 896, 1736], 14)}" fill="#14301f" fill-rule="evenodd"/>${g}${berries}${snow}
      <rect x="92" y="92" width="896" height="1736" rx="14" fill="none" stroke="#e9f2ea" stroke-width="4" opacity=".7"/>`; } },
    lights: { name: { zh: '灯串', en: 'Lights' }, inner: [100, 100, 880, 1720], svg: () => {
      const cols = ['#ffcf5a', '#ff5a4f', '#5fe08a', '#5aa8ff', '#ff9ad5']; let b = '', wire = ''; let k = 0;
      const pts = []; for (let x = 70; x <= W - 70; x += 78) pts.push([x, 52], [x, H - 52]); for (let y = 130; y <= H - 130; y += 78) pts.push([52, y], [W - 52, y]);
      pts.forEach(([x, y]) => { const c = cols[k++ % cols.length]; b += `<circle cx="${x}" cy="${y}" r="30" fill="${c}" opacity=".28" filter="url(#gl)"/><ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${c}"/><rect x="${x - 6}" y="${y - 22}" width="12" height="9" rx="2" fill="#2b2b2b"/>`; });
      wire = `<rect x="52" y="52" width="${W - 104}" height="${H - 104}" rx="30" fill="none" stroke="#2b2b2b" stroke-width="4"/>`;
      return `<defs><filter id="gl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="10"/></filter></defs>
      <path d="${hole([100, 100, 880, 1720], 16)}" fill="#0a0d16" fill-rule="evenodd"/>${wire}${b}`; } },
  };
  const frameSVG = (k, o = {}) => { const f = F[k] || F.none; const body = f.svg ? f.svg(o) : ''; return body ? `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">${body}</svg>` : ''; };
  return { FRAMES: F, frameSVG };
})();

// 把商家写的 card.json 整理成界面要用的样子。写错了就直接说哪里不对，不猜
const T = (zh, en) => ({ zh, en }), NAME = { to: T('名字', 'Name'), sign: T('署名', 'From'), msg: T('祝福', 'Message'), photo: T('照片', 'Photo'), look: T('样式', 'Look'), voice: T('录音', 'Voice') };
// 五组字体，每组一款英文配一款中文：[id, 英文, 中文, 只写英文时叫什么, 写了中文时叫什么, 英文放大多少, 中文放大多少]
const FONTS = [['hand', 'Caveat', 'XM Kai', T('手写', 'Hand'), T('楷体', 'Kai'), 1.24, 1.02], ['script', 'Dancing Script', 'XM Mao', T('连笔', 'Script'), T('毛笔', 'Brush'), 1.08, 1.08], ['formal', 'Great Vibes', 'XM Xing', T('花体', 'Formal'), T('行书', 'Running'), 1.18, 1.18], ['elegant', 'Cormorant', 'XM Song', T('优雅', 'Elegant'), T('宋体', 'Serif'), 1.14, .96], ['round', 'vc-patrick', 'XM Yuan', T('圆润', 'Round'), T('圆体', 'Round'), 1.02, .98]];
function loadCard(J) {
  const bad = m => { throw new Error('card.json：' + m); }, has = (o, k, w) => (o && o[k] !== undefined ? o[k] : bad(`${w || ''}缺 ${k}`));
  const F = has(J, 'fields'), [w, h] = has(J, 'canvas'), base = has(J, 'base'), end = has(J, 'end'); if (Math.abs(w / h - 9 / 16) > .01) bad('canvas 要是 9:16');
  const varied = /\{palette\}/.test(base.video || ''), stillOf = t => `still/${+t}${varied ? '-{palette}' : ''}.jpg`; if (varied && !J.palettes) bad('base.video 里写了 {palette}，但没有 palettes'); // 每种配色一条底片
  const field = k => F[k] || bad(`fields 里没有 ${k}`), row = k => { const f = field(k); return { k, label: f.label || NAME[k] || T(k, k), ex: f.example ?? f.default ?? '', def: f.default, max: f.max || 24, req: f.required ? 1 : 0 }; };
  const step = (s, i) => {
    const fill = [].concat(has(s, 'fill', `steps 第 ${i + 1} 步`)), t = s.at ?? end, o = { t, still: stillOf(t), title: s.title, min: s.min, up: s.up, whole: s.whole, focus: s.focus };
    if (fill[0] === 'look') return { ...o, id: 'look', kind: 'look', name: s.name || NAME.look, title: s.title || (J.palettes ? T('挑字体、相框和配色', 'Font, frame, colour') : T('挑字体和相框', 'Font and frame')), palette: J.palettes ? Object.entries(J.palettes).map(([k, p]) => [k, p.dot, p.name]) : null };
    if (fill[0] === 'voice') { const v = has(J, 'voice', '有录音这一步，但'); return { ...o, t: s.at ?? v.at, still: stillOf(s.at ?? v.at), id: 'voice', kind: 'voice', name: s.name || NAME.voice, title: s.title || T('录一段话给 TA', 'Add your voice'), at: v.at, max: v.max }; }
    const photo = fill.find(k => field(k).type === 'photo'), wish = fill.find(k => F[k].wishes);
    if (photo) return { ...o, id: 'photo', kind: 'photo', name: s.name || F[photo].label || NAME.photo, title: s.title || T('放一张照片', 'Add a photo'), rows: fill.filter(k => k !== photo).map(row) };
    if (wish) return { ...o, id: wish, kind: 'wish', k: wish, name: s.name || F[wish].label || NAME.msg, title: s.title || T('挑一句祝福', 'Pick a message'), max: F[wish].max || 60, wishes: F[wish].wishes, hello: F[wish].hello };
    return { ...o, id: s.id || (fill[0] === 'to' ? 'names' : fill[0]), kind: 'text', name: s.name || (fill.length > 1 && fill[0] === 'to' ? T('名字', 'Names') : F[fill[0]].label || NAME[fill[0]] || T(fill[0], fill[0])), title: s.title || T('填一下', 'Fill this in'), rows: fill.map(row) };
  };
  const photo = Object.keys(F).find(k => F[k].type === 'photo'), font = (J.fonts || {}).default || 'hand', fonts = ((J.fonts || {}).choices || FONTS.map(f => f[0])).map(id => FONTS.find(f => f[0] === id) || bad(`没有叫 ${id} 的字体`)), files = new Set(); if (!fonts.some(f => f[0] === font)) bad('fonts.default 不在 choices 里');
  (function walk(l) { l.forEach(x => { if (x.type === 'image') { const f = has(x, 'file', 'image 层'); if (/\{palette\}/.test(f)) Object.keys(J.palettes || bad(`${f} 里写了 {palette}，但没有 palettes`)).forEach(k => files.add(f.replace('{palette}', k))); else files.add(f); } if (x.type === 'group') walk(has(x, 'layers', 'group 层')); if (!DRAW[x.type]) bad(`没有 ${x.type} 这种 layer`); }); })(has(J, 'layers'));
  const frames = (J.frames || ['none', 'polaroid', 'paper', 'gold']).map(f => { if (typeof f === 'string') return FRAMES[f] ? { id: f, name: FRAMES[f].name, inner: FRAMES[f].inner } : bad(`没有叫 ${f} 的相框`); return { ...f, inner: has(f, 'inner', '自己的相框') }; });
  return { slug: has(J, 'slug'), id: J.slug, name: J.name, price: J.price ?? 50, w, h, base, hold: base.hold || 0, fields: F, photo, tone: photo ? F[photo].tone || {} : 'none', sample: photo ? F[photo].sample : null, voice: J.voice || null, palettes: J.palettes || null, layers: J.layers, images: [...files], font, fonts, frames, last: { t: end, still: stillOf(end) }, steps: has(J, 'steps').map(step), extra: (J.more || []).map(step), hot: J.occasion || null };
}
// 网站的接单表单：字段名、字数、必填和 card.json 一致，不用手抄两遍
function briefSchema(J) {
  const en = x => (typeof x === 'string' ? x : x ? x.en || x.zh : ''), C = loadCard(J), out = [], add = (key, type, label, props, more) => out.push({ key, type, label, props, required: false, ...more });
  for (const s of [...C.steps, ...C.extra]) {
    if (s.kind === 'look') { add('font', 'select', 'Font', { options: C.fonts.map(f => ({ label: f[3].en, value: f[0] })) }, { defaultValue: C.font }); add('frame', 'select', 'Frame', { options: C.frames.map(f => ({ label: en(f.name), value: f.id })) }, { defaultValue: C.frames[0].id }); if (C.palettes) add('palette', 'select', 'Color Palette', { options: Object.entries(C.palettes).map(([k, p]) => ({ label: en(p.name), value: k })) }, { defaultValue: Object.keys(C.palettes)[0] }); continue; }
    if (s.kind === 'voice') { add('voice', 'audio-record', 'Optional Voice Greeting', { maxDuration: s.max }, { description: `Up to ${s.max} seconds.`, defaultValue: [] }); continue; }
    if (s.kind === 'photo') add(C.photo, 'upload', en(C.fields[C.photo].label) || 'Photo', { accept: ['image/*'], maxCount: 1 }, { required: !!C.fields[C.photo].required });
    if (s.kind === 'wish') add(s.k, 'textarea', en(C.fields[s.k].label) || 'Message', { rows: 3, maxLength: s.max, placeholder: C.fields[s.k].wishes.en[0] }, { required: !!C.fields[s.k].required, defaultValue: C.fields[s.k].wishes.en[0] });
    for (const r of s.rows || []) add(r.k, 'input', en(r.label), { maxLength: r.max, placeholder: en(r.ex) }, { required: !!r.req, ...(r.def !== undefined ? { defaultValue: en(r.def) } : {}) });
  }
  return { version: 1, fields: out };
}

// 在手机里把卡片做成 mp4：底片一帧一帧解开，画上字、照片和相框，再编回去；短片的声音和用户的录音混成一条。
// 装 mp4 的部分来自SolGrid 的小工具。手机没有编码器时，改成放一遍边放边录。
const MOVIE = (() => {
  'use strict';
  const W = 720, H = 1280, FPS = 30, RATE = 3600000, AAC = 48000;
  const CODEC = ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.640020', 'avc1.4d001f', 'avc1.42e01f'], TYPE = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4'];
  const Ctx = window.AudioContext || window.webkitAudioContext, fail = c => Object.assign(new Error(c), { code: c }), rest = ms => new Promise(r => setTimeout(r, ms));
  const type = () => (window.MediaRecorder && Ctx && HTMLCanvasElement.prototype.captureStream ? TYPE.find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) : '');
  async function config() { // 逐个问手机支持哪种 H.264
    if (!window.VideoEncoder || !window.VideoDecoder || !window.AudioEncoder) return null;
    for (const codec of CODEC) { const f = { codec, width: W, height: H, bitrate: RATE, framerate: FPS, avc: { format: 'avc' } }; try { if ((await VideoEncoder.isConfigSupported(f)).supported) return f; } catch (e) {} }
    return null;
  }

  /* 拆底片：只认自己压的 mp4 */
  function open(buf) {
    const d = new DataView(buf), kids = (a, z) => { const o = []; while (a + 8 <= z) { let n = d.getUint32(a), h = 8; if (n === 1) { n = Number(d.getBigUint64(a + 8)); h = 16; } if (!n) n = z - a; o.push({ k: String.fromCharCode(d.getUint8(a + 4), d.getUint8(a + 5), d.getUint8(a + 6), d.getUint8(a + 7)), a: a + h, z: a + n }); a += n; } return o; };
    const get = (b, ...path) => path.reduce((x, k) => x && kids(x.a, x.z).find(c => c.k === k), b), moov = kids(0, buf.byteLength).find(b => b.k === 'moov');
    const trak = kids(moov.a, moov.z).filter(b => b.k === 'trak').find(b => { const h = get(b, 'mdia', 'hdlr'); return d.getUint32(h.a + 8) === 0x76696465; }), md = get(trak, 'mdia', 'mdhd'), scale = d.getUint32(md.a + (d.getUint8(md.a) ? 20 : 12)), st = get(trak, 'mdia', 'minf', 'stbl');
    const rows = (k, w) => { const b = get(st, k); if (!b) return []; return Array.from({ length: d.getUint32(b.a + 4) }, (_, i) => Array.from({ length: w }, (_, j) => d.getInt32(b.a + 8 + (i * w + j) * 4))); }, flat = l => l.flatMap(([n, v]) => Array(n).fill(v));
    const sz = get(st, 'stsz'), size = Array.from({ length: d.getUint32(sz.a + 8) }, (_, i) => d.getUint32(sz.a + 12 + i * 4)), dur = flat(rows('stts', 2)), off = flat(rows('ctts', 2)), key = new Set(rows('stss', 1).map(r => r[0] - 1)), at = rows('stco', 1).map(r => r[0]), sc = rows('stsc', 3);
    const s = []; let i = 0, t = 0; at.forEach((p, c) => { const per = sc.filter(r => r[0] <= c + 1).pop()[1]; for (let j = 0; j < per && i < size.length; j++, i++) { s.push({ b: new Uint8Array(buf, p, size[i]), t: Math.round((t + (off[i] || 0)) / scale * 1e6), key: key.has(i) }); p += size[i]; t += dur[i]; } });
    const e = get(st, 'stsd'), avc1 = kids(e.a + 8, e.z)[0], cc = kids(avc1.a + 78, avc1.z).find(b => b.k === 'avcC'), conf = new Uint8Array(buf.slice(cc.a, cc.z)), hex = n => n.toString(16).padStart(2, '0');
    return { samples: s, config: { codec: 'avc1.' + hex(conf[1]) + hex(conf[2]) + hex(conf[3]), description: conf } };
  }

  /* 装成 mp4 */
  const u8 = a => (a instanceof Uint8Array ? a : new Uint8Array(a)), join = l => { const o = new Uint8Array(l.reduce((n, a) => n + a.length, 0)); let i = 0; l.forEach(a => { o.set(a, i); i += a.length; }); return o; };
  const list = l => { const o = new Uint8Array(l.length * 4), d = new DataView(o.buffer); l.forEach((v, i) => d.setUint32(i * 4, v)); return o; }, n4 = (...a) => list(a), n2 = (...a) => { const o = new Uint8Array(a.length * 2), d = new DataView(o.buffer); a.forEach((v, i) => d.setUint16(i * 2, v)); return o; };
  const str = s => u8([...s].map(c => c.charCodeAt(0))), box = (name, ...a) => { const b = join(a.map(u8)); return join([n4(b.length + 8), str(name), b]); }, MAT = n4(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);
  const runs = l => { const o = []; l.forEach(v => { const e = o[o.length - 1]; if (e && e[1] === v) e[0]++; else o.push([1, v]); }); return o; }, bytes = x => (x.buffer ? new Uint8Array(x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength)) : new Uint8Array(x));
  function pack(vs, conf, snd) { // vs：编好的画面 {b, key}；snd：编好的声音 {frames, asc}
    const step = 90000 / FPS, all = vs.length * step, ms = Math.round(all / 90), as = snd.frames, group = (l, sec) => { const g = []; l.forEach((b, i) => (g[Math.floor(sec(i))] ||= []).push(b)); return g; }, vg = group(vs.map(s => s.b), i => i / FPS), ag = group(as, i => i * 1024 / AAC);
    const order = []; for (let k = 0; k < Math.max(vg.length, ag.length); k++) { if (vg[k]) order.push(['v', vg[k]]); if (ag[k]) order.push(['a', ag[k]]); } // 每一秒画面后面跟一秒声音
    const c = conf.colorSpace || {}, P = { bt709: 1, bt470bg: 5, smpte170m: 6 }, M = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6 }, X = { bt709: 1, smpte170m: 6, 'iec61966-2-1': 13 }, colr = c.primaries in P && c.matrix in M && c.transfer in X ? box('colr', str('nclx'), n2(P[c.primaries], X[c.transfer], M[c.matrix]), [c.fullRange ? 128 : 0]) : [];
    const avc = box('avc1', n4(0), n2(0, 1), n4(0, 0, 0, 0), n2(W, H), n4(0x480000, 0x480000, 0), n2(1), new Uint8Array(32), n2(24, 0xffff), box('avcC', bytes(conf.description)), colr), n = snd.asc.length;
    const mp4a = box('mp4a', n4(0), n2(0, 1), n4(0, 0), n2(2, 16, 0, 0), n4(AAC * 65536), box('esds', n4(0), [3, 23 + n, 0, 2, 0, 4, 15 + n, 0x40, 0x15, 0, 0, 0, 0, 1, 0xf4, 0, 0, 1, 0xf4, 0, 5, n, ...snd.asc, 6, 1, 2]));
    const track = (id, v, scale, length, entry, durs, sizes, keys, chunks, edit) => {
      const per = chunks.map(x => x.n), sc = []; per.forEach((n, i) => { if (!i || per[i - 1] !== n) sc.push(i + 1, n, 1); }); const r = runs(durs);
      const stbl = [box('stsd', n4(0, 1), entry), box('stts', n4(0, r.length), list(r.flat())), box('stsc', n4(0, sc.length / 3), list(sc)), box('stsz', n4(0, 0, sizes.length), list(sizes)), box('stco', n4(0, chunks.length), list(chunks.map(x => x.at)))]; if (keys) stbl.push(box('stss', n4(0, keys.length), list(keys)));
      return box('trak', box('tkhd', n4(3, 0, 0, id, 0, ms, 0, 0), n2(0, 0, v ? 0 : 0x100, 0), MAT, n4(v ? W * 65536 : 0, v ? H * 65536 : 0)), box('edts', box('elst', n4(0, 1, ms, edit, 0x10000))),
        box('mdia', box('mdhd', n4(0, 0, 0, scale, length), n2(0x55c4, 0)), box('hdlr', n4(0, 0), str(v ? 'vide' : 'soun'), n4(0, 0, 0), str(v ? 'Video\0' : 'Sound\0')), box('minf', v ? box('vmhd', n4(1), n2(0, 0, 0, 0)) : box('smhd', n4(0, 0)), box('dinf', box('dref', n4(0, 1), box('url ', n4(1)))), box('stbl', ...stbl))));
    };
    const ftyp = box('ftyp', str('isom'), n4(512), str('isomiso2avc1mp41')), keys = vs.flatMap((s, i) => (s.key ? [i + 1] : []));
    const moov = base => { let at = base; const vc = [], ac = []; order.forEach(([k, l]) => { (k === 'v' ? vc : ac).push({ at, n: l.length }); at += l.reduce((n, b) => n + b.length, 0); });
      return box('moov', box('mvhd', n4(0, 0, 0, 1000, ms, 0x10000), n2(0x100, 0), n4(0, 0), MAT, n4(0, 0, 0, 0, 0, 0, 3)), track(1, true, 90000, all, avc, vs.map(() => step), vs.map(s => s.b.length), keys, vc, 0), track(2, false, AAC, as.length * 1024, mp4a, as.map(() => 1024), as.map(b => b.length), null, ac, 1024)); };
    const head = moov(ftyp.length + moov(0).length + 8), body = join(order.flatMap(o => o[1])); return new Blob([ftyp, head, n4(body.length + 8), str('mdat'), body], { type: 'video/mp4' });
  }

  /* 声音：录音响起时把短片压低 */
  const data = u => fetch(u).then(r => r.arrayBuffer()), duck = (g, at, sec) => { g.setValueAtTime(1, at); g.linearRampToValueAtTime(.3, at + .15); g.setValueAtTime(.3, at + sec); g.linearRampToValueAtTime(1, at + sec + .3); };
  async function sound(o, long) {
    const c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.ceil(long * AAC), AAC), film = await c.decodeAudioData(await data(o.audio)), g = c.createGain(), a = c.createBufferSource(); a.buffer = film; a.connect(g); g.connect(c.destination); a.start(0);
    if (o.voice) { const b = c.createBufferSource(); b.buffer = await c.decodeAudioData(await data(o.voice.url)); b.connect(c.destination); b.start(o.voice.at); duck(g.gain, o.voice.at, b.buffer.duration); }
    const mix = await c.startRendering(), frames = []; let asc = null, bad = null; const enc = new AudioEncoder({ output: (k, m) => { const b = new Uint8Array(k.byteLength); k.copyTo(b); frames.push(b); if (m && m.decoderConfig && m.decoderConfig.description) asc = bytes(m.decoderConfig.description); }, error: e => (bad = e) });
    enc.configure({ codec: 'mp4a.40.2', sampleRate: AAC, numberOfChannels: 2, bitrate: 128000 }); const L = mix.getChannelData(0), R = mix.getChannelData(1); let top = 0; for (let i = 0; i < L.length; i++) top = Math.max(top, Math.abs(L[i]), Math.abs(R[i])); if (top > .95) for (let i = 0, k = .95 / top; i < L.length; i++) { L[i] *= k; R[i] *= k; } // 录音太响会破音，整条压下来
    for (let i = 0; i < mix.length; i += 4800) { const n = Math.min(4800, mix.length - i), p = new Float32Array(n * 2); p.set(L.subarray(i, i + n)); p.set(R.subarray(i, i + n), n); const d = new AudioData({ format: 'f32-planar', sampleRate: AAC, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / AAC * 1e6), data: p }); enc.encode(d); d.close(); }
    await enc.flush(); enc.close(); if (bad || !frames.length) throw bad || fail('sound'); return { frames, asc: asc || new Uint8Array([0x11, 0x90]) };
  }

  const whole = (o, film) => Math.max(film + (o.hold || 0), o.voice ? o.voice.at + o.voice.sec + .6 : 0); // 录音比片子长，就停在最后一个画面等它说完

  /* 画面：解一帧、画一帧、编一帧，不用等片子放完 */
  async function encode(o, cfg) {
    const film = open(await data(o.src)), N = film.samples.length, all = Math.round(whole(o, N / FPS) * FPS), snd = await sound(o, all / FPS), early = p => !!o.early && o.early(p), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { alpha: false }); g.imageSmoothingQuality = 'high';
    const vs = [], end = document.createElement('canvas'); end.width = W; end.height = H; let conf = null, bad = null, n = 0;
    const one = f => { o.paint(g, f, n / FPS); const x = new VideoFrame(c, { timestamp: Math.round(n / FPS * 1e6), duration: Math.round(1e6 / FPS) }); enc.encode(x, { keyFrame: n % 60 === 0 }); x.close(); n++; o.progress(n / all * .99, c); };
    if (o.ready) await o.ready; if (o.off()) throw fail('off');
    const enc = new VideoEncoder({ output: (k, m) => { const b = new Uint8Array(k.byteLength); k.copyTo(b); vs.push({ b, key: k.type === 'key' }); if (m && m.decoderConfig && m.decoderConfig.description) conf = m.decoderConfig; }, error: e => (bad = e) }); enc.configure({ ...cfg, latencyMode: 'quality' });
    const dec = new VideoDecoder({ output: f => { try { if (!bad) { if (n === N - 1) end.getContext('2d').drawImage(f, 0, 0, W, H); one(f); } } catch (e) { bad = e; } f.close(); }, error: e => (bad = e) }); dec.configure(film.config);
    try {
      for (const s of film.samples) { while (!bad && !o.off() && (dec.decodeQueueSize > 4 || enc.encodeQueueSize > 6 || early(n / all))) await rest(4); if (bad) throw bad; if (o.off()) throw fail('off'); dec.decode(new EncodedVideoChunk({ type: s.key ? 'key' : 'delta', timestamp: s.t, data: s.b })); }
      await dec.flush(); while (n < all && !bad) { if (o.off()) throw fail('off'); if (enc.encodeQueueSize > 6 || early(n / all)) await rest(4); else one(end); } await enc.flush(); if (bad) throw bad; if (!conf || vs.length !== all) throw fail('few' + vs.length); return pack(vs, conf, snd);
    } finally { if (dec.state !== 'closed') dec.close(); if (enc.state !== 'closed') enc.close(); }
  }
  async function record(o, mime) { // 备用：放一遍，边放边录
    const v = document.createElement('video'), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { alpha: false }), ac = o.ac, out = ac.createMediaStreamDestination(), gain = ac.createGain();
    v.playsInline = true; v.preload = 'auto'; v.src = o.src; v.style.cssText = 'position:absolute;left:0;top:0;width:9px;height:16px;opacity:.01;pointer-events:none;z-index:-1'; document.body.appendChild(v); ac.createMediaElementSource(v).connect(gain); gain.connect(out);
    const say = o.voice && (await ac.decodeAudioData(await data(o.voice.url))), st = c.captureStream(FPS); out.stream.getAudioTracks().forEach(t => st.addTrack(t)); const rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: RATE, audioBitsPerSecond: 128000 }), parts = []; let raf = 0, tm = 0, said = false, over = 0;
    try {
      return await new Promise((ok, bad) => {
        let at = -1, still = 0; tm = setInterval(() => { still = !over && v.currentTime === at ? still + 1 : 0; at = v.currentTime; if (still > 12) bad(fail('stuck')); if (o.off()) bad(fail('off')); if (document.hidden) bad(fail('hidden')); }, 500);
        rec.ondataavailable = e => e.data && e.data.size && parts.push(e.data); rec.onerror = e => bad(e.error || e); rec.onstop = () => { const b = new Blob(parts, { type: 'video/mp4' }); b.size < 20000 ? bad(fail('empty')) : ok(b); };
        const step = () => { raf = requestAnimationFrame(step); if (v.readyState < 2) return; const t = v.currentTime + (over ? (performance.now() - over) / 1000 : 0), all = whole(o, v.duration); try { o.paint(g, v, t); } catch (e) { return bad(e); } if (rec.state === 'inactive' && !over && t > 0) rec.start(1000); if (say && !said && t >= o.voice.at) { said = true; const b = ac.createBufferSource(); b.buffer = say; b.connect(out); b.start(); duck(gain.gain, ac.currentTime, say.duration); } o.progress(Math.min(.99, t / all), c); if (over && t >= all && rec.state !== 'inactive') rec.stop(); };
        raf = requestAnimationFrame(step); v.onended = () => (over = performance.now()); v.onerror = () => bad(fail('film')); v.play().catch(bad);
      });
    } finally { cancelAnimationFrame(raf); clearInterval(tm); v.pause(); v.remove(); rec.onstop = null; if (rec.state !== 'inactive') rec.stop(); st.getTracks().forEach(t => t.stop()); }
  }
  /* o：{src 底片, audio 声音, voice {url, at, sec} 或空, hold 片尾多停几秒, ac 点按时建好的 AudioContext, paint(g, 画面, 秒), progress(0–1, 画布), off() 取消了没有，ready 等它好了再开始画（可不给），early(0–1) 做到这里算不算太早，太早就等一等（可不给）} */
  async function make(o) {
    const cfg = await config(), m = type(); if (!cfg && !m) throw fail('no');
    if (cfg) try { return await encode(o, cfg); } catch (e) { if (e.code === 'off' || !m) throw e; console.warn('改用边放边录', e); }
    return record(o, m);
  }
  return { make, W, H };
})();

// 视频贺卡：一次填一张，写好了就下一步。填的字和照片直接画在卡片上，最后放一遍完整的片子，再在手机里导出成 mp4。
// root 是组件的 shadowRoot；o 见 element.js：card（load.js 整理好的）、lang、assets 引擎素材、home 这张卡的目录、fresh、user()、charge()、fire()、signal
function mountCard(root, o) {
  const $ = s => root.querySelector(s), B = p => o.home + p, on = (t, k, f) => t.addEventListener(k, f, { signal: o.signal }), app = $('#app'), film = $('#film'), ink = $('#ink'), foot = $('#foot'), ctx = ink.getContext('2d');
  const EN = o.lang === 'en', tr = x => (typeof x === 'string' ? x : EN ? x.en : x.zh);
  const S = EN ? { done: 'Done', next: 'Skip', own: 'Write your own', ready: 'Use a preset', price: `${o.price} Spark to export`, pick: 'Choose a photo', other: 'Change', use: 'Use this', sample: 'Sample photo on the card', mine: 'Your photo is on the card', raw: 'Original', tone: 'Match card', rec: 'Tap to record', max: n => `Up to ${n} seconds`, on: 'Recording, tap to stop', play: 'Listen', again: 'Record again', nomic: 'Microphone is not available here', got: 'Your voice is in the card', keep: 'Use this', take: 'Use this', end: 'Your card is ready', endsub: 'Tap anything to change it', make: 'Export video', replay: 'Watch again', skip: 'Skip', making: 'Making your video', by: n => `${n}’s agent is making your video`, made: 'Your video is ready', doing: { to: 'Adding the name', msg: 'Writing the message', sign: 'Signing', photo: 'Placing the photo', text: 'Adding text', film: 'Rendering frames' }, wait: 'Keep this page open', short: 'Not enough Spark', left: n => `You have ${n}. Export costs ${o.price}.`, topup: 'Add Spark', nopay: 'Payment did not go through, try again', got2: 'Your video is ready', saved: 'Saved', tap: 'Tap below to save it to Photos', album: 'Save to Photos', dl: 'Save video', dl2: 'Save again', share: 'Share', sharing: 'Share this card', linking: 'Creating your share link', linked: 'Your share link is ready', linksub: 'Anyone with the link can watch this card', copy: 'Copy share link', copied: 'Copied', nolink: 'Couldn’t create the link, try again', nocopy: 'Select the link above to copy it', edit: 'Edit', cut: 'Interrupted, try again', cant: 'This browser cannot export the video', miss: 'Fill this in first', to: 'For ', back: 'Back', bad: 'Could not open that photo' }
    : { done: '写好了', next: '先不录', own: '自己写一句', ready: '用现成的', price: `导出 ${o.price} Spark`, pick: '从相册选', other: '换一张', use: '就用这张', sample: '卡上现在是示例照片', mine: '你的照片已经在卡上了', raw: '用原色', tone: '配卡片', rec: '按一下开始录', max: n => `最长 ${n} 秒`, on: '正在录，再按一下停', play: '听一遍', again: '重录', nomic: '这里用不了麦克风', got: '录好了，放片时会听到', keep: '就用这段', take: '就用这个', end: '卡片好了', endsub: '哪里想改，点一下', make: '导出视频', replay: '再看一遍', skip: '跳过', making: '正在制作视频', by: n => `${n}${/[\u4e00-\u9fff]$/.test(n) ? '' : ' '}的 Agent 正在制作`, made: '做好了', doing: { to: '写名字', msg: '写祝福', sign: '写署名', photo: '放照片', text: '写文字', film: '逐帧合成' }, wait: '先别切出去', short: 'Spark 不够了', left: n => `还有 ${n}，导出要 ${o.price} Spark`, topup: '去充值', nopay: '扣费没成功，再点一次', got2: '视频导出好了', saved: '已经存好了', tap: '点下面存到相册', album: '存到相册', dl: '保存视频', dl2: '再存一次', share: '分享', sharing: '分享这张卡', linking: '正在生成分享链接', linked: '分享链接好了', linksub: '对方点开就能看到这张卡', copy: '复制分享链接', copied: '已复制', nolink: '链接没生成出来，再点一次', nocopy: '没复制上，选中上面的链接复制', edit: '再改改', cut: '刚才中断了，再点一次', cant: '这个浏览器导不出视频，换系统浏览器试试', miss: '先把这一项填上', to: '送给 ', back: '返回', bad: '这张照片打不开，换一张试试' };
  /* 填的内容 */
  const st = { i: 0, from: 0, own: false, sheet: '', look: 'font', val: {}, font: '', frame: '', palette: '', photo: null, raw: false, voice: null, T: 0, play: false };
  const C = o.card, F = C.fields, ex = k => (F[k] ? tr(F[k].example ?? F[k].default ?? '') : '');
  const isMobile = () => app.clientWidth < 900, coarse = matchMedia('(pointer:coarse)').matches;
  const steps = () => C.steps, FINAL = () => C.steps.length, all = () => [...C.steps, ...C.extra], step = () => (st.i < FINAL() ? C.steps[st.i] : st.i === FINAL() ? null : C.extra[st.i - FINAL() - 1]);
  const pal = () => (C.palettes ? (C.palettes[st.palette] ? st.palette : Object.keys(C.palettes)[0]) : ''), col = c => (C.palettes && C.palettes[pal()][c]) || c, still = n => B(n.replace('{palette}', pal())), reelOf = () => B((C.base.video || 'base.mp4').replace('{palette}', pal()));
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  const typed = k => String(st.val[k] || '').trim(), who = () => typed('to') || ex('to');
  const wish = (w, max, hello) => { const to = who(), s = w.replace('{to}', (_, i) => (hasCJK(to) || !hasCJK(w) ? to : (i ? ' ' : '') + to + (/[\u4e00-\u9fff]/.test(w[i + 4] || '') ? ' ' : ''))); if (!hello || !typed('to')) return s; if (hasCJK(s)) return `${to}，${s}`.length <= max ? `${to}，${s}` : s; const h = `${to}, ${s[0].toLowerCase() + s.slice(1)}`; return h.length <= max ? h : s; };
  const zh = v => hasCJK(Object.keys(F).filter(k => F[k].type !== 'photo' && F[k].default === undefined).map(k => v[k]).join('')); // 卡上固定的字跟着用户写的语言走
  function values(blank) { // 没填的先用示例，卡上不会空着
    const v = {}, ks = Object.keys(F).filter(k => F[k].type !== 'photo'); ks.filter(k => F[k].default === undefined).forEach(k => (v[k] = typed(k) || (F[k].wishes ? wish(tr(F[k].wishes)[0], F[k].max || 60, F[k].hello) : ex(k))));
    const cj = zh(v); ks.filter(k => F[k].default !== undefined).forEach(k => (v[k] = (typed(k) || wording(F[k].default, cj)).replace('{to}', v.to || '')));
    if (blank && v[blank]) v[blank] = v[blank].replace(/[^\s,.]/g, 'x'); return v;
  }
  const get = k => st.val[k] || '', set = (k, v) => { st.val[k] = v; };

  /* 图和字体 */
  const imgs = {}, img = src => imgs[src] || (imgs[src] = new Promise((y, n) => { const i = new Image(); if (/^http/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = 'anonymous'; i.onload = () => y(i); i.onerror = n; i.src = src; })), kit = {};
  registerFonts(o.assets);
  const pen = () => C.fonts.find(f => f[0] === st.font) || C.fonts.find(f => f[0] === C.font), stack = f => `"${f[1]}","${f[2]}","XM Kai","PingFang SC",sans-serif`;
  const fixed = [], used = new Set(); (function walk(l) { l.forEach(x => { for (const y of [x, x.caption]) if (y && y.text) { fixed.push(...(typeof y.text === 'string' ? [y.text] : Object.values(y.text))); if (y.font && y.font !== 'user') used.add(y.font); } if (x.layers) walk(x.layers); }); })(C.layers);
  const words = () => Object.values(values()).join('') + fixed.join('') + 'Dear For To 送给亲爱的：';
  let asked = ''; const fresh = () => { LAID.clear(); rects = {}; paint(); aim(); };
  function need(more = []) { // 只下载用到的那几个字；下载好再重画一遍
    const w = words(), P = pen(), rare = [...w].filter(c => c > '\u2e80' && !CJK_ALL.has(c)).join(''), l = [[P[1], w], [P[2], w], ...[...used].flatMap(k => (FACE[k] ? [[FACE[k][0], w], [FACE[k][1], w]] : [])), ...(rare ? [['XM Kai', rare]] : []), ...more], k = JSON.stringify(l);
    if (k === asked) return need.p; asked = k; return (need.p = Promise.all(l.map(([f, t]) => document.fonts.load(`40px "${f}"`, t).catch(() => {}))).then(fresh));
  }
  async function load() { // 这张卡自带的图和示例照片
    const set = {}; await Promise.all(C.images.map(async f => { set[f] = await img(B(f)).catch(() => null); })); kit.img = set; kit.photo = C.photo ? st.photo || await img(B(C.sample)).catch(() => null) : null; rects = {}; paint(); aim();
  }

  /* 把字和照片画到卡上 */
  function draw(g, t, v, photo, cj = zh(v), seen) { const P = pen(); Object.assign(STYLE, { fam: P[1], cjk: P[2], ke: P[5], kc: P[6], own: !!st.font && st.font !== C.font }); g.save(); try { paintLayers(g, C.layers, t, v, { photo: photo && !st.raw && C.tone !== 'none' ? printPhoto(photo, C.tone) : photo, img: kit.img || {}, col, cj, seen }); } catch (e) { console.warn(e); } g.restore(); }
  let dirty = 0;
  function paint() { cancelAnimationFrame(dirty); dirty = requestAnimationFrame(now); }
  function now() { const k = 1080 / C.w; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1080, 1920); ctx.setTransform(k, 0, 0, k, 0, 0); draw(ctx, st.T, values(), kit.photo); }

  /* 每一项画在哪：把那一项换掉再画一遍，前后不一样的地方就是它。镜头照这个推近 */
  let rects = {};
  const probe = document.createElement('canvas'); probe.width = 270; probe.height = 480; const pg = probe.getContext('2d', { willReadFrequently: true });
  function where(k, t) {
    const id = k + t; if (rects[id]) return rects[id]; const z = 270 / C.w, one = (v, p) => { pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, 270, 480); pg.setTransform(z, 0, 0, z, 0, 0); draw(pg, t, v, p); return pg.getImageData(0, 0, 270, 480).data; };
    const a = one(values(), kit.photo), b = k === 'photo' ? one(values(), null) : one(values(k), kit.photo); let x0 = 270, y0 = 480, x1 = 0, y1 = 0;
    for (let y = 0; y < 480; y++) for (let x = 0; x < 270; x++) { const i = (y * 270 + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) + Math.abs(a[i + 3] - b[i + 3]) > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    return (rects[id] = x1 > x0 ? [x0 / 270, y0 / 480, (x1 + 1) / 270, (y1 + 1) / 480] : null);
  }
  const tight = () => app.classList.contains('typing') && app.clientHeight < 430; // 键盘弹起来地方不够时，只盯正在写的那一行
  function target() {
    const s = step(); if (!s || s.whole || s.kind === 'voice' || (s.kind === 'look' && st.look !== 'font') || !isMobile()) return null; const act = tight() && root.activeElement && root.activeElement.dataset.k, one = act && where(act, s.t), ks = one ? [act] : s.focus || [...(s.kind === 'photo' ? ['photo'] : []), ...(s.k ? [s.k] : []), ...(s.rows || []).map(r => r.k)];
    const rs = ks.map(k => where(k, s.t)).filter(Boolean); if (!rs.length) return null;
    const r = [Math.min(...rs.map(r => r[0])), Math.min(...rs.map(r => r[1])), Math.max(...rs.map(r => r[2])), Math.max(...rs.map(r => r[3]))], [hx, hy, hw, hh] = hole();
    const m = (s.min || .74) / 2, py = .018; return [hx + Math.min(r[0] - .03, .5 - m) * hw, hy + (r[1] - py - (s.up || 0)) * hh, hx + Math.max(r[2] + .03, .5 + m) * hw, hy + (r[3] + py) * hh]; // 左右总是以卡片正中为准
  }
  const framed = () => (C.frames.some(f => f.id === st.frame) ? st.frame : C.frames[0].id), rimOf = f => C.frames.find(x => x.id === f);
  function hole() { const [x, y, w, h] = rimOf(framed()).inner; if (C.base.fit === 'whole') return [x / 1080, y / 1920, w / 1080, h / 1920]; const k = Math.max(w / 1080, h / 1920), W = 1080 * k, H = 1920 * k; return [(x + (w - W) / 2) / 1080, (y + (h - H) / 2) / 1920, W / 1080, H / 1920]; }

  /* 镜头：没填的时候看整张；填哪一处就推到哪一处，让开上面的标题和下面的输入 */
  function aim(jump) {
    const stage = $('#stage'), W = stage.clientWidth, H = app.clientHeight, card = $('#card'), m = isMobile(), pad = m ? 0 : 28; if (!W || !H) return;
    const bw = m ? W : Math.min(W - 2 * pad, (H - 2 * pad) * 9 / 16), bh = bw * 16 / 9; card.style.width = bw + 'px'; card.style.height = bh + 'px';
    const [x, y, w, h] = rimOf(framed()).inner, [ox, oy, ow, oh] = hole(), H0 = $('#hole').style, P = $('#pic').style;
    H0.left = x / 10.8 + '%'; H0.top = y / 19.2 + '%'; H0.width = w / 10.8 + '%'; H0.height = h / 19.2 + '%'; P.left = (ox * 1080 - x) / w * 100 + '%'; P.top = (oy * 1920 - y) / h * 100 + '%'; P.width = ow * 1080 / w * 100 + '%'; P.height = oh * 1920 / h * 100 + '%';
    $('#forname').style.fontSize = bw * .1 + 'px';
    let s = 1, tx = (W - bw) / 2, ty = (H - bh) / 2;
    if (m) {
      const busy = !st.play, ty_ = app.classList.contains('typing'), f = target(), top = !busy ? 0 : tight() ? 4 : $('header').offsetHeight - (ty_ ? 8 : f ? 38 : 16), bot = busy ? H - foot.offsetHeight + (ty_ ? 0 : f ? 30 : 14) : H, room = Math.max(60, bot - top);
      if (f) {
        const fw = (f[2] - f[0]) * bw, fh = (f[3] - f[1]) * bh; s = Math.min((W - 20) / fw, (room - 12) / fh, 2.2); s = Math.max(s, Math.min(1, room / bh));
        tx = W / 2 - (f[0] + f[2]) / 2 * bw * s; ty = top + room / 2 - (f[1] + f[3]) / 2 * bh * s; if (bw * s >= W) tx = Math.min(0, Math.max(W - bw * s, tx)); else tx = (W - bw * s) / 2; if (bh * s >= room) ty = Math.min(top * .9, Math.max(bot - 30 - bh * s, ty));
      } else if (busy) { s = Math.min(1, room / bh); tx = (W - bw * s) / 2; ty = top + (room - bh * s) / 2; } else { s = Math.min(1, H / bh); tx = (W - bw * s) / 2; ty = (H - bh * s) / 2; }
    }
    if (jump) app.classList.add('still'); card.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; card.style.setProperty('--z', 1 / s); if (jump) { void card.offsetWidth; app.classList.remove('still'); }
  }

  /* 换画面：先换定格图，再放一两秒片子走到这里 */
  let shown = '', lead = 0;
  function scene(t, n, move) {
    const src = still(n), a = $('#still'), b = $('#still2'); stopLead();
    if (src !== shown) { shown = src; $('#blur').style.backgroundImage = `url(${src})`; img(src).then(() => { if (shown !== src) return; b.src = src; b.className = 'on'; setTimeout(() => { if (shown === src) { a.src = src; b.className = ''; } }, 380); root.querySelectorAll('.edge').forEach(e => (e.src = src)); }, () => {}); }
    st.T = t; if (move && !matchMedia('(prefers-reduced-motion:reduce)').matches) leadIn(t); paint();
  }
  function stopLead() { cancelAnimationFrame(lead); clearTimeout(stopLead.t); stopLead.t = 0; lead = 0; if (stopLead.go) film.removeEventListener('seeked', stopLead.go); film.pause(); film.className = ''; }
  function leadIn(t) {
    film.muted = true; const from = Math.max(0, t - 1.9), go = () => { film.removeEventListener('seeked', go); if (st.play || !stopLead.t) return; film.play().then(() => {
      const tick = () => { if (st.play || film.paused) return; if (film.currentTime >= t - .04) { st.T = t; stopLead(); now(); return; } if (film.currentTime > from + .05) { film.className = 'on'; st.T = film.currentTime; now(); } lead = requestAnimationFrame(tick); }; tick(); }, () => {}); };
    stopLead.t = setTimeout(() => { stopLead(); st.T = t; paint(); }, 4000); film.addEventListener('seeked', (stopLead.go = go)); try { film.currentTime = from; } catch (e) {}
  }

  /* 走步骤 */
  function show(i, o = {}) {
    blur(); st.i = i; st.look = 'font'; st.own = false; st.sheet = ''; const s = step(), n = FINAL(); app.classList.toggle('final', i === n);
    $('#prog').innerHTML = C.steps.map((_, k) => `<li class="${k <= i ? 'on' : ''}"></li>`).join(''); $('#prog').style.visibility = i > n ? 'hidden' : ''; 
    $('#title').textContent = tr(s ? s.title : S.end); const sub = !s ? S.endsub : i === 0 && !st.from ? S.price : ''; $('#sub').textContent = sub; $('#sub').hidden = !sub;
    render(); const p = s || C.last; scene(p.t, p.still, !o.quiet && s && s.kind !== 'look'); aim(o.jump); if (i === n && o.play) roll(); save();
  }
  const next = () => { if (st.from) { st.from = 0; show(FINAL(), { quiet: 1 }); } else show(st.i + 1, { play: 1 }); };
  function back() { if (st.play) return finish(); if (st.sheet === 'link') return stage2('got'); if (st.sheet === 'make' || st.sheet === 'got') return leave(); if (st.sheet) { st.sheet = ''; return render(), aim(); } if (st.own) { st.own = false; blur(); return render(), aim(); } if (st.from) return next(); if (st.i > 0) return show(st.i - 1, { quiet: 1 }); o.fire('back'); }
  const blur = () => root.activeElement && root.activeElement.blur();

  /* 每一步底下那一张 */
  const VIEW = {
    text(s) { const b = el(`<div class="block up"><div class="rows">${s.rows.map(row).join('')}</div><button class="ok" type="button">${S.done}</button></div>`); wire(b, s, () => check(s, b) && (blur(), next())); return [b]; },
    wish(s) {
      if (st.own) {
        const b = el(`<div><p class="tip"><span>${S.own}</span><em></em><button type="button">${S.ready}</button></p><div class="block"><textarea id="own" data-k="${s.k}" maxlength="${s.max}" enterkeyhint="done"></textarea><button class="ok" type="button">${S.done}</button></div></div>`), t = b.querySelector('textarea'), n = b.querySelector('em'), cap = () => (hasCJK(t.value) ? Math.ceil(s.max * .6) : s.max), count = () => { n.textContent = `${t.value.length}/${cap()}`; n.className = t.value.length >= cap() ? 'full' : ''; }, trim = e => { if (!e.isComposing && t.value.length > cap()) t.value = t.value.slice(0, cap()); };
        t.value = get(s.k); count(); const done = () => { if (!t.value.trim()) return toast(S.miss), t.focus(); blur(); next(); };
        t.addEventListener('compositionend', () => { trim({}); t.dispatchEvent(new Event('input')); }); t.addEventListener('input', e => { trim(e); set(s.k, t.value.replace(/\n/g, ' ')); count(); changed(); }); t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); done(); } });
        const [a, z] = b.querySelectorAll('button'); a.onclick = () => { st.own = false; blur(); render(); aim(); }; z.onclick = done; return [b];
      }
      const list = tr(s.wishes).map(w => wish(w, s.max, s.hello)).map(w => w.slice(0, s.max)), g = el(`<div class="wishes up">${list.map(w => `<button type="button">${esc(w)}</button>`).join('')}</div>`), o = el(`<button class="own up" type="button">${S.own}</button>`);
      [...g.children].forEach((b, i) => { if (list[i] === get(s.k)) b.className = 'on'; b.onclick = () => { if (g.dataset.go) return; g.dataset.go = 1; [...g.children].forEach(x => (x.className = '')); b.className = 'on'; set(s.k, list[i]); changed(); setTimeout(next, 750); }; });
      o.onclick = () => { st.own = true; render(); $('#own').focus(); aim(); }; return [g, o];
    },
    photo(s) {
      const mine = st.photo, b = el(`<div class="block col up"><div class="photo"><img alt="" src="${mine ? mine.src : B(C.sample)}"><p>${mine ? S.mine : S.sample}</p>${mine ? `<button class="tone" type="button">${st.raw ? S.tone : S.raw}</button>` : ''}</div>${s.rows.length ? `<div class="rows">${s.rows.map(row).join('')}</div>` : ''}</div>`), two = el(`<div class="two"><input id="file" type="file" accept="image/*" hidden>${mine ? `<button type="button">${S.other}</button><button class="main" type="button">${S.use}</button>` : `<button class="main" type="button">${S.pick}</button>`}</div>`), f = two.querySelector('input'), bs = two.querySelectorAll('button');
      const tone = b.querySelector('.tone'); if (tone && C.tone === 'none') tone.remove(); else if (tone) tone.onclick = () => { st.raw = !st.raw; tone.textContent = st.raw ? S.tone : S.raw; paint(); };
      wire(b, s, () => { blur(); }); bs[0].onclick = () => f.click(); if (bs[1]) bs[1].onclick = () => { blur(); next(); }; f.onchange = () => f.files[0] && take(f.files[0]); return [b, two];
    },
    voice(s) {
      const v = st.voice, b = el(`<div class="block mic up"><button type="button" aria-label="${v ? S.play : S.rec}">${v ? PLAY : MIC}</button><div><b>${v ? S.got : S.rec}</b><small>${v ? Math.max(1, Math.round(v.sec)) + (EN ? ' s' : ' 秒') : S.max(s.max)}</small><i></i></div></div>`), two = el(`<div class="two">${v ? `<button type="button">${S.again}</button><button class="main" type="button">${S.keep}</button>` : `<button type="button">${S.next}</button>`}</div>`), bs = two.querySelectorAll('button');
      b.querySelector('button').onclick = () => (v ? hear(b) : record(b, s)); if (v) { bs[0].onclick = () => { st.voice = null; render(); }; bs[1].onclick = next; } else bs[0].onclick = () => { stopRec(true); next(); }; return [b, two];
    },
    look(s) { // 字体、相框（有的卡还有配色）放在一屏里，点哪个卡片上就换成哪个
      const cj = hasCJK(Object.values(values()).join('')), word = (cj ? [...who()].filter(hasCJK).slice(0, 2).join('') || '祝福' : who().split(/[\s,&]/)[0].slice(0, 6) || 'Hello'), g = el(`<div class="look up"></div>`);
      const strip = (id, label, list, cur, pick) => { const p = el(`<p>${label}</p>`), d = el(`<div class="strip ${id}" role="group" aria-label="${label}">${list.map(([k, h, n]) => `<button type="button" data-v="${k}">${h}<span>${n}</span></button>`).join('')}</div>`), mark = () => [...d.children].forEach(b => { b.className = b.dataset.v === cur() ? 'on' : ''; b.setAttribute('aria-pressed', b.dataset.v === cur()); }); [...d.children].forEach(b => (b.onclick = () => { st.look = id; pick(b.dataset.v); mark(); LAID.clear(); rects = {}; name(); paint(); aim(); save(); })); mark(); g.append(p, d); };
      if (C.fonts.length > 1) strip('font', EN ? 'Font' : '字体', C.fonts.map(f => [f[0], `<b style='font-family:${stack(f)}'>${esc(word)}</b>`, tr(cj ? f[4] : f[3])]), () => pen()[0], f => { st.font = f; need(); });
      if (C.frames.length > 1) strip('frame', EN ? 'Frame' : '相框', C.frames.map(({ id: f, name: n }) => [f, `<u style="background-image:url(${B('cover.jpg')})">${f === 'none' ? '' : `<img alt="" src="${frame(f)}">`}</u>`, esc(tr(n))]), framed, f => { st.frame = f; });
      if (s.palette) strip('palette', EN ? 'Colour' : '配色', s.palette.map(([k, c, n]) => [k, `<s style="background:${c}"></s>`, esc(tr(n))]), pal, k => { st.palette = k; if (reelOf() !== film.dataset.from) { reel(); scene(s.t, s.still); } });
      need(C.fonts.map(f => [cj ? f[2] : f[1], word])); const d = el(`<div class="two"><button class="main" type="button">${S.take}</button></div>`); d.firstElementChild.onclick = next; return [g, d];
    },
  };
  const MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>', PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>', STOP = '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>';
  const row = r => `<label class="r"><span>${esc(tr(r.label))}</span><input id="in-${r.k}" data-k="${r.k}" maxlength="${r.max}" autocomplete="off" autocapitalize="words" placeholder="${esc(tr(r.ex).replace('{to}', who()))}" enterkeyhint="next"><em></em></label>`;
  function wire(b, s, done) {
    const ins = [...b.querySelectorAll('input[data-k]')]; ins.forEach((x, i) => {
      const r = s.rows[i], n = x.nextElementSibling, count = () => { const l = x.value.length; n.textContent = l > r.max * .75 ? `${l}/${r.max}` : ''; n.className = l >= r.max ? 'full' : ''; }; x.value = get(r.k); count(); if (i === ins.length - 1) x.enterKeyHint = 'done';
      x.addEventListener('input', () => { set(r.k, x.value); count(); x.parentNode.classList.remove('bad'); changed(); }); x.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ins[i + 1] ? ins[i + 1].focus() : done(); } });
    }); const ok = b.querySelector('.ok'); if (ok) ok.onclick = done;
  }
  function check(s, b) { const r = s.rows.find(r => r.req && !get(r.k).trim()); if (!r) return true; const x = b.querySelector(`#in-${r.k}`), l = x.parentNode; l.classList.remove('bad'); void l.offsetWidth; l.classList.add('bad'); x.focus(); return false; }
  function done() { // 最后一屏：想改哪里点哪里，改完直接回来
    const list = all(), g = el(`<div class="chips n${list.length > 6 ? 5 : list.length}">${list.map((s, i) => `<button type="button" data-i="${i}">${esc(tr(s.name))}</button>`).join('')}</div>`), r = el(`<button class="replay" type="button">${S.replay}</button>`), b = el(`<button class="big" type="button"><span class="go">${S.make}<small>${o.price} Spark</small></span></button>`);
    [...g.children].forEach((x, i) => (x.onclick = () => { st.from = 1; show(i < FINAL() ? i : i + 1, { quiet: 1 }); })); r.onclick = roll; b.onclick = make; return o.user().signedIn || !o.gift ? [r, g, b] : [r, g, b, el(`<p class="gift">${esc(tr(o.gift))}</p>`)];
  }
  const ask2 = (t, p, yes, go) => { const b = el(`<div class="up"><div class="pay"><b>${t}</b><p>${p}</p></div><div class="two"><button type="button">${S.edit}</button><button class="main" type="button">${yes}</button></div></div>`), [a, z] = b.querySelectorAll('button'); a.onclick = back; z.onclick = go; return [b]; };
  const SHEET = {
    short() { return ask2(S.short, S.left(Math.max(0, Math.floor(o.user().balance || 0))), S.topup, () => o.topup()); },
    make() { return [el(`<div class="up job"><p class="by"><img alt="" src="${B('cover.jpg')}"><span role="status">${S.making}</span></p><p class="num"><b>0%</b><span></span></p><div class="bar" role="progressbar" aria-label="${S.making}" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>`)]; },
    got() { // iPhone 上还没存进相册时，先把“存”放亮；存好了，或者已经自动存了，就把“分享”放亮
      const link = o.canShare(), keep = !link || (PHONE && !clip.saved), b = el(`<div class="up"><div class="two even"><button${keep ? ' class="main"' : ''} type="button">${PHONE ? S.album : clip.saved ? S.dl2 : S.dl}</button>${link ? `<button class="share${keep ? '' : ' main'}" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M6 11.5H5v9h14v-9h-1"/></svg>${S.share}</button>` : ''}</div></div>`), [z, h] = b.querySelectorAll('button'); z.onclick = () => store(false); if (h) h.onclick = send;
      const r = el(`<div class="replays"><button class="replay" type="button">${S.replay}</button><button class="replay" type="button">${S.edit}</button></div>`), [p, a] = r.children; p.onclick = () => { out.currentTime = 0; out.play().catch(() => {}); }; a.onclick = back; return [r, b];
    },
    link() { // 分享：先生成链接，好了再复制
      if (!clip.link) { const b = el(`<div class="up job"><p class="by"><span role="status">${S.linking}</span></p><p class="num"><b></b></p><div class="bar" role="progressbar" aria-label="${S.linking}" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>`); linked(b); return [b]; }
      const b = el(`<div class="up"><input class="link" type="text" readonly aria-label="${S.linked}"><div class="two"><button class="main" type="button">${S.copy}</button></div></div>`), x = b.querySelector('input'), y = b.querySelector('button'); x.value = clip.link; x.onclick = y.onclick = () => copy(x, y); return [b];
    },
  };

  /* 制作：就在这台手机里做，卡片上显示做到百分之几，做完直接存 */
  const out = $('#out'), mk = $('#mk'), PHONE = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1); let clip = null, job = 0; const PRICE = o.price, FIRST = .4, ROLL = 4600; // 写字放照片占进度的四成；逐帧合成至少放慢到 4.6 秒，手机本来就慢的不再等
  const order = () => JSON.stringify([C.id, values(), pen()[0], framed(), (st.voice || {}).url, (st.photo || {}).src, st.raw, pal()]), head = (t, s) => { $('#title').textContent = t; $('#sub').textContent = s; $('#sub').hidden = !s; };
  function compose(rim, v, photo = kit.photo, cj) { // 一帧画面：底片、字和照片、相框
    const f = framed(), [hx, hy, hw, hh] = hole(), [x, y, w, h] = rimOf(f).inner, W = MOVIE.W, H = MOVIE.H, k = W / 1080;
    return (g, src, t) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.save(); if (rim) { g.beginPath(); g.rect(x * k, y * k, w * k, h * k); g.clip(); } g.drawImage(src, hx * W, hy * H, hw * W, hh * H); g.translate(hx * W, hy * H); g.scale(hw * W / C.w, hh * H / C.h); draw(g, t, v, photo, cj); g.restore();
      if (rim) g.drawImage(rim, 0, 0, W, H); if (f === 'polaroid') { g.save(); g.font = `${W * .1}px ${stack(pen())}`; g.fillStyle = '#2b2622'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v.to ? nameOf(v.to) : tr(C.name), W / 2, H * .921, W * .92); g.restore(); }
    };
  }
  /* 谁在做：商家那边真的接了单，才写上名字和头像；没接、没接上就只写正在制作，也不耽误合成 */
  const ids = {}, idOf = key => (ids[key] ||= crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
  async function taken(key, me) {
    const m = await Promise.resolve(o.accept({ id: idOf(key), slug: C.slug })).catch(() => null), p = $('.by'); if (!m || !m.name || !p || me !== job) return;
    p.innerHTML = `${m.avatar ? `<img alt="" src="${esc(m.avatar)}">` : `<b>${esc(m.name[0])}</b>`}<span role="status">${esc(S.by(m.name))}</span>`; p.className = 'by on'; $('#hand b').textContent = m.name;
  }
  /* 制作动画：光标在卡上一项一项写字、放照片，放的就是用户填的内容。每一步画“没有这一项”和“有这一项”两张，不一样的地方就是要写的地方 */
  const rest = ms => new Promise(r => setTimeout(r, ms)), ease = x => (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2), RANK = { to: 0, msg: 1, sign: 2, photo: 3 };
  function spots(a, b) { // 两张图不一样的地方，按行分开
    const read = c => { pg.setTransform(1, 0, 0, 1, 0, 0); pg.drawImage(c, 0, 0, 270, 480); return pg.getImageData(0, 0, 270, 480).data; }, p = read(a), q = read(b), rows = [];
    for (let y = 0; y < 480; y++) { let x0 = 270, x1 = -1; for (let x = 0; x < 270; x++) { const i = (y * 270 + x) * 4; if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 40) { if (x < x0) x0 = x; x1 = x; } } if (x1 < 0) continue; const l = rows[rows.length - 1]; if (l && (y - l[3] <= 2 || l[3] - l[1] < 5)) { l[0] = Math.min(l[0], x0); l[2] = Math.max(l[2], x1); l[3] = y; } else rows.push([x0, y, x1, y]); }
    return rows.map(([x0, y0, x1, y1]) => [Math.max(0, x0 - 2) / 270, Math.max(0, y0 - 2) / 480, Math.min(270, x1 + 3) / 270, Math.min(480, y1 + 3) / 480]);
  }
  async function plan(rim, v) {
    const cj = zh(v), hid = new Set(), list = C.steps.filter(s => /text|wish|photo/.test(s.kind)).flatMap(s => [...(s.kind === 'photo' ? ['photo'] : []), ...(s.k ? [s.k] : []), ...(s.rows || []).map(r => r.k)].map(k => ({ k, t: s.t, still: s.still }))).sort((a, b) => a.t - b.t || (RANK[a.k] ?? 4) - (RANK[b.k] ?? 4)); list.forEach(f => hid.add(f.k));
    const view = async f => { const c = document.createElement('canvas'), w = { ...v }; c.width = MOVIE.W; c.height = MOVIE.H; hid.forEach(k => k in w && (w[k] = hasCJK(w[k]) ? '\u3000' : ' ')); compose(rim, w, hid.has('photo') ? null : kit.photo, cj)(c.getContext('2d'), await img(still(f.still)), f.t); return c; };
    const out = []; let a = null, at = null; for (const f of list) { if (!a || at !== f.t) { a = await view(f); at = f.t; } hid.delete(f.k); const b = await view(f), l = spots(a, b); if (l.length) out.push({ k: f.k, a, b, box: [Math.min(...l.map(r => r[0])), l[0][1], Math.max(...l.map(r => r[2])), l[l.length - 1][3]], lines: f.k === 'photo' || l.length > 5 ? null : l }); a = b; await rest(0); }
    out.forEach(b => (b.sec = b.k === 'msg' ? 1.15 + .25 * Math.min(2, (b.lines || [0]).length - 1) : b.k === 'photo' ? 1.2 : b.k in RANK ? .95 : .7)); const all = out.reduce((n, b) => n + b.sec, 0), k = Math.min(1, 4 / all); out.forEach(b => (b.sec *= k)); return out;
  }
  function craft(beats, off, tell) { // 返回 { sec 一共几秒, part() 做到几成, done 做完 }
    const m = mk.getContext('2d'), W = mk.width, H = mk.height, hand = $('#hand'), pick = $('#pick'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, sec = beats.reduce((n, b) => n + b.sec, 0) + .35, t0 = performance.now(), part = () => Math.min(1, (performance.now() - t0) / 1000 / sec); let from = [.86, 1.02], was = -1;
    const patch = (c, [x0, y0, x1, y1], dx = 0) => { const x = x0 * W, y = y0 * H, w = (x1 - x0) * W, h = (y1 - y0) * H; if (w > 1 && h > 1) m.drawImage(c, x, y, w, h, x + dx, y, w, h); }, put = ([x, y]) => { hand.style.left = x * 100 + '%'; hand.style.top = y * 100 + '%'; hand.classList.toggle('flip', x > .5); };
    const tick = () => {
      if (off()) return; let t = (performance.now() - t0) / 1000, i = 0; while (i < beats.length && t > beats[i].sec) t -= beats[i++].sec; const b = beats[i]; tell(part(), b);
      if (!b) { m.drawImage(beats[beats.length - 1].b, 0, 0, W, H); hand.className = ''; pick.className = ''; return part() < 1 ? requestAnimationFrame(tick) : 0; }
      const go = Math.min(1, t / (b.sec * .3)), e = Math.max(0, Math.min(1, (t / b.sec - .3) / .6)), [x0, y0, x1, y1] = b.box; let to;
      if (was !== i) { if (was >= 0) from = beats[was].end; was = i; Object.assign(pick.style, { left: (x0 - .012) * 100 + '%', top: (y0 - .006) * 100 + '%', width: (x1 - x0 + .024) * 100 + '%', height: (y1 - y0 + .012) * 100 + '%' }); }
      m.globalAlpha = 1; m.drawImage(b.a, 0, 0, W, H);
      if (b.lines) { const len = b.lines.map(l => l[2] - l[0]), sum = len.reduce((n, x) => n + x, 0); let s = e * sum; to = [b.lines[0][0], b.lines[0][3] - .006]; b.end = [b.lines[len.length - 1][2], b.lines[len.length - 1][3] - .006]; b.lines.forEach((l, j) => { const w = Math.max(0, Math.min(len[j], s)); s -= len[j]; if (w <= 0) return; patch(b.b, [l[0], l[1], l[0] + w, l[3]]); to = [l[0] + w, l[3] - .006 - Math.abs(Math.sin(t * 26)) * .006]; }); }
      else { const q = ease(e), c = [(x0 + x1) / 2, (y0 + y1) / 2]; m.globalAlpha = q; patch(b.b, b.box, (1 - q) * W * .12); m.globalAlpha = 1; to = [c[0] + (1 - q) * .12, c[1]]; b.end = c; }
      if (e >= 1) m.drawImage(b.b, 0, 0, W, H);
      const g = ease(go); put([from[0] + (to[0] - from[0]) * g, from[1] + (to[1] - from[1]) * g]); if (!calm) hand.classList.add('on'); pick.className = go >= .7 && e < 1 ? 'on' : ''; requestAnimationFrame(tick);
    };
    tick(); return { part, done: rest(sec * 1000) };
  }
  let want = false; const login = () => { want = true; o.login(); }; // 没登录就直接开网站的登录框，登录好接着导出；没登录就关掉了，网站再设一次 user，就不等了
  async function make() { // 只有导出要登录、收 50 Spark；内容没改，再点一次不重做也不再收
    const key = order(); if (clip && clip.key === key) return settle(); const u = o.user(); if (!u.signedIn) return login(); if (u.balance !== null && u.balance < PRICE) { st.sheet = 'short'; render(); return aim(); } const me = ++job, off = () => me !== job, Ctx = window.AudioContext || window.webkitAudioContext, ac = new Ctx(), v = values(), at = (C.voice || {}).at, m = mk.getContext('2d'); if (ac.resume) ac.resume().catch(() => {});
    film.pause(); $('#still').src = still(C.last.still); m.clearRect(0, 0, mk.width, mk.height); st.sheet = 'make'; app.classList.add('making'); $('#hand').className = $('#pick').className = ''; $('#hand b').textContent = ''; head(v.to ? S.to + v.to : tr(C.name), S.wait); render(); aim(); taken(key, me);
    const bar = foot.querySelector('.bar'), num = foot.querySelector('.num b'), at100 = x => { const p = (top100 = Math.max(top100, x)), n = Math.round(p * 100); num.textContent = n + '%'; bar.firstElementChild.style.width = p * 100 + '%'; bar.setAttribute('aria-valuenow', n); }, doing = foot.querySelector('.num span'); let seen = 0, t0 = 0, top100 = 0;
    try {
      await need(); await document.fonts.ready;
      const rim = framed() === 'none' ? null : await img(frame(framed())), beats = await plan(rim, v).catch(e => (console.warn('plan', e), [])); if (off()) return;
      const act = beats.length ? craft(beats, off, (p, x) => { at100(p * FIRST); doing.textContent = x ? S.doing[x.k] || S.doing.text : ''; }) : { part: () => 1, done: Promise.resolve() };
      const b = await MOVIE.make({ ready: act.done.then(() => { t0 = performance.now(); }), early: p => !document.hidden && performance.now() - t0 < p * ROLL,  src: reelOf(), audio: B(C.base.audio || 'base.mp3'), voice: st.voice ? { url: st.voice.url, at, sec: st.voice.sec } : null, hold: C.hold, ac, off, paint: compose(rim, v), progress: (p, c) => { if (off() || act.part() < 1) return; at100(FIRST + p * (1 - FIRST)); doing.textContent = S.doing.film; const n = performance.now(); if (n - seen > 30) { seen = n; m.drawImage(c, 0, 0, mk.width, mk.height); } } });
      if (off()) return; at100(1); foot.querySelector('.by span').textContent = S.made; foot.querySelector('.job').classList.add('full'); clip = { key, blob: b, url: URL.createObjectURL(b), saved: false, paid: false, slug: C.slug, order: brief(v) }; await new Promise(r => setTimeout(r, 600)); if (off()) return; settle();
    } catch (e) { if (off() || e.code === 'off') return; console.warn('make', e); leave(); toast(e.code === 'no' ? S.cant : S.cut); } finally { ac.close().catch(() => {}); }
  }
  /* 做完才扣：导出中断不收钱。同一份内容只收一次（id 不变，服务器照它去重） */
  async function settle() {
    const c = clip; if (!c.paid) { c.id ||= idOf(c.key); const r = await o.charge({ id: c.id, slug: c.slug, price: PRICE, brief: c.order.values, files: c.order.files }).catch(() => 'fail'); if (c !== clip) return; if (r !== 'ok') { leave(); if (r === 'login') login(); else if (r === 'short') { st.sheet = 'short'; render(); aim(); } else toast(S.nopay); return; } c.paid = true; }
    const first = !c.saved; got(); if (first) store(true); o.fire('exported', { slug: c.slug, id: c.id });
  }
  /* 接单表单要的内容：字段名就是 card.json 里的名字 */
  function brief(v) {
    const look = C.steps.some(s => s.kind === 'look'), values = Object.fromEntries(Object.keys(F).filter(k => F[k].type !== 'photo' && v[k]).map(k => [k, String(v[k]).slice(0, F[k].max || 60)])); if (look) { values.font = pen()[0]; values.frame = framed(); if (C.palettes) values.palette = pal(); }
    return { values, files: { photo: st.photo ? st.photo.src : null, voice: st.voice ? st.voice.blob : null } };
  }
  function got() { st.sheet = 'got'; app.classList.remove('making'); app.classList.add('got'); if (out.src !== clip.url) out.src = clip.url; out.currentTime = 0; out.muted = false; out.play().catch(() => { out.muted = true; out.play().catch(() => {}); }); stage2('got'); }
  function stage2(k) { st.sheet = k; k === 'got' ? head(S.got2, clip.saved ? S.saved : PHONE ? S.tap : '') : head(clip.link ? S.linked : S.sharing, S.linksub); render(); aim(); } // 成片屏和分享屏来回换，片子不断
  function leave() { job++; out.pause(); app.classList.remove('making', 'got'); st.sheet = ''; head(S.end, S.endsub); render(); aim(); }
  /* 存：安卓和电脑做完就自动下载；iPhone 要自己点一下，才能进相册 */
  const ask = (name, blob) => new Promise(y => { if (parent === self) return y('none'); const c = new MessageChannel(), t = setTimeout(() => y('none'), 1200); c.port1.onmessage = e => { clearTimeout(t); if (e.data !== 'wait') y(e.data); }; try { parent.postMessage({ save: name, blob }, '*', [c.port2]); } catch (e) { y('none'); } }); // 放在预览页里时，请外面那层来存
  const named = () => `solgrid-${C.id}.mp4`, pack = () => new File([clip.blob], named(), { type: 'video/mp4' }), can = f => !!(navigator.share && navigator.canShare && navigator.canShare({ files: [f] }));
  /* 分享：把成片的网址给用户，对方点开就进网站。链接由网站给（share），同一张卡只生成一次；生成时可以先退回去，好了再点就直接复制 */
  const linked = (b = foot.querySelector('.job')) => { const p = clip.up, i = b && b.querySelector('.bar'); if (!i) return; b.classList.toggle('idle', p === undefined); if (p === undefined) return; const n = Math.round(p * 100); b.querySelector('.num b').textContent = n + '%'; i.firstElementChild.style.width = n + '%'; i.setAttribute('aria-valuenow', n); };
  async function send() {
    const c = clip; stage2('link'); if (c.link || c.busy) return; c.busy = true; c.up = undefined; const live = () => c === clip && st.sheet === 'link';
    const tell = p => { if (!c.busy || !(p >= 0)) return; c.up = Math.max(c.up || 0, Math.min(.99, p)); if (live()) linked(); }; // 网站不报进度，就只显示正在进行，不编数字
    let url = null; try { url = await o.share({ id: c.id, slug: c.slug, file: pack(), report: tell }); } catch (e) { console.warn('share', e); }
    if (!/^https?:\/\//.test(url || '')) { c.busy = false; if (live()) { stage2('got'); toast(S.nolink); } return; }
    if (c.up !== undefined && live()) { c.up = 1; linked(); await rest(450); } c.busy = false; c.link = url; if (live()) stage2('link');
  }
  async function copy(x, b) {
    let ok = false; try { await navigator.clipboard.writeText(clip.link); ok = true; } catch (e) { x.focus(); x.select(); x.setSelectionRange(0, x.value.length); try { ok = document.execCommand('copy'); } catch (e) {} } // App 自带的浏览器常常不给剪贴板权限，换老办法再试一次
    if (!ok) return toast(S.nocopy); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19.5 7.5"/></svg><span role="status">${S.copied}</span>`; b.classList.add('done'); clearTimeout(copy.t); copy.t = setTimeout(() => { b.textContent = S.copy; b.classList.remove('done'); }, 2400); o.fire('shared', { slug: clip.slug, id: clip.id, url: clip.link });
  }
  async function store(auto) {
    const c = clip, name = named(), file = pack(), sheet = PHONE && can(file), ok = () => { c.saved = true; if (st.sheet === 'got') { head(S.got2, S.saved); render(); } };
    if (sheet && self === top) { if (auto) return; try { await navigator.share({ files: [file] }); return ok(); } catch (e) { if (/Abort|InvalidState/.test(e.name)) return; } } // 系统不让分享，就改成下载
    const r = await ask(name, c.blob); if (r === 'ok') return ok(); if (r !== 'none') return; if (PHONE && auto) return; const a = document.createElement('a'); a.href = c.url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); ok();
  }

  function render() { stopRec(true); const s = step(); foot.replaceChildren(...(st.sheet ? SHEET[st.sheet]() : s ? VIEW[s.kind](s) : done())); $('#back').setAttribute('aria-label', S.back); }
  function changed() { name(); paint(); clearTimeout(changed.t); changed.t = setTimeout(() => { rects = {}; aim(); save(); }, 260); }
  const frame = f => (rimOf(f).file ? B(rimOf(f).file) : 'data:image/svg+xml,' + encodeURIComponent(frameSVG(f)));
  function name() { need(); const f = framed(), p = $('#forname'); $('#frame').hidden = f === 'none'; root.querySelectorAll('.edge').forEach(e => (e.hidden = f !== 'none')); if (f !== 'none') $('#frame').src = frame(f); p.hidden = f !== 'polaroid'; p.textContent = who() ? nameOf(who()) : tr(C.name); p.style.fontFamily = stack(pen()); }

  /* 照片：缩到 1400 像素以内再用，只留在这台设备上 */
  function take(file) {
    const url = URL.createObjectURL(file); img(url).then(i => { const k = Math.min(1, 1400 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return img(c.toDataURL('image/jpeg', .88)); })
      .then(i => { URL.revokeObjectURL(url); st.photo = kit.photo = i; st.raw = false; rects = {}; render(); paint(); aim(); }, () => toast(S.bad));
  }

  /* 录音 */
  let mic = null; const voice = new Audio();
  async function record(b, s) {
    if (mic) return mic.stop(); let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(S.nomic); }
    const bits = [], m = (mic = new MediaRecorder(stream)), t0 = performance.now(), btn = b.querySelector('button'), bar = b.querySelector('i'), sec = () => Math.min(s.max, (performance.now() - t0) / 1000); b.classList.add('rec'); btn.innerHTML = STOP; b.querySelector('b').textContent = S.on;
    const tick = () => { if (mic !== m) return; bar.style.setProperty('--p', sec() / s.max * 100 + '%'); b.querySelector('small').textContent = `${sec().toFixed(1)} / ${s.max}`; if (sec() >= s.max) return m.stop(); requestAnimationFrame(tick); };
    m.ondataavailable = e => e.data.size && bits.push(e.data); m.onstop = () => { stream.getTracks().forEach(t => t.stop()); const n = sec(); mic = null; if (m.drop || n < .5) return m.drop || render(); const blob = new Blob(bits, { type: m.mimeType }); st.voice = { blob, url: URL.createObjectURL(blob), sec: n }; render(); }; m.start(); tick();
  }
  function stopRec(drop) { voice.pause(); if (mic) { mic.drop = drop; const m = mic; mic = null; try { m.stop(); } catch (e) {} } }
  function hear(b) { voice.src = st.voice.url; voice.currentTime = 0; voice.play().catch(() => {}); voice.ontimeupdate = () => b.querySelector('i').style.setProperty('--p', Math.min(100, voice.currentTime / st.voice.sec * 100) + '%'); }

  /* 放一遍完整的片子，字和照片跟着片子走；录音在自己的位置响起 */
  let raf = 0;
  function roll() {
    stopLead(); const v = C.steps.find(s => s.kind === 'voice'); let said = false, still = 0, at = -1, over = 0; st.play = true; app.classList.add('playing'); $('#skip').hidden = false; aim(); film.muted = false; film.volume = 1; film.currentTime = 0; film.play().catch(() => { film.muted = true; film.play().catch(finish); });
    const tick = () => {
      if (!st.play) return; const t = film.currentTime; if (t > .02) { film.className = 'on'; st.T = t; now(); } if (v && st.voice && !said && t >= v.at) { said = true; film.volume = .3; voice.ontimeupdate = null; voice.src = st.voice.url; voice.currentTime = 0; voice.play().catch(() => {}); voice.onended = () => (film.volume = 1); }
      still = t === at ? still + 1 : 0; at = t; if (film.ended) { over ||= performance.now(); st.T = t + (performance.now() - over) / 1000; now(); if (st.T >= t + (C.hold || 0) && (!st.voice || voice.paused || voice.ended)) return finish(); } else if (still > 480) return finish(); raf = requestAnimationFrame(tick);
    }; raf = requestAnimationFrame(tick);
  }
  function finish() { if (!st.play) return; st.play = false; cancelAnimationFrame(raf); voice.pause(); $('#skip').hidden = true; app.classList.remove('playing'); scene(C.last.t, C.last.still); $('#still').src = still(C.last.still); aim(); }

  /* 尺寸和键盘：键盘弹出来，整页缩到键盘上面，卡片跟着推近 */
  const vv = window.visualViewport; let guess = 0;
  function size() { const typing = app.classList.contains('typing'), full = window.innerHeight; if (!isMobile()) { app.style.removeProperty('--h'); app.style.top = ''; app.classList.remove('tight'); return aim(); } let h = vv ? vv.height : full; if (typing && coarse && h > full * .8) h = guess ? full * .55 : h; app.style.setProperty('--h', Math.round(h) + 'px'); app.style.top = vv ? vv.offsetTop + 'px' : 0; app.classList.toggle('tight', tight()); aim(); }
  on(app, 'scroll', () => { app.scrollTop = app.scrollLeft = 0; }); // 老浏览器不认 overflow:clip，被滚偏了就拉回来
  on(window, 'resize', size); if (vv) { on(vv, 'resize', size); on(vv, 'scroll', size); }
  foot.addEventListener('focusin', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) || e.target.type === 'file' || e.target.readOnly || !isMobile()) return; app.classList.add('typing'); guess = coarse && self !== window.top; size(); });
  foot.addEventListener('focusout', () => setTimeout(() => { const a = root.activeElement; if (a && foot.contains(a) && /INPUT|TEXTAREA/.test(a.tagName)) return; app.classList.remove('typing'); guess = 0; size(); }, 60));
  foot.addEventListener('pointerdown', e => { if (e.target.closest('.ok,.main') && app.classList.contains('typing')) e.preventDefault(); });

  function toast(t) { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => (e.className = ''), 2200); }
  const reels = {}; // 整段先下载好再放：手机上跳到某一秒、来回放都稳
  function reel() { const u = reelOf(); film.dataset.from = u; film.removeAttribute('src'); (reels[u] ||= fetch(u).then(x => { if (!x.ok) throw 0; return x.blob(); }).then(b => URL.createObjectURL(new Blob([b], { type: 'video/mp4' }))).catch(() => u)).then(x => { if (film.dataset.from === u) film.src = x; }); }
  const KEY = 'solgrid-video-card:' + C.slug, KEEP = ['val', 'font', 'frame', 'palette'];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, st[k]])))); } catch (e) {} }
  if (!o.fresh) try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  $('#back').onclick = back; $('#skip').textContent = S.skip; $('#skip').onclick = finish;
  size(); reel(); load.p = load(); name(); show(0, { jump: 1 });
  return { st, show, where, name, pic: () => shown, ready: () => Promise.all([load.p, need.p, img(shown)]).then(() => new Promise(y => requestAnimationFrame(() => requestAnimationFrame(y)))), // ready 给检查脚本用：图和字都到齐、画完了
     C, values, draw, make, brief: () => brief(values()),
    user() { const u = o.user(), go = want || st.sheet === 'short'; want = false; if (go && u.signedIn) { if (u.balance === null || u.balance >= PRICE) { st.sheet = ''; make(); } else { st.sheet = 'short'; render(); aim(); } } else if (!step() && !st.sheet) { render(); aim(); } }, // 登录好、充值好就接着导出
    stop() { job++; stopLead(); st.play = false; cancelAnimationFrame(raf); film.pause(); out.pause(); stopRec(true); } };
}

// <solgrid-video-card src="cards/birthday/card.json" lang="zh">：一张卡一张卡填的整块界面。样式都在自己的 shadow DOM 里，和网站互不影响。
// 手机上铺满整屏，电脑上跟着页面排（高度用 CSS 变量 --card-height 定）。引擎只有一份，每张卡只是一个目录：card.json + 底片 + 图。
//
// 属性（写在标签上）：src 这张卡的 card.json 地址；lang 中文 zh、英文 en；assets 引擎目录（里面有 fonts/），不写就用这个脚本所在的目录；fresh 不读上次没填完的内容
// 属性（用 JS 设，设好再放进页面）：price 导出价，不设就用 card.json 的 price；gift 没登录时按钮下面的一行小字，字符串或 {zh,en}；user { signedIn, balance }，balance 不知道就给 null
//   charge({ id, slug, price, brief, files }) 扣费，返回 'ok' | 'login' | 'short' | 'fail'。同一个 id 只能扣一次。brief 的字段名和 brief-schema.json 一致；files 是 { photo 照片地址, voice 录音 Blob }，没有就是 null
//   accept({ id, slug }) 开始合成时调用一次，商家的 Agent 真的接了单就返回 { name, avatar }，没接就返回 null（不显示名字）。不设也行
//   share({ id, slug, file, report }) 用户点“分享”时调用，返回成片的网址（http 开头）。file 是成片；report(0 到 1) 报上传进度，不报就只显示正在进行。出错返回 null。不设就没有“分享”按钮
// 事件：card-login 要登录；card-topup 要充值；card-back 第一步点了返回；card-exported 导出好了 { slug, id }；card-shared 复制了分享链接 { slug, id, url }；card-error 这张卡打不开 { message }
const SELF = document.currentScript ? document.currentScript.src : '';
class SolgridVideoCard extends HTMLElement {
  static observedAttributes = ['src', 'lang'];
  #user = { signedIn: false, balance: null }; #off = null; #card = null; #lock = ''; #run = 0;
  price = null; gift = ''; charge = null; accept = null; share = null;
  static load = loadCard; static brief = briefSchema; static tight = TIGHT; // 给检查和打包脚本用
  get user() { return this.#user; }
  set user(u) { this.#user = { signedIn: !!(u && u.signedIn), balance: u && u.balance !== undefined ? u.balance : null }; if (this.#card) this.#card.user(); }
  get card() { return this.#card; }
  attributeChangedCallback(k, a, b) { if (this.#off && a !== b) { this.disconnectedCallback(); this.connectedCallback(); } }
  async connectedCallback() {
    if (this.#off) return; this.#off = new AbortController(); const run = ++this.#run, signal = this.#off.signal, root = this.shadowRoot || this.attachShadow({ mode: 'open' }), dir = u => (u.endsWith('/') ? u : u + '/');
    const src = new URL(this.getAttribute('src') || 'card.json', document.baseURI).href, assets = this.hasAttribute('assets') ? dir(new URL(this.getAttribute('assets'), document.baseURI).href) : new URL('./', SELF || document.baseURI).href, fire = (k, detail) => this.dispatchEvent(new CustomEvent('card-' + k, { detail, bubbles: true }));
    let J, card; try { J = await fetch(src, { signal }).then(r => { if (!r.ok) throw new Error(`${src} 打不开（${r.status}）`); return r.json(); }); card = loadCard(J); } catch (e) { if (!signal.aborted) { console.error(e); fire('error', { message: e.message }); } return; } if (run !== this.#run) return;
    registerFonts(assets); root.innerHTML = `<style>${CSS_TEXT}</style>${HTML_TEXT}`;
    const wide = matchMedia('(min-width:900px)'), lock = () => { document.documentElement.style.overflow = wide.matches ? this.#lock : 'hidden'; }; this.#lock = document.documentElement.style.overflow; lock(); wide.addEventListener('change', lock, { signal }); // 手机上铺满整屏时，后面的页面不跟着滚
    this.#card = mountCard(root, { card, lang: /^en/.test(this.getAttribute('lang') || '') ? 'en' : 'zh', assets, home: new URL('./', src).href, fresh: this.hasAttribute('fresh'), price: this.price ?? card.price, gift: this.gift, signal, fire, user: () => this.#user, login: () => fire('login'), topup: () => fire('topup'), accept: x => (this.accept ? this.accept(x) : null), canShare: () => !!this.share, share: x => this.share(x), charge: x => (this.charge ? this.charge(x) : Promise.resolve('fail')) });
    fire('ready', { slug: card.slug });
  }
  disconnectedCallback() { if (!this.#off) return; if (this.#card) { this.#card.stop(); document.documentElement.style.overflow = this.#lock; } this.#off.abort(); this.#off = this.#card = null; this.#run++; this.shadowRoot.innerHTML = ''; }
}
if (!customElements.get('solgrid-video-card')) customElements.define('solgrid-video-card', SolgridVideoCard);

})();
