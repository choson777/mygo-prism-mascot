// BanG Dream! It's MyGO!!!!! / Ave Mujica Viral Gravity & Meme Pack (0 deps, UMD/IIFE)
(function (root) {
  'use strict';

  const PACK = {
    pairDialoguesMygo: {
      'soyo+sakiko': [
        [
          { who: 'soyo', pose: 'special', text: '小祥别走！我跪下了，什么都愿意做！', holdMs: 2250, darkPulse: true, shiver: true, rain: true, pullHair: true },
          { who: 'sakiko', pose: 'special', text: '真是高高在上呢。你满脑子都只想着自己！', holdMs: 2300, rain: true },
          { who: 'soyo', pose: 'special', text: '不要丢下我……CRYCHIC明明还没结束！', holdMs: 2200, darkPulse: true, shiver: true, rain: true },
        ],
        [
          { who: 'sakiko', pose: 'work', text: '喂您好这里是客服中心，请问您要投诉……', holdMs: 2200, shiver: true, cameo: 'headset', cameoAction: 'pop' },
          { who: 'soyo', pose: 'dangle', text: '……小祥？你刚才在戴耳机背客服话术？', holdMs: 2150, darkPulse: true },
          { who: 'sakiko', pose: 'special', text: '闭嘴！什么破耳机！贵安，立刻忘掉！！', holdMs: 2250, shiver: true, cameo: 'headset', cameoAction: 'fling' },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '我去了丰川家大house，门上全贴着封条。', holdMs: 2250, darkPulse: true },
          { who: 'sakiko', pose: 'special', text: '别用施舍的眼神看我！酒鬼爹我自己扛！', holdMs: 2300, shiver: true, rain: true },
          { who: 'soyo', pose: 'special', text: '所以你就抛弃所有人，去背负168亿吗？', holdMs: 2250, darkPulse: true, rain: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '为什么要演奏春日影？你明明听见了还跑！', holdMs: 2250, darkPulse: true, shiver: true },
          { who: 'sakiko', pose: 'special', text: '松手长崎爽世！我是来彻底结束这一切的！', holdMs: 2300, rain: true, pullHair: true },
          { who: 'soyo', pose: 'special', text: '放开我头发？休想！今天必须说清楚！', holdMs: 2200, darkPulse: true, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '小祥打工辛苦啦～喝杯红茶再走嘛♪', holdMs: 2100, darkPulse: true, cameo: 'tea', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '虚伪的红茶谁要喝！别拿假笑恶心我！', holdMs: 2250, shiver: true, cameo: 'tea', cameoAction: 'fling' },
          { who: 'soyo', pose: 'special', text: '……既然敬酒不吃，那就别怪我不客气咯。', holdMs: 2250, darkPulse: true },
        ],
      ],

      'tomori+soyo': [
        [
          { who: 'tomori', pose: 'special', text: '小爽别跑！说好一辈子组乐队的，拉住你了！', holdMs: 2300, shiver: true, pullHair: true },
          { who: 'soyo', pose: 'dangle', text: '灯你松手！别扯我衣服，谁答应过一辈子！', holdMs: 2250, darkPulse: true, shiver: true },
          { who: 'tomori', pose: 'special', text: '就算被讨厌，我也会一直念诗超绊抓紧你！', holdMs: 2300, rain: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '我一开始只是利用大家复活CRYCHIC罢了。', holdMs: 2250, darkPulse: true, rain: true },
          { who: 'tomori', pose: 'idle', text: '嗯，我知道。所以以后一辈子补偿我好吗？', holdMs: 2250, shiver: true },
          { who: 'soyo', pose: 'dangle', text: '……高松灯，你这话比我的黑化还恐怖啊！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'happy', text: '小爽又在假笑了……心疼的话贴石头创可贴。', holdMs: 2250, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'soyo', pose: 'special', text: '拿贴满创可贴的石头塞我手里，算安慰吗？', holdMs: 2200, darkPulse: true },
          { who: 'tomori', pose: 'idle', text: '因为我想和小爽一起，痛着变成人类……', holdMs: 2200 },
        ],
        [
          { who: 'soyo', pose: 'special', text: '灯，那天你在台上对着我唱春日影，太狠了。', holdMs: 2300, darkPulse: true, rain: true },
          { who: 'tomori', pose: 'special', text: '对不起……但我看见你哭，就只想拉住你。', holdMs: 2250, shiver: true, rain: true },
        ],
      ],

      'tomori+sakiko': [
        [
          { who: 'tomori', pose: 'special', text: '小祥，你说能让我变成人类，却先丢下我。', holdMs: 2300, shiver: true, rain: true },
          { who: 'sakiko', pose: 'special', text: '别再用受害者的眼神看我！我有我的地狱！', holdMs: 2300, rain: true },
          { who: 'tomori', pose: 'special', text: '那我写一百首诗超绊，直到把你拉出来。', holdMs: 2250, rain: true },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '小祥手破皮了……这颗创可贴石头送给你。', holdMs: 2200, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'dangle', text: '客服搬货蹭的……别往大小姐兜里塞石头！', holdMs: 2250, shiver: true },
          { who: 'tomori', pose: 'happy', text: '没关系，小祥不丢掉，我就当收下了。', holdMs: 2150 },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '小灯，你真觉得靠念诗就能拯救谁的人生？', holdMs: 2300, rain: true },
          { who: 'tomori', pose: 'special', text: '至少我不会一声不吭，把大家全扔在雨里。', holdMs: 2300, shiver: true, rain: true },
          { who: 'sakiko', pose: 'dangle', text: '……你这直球，比立希骂人还扎心啊！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '这只发条企鹅，还是去水族馆那天留的。', holdMs: 2200, cameo: 'penguin', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '……发条早生锈了。就像我们的过去一样。', holdMs: 2250, rain: true },
          { who: 'tomori', pose: 'special', text: '只要重新拧紧，它还能一辈子走下去的！', holdMs: 2250 },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '小祥的新乐队，戴面具唱歌不会喘不过气吗？', holdMs: 2300 },
          { who: 'sakiko', pose: 'special', text: '戴上面具就能忘却一切。贵安，高松灯。', holdMs: 2250, rain: true },
        ],
      ],

      'tomori+taki': [
        [
          { who: 'taki', pose: 'special', text: '哈？！谁说你唱得沉重？名字报上来我扁他！', holdMs: 2250, shiver: true },
          { who: 'tomori', pose: 'dangle', text: '立希酱别打架！我只是问爱音要不要一辈子。', holdMs: 2300, shiver: true },
          { who: 'taki', pose: 'special', text: '什么？！你先问千早爱音没先问我？！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'happy', text: '立希酱通宵编曲好辛苦，最圆创可贴石头给你！', holdMs: 2300, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'taki', pose: 'dangle', text: '咳、谁要石头啊……才不是因为你才熬夜！', holdMs: 2250, shiver: true },
          { who: 'tomori', pose: 'happy', text: '可是立希酱把石头贴胸口收起来了呢。', holdMs: 2150 },
        ],
        [
          { who: 'taki', pose: 'idle', text: '拿去，扭蛋抽的发条企鹅，别说是我买的。', holdMs: 2200, cameo: 'penguin', cameoAction: 'pop' },
          { who: 'tomori', pose: 'happy', text: '哇！立希酱居然专门替我抽企鹅！好重！', holdMs: 2200 },
          { who: 'taki', pose: 'special', text: '哈？！我压力全团唯独宠你，哪重了？！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'special', text: '立希酱，大家又吵架了，都是我太笨……', holdMs: 2200, shiver: true, rain: true },
          { who: 'taki', pose: 'special', text: '错的绝对是爽世和爱音！灯你一辈子没错！', holdMs: 2250 },
        ],
      ],

      'anon+taki': [
        [
          { who: 'taki', pose: 'special', text: '千早爱音！练琴偷发自拍，给我扯过来练！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'anon', pose: 'dangle', text: '痛痛痛别扯粉毛！F和弦手指快按断了啦！', holdMs: 2250, shiver: true },
          { who: 'taki', pose: 'special', text: '按不断就继续爬格子！还想不想站C位了！', holdMs: 2250 },
        ],
        [
          { who: 'anon', pose: 'happy', text: '决定啦！乐队更名 Anon Tokyo 绝对爆火！', holdMs: 2200 },
          { who: 'taki', pose: 'special', text: '哈？！你弹得像拖拉机还好意思独占队名？！', holdMs: 2300, shiver: true },
          { who: 'anon', pose: 'dangle', text: '太过分了！至少我在伦敦也是风云人物啊！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'special', text: '救命！爽世黑化、灯提一辈子、你天天哈气！', holdMs: 2300, shiver: true },
          { who: 'taki', pose: 'idle', text: '那你倒是买票滚回你待了一周的伦敦啊。', holdMs: 2200 },
          { who: 'anon', pose: 'special', text: '这疯人院没我圣爱音调解早散架了懂不懂！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'walk', text: '气压太重我不干了！连夜飞伦敦逃难去！', holdMs: 2200, shiver: true },
          { who: 'taki', pose: 'special', text: '想跑？扯住你后领拖回去！不准丢下灯！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'anon', pose: 'dangle', text: '呜哇！！立希你平时骂我，逃跑又不让！！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '立希黑眼圈深得像熬夜过头的发条企鹅诶！', holdMs: 2250, cameo: 'penguin', cameoAction: 'pop' },
          { who: 'taki', pose: 'special', text: '哈？！吃我一记企鹅飞弹！谁害我连夜改谱！', holdMs: 2250, shiver: true, cameo: 'penguin', cameoAction: 'fling' },
        ],
      ],

      'anon+soyo': [
        [
          { who: 'soyo', pose: 'special', text: '千早爱音！为什么要跟着猫猫弹春日影？！', holdMs: 2250, darkPulse: true, shiver: true, pullHair: true },
          { who: 'anon', pose: 'dangle', text: '别拽我衣领啊！我以为那是大家的团歌啊！', holdMs: 2250, shiver: true },
          { who: 'soyo', pose: 'special', text: '你的存在本身，就已经把我计划全毁了！', holdMs: 2250, darkPulse: true, rain: true },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '爱音酱辛苦啦，喝杯特调红茶休息下吧♪', holdMs: 2200, darkPulse: true, cameo: 'tea', cameoAction: 'pop' },
          { who: 'anon', pose: 'dangle', text: '你眼神完全没笑！这杯红茶绝对下毒了吧！', holdMs: 2250, shiver: true },
          { who: 'soyo', pose: 'special', text: '呵呵，放心，只是能让吉他手失声罢了～', holdMs: 2250, darkPulse: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '一开始我根本不需要你，只是拉你凑数的。', holdMs: 2250, darkPulse: true, rain: true },
          { who: 'anon', pose: 'idle', text: '知道啊。但被你利用完，我也懒得计较了。', holdMs: 2200 },
          { who: 'soyo', pose: 'dangle', text: '……你这种圣人发言才最让人火大好不好！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'special', text: '长崎爽世！少在背后切黑脸把我当大冤种！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'soyo', pose: 'dangle', text: '喂你胆子肥了敢扯我头发？！给我松手！！', holdMs: 2250, darkPulse: true, shiver: true },
          { who: 'anon', pose: 'happy', text: '嘿嘿，气急败坏比假笑顺眼一百倍嘛♪', holdMs: 2150 },
        ],
        [
          { who: 'anon', pose: 'happy', text: '爽世！恭喜蝉联挺好萌冠军，合影发推吧！', holdMs: 2250 },
          { who: 'soyo', pose: 'special', text: '……把手机交出来，还是连人一起沉海？', holdMs: 2200, darkPulse: true, shiver: true },
        ],
      ],

      'anon+tomori': [
        [
          { who: 'tomori', pose: 'special', text: '爱音酱，就算逃回伦敦，也要一辈子绑一起。', holdMs: 2300, shiver: true },
          { who: 'anon', pose: 'dangle', text: '一辈子这种词怎么像签卖身契啊救命！！', holdMs: 2250, shiver: true },
          { who: 'tomori', pose: 'happy', text: '那拉钩了哦，以后不许再说要退团了。', holdMs: 2150 },
        ],
        [
          { who: 'anon', pose: 'happy', text: '灯别念沉重词了！看我买的发条企鹅转移！', holdMs: 2250, cameo: 'penguin', cameoAction: 'pop' },
          { who: 'tomori', pose: 'happy', text: '哇，发条企鹅！它也能陪我们走一辈子吗？', holdMs: 2250 },
          { who: 'anon', pose: 'dangle', text: '完蛋！连发条企鹅都被你赋予重力了！！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'special', text: '灯，其实我在英国一周就社死逃回来了……', holdMs: 2250, shiver: true },
          { who: 'tomori', pose: 'happy', text: '没关系，逃兵和迷子凑一块，刚好一辈子。', holdMs: 2250 },
          { who: 'anon', pose: 'happy', text: '呜呜圣爱音彻底沦陷了！这团我焊死了！', holdMs: 2200 },
        ],
        [
          { who: 'tomori', pose: 'special', text: '爱音酱，那天台上念诗超绊，谢谢你没走。', holdMs: 2250 },
          { who: 'anon', pose: 'dangle', text: '全场被你念经硬控到哭，谁走得掉啦！！', holdMs: 2200, shiver: true },
        ],
      ],

      'anon+sakiko': [
        [
          { who: 'anon', pose: 'happy', text: '大house没啦？我在伦敦也住过地下室哦！', holdMs: 2250 },
          { who: 'sakiko', pose: 'special', text: '闭嘴！伦敦一周逃兵也配提丰川家的事？', holdMs: 2250, rain: true },
          { who: 'anon', pose: 'special', text: '好毒的嘴！不愧是逼疯爽世的终极BOSS！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'dangle', text: '诶？！这副客服耳机不是刚才骂我那家吗？', holdMs: 2250, cameo: 'headset', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '你闭嘴！！扯你衣领捂嘴！不许说出去！！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'anon', pose: 'dangle', text: '救命！破产大小姐要灭口唯一正常人啦！！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '你就是顶替睦的菜鸟？连F和弦都按不响。', holdMs: 2250 },
          { who: 'anon', pose: 'dangle', text: '呜哇被素未谋面的前队长精准处刑了！！', holdMs: 2200, shiver: true },
          { who: 'sakiko', pose: 'idle', text: '贵安。希望你别被长崎爽世吃得渣都不剩。', holdMs: 2250, darkPulse: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '我要让新乐队把你们剩下的人生全吞掉。', holdMs: 2250, rain: true },
          { who: 'anon', pose: 'special', text: '救命！你们旧团怎么人均中二重力邪教啊！', holdMs: 2250, shiver: true },
        ],
      ],

      'soyo+mutsumi': [
        [
          { who: 'mutsumi', pose: 'happy', text: '……爽世，刚摘的黄瓜。给你。', holdMs: 2050, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'soyo', pose: 'special', text: '都说了我不要！！把黄瓜给我滚出去！！', holdMs: 2250, darkPulse: true, shiver: true, cameo: 'cucumber', cameoAction: 'fling' },
          { who: 'mutsumi', pose: 'idle', text: '……飞好远。（默默从兜里再掏出一根）', holdMs: 2200 },
        ],
        [
          { who: 'soyo', pose: 'special', text: '若叶睦！快说小祥在哪打工，别装木头人！', holdMs: 2250, darkPulse: true, shiver: true, pullHair: true },
          { who: 'mutsumi', pose: 'special', text: '……不能说。再摇我，小祥就真坏掉了。', holdMs: 2200, rain: true },
          { who: 'soyo', pose: 'special', text: '你总站在她那边，那我的心情算什么啊！', holdMs: 2250, darkPulse: true, rain: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '那天你一句话，就把CRYCHIC全杀死了！', holdMs: 2250, darkPulse: true, rain: true },
          { who: 'mutsumi', pose: 'special', text: '……因为我，从来没有觉得组乐队开心过。', holdMs: 2250, rain: true },
          { who: 'soyo', pose: 'special', text: '……别用死鱼眼打出十万点真实伤害啊！', holdMs: 2200, darkPulse: true, shiver: true },
        ],
        [
          { who: 'mutsumi', pose: 'work', text: '……送你迈腿黄瓜盆栽。它不会吵架退团。', holdMs: 2250, cameo: 'cucumberPot', cameoAction: 'pop' },
          { who: 'soyo', pose: 'special', text: '谁要会走路的黄瓜盆栽啊！给我飞吧！！', holdMs: 2250, darkPulse: true, shiver: true, cameo: 'cucumberPot', cameoAction: 'fling' },
          { who: 'mutsumi', pose: 'idle', text: '……爽世今天，力气也很大。', holdMs: 2050 },
        ],
        [
          { who: 'soyo', pose: 'special', text: '睦，小祥拉你去戴面具组新团，你答应了？', holdMs: 2250, darkPulse: true },
          { who: 'mutsumi', pose: 'special', text: '……反正爽世也讨厌我。我只剩小祥了。', holdMs: 2250, rain: true },
          { who: 'soyo', pose: 'dangle', text: '我、我什么时候说讨厌你了！别乱总结啊！', holdMs: 2250, shiver: true },
        ],
      ],

      'sakiko+mutsumi': [
        [
          { who: 'sakiko', pose: 'special', text: '睦，把你剩下的人生全部交给我吧。', holdMs: 2200, rain: true },
          { who: 'mutsumi', pose: 'idle', text: '……嗯。反正我的黄瓜地也荒了。', holdMs: 2100 },
          { who: 'sakiko', pose: 'dangle', text: '气氛这么沉重，别突然扯到菜园子啊！', holdMs: 2150, shiver: true },
        ],
        [
          { who: 'mutsumi', pose: 'special', text: '……小祥，你在发抖。真的快坏掉了。', holdMs: 2150, rain: true },
          { who: 'sakiko', pose: 'special', text: '别说蠢话！抓住你了，只有你绝不能背叛！', holdMs: 2250, shiver: true, rain: true, pullHair: true },
          { who: 'mutsumi', pose: 'idle', text: '……好痛。但我不会逃的，小祥。', holdMs: 2100, rain: true },
        ],
        [
          { who: 'sakiko', pose: 'work', text: '您好这里客服中心……啊烦死了，破耳机！', holdMs: 2250, shiver: true, cameo: 'headset', cameoAction: 'fling' },
          { who: 'mutsumi', pose: 'idle', text: '……小祥，耳机摔坏了要扣半天工资。', holdMs: 2150 },
          { who: 'sakiko', pose: 'dangle', text: '呀啊！！快帮大小姐捡回来拼好！！', holdMs: 2150, shiver: true },
        ],
        [
          { who: 'mutsumi', pose: 'happy', text: '……小祥，晚上只吃打折面包会晕。给黄瓜。', holdMs: 2300, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '……闭嘴。大小姐才不需要……咔嚓，真脆。', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '睦，你是抱着多大的觉悟才站上这舞台的？', holdMs: 2250, rain: true },
          { who: 'mutsumi', pose: 'special', text: '……没有觉悟。只是怕小祥一个人死掉。', holdMs: 2200, rain: true },
        ],
      ],

      'raana+tomori': [
        [
          { who: 'raana', pose: 'idle', text: '（盯）……边哭边念经，好重的有趣女人。', holdMs: 2200 },
          { who: 'tomori', pose: 'dangle', text: '诶？！念经是指诗超绊吗……乐奈酱？', holdMs: 2150, shiver: true },
          { who: 'raana', pose: 'happy', text: '……嗯。比奶奶的SPACE还吵，喜欢。', holdMs: 2150 },
        ],
        [
          { who: 'raana', pose: 'special', text: '（原地变成抹茶流浪猫霸占灯的歌词本）', holdMs: 2200, cameo: 'matchaCat', cameoAction: 'pop' },
          { who: 'tomori', pose: 'happy', text: '哇，乐奈酱压住“一辈子”那一页了……', holdMs: 2200 },
          { who: 'raana', pose: 'happy', text: '……太重了。盖住才睡得着。', holdMs: 2050 },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '乐奈酱，你会像小祥一样突然消失吗……', holdMs: 2200, shiver: true },
          { who: 'raana', pose: 'idle', text: '……有芭菲和有趣的女人，就不跑。', holdMs: 2100 },
          { who: 'tomori', pose: 'happy', text: '太好了！我去买一辈子份的抹茶芭菲！', holdMs: 2150 },
        ],
        [
          { who: 'raana', pose: 'idle', text: '……全团只有你和猫，没在演宫斗剧。', holdMs: 2150 },
          { who: 'tomori', pose: 'dangle', text: '诶？爽世和立希酱刚才不是在讨论编曲吗？', holdMs: 2250 },
        ],
      ],

      'raana+taki': [
        [
          { who: 'raana', pose: 'happy', text: '……立希。特大杯抹茶芭菲，加三球冰。', holdMs: 2150, cameo: 'parfait', cameoAction: 'pop' },
          { who: 'taki', pose: 'special', text: '哈？！我在RiNG打工全贴你这野猫胃里了！', holdMs: 2250, shiver: true },
          { who: 'raana', pose: 'idle', text: '……不给，今天排练我就弹春日影。', holdMs: 2100 },
        ],
        [
          { who: 'taki', pose: 'special', text: '野猫！翘掉三次排练还敢空手来蹭饭？！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'raana', pose: 'dangle', text: '……别揪猫脖子。刚帮你们甩掉黑脸贝斯。', holdMs: 2250 },
          { who: 'taki', pose: 'special', text: '哈？！谁要你用这种理由翘班啊滚去调音！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'taki', pose: 'work', text: '喂！别带外面的抹茶流浪猫溜进RiNG后厨！', holdMs: 2250, cameo: 'matchaCat', cameoAction: 'pop' },
          { who: 'raana', pose: 'special', text: '（跟流浪猫排排蹲）……双倍抹茶。', holdMs: 2100 },
          { who: 'taki', pose: 'special', text: '一只已经要破产了还带同伙来白嫖？！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'raana', pose: 'idle', text: '……立希对灯像保镖，对粉毛像恶婆婆。', holdMs: 2200 },
          { who: 'taki', pose: 'special', text: '哈？！野猫少学人类乱贴标签！闭嘴弹琴！', holdMs: 2250, shiver: true },
        ],
      ],

      'raana+soyo': [
        [
          { who: 'raana', pose: 'work', text: '（突然拨响清脆前奏）……春日影，走起。', holdMs: 2200 },
          { who: 'soyo', pose: 'special', text: '住手啊野猫！！扯烂你琴弦！谁准你弹的！', holdMs: 2300, darkPulse: true, shiver: true, pullHair: true },
          { who: 'raana', pose: 'idle', text: '……前面太压抑，帮你们原地引爆了。', holdMs: 2150 },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '乐奈酱，来喝姐姐泡的红茶放松一下哦♪', holdMs: 2200, darkPulse: true, cameo: 'tea', cameoAction: 'pop' },
          { who: 'raana', pose: 'idle', text: '（嗅嗅）……好苦。跟你假笑一样臭掉了。', holdMs: 2200 },
          { who: 'soyo', pose: 'special', text: '……要乐奈，我今天必须把你送进绝育所！', holdMs: 2250, darkPulse: true, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '给乐奈酱买抹茶芭菲，能先退出乐队吗♪', holdMs: 2250, darkPulse: true, cameo: 'parfait', cameoAction: 'pop' },
          { who: 'raana', pose: 'happy', text: '（一口吃光）……不好吃，不退。黑心女。', holdMs: 2200 },
          { who: 'soyo', pose: 'special', text: '你明明吃得连勺子都舔干净了啊！！', holdMs: 2150, darkPulse: true, shiver: true },
        ],
        [
          { who: 'raana', pose: 'idle', text: '（盯）……黑气冒出三米高，吓跑小猫了。', holdMs: 2200 },
          { who: 'soyo', pose: 'special', text: '你连春日影都敢弹，装什么受惊小猫啊！', holdMs: 2200, darkPulse: true },
        ],
      ],

      'raana+anon': [
        [
          { who: 'anon', pose: 'work', text: '看我练了一周的扫弦！怎么样很酷吧！', holdMs: 2150 },
          { who: 'raana', pose: 'work', text: '（单手240BPM速弹碾压）……像锯木头。', holdMs: 2250 },
          { who: 'anon', pose: 'dangle', text: '同队吉他手搞降维打击，我要回伦敦！！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '乐奈酱看镜头！双吉他营业照点赞破千！', holdMs: 2200 },
          { who: 'raana', pose: 'walk', text: '（0.1秒闪现，只留抹茶流浪猫入镜）', holdMs: 2150, cameo: 'matchaCat', cameoAction: 'pop' },
          { who: 'anon', pose: 'special', text: '人呢？！怎么照片里只剩一只臭脸猫啊！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '请你吃特大抹茶芭菲，教我怎么抓爽世吧！', holdMs: 2250, cameo: 'parfait', cameoAction: 'pop' },
          { who: 'raana', pose: 'happy', text: '（秒炫完）……弹春日影，她立刻现形。', holdMs: 2200 },
          { who: 'anon', pose: 'dangle', text: '你这是教我抓人还是教我原地去世啊！！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'raana', pose: 'idle', text: '……粉毛，全队就你被利用完还笑着端茶。', holdMs: 2250 },
          { who: 'anon', pose: 'special', text: '连猫都知道我是大冤种圣爱音了吗呜呜！', holdMs: 2200, shiver: true },
        ],
      ],

      'taki+soyo': [
        [
          { who: 'taki', pose: 'special', text: '长崎爽世！利用完爱音就想切割？少装蒜！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'soyo', pose: 'special', text: '松开你脏手！你又好到哪去，心里只有灯！', holdMs: 2250, darkPulse: true, shiver: true },
          { who: 'taki', pose: 'special', text: '哈？！老娘至少不像你戴着虚伪面具骗人！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '椎名立希，你鼓点抢拍还敢给我甩臭脸？', holdMs: 2200, darkPulse: true, pullHair: true },
          { who: 'taki', pose: 'dangle', text: '喂你疯了敢扯老娘头发？！节奏组散伙！', holdMs: 2250, shiver: true },
          { who: 'soyo', pose: 'happy', text: '呵呵，拆伙的话灯会哭哦～立希忍心吗？', holdMs: 2250, darkPulse: true },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '立希，大吉岭红茶少糖，别摆打工臭脸哦♪', holdMs: 2250, darkPulse: true },
          { who: 'taki', pose: 'work', text: '喝你个头！红茶给你拍桌上，自己擦去！', holdMs: 2200, shiver: true, cameo: 'tea', cameoAction: 'fling' },
          { who: 'soyo', pose: 'special', text: '……我就知道RiNG服务态度差评率第一。', holdMs: 2200, darkPulse: true },
        ],
        [
          { who: 'taki', pose: 'idle', text: '你跟丰川祥子下跪那天，我全听见了。', holdMs: 2150 },
          { who: 'soyo', pose: 'special', text: '……敢说出去半个字，今晚你鼓棒全劈柴。', holdMs: 2250, darkPulse: true, shiver: true },
          { who: 'taki', pose: 'special', text: '哈？！挺王威胁人也这么阴湿，恶心死了！', holdMs: 2250 },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '立希嘴上嫌爱音菜，其实最怕她跑回伦敦吧？', holdMs: 2300 },
          { who: 'taki', pose: 'dangle', text: '哈？！谁在乎那粉毛！少拿你那套揣测我！', holdMs: 2250, shiver: true },
        ],
      ],

      'taki+sakiko': [
        [
          { who: 'taki', pose: 'special', text: '丰川祥子！把灯弄哭还玩失踪，给我站住！', holdMs: 2250, shiver: true, pullHair: true },
          { who: 'sakiko', pose: 'special', text: '放开我领子！软弱的过去我早就斩断了！', holdMs: 2250, rain: true },
          { who: 'taki', pose: 'special', text: '哈？！装什么悲剧主角！滚去给灯道歉！！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '椎名立希，你凭什么对我的选择指手画脚？', holdMs: 2250, rain: true },
          { who: 'taki', pose: 'dangle', text: '先别装高冷，你兜里客服耳机在响催班呢！', holdMs: 2250, cameo: 'headset', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '吵死了破耳机！！给我飞远点！贵安！！', holdMs: 2250, shiver: true, cameo: 'headset', cameoAction: 'fling' },
        ],
        [
          { who: 'taki', pose: 'special', text: '你连退团理由都不敢说，算什么大小姐！', holdMs: 2200, shiver: true },
          { who: 'sakiko', pose: 'special', text: '闭嘴！扯开你手！你懂背负人生的重量吗！', holdMs: 2250, rain: true, pullHair: true },
          { who: 'taki', pose: 'special', text: '哈？！我只知道你把全队都扔进火坑里了！', holdMs: 2250 },
        ],
        [
          { who: 'sakiko', pose: 'idle', text: '听说你姐姐也在吹奏部？你还是老样子呢。', holdMs: 2250 },
          { who: 'taki', pose: 'special', text: '丰川祥子！！谁准你提我姐的？！找打吗！', holdMs: 2250, shiver: true },
          { who: 'sakiko', pose: 'special', text: '失礼了。踩中你的痛脚真是遗憾呢，贵安。', holdMs: 2250, rain: true },
        ],
        [
          { who: 'taki', pose: 'idle', text: '大house卖了睡车站也别来招惹灯，听见没？', holdMs: 2250 },
          { who: 'sakiko', pose: 'special', text: '不需要你操心。你的鼓点还是那么急躁。', holdMs: 2200, rain: true },
        ],
      ],

      'tomori+mutsumi': [
        [
          { who: 'tomori', pose: 'happy', text: '睦酱，这颗创可贴石头，换你种的菜好吗？', holdMs: 2250, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'mutsumi', pose: 'happy', text: '……好。比大家吵架时安静多了。', holdMs: 2100 },
          { who: 'tomori', pose: 'idle', text: '嗯……我们两个，好像都不太会变成人类。', holdMs: 2200 },
        ],
        [
          { who: 'mutsumi', pose: 'work', text: '……灯，看这盆迈腿黄瓜盆栽。很听话。', holdMs: 2200, cameo: 'cucumberPot', cameoAction: 'pop' },
          { who: 'tomori', pose: 'happy', text: '哇，它会自己走路逃跑吗？像小祥一样？', holdMs: 2200, shiver: true },
          { who: 'mutsumi', pose: 'special', text: '……不会。所以养黄瓜，比组乐队安全。', holdMs: 2200, rain: true },
        ],
        [
          { who: 'tomori', pose: 'special', text: '睦酱说从未觉得乐队开心过，我好难过……', holdMs: 2250, shiver: true, rain: true },
          { who: 'mutsumi', pose: 'idle', text: '……不是讨厌灯。是每次看大家装笑好累。', holdMs: 2250, rain: true },
        ],
        [
          { who: 'mutsumi', pose: 'special', text: '……小祥最近连哭都不敢出声了。', holdMs: 2100, rain: true },
          { who: 'tomori', pose: 'special', text: '那把我的笔记本带给她吧，一辈子都有效。', holdMs: 2250 },
        ],
      ],

      'taki+mutsumi': [
        [
          { who: 'mutsumi', pose: 'happy', text: '……立希，在RiNG辛苦了。新鲜黄瓜。', holdMs: 2150, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'taki', pose: 'dangle', text: '哈？！咖啡厅递生黄瓜？……算了，谢了。', holdMs: 2200 },
          { who: 'mutsumi', pose: 'idle', text: '……比爽世温柔。爽世每次都直接拍飞。', holdMs: 2200 },
        ],
        [
          { who: 'taki', pose: 'special', text: '睦，你明知道丰川要炸了还不拉住她？！', holdMs: 2200, shiver: true },
          { who: 'mutsumi', pose: 'special', text: '……拉不住。就像你也拉不住爽世黑化。', holdMs: 2200, rain: true },
          { who: 'taki', pose: 'dangle', text: '……木头人怎么每次精准插刀毫不留情啊！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'taki', pose: 'idle', text: '你爸妈是大明星，干嘛陪丰川去演邪教团？', holdMs: 2250 },
          { who: 'mutsumi', pose: 'special', text: '……除了吉他和小祥，我什么都没有了。', holdMs: 2200, rain: true },
        ],
        [
          { who: 'mutsumi', pose: 'idle', text: '……立希，今天爽世又把我黄瓜扔草丛了。', holdMs: 2200 },
          { who: 'taki', pose: 'idle', text: '活该……不是，那家伙脑子有病别理她！', holdMs: 2150 },
        ],
      ],

      'anon+mutsumi': [
        [
          { who: 'anon', pose: 'happy', text: '睦同学看镜头！咱俩拍双吉他女神照！', holdMs: 2150 },
          { who: 'mutsumi', pose: 'idle', text: '……好。（面无表情高举一根粗黄瓜挡脸）', holdMs: 2250, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'anon', pose: 'dangle', text: '别拿黄瓜当荧光棒啊！完全看不见脸了！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'work', text: '哇七弦吉他超帅！我也想换把七弦装逼！', holdMs: 2200 },
          { who: 'mutsumi', pose: 'idle', text: '……你六弦还没按响。立希会撕了你。', holdMs: 2150 },
          { who: 'anon', pose: 'special', text: '连木头人都在补刀！这世道没法混了！！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'dangle', text: '睦同学，排练你不背效果器背个花盆干嘛？', holdMs: 2250 },
          { who: 'mutsumi', pose: 'work', text: '……迈腿黄瓜盆栽。带出来晒太阳听排练。', holdMs: 2250, cameo: 'cucumberPot', cameoAction: 'pop' },
          { who: 'anon', pose: 'special', text: '它真迈腿了！！快藏起来别被爽世看见！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'mutsumi', pose: 'idle', text: '……爱音，你好像不怕爽世黑化。', holdMs: 2100 },
          { who: 'anon', pose: 'happy', text: '怕死啦！但圣爱音主打一个装傻保命嘛♪', holdMs: 2200 },
        ],
      ],

      'raana+sakiko': [
        [
          { who: 'raana', pose: 'idle', text: '（嗅嗅）……好穷好累的味道，快散架的猫。', holdMs: 2250 },
          { who: 'sakiko', pose: 'dangle', text: '放肆！丰川大小姐哪来的穷酸味！滚开！', holdMs: 2250, shiver: true },
          { who: 'raana', pose: 'walk', text: '……假大小姐，比爽世还会硬撑。走了。', holdMs: 2200 },
        ],
        [
          { who: 'raana', pose: 'happy', text: '……喂蓝毛，买杯抹茶芭菲给猫吃。', holdMs: 2100, cameo: 'parfait', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '打工还债连便当都打折，吃你个头芭菲！！', holdMs: 2250, shiver: true, cameo: 'parfait', cameoAction: 'fling' },
          { who: 'raana', pose: 'idle', text: '……果然是穷猫。连芭菲都请不起。', holdMs: 2100 },
        ],
        [
          { who: 'sakiko', pose: 'work', text: '喂您好这里是客服中心，请问您要办理——', holdMs: 2250, cameo: 'headset', cameoAction: 'pop' },
          { who: 'raana', pose: 'idle', text: '（蹲脚边盯耳机）……社畜猫，声音好假。', holdMs: 2250 },
          { who: 'sakiko', pose: 'special', text: '呀啊！！野猫别在大小姐上班时拆台啊！！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '你明明有顶级的吉他技术，却整天混吃？', holdMs: 2250 },
          { who: 'raana', pose: 'idle', text: '……至少我弹琴很开心。你呢，哭包猫？', holdMs: 2200, rain: true },
        ],
      ],

      'raana+mutsumi': [
        [
          { who: 'raana', pose: 'work', text: '（高速点弦扫拨，气场瞬间拉满）', holdMs: 2100 },
          { who: 'mutsumi', pose: 'work', text: '（七弦重低音精准跟上，全员失语）', holdMs: 2100 },
          { who: 'raana', pose: 'happy', text: '……满级号遇满级号。爱音看了会哭。', holdMs: 2150 },
        ],
        [
          { who: 'raana', pose: 'idle', text: '……抹茶芭菲，有吗？', holdMs: 1950 },
          { who: 'mutsumi', pose: 'happy', text: '……没有。刚被爽世退货的新鲜黄瓜，吃吗？', holdMs: 2250, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'raana', pose: 'special', text: '（咔嚓啃一口）……退货的也脆，赚了。', holdMs: 2150 },
        ],
        [
          { who: 'mutsumi', pose: 'work', text: '……给迈腿黄瓜盆栽浇水。别踩嫩芽。', holdMs: 2150, cameo: 'cucumberPot', cameoAction: 'pop' },
          { who: 'raana', pose: 'special', text: '（紧贴盆栽液化打盹）……这盆比乐队安静。', holdMs: 2250 },
          { who: 'mutsumi', pose: 'happy', text: '……嗯。猫猫也懂黄瓜的好。', holdMs: 2050 },
        ],
        [
          { who: 'raana', pose: 'idle', text: '……你身上，全是别人强塞的重力。', holdMs: 2150 },
          { who: 'mutsumi', pose: 'special', text: '……习惯了。木头人，抗压能力强。', holdMs: 2100, rain: true },
        ],
      ],
    },

    passByMygo: {
      'soyo+sakiko': [
        { a: '小祥，只要是我能做的，什么都愿意做！', b: '满脑子只想着自己呢，真是高高在上。' },
        { a: '大house的封条我帮你撕掉好吗？', b: '闭嘴！立刻滚出我的视线，长崎爽世！' },
        { a: '客服晚班几点下班？我在巷口等你哦♪', b: '……跟踪狂离我远点！贵安！！' },
      ],
      'tomori+soyo': [
        { a: '小爽，今天也要一辈子组乐队哦！', b: '……求你别把一辈子说得像诅咒一样。' },
        { a: '小爽又在切黑脸了，要贴创可贴吗？', b: '我没有黑化！创可贴收回去啦灯！' },
        { a: '如果小爽再逃跑，我还会念诗超绊！', b: '饶了我吧，当众处刑一次就够了……' },
      ],
      'tomori+sakiko': [
        { a: '小祥，我还是想变成人类给你看……', b: '……抱歉，小灯。我现在连自己都救不了。' },
        { a: '小祥搬去哪里了？我把企鹅落叶放门口。', b: '大house早就卖了！别去旧地址塞叶子！' },
        { a: '戴上面具，小祥就会不痛了吗？', b: '忘却一切，就能活下去。贵安，小灯。' },
      ],
      'tomori+taki': [
        { a: '立希酱，大家吵架是不是我的错……', b: '绝不是！错的全是爽世和千早爱音！' },
        { a: '立希酱黑眼圈好深，像生病的企鹅。', b: '咳、熬夜替你改谱而已，别乱比喻！' },
        { a: '和立希酱一辈子组乐队，好不好？', b: '笨蛋……这种话不许先对别人说啊！' },
      ],
      'anon+taki': [
        { a: '立希！我新自拍点赞破百超火的！', b: '哈？！F和弦都按不响还有脸修图？！' },
        { a: '这气压太窒息了！我要买票回伦敦！', b: '在英国就待一周还好意思天天挂嘴边！' },
        { a: '队名改叫 Anon Tokyo 绝杀全场！', b: '再提这三个词我就拿鼓棒敲醒你！' },
      ],
      'anon+soyo': [
        { a: '爽世！你刚才绝对又切黑脸了！', b: '呵呵，爱音酱看错了哦（眼神冰冷）' },
        { a: '被你利用完还留队，我真是圣爱音♪', b: '是是是，大冤种快去练你的破吉他吧。' },
        { a: '爽世妈妈，听说你蝉联挺好萌冠军？', b: '千早爱音，你想尝尝贝斯砸头吗？' },
      ],
      'anon+tomori': [
        { a: '灯！别再对路人说一辈子啦太吓人！', b: '可是我只对爱音酱说过一辈子……' },
        { a: '全团都是重力怪物，只有灯最治愈！', b: '嗯，那就一辈子锁死在迷子吧爱音酱！' },
        { a: '水族馆企鹅打卡，今天也当迷子！', b: '嗯！逃兵和迷子一起迷路到老！' },
      ],
      'anon+sakiko': [
        { a: '咦！刚才客服电话里那温柔声音是你？', b: '闭嘴粉毛！再泄露秘密立刻灭口！' },
        { a: '破产大小姐的气压比爽世还重十倍！', b: '伦敦一周逃兵没资格评价丰川祥子。' },
        { a: '你们旧团怎么人均黑化重力邪教啊！', b: '无礼的庶民，少挡在大小姐路上！' },
      ],
      'soyo+mutsumi': [
        { a: '若叶睦！不许把黄瓜塞我琴包里！', b: '……很脆。不要的话放你鞋柜。' },
        { a: '你到底有没有觉得CRYCHIC开心过？', b: '……从来没有。' },
        { a: '小祥今天又在偷偷打工吗？快说！', b: '……不能说。小祥快坏掉了。' },
      ],
      'sakiko+mutsumi': [
        { a: '睦，打工的事绝不能透露给爽世。', b: '……嗯。我连黄瓜都没敢提。' },
        { a: '把你剩下的人生，全都押给我吧。', b: '……嗯。反正我只剩小祥和七弦了。' },
        { a: '忘记过去，随我戴上面具上台吧。', b: '……好。但小祥你手还在抖。' },
      ],
      'raana+tomori': [
        { a: '……有趣的女人，今天念新经了吗？', b: '是诗超绊啦乐奈酱……写了新词哦！' },
        { a: '……全团黑气太重，只靠你这边。', b: '诶？乐奈酱要一起看潮虫吗？' },
        { a: '（靠在灯脚边液化）……暖和。', b: '呜哇，乐奈酱融化了，我不能动了！' },
      ],
      'raana+taki': [
        { a: '……抹茶芭菲，特大杯，现在。', b: '哈？！RiNG打工费全喂你这野猫了！' },
        { a: '……不给甜点，我就上台弹春日影。', b: '喂！！别拿核弹威胁老娘啊野猫！！' },
        { a: '（从鼓架后突然闪现）……饿了。', b: '别吓人！滚去调音，完事给你买抹茶！' },
      ],
      'raana+soyo': [
        { a: '……笑得好假，像臭掉的红茶。', b: '乐奈酱，说话太失礼会被送绝育哦♪' },
        { a: '……要听猫弹春日影吗？', b: '绝对不行！！快把吉他给我放下！！' },
        { a: '……黑气熏到眼睛了，走开。', b: '……这只野猫迟早要被我炖了！' },
      ],
      'raana+anon': [
        { a: '……粉毛，你扫弦像在锯电线杆。', b: '呜哇被满级猫当面羞辱到想回英国！' },
        { a: '（0.1秒避开自拍闪现消失）', b: '乐奈酱站住！拍一张营业照会死吗！' },
        { a: '……大冤种，买芭菲就教你按和弦。', b: '成交！不许吃完又原地闪现跑路啊！' },
      ],
      'taki+soyo': [
        { a: '长崎爽世，别又在背地里搞阴湿把戏！', b: '呵呵，立希还是这么爱管闲事呢～' },
        { a: '你跟丰川下跪的事我还没忘呢！', b: '再提一个字，我就去告诉灯你凶她哦♪' },
        { a: '滚去RiNG排练，别又玩失踪！', b: '知道啦，全团最凶的压力怪鼓手～' },
      ],
      'taki+sakiko': [
        { a: '丰川祥子！欠灯的解释什么时候还？', b: '我没有向粗鲁鼓手解释的义务，贵安。' },
        { a: '别累死在客服台，那样太难看了。', b: '少多管闲事！管好你的破鼓点吧！' },
        { a: '再提我姐姐，今天就跟你拼了！', b: '踩中痛脚就急眼，真是难看呢。' },
      ],
      'tomori+mutsumi': [
        { a: '睦酱，创可贴给你贴心口好不好？', b: '……谢谢灯。退货的黄瓜全送你。' },
        { a: '睦酱菜园的潮虫今天也很圆呢。', b: '……嗯。比组乐队省心多了。' },
        { a: '睦酱，以后也能一起听小祥弹琴吗？', b: '……也许吧。等她不哭的时候。' },
      ],
      'taki+mutsumi': [
        { a: '木头人，别什么锅都自己闷着扛！', b: '……立希嘴很硬，人其实很软。' },
        { a: '丰川那混蛋又逼你背负人生了？', b: '……习惯了。比爽世砸黄瓜轻松。' },
        { a: '累了就滚来RiNG喝免费冰水！', b: '……好。顺便带两斤黄瓜谢礼。' },
      ],
      'anon+mutsumi': [
        { a: '睦同学！教我帅炸的七弦速弹嘛！', b: '……先把你六弦F和弦按响再说。' },
        { a: '别用黄瓜当伴手礼塞我书包啦！', b: '……爽世不要的。别浪费。' },
        { a: '你刚是不是偷笑了0.01秒？！', b: '……没有。只是在想菜园子。' },
      ],
      'raana+sakiko': [
        { a: '……穷猫，黑眼圈比立希还重。', b: '闭嘴野猫！谁准你叫大小姐穷猫的！' },
        { a: '……假大小姐，弹琴时手都在抖。', b: '滚开！别挡我去上客服晚班的路！' },
        { a: '……有钱买抹茶芭菲吗？', b: '没钱！！别再拿芭菲羞辱破产户了！' },
      ],
      'raana+mutsumi': [
        { a: '……七弦木头，来飙一段？', b: '……好。三分钟，别被立希抓到。' },
        { a: '……退货黄瓜，分我半根。', b: '……全给你。脆的。' },
        { a: '……你比她们都安静，好猫。', b: '……嗯。你也很像黄瓜苗。' },
      ],
    },

    headStepBanter: {
      'soyo->sakiko': {
        rider: '踩住你了小祥！这次跪着也不放走！',
        holder: '放肆！快从大小姐头上滚下去！！',
        riderPose: 'special',
        holderPose: 'dangle',
        pullHair: true,
      },
      'sakiko->soyo': {
        rider: '满脑子只想着自己，正适合当脚垫。',
        holder: '丰川祥子！！我这就扯你头发摔下来！',
        riderPose: 'special',
        holderPose: 'special',
        pullHair: true,
      },
      'tomori->sakiko': {
        rider: '小祥别动，我要一辈子待在你头上！',
        holder: '太沉重了小灯！客服颈椎要断了！！',
        riderPose: 'special',
        holderPose: 'dangle',
      },
      'sakiko->tomori': {
        rider: '小灯，我只想站在高处忘却一切……',
        holder: '只要小祥不逃跑，踩一辈子我都撑！',
        riderPose: 'special',
        holderPose: 'special',
      },
      'tomori->soyo': {
        rider: '站在小爽头上，你就没法偷偷退团啦！',
        holder: '灯，这种物理绑架比诗超绊还可怕啊！',
        riderPose: 'happy',
        holderPose: 'dangle',
      },
      'soyo->tomori': {
        rider: '借灯头顶躲一下，别念诗超绊了哦♪',
        holder: '小爽好重……像CRYCHIC的重量！',
        riderPose: 'happy',
        holderPose: 'special',
      },
      'tomori->taki': {
        rider: '立希酱肩膀好稳，像水族馆高台！',
        holder: '灯踩多久都行！别人敢碰我劈了他！',
        riderPose: 'happy',
        holderPose: 'happy',
      },
      'taki->tomori': {
        rider: '哇靠踩到灯头上了！快接住我啊喂！',
        holder: '立希酱别慌，一辈子都会稳稳顶住！',
        riderPose: 'dangle',
        holderPose: 'special',
      },
      'anon->taki': {
        rider: '踩着压力怪高空自拍！点赞必破千！',
        holder: '千早爱音！！扯烂你粉毛给我滚下来！',
        riderPose: 'happy',
        holderPose: 'special',
        pullHair: true,
      },
      'taki->anon': {
        rider: '不老实爬格子，我就踩着头顶监工！',
        holder: '救命脖子断了！放我逃回伦敦啊！！',
        riderPose: 'special',
        holderPose: 'dangle',
        pullHair: true,
      },
      'anon->soyo': {
        rider: '圣爱音翻身农奴把歌唱，踩爽世啦！',
        holder: '呵呵，再踩一秒立刻把你扔去伦敦哦♪',
        riderPose: 'happy',
        holderPose: 'special',
      },
      'soyo->anon': {
        rider: '工具人爱音酱，借头顶垫脚很合理吧？',
        holder: '呜哇挺王的重力连颈椎都要压碎了！',
        riderPose: 'special',
        holderPose: 'dangle',
      },
      'anon->tomori': {
        rider: '灯！咱俩叠罗汉出道叫 Anon Tokyo！',
        holder: '呜哇爱音酱晃得好厉害，一辈子顶着！',
        riderPose: 'happy',
        holderPose: 'special',
      },
      'tomori->anon': {
        rider: '爱音酱头顶粉粉的，像温暖的企鹅山！',
        holder: '嘿嘿！圣爱音的肩膀随时给灯当舞台！',
        riderPose: 'happy',
        holderPose: 'happy',
      },
      'anon->sakiko': {
        rider: '哈哈踩到破产大小姐啦！发推爆火！',
        holder: '无礼逃兵！客服中心拉黑你一辈子！',
        riderPose: 'happy',
        holderPose: 'dangle',
      },
      'sakiko->anon': {
        rider: '哼，这高度勉强配得上丰川祥子。',
        holder: '168亿的债务重量全压我脖子上了！！',
        riderPose: 'special',
        holderPose: 'special',
      },
      'mutsumi->soyo': {
        rider: '……爽世，高空空投新鲜黄瓜。接住。',
        holder: '若叶睦！！连人带黄瓜立刻给我滚下来！',
        riderPose: 'happy',
        holderPose: 'special',
      },
      'soyo->mutsumi': {
        rider: '睦，不说小祥行踪就别想把我晃下去！',
        holder: '……视野全黑了。但我依然不会开心。',
        riderPose: 'special',
        holderPose: 'idle',
        pullHair: true,
      },
      'mutsumi->sakiko': {
        rider: '……小祥，从高处帮你盯紧追债的人。',
        holder: '睦你快下来！大小姐发型全压塌了！',
        riderPose: 'idle',
        holderPose: 'dangle',
      },
      'sakiko->mutsumi': {
        rider: '睦，把肩膀连同人生都借我踩稳了。',
        holder: '……嗯。只要小祥不摔下来，随便踩。',
        riderPose: 'special',
        holderPose: 'idle',
      },
      'raana->tomori': {
        rider: '（在头顶液化）……有趣女人，软猫窝。',
        holder: '乐奈酱睡着了……我一辈子不能动了！',
        riderPose: 'special',
        holderPose: 'special',
      },
      'tomori->raana': {
        rider: '呜哇踩到野猫了！怎么软得像液体？',
        holder: '……有趣的女人，踩背很舒服，继续。',
        riderPose: 'dangle',
        holderPose: 'idle',
      },
      'raana->taki': {
        rider: '……居高临下找抹茶芭菲，视野绝佳。',
        holder: '野猫别把老娘头当RiNG猫爬架啊！！',
        riderPose: 'idle',
        holderPose: 'special',
      },
      'taki->raana': {
        rider: '踩死你这野猫，看你还怎么翘排练！',
        holder: '（原地液化从鞋底溜走）……拜拜咯。',
        riderPose: 'special',
        holderPose: 'special',
      },
      'raana->soyo': {
        rider: '……头顶黑气直冲云霄，像要弹春日影。',
        holder: '要乐奈！不许踩我头顶还提那三个字！',
        riderPose: 'idle',
        holderPose: 'dangle',
      },
      'soyo->raana': {
        rider: '踩住野猫没收吉他，这下安全了哦♪',
        holder: '……臭红茶鞋底好沉，猫要掀翻你了。',
        riderPose: 'special',
        holderPose: 'special',
      },
      'raana->anon': {
        rider: '……粉毛蓬松，爪子抓一下手感很好。',
        holder: '别扯我卷了一小时的刘海啊野猫！！',
        riderPose: 'happy',
        holderPose: 'dangle',
        pullHair: true,
      },
      'anon->raana': {
        rider: '抓到满级流浪猫！快把吉他功力传我！',
        holder: '……没抹茶芭菲，三秒后原地掀翻你。',
        riderPose: 'happy',
        holderPose: 'idle',
      },
      'taki->soyo': {
        rider: '长崎爽世，居高临下盯死你别搞黑化！',
        holder: '呵呵，再踩重一点我就扯你裤脚摔死哦♪',
        riderPose: 'special',
        holderPose: 'special',
        pullHair: true,
      },
      'soyo->taki': {
        rider: '压力怪鼓手蹲稳点，借我视野找小祥♪',
        holder: '哈？！老娘脖子是你的瞭望台吗下来！',
        riderPose: 'special',
        holderPose: 'special',
        pullHair: true,
      },
      'taki->sakiko': {
        rider: '丰川祥子！踩住你了，今天给灯道歉！',
        holder: '粗鲁鼓手松开你脏脚！扯烂你鞋带！',
        riderPose: 'special',
        holderPose: 'dangle',
        pullHair: true,
      },
      'sakiko->taki': {
        rider: '贵安。椎名同学的头顶比客服椅舒服。',
        holder: '丰川祥子！！谁准你把老娘当板凳的！',
        riderPose: 'idle',
        holderPose: 'special',
        pullHair: true,
      },
      'tomori->mutsumi': {
        rider: '睦酱头顶有泥土和潮虫的味道好安心！',
        holder: '……灯别晃。像抱住一大颗光滑石头。',
        riderPose: 'happy',
        holderPose: 'happy',
      },
      'mutsumi->tomori': {
        rider: '……站高了看，灯真的像迷路小企鹅。',
        holder: '哇，睦酱夸我像企鹅了！我绝不倒！',
        riderPose: 'happy',
        holderPose: 'happy',
      },
      'taki->mutsumi': {
        rider: '喂木头人，被踩头怎么连吭都不吭声！',
        holder: '……比听爽世和小祥吵架轻松多了。',
        riderPose: 'dangle',
        holderPose: 'idle',
      },
      'mutsumi->taki': {
        rider: '……立希，高处递退货黄瓜更顺手。',
        holder: '哈？！谁要你高空空投滞销黄瓜啊！',
        riderPose: 'happy',
        holderPose: 'special',
      },
      'anon->mutsumi': {
        rider: '木头人下盘超稳！这波绝对出片！！',
        holder: '……重。但为了不吵架，我能忍住。',
        riderPose: 'happy',
        holderPose: 'idle',
      },
      'mutsumi->anon': {
        rider: '……爱音的粉头发，像很甜的棉花糖。',
        holder: '哇被睦头人踩头夸奖了！圣爱音值了！',
        riderPose: 'idle',
        holderPose: 'happy',
      },
      'raana->sakiko': {
        rider: '……穷猫头顶好凉，适合午睡吹风。',
        holder: '放肆！野猫快从丰川大小姐头顶滚开！',
        riderPose: 'special',
        holderPose: 'dangle',
      },
      'sakiko->raana': {
        rider: '别在脚边液化了，害我差点踩滑摔倒！',
        holder: '……穷猫在发抖，要掉进黑洞里咯。',
        riderPose: 'dangle',
        holderPose: 'idle',
      },
      'raana->mutsumi': {
        rider: '（盘成抹茶猫饼）……黄瓜味，睡了。',
        holder: '……嗯。猫猫别滚下来，我扶着。',
        riderPose: 'special',
        holderPose: 'happy',
      },
      'mutsumi->raana': {
        rider: '……猫猫，站稳了。别突然闪现。',
        holder: '（原地液化成软垫）……木头很轻。',
        riderPose: 'idle',
        holderPose: 'special',
      },
    },
  };

  root.__mygoDialoguesMygo = PACK;
  if (typeof window !== 'undefined' && window && window !== root) window.__mygoDialoguesMygo = PACK;
  if (typeof module === 'object' && module.exports) module.exports = PACK;
})(typeof globalThis !== 'undefined' ? globalThis : window);
