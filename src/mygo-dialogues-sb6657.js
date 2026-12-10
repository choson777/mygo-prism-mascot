// sb6657.cn x MyGO!!!!! / Ave Mujica / CRYCHIC ("木柜子") Pure High-Density Unhinged Meme Vault (0 deps, UMD/IIFE)
// Strictly clean (0 NSFW / 0 fetish / 0 slurs), 100% high-energy 6657 x BangDream comedy & gravity chaos!
(function (root) {
  'use strict';

  const PACK = {
    pairDialoguesMygo: {
      'soyo+sakiko': [
        [
          { who: 'sakiko', pose: 'idle', text: '庆功宴炸鸡搜了？对不起，搜油我们不要的 desuwa。', holdMs: 2250 },
          { who: 'soyo', pose: 'dangle', text: '那店家免费赔你们几份沙拉总行了吧？', holdMs: 2100 },
          { who: 'sakiko', pose: 'special', text: '素食我们也不要的！忘掉一切吧 desuwa！', holdMs: 2200, rain: true },
          { who: 'soyo', pose: 'special', text: '……丰川祥子，你今天是故意找扯头发的吧？！', holdMs: 2200, darkPulse: true, shiver: true, pullHair: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '小祥😭▜▜▙小祥😭▜▜▙你只有 Ave Mujica 了对吧！', holdMs: 2300, darkPulse: true, shiver: true, rain: true },
          { who: 'sakiko', pose: 'special', text: '我只剩 Ave Mujica 了！（带着无限悲哀坐上爷爷迈巴赫）', holdMs: 2400 },
          { who: 'soyo', pose: 'dangle', text: '等等！管家别把蹭迈巴赫的前队友赶出去啊！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '我发誓不再为女人流泪，直到你们侵犯春日影著作权！', holdMs: 2350, rain: true },
          { who: 'soyo', pose: 'idle', text: '呵呵，那你请全武道馆看自己被开盒怎么说？', holdMs: 2250, darkPulse: true },
          { who: 'sakiko', pose: 'dangle', text: '（憋红了脸）你、你才是最需要练习的 desuwa！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '小祥！求你了！我跪下都行，别再当网络喷子了！', holdMs: 2300, darkPulse: true, pullHair: true },
          { who: 'sakiko', pose: 'work', text: '脸戴面具手握键盘，语音对线客服小祥出击 desuwa！', holdMs: 2350, cameo: 'headset', cameoAction: 'pop' },
          { who: 'soyo', pose: 'dangle', text: '……把你那破客服耳机给我摘下来！！', holdMs: 2150, cameo: 'headset', cameoAction: 'fling' },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '平生不修善果，只爱绝情避躲；忽地组起战舰，转眼无能散伙！', holdMs: 2500, rain: true },
          { who: 'soyo', pose: 'special', text: '……丰川祥子你居然还念出鲁智深定场诗了？！', holdMs: 2250, darkPulse: true },
        ],
      ],

      'anon+soyo': [
        [
          { who: 'anon', pose: 'idle', text: '千早爱音：0.o（偷偷观察素姐今天有没有黑化）', holdMs: 2150 },
          { who: 'soyo', pose: 'idle', text: '我知道你菜，但偷摸零是米饭，单点不送才留你的。', holdMs: 2350, darkPulse: true },
          { who: 'anon', pose: 'dangle', text: '救命！合着我只是强起局凑数买的法玛斯吗？！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '《素世重组 C 团，祥子和睦都要来》——真的吗？', holdMs: 2250 },
          { who: 'soyo', pose: 'special', text: '祥子留了。睦也不来。……等等，千早爱音是谁啊？', holdMs: 2350, darkPulse: true },
          { who: 'anon', pose: 'special', text: '喂！怎么又说部分队员缺乏 CRYCHIC 元素啦！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '长崎素世并不在长崎，千早爱音练琴也没多热爱音乐。', holdMs: 2350, darkPulse: true },
          { who: 'anon', pose: 'dangle', text: '千早爱音怎么你们了！不就留学跑路爱蹭乐队嘛！', holdMs: 2300, shiver: true },
          { who: 'soyo', pose: 'special', text: '我向世界赠下这份礼物——把爱音从阳台丢出去♪', holdMs: 2300, darkPulse: true, pullHair: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '素世，你名气这么大，评价一下爱音的吉他呗～', holdMs: 2200 },
          { who: 'soyo', pose: 'idle', text: '你名气大于实力；虽然你没名气，但那也大于实力哦♪', holdMs: 2450, darkPulse: true },
          { who: 'anon', pose: 'dangle', text: '长崎素世你嘴怎么比立希还毒啊！！', holdMs: 2150, shiver: true },
        ],
      ],

      'anon+taki': [
        [
          { who: 'anon', pose: 'happy', text: '立希生命里四个女人刚好组成风花雪月四个字！', holdMs: 2250 },
          { who: 'taki', pose: 'idle', text: '灯是风，素世是雪，乐奈让我每个月没钱花……', holdMs: 2250 },
          { who: 'anon', pose: 'happy', text: '嘿嘿那我呢？我肯定是皎洁的明月对吧♪', holdMs: 2150 },
          { who: 'taki', pose: 'special', text: '千早爱音是四个字。给我滚去练和弦！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'anon', pose: 'idle', text: '立希，问你哦，MyGO 里谁最需要练习呀？', holdMs: 2100 },
          { who: 'taki', pose: 'special', text: '哈？！闭嘴，不许带灯的节奏！！', holdMs: 2100, shiver: true },
          { who: 'anon', pose: 'dangle', text: '可我说最需要练习的其实是我自己千早爱音啊……', holdMs: 2250 },
          { who: 'taki', pose: 'special', text: '哈？！你竟敢无视灯？！过来挨打！', holdMs: 2150, pullHair: true },
        ],
        [
          { who: 'taki', pose: 'special', text: '16 岁从伦敦逃回来，人们说你当主唱只是时间问题？', holdMs: 2350 },
          { who: 'anon', pose: 'dangle', text: '别念啦！再念爱音就要当场买机票逃回伦敦啦！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'taki', pose: 'special', text: '你就像强起局的法玛斯，平时没人用只能凑数！', holdMs: 2300 },
          { who: 'anon', pose: 'dangle', text: '胡说！我可是尊贵的世萌冠军千早爱音诶！！', holdMs: 2250, shiver: true, pullHair: true },
        ],
      ],

      'tomori+sakiko': [
        [
          { who: 'sakiko', pose: 'happy', text: '✋停一下 desuwa，全世界坠可爱的宝宝丰川祥子粗现☆', holdMs: 2350 },
          { who: 'tomori', pose: 'happy', text: '高松灯来了🐧🐧🐧……小祥，石头是生物吗？', holdMs: 2250, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'dangle', text: '别往大小姐兜里塞石头了！快收回去 desuwa！', holdMs: 2200, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '放学我兼职客服都没去就来看 live，你能唱出声吗？', holdMs: 2350, cameo: 'headset', cameoAction: 'pop' },
          { who: 'tomori', pose: 'special', text: '呜……没有春日影没有诗超绊，什么也没有😡！', holdMs: 2250, shiver: true },
          { who: 'sakiko', pose: 'dangle', text: '停下！唱碧天伴走才是默认，春日影是非常规！！', holdMs: 2300, rain: true },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '小祥，考卷上怎么写着：姓名丰川祥子，考号 6657？', holdMs: 2350 },
          { who: 'sakiko', pose: 'dangle', text: '咳！明天考试千万别想烂梗……快忘掉 desuwa！', holdMs: 2250, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '小祥……大家说退出乐队就是解散乐队，是真的吗？', holdMs: 2350 },
          { who: 'sakiko', pose: 'special', text: '好一个大串子高松灯！你当着爱音面还敢问我组队！', holdMs: 2350, rain: true },
        ],
      ],

      'sakiko+mutsumi': [
        [
          { who: 'sakiko', pose: 'special', text: '（圆头祥子）（飞机耳）（哈气）睦头你倒是说话啊！', holdMs: 2350, shiver: true },
          { who: 'mutsumi', pose: 'idle', text: '……月之森人格分裂真多。前脚不是我的错，后脚全怪我。', holdMs: 2400, darkPulse: true },
          { who: 'sakiko', pose: 'special', text: '（双爪猛拍地威吓）宫键手，准备放键🎹🎹🎹！', holdMs: 2300 },
        ],
        [
          { who: 'sakiko', pose: 'work', text: 'Mortis！别偷懒，今晚武道馆银河战舰靠你了！', holdMs: 2250 },
          { who: 'mutsumi', pose: 'special', text: '……小睦求你赶紧上号吧，这号真不是人能玩的。', holdMs: 2350, darkPulse: true, shiver: true },
          { who: 'sakiko', pose: 'dangle', text: '休想下号！先把这堆神人局扛过去 desuwa！', holdMs: 2200 },
        ],
        [
          { who: 'mutsumi', pose: 'idle', text: '……给我这个失语症绿发黄瞳种黄瓜美少女看笑了。', holdMs: 2350, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'special', text: '小睦你可是三个愿望一次满足的奇趣蛋，别摆烂！', holdMs: 2300 },
        ],
        [
          { who: 'mutsumi', pose: 'idle', text: '……整个 Mujica 就我完全不说话，你完全没钱，最纯粹。', holdMs: 2400 },
          { who: 'sakiko', pose: 'dangle', text: '放肆！！那叫战略性拼好饭 desuwa！！', holdMs: 2200, shiver: true },
        ],
      ],

      'soyo+mutsumi': [
        [
          { who: 'mutsumi', pose: 'happy', text: '……爽世。新鲜的大黄瓜，给你。', holdMs: 2050, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'soyo', pose: 'special', text: '呵呵，这么大的黄瓜塞进榨汁机一定很解压呢♪', holdMs: 2300, darkPulse: true, cameo: 'cucumber', cameoAction: 'fling' },
          { who: 'mutsumi', pose: 'special', text: '……素世不要！我的小绿植……', holdMs: 2100, shiver: true },
        ],
        [
          { who: 'soyo', pose: 'special', text: '出场 11 集私会我 5 次传话 3 次，你到底帮谁？', holdMs: 2300, darkPulse: true },
          { who: 'mutsumi', pose: 'idle', text: '……但我 1 次也没觉得乐队有意思过。', holdMs: 2150 },
          { who: 'soyo', pose: 'special', text: '……若叶睦你把黄瓜收回去，今天咱俩必须扯一架！', holdMs: 2250, pullHair: true },
        ],
      ],

      'raana+soyo': [
        [
          { who: 'raana', pose: 'special', text: '……世界！一分为二！（顺手把演出服剪了）', holdMs: 2250 },
          { who: 'soyo', pose: 'dangle', text: '呀——！！要乐奈！那是我的演出服啊！！', holdMs: 2200, darkPulse: true, shiver: true },
          { who: 'raana', pose: 'happy', text: '……键猫毫发无伤。有抹茶芭菲吗？', holdMs: 2100, cameo: 'parfait', cameoAction: 'pop' },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '月之森真的有标志吗，我怎么没看见过？', holdMs: 2200, darkPulse: true },
          { who: 'raana', pose: 'idle', text: '……因为你没剪刀，乐奈没甲，祥子没闪光。', holdMs: 2250 },
        ],
      ],

      'raana+tomori': [
        [
          { who: 'raana', pose: 'work', text: '……前期默认碧天伴走，中期猫猫吉他前奏。', holdMs: 2250 },
          { who: 'tomori', pose: 'idle', text: '诶？那、那决胜局呢，乐奈酱……？', holdMs: 2050 },
          { who: 'raana', pose: 'happy', text: '……爆弹春日影。小祥保枪逃跑。', holdMs: 2150 },
        ],
      ],

      'tomori+anon': [
        [
          { who: 'anon', pose: 'dangle', text: '灯！地上电磁炉煮的鸡蛋，你怎么当石头捡走了？！', holdMs: 2350 },
          { who: 'tomori', pose: 'happy', text: '诶……圆圆暖暖的，很像石头糖呀……', holdMs: 2150, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'anon', pose: 'happy', text: '别动别动，让我先和鸡蛋合拍张自拍发动态♪', holdMs: 2200 },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '爱音酱……石头是生物吗？CRYCHIC 是亡灵吗？', holdMs: 2300 },
          { who: 'anon', pose: 'happy', text: '问得好！那我也问一句——和弦到底是什么呀？', holdMs: 2250 },
          { who: 'tomori', pose: 'dangle', text: '呜哇……立希酱好像提着鼓棒冲过来了……！', holdMs: 2200, shiver: true },
        ],
      ],

      'tomori+soyo': [
        [
          { who: 'soyo', pose: 'idle', text: '灯！她能做到吗？噢！她搞砸了！——快唱出声啊！', holdMs: 2350, darkPulse: true },
          { who: 'tomori', pose: 'special', text: '呜哇！没有春日影没有诗超绊，我要变成企鹅跳河了！', holdMs: 2350, shiver: true, cameo: 'penguin', cameoAction: 'pop' },
        ],
        [
          { who: 'tomori', pose: 'special', text: '小爽别跑！说好一辈子组乐队的，拉住你了！', holdMs: 2250, pullHair: true },
          { who: 'soyo', pose: 'dangle', text: '高松灯你松手！你这直球比我黑化还发癫啊！', holdMs: 2250, darkPulse: true, shiver: true },
        ],
      ],

      'tomori+taki': [
        [
          { who: 'taki', pose: 'special', text: '已知友希那 20 岁 21 冠，按规律灯居然负 12 岁？！', holdMs: 2350 },
          { who: 'tomori', pose: 'dangle', text: '诶？！我、我还没出生就被抓来组一辈子乐队了吗……', holdMs: 2300, shiver: true },
          { who: 'taki', pose: 'special', text: '哈？！谁算的破公式！灯你永远是对的！', holdMs: 2200 },
        ],
      ],

      'taki+sakiko': [
        [
          { who: 'taki', pose: 'special', text: '四次破防三次开盒两次堵校门一次退团零存款，就这？', holdMs: 2400 },
          { who: 'sakiko', pose: 'special', text: '胡说！我还有拼好饭和爷爷的迈巴赫 desuwa！', holdMs: 2300, shiver: true },
          { who: 'taki', pose: 'special', text: '哈？！那你当初凭什么甩灯脸色拆团跑路！！', holdMs: 2250, pullHair: true },
        ],
        [
          { who: 'taki', pose: 'idle', text: '总监自己退团找人组银河战舰，不就是你丰川祥子吗？', holdMs: 2350 },
          { who: 'sakiko', pose: 'special', text: '我是把天赋带到了 Ave Mujica！贵安 desuwa！', holdMs: 2250, rain: true },
        ],
        [
          { who: 'sakiko', pose: 'idle', text: '椎名立希有多冷血？连千早爱音叫我名字都比你多两次！', holdMs: 2400 },
          { who: 'taki', pose: 'special', text: '哈？！谁稀罕叫你名字，我眼里只有灯好吗！', holdMs: 2250, shiver: true },
        ],
      ],

      'tomori+mutsumi': [
        [
          { who: 'tomori', pose: 'special', text: '呜哇……在路边翻东西差点被人打得爆一地石头……', holdMs: 2300, shiver: true, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'mutsumi', pose: 'idle', text: '……别怕灯。我也是木柜子，爆出来全是小黄瓜。', holdMs: 2300, cameo: 'cucumber', cameoAction: 'pop' },
        ],
      ],

      'anon+sakiko': [
        [
          { who: 'anon', pose: 'special', text: '凭啥我多笑笑说我糖，祥子玩饮料机你们说她可爱？！', holdMs: 2350, shiver: true },
          { who: 'sakiko', pose: 'happy', text: '因为全世界坠可爱的宝宝丰川祥子营销无敌 desuwa☆', holdMs: 2350 },
          { who: 'anon', pose: 'dangle', text: '可恶！真正懂木柜子的明明知道爱音最可爱啦！', holdMs: 2300 },
        ],
        [
          { who: 'anon', pose: 'happy', text: '大祥老师，教教爱音怎么霸气骂人呗～', holdMs: 2150 },
          { who: 'sakiko', pose: 'dangle', text: '（捏紧拳头憋红了脸）你、你才是最需要练习的！', holdMs: 2300, shiver: true },
          { who: 'anon', pose: 'happy', text: '噗哈哈哈这也太有礼貌了吧大小姐！！', holdMs: 2150 },
        ],
        [
          { who: 'anon', pose: 'happy', text: '祥子！大家天天刷你，结果你在百科《其他角色》里诶！', holdMs: 2400 },
          { who: 'sakiko', pose: 'special', text: '（圆头祥子飞机耳哈气）胡说！我可是超大杯主角 desuwa！', holdMs: 2350, shiver: true, pullHair: true },
        ],
      ],

      'taki+soyo': [
        [
          { who: 'taki', pose: 'special', text: '小寡妇不讨喜，半夜手机 emoji，CRYCHIC 当家里？', holdMs: 2350 },
          { who: 'soyo', pose: 'special', text: '呵呵，总比某人被野猫讹芭菲到每个月没钱花强哦♪', holdMs: 2350, darkPulse: true, pullHair: true },
        ],
      ],

      'raana+taki': [
        [
          { who: 'raana', pose: 'happy', text: '……把鸡蛋交给立希。请客吃抹茶芭菲。', holdMs: 2150, cameo: 'parfait', cameoAction: 'pop' },
          { who: 'taki', pose: 'special', text: '哈？！风花雪月里我被你搞到每月没钱花还敢讹我？！', holdMs: 2350, shiver: true },
        ],
      ],

      'raana+anon': [
        [
          { who: 'anon', pose: 'happy', text: '乐奈！我们五个是唐笑糖、哭包柑、装酷鼓、乱逛猫！', holdMs: 2350 },
          { who: 'raana', pose: 'idle', text: '……你是强起局法玛斯。我是键猫，毫发无伤。', holdMs: 2250 },
        ],
      ],

      'raana+sakiko': [
        [
          { who: 'sakiko', pose: 'special', text: '（圆头祥子哈气）就是你这只键猫弹春日影把我弹成路边！', holdMs: 2400, shiver: true },
          { who: 'raana', pose: 'idle', text: '……键猫毫发无伤。小祥保枪逃跑，有趣。', holdMs: 2200 },
        ],
      ],

      'raana+mutsumi': [
        [
          { who: 'raana', pose: 'idle', text: '……火烧起来了。键猫毫发无伤，木头被烧穿了。', holdMs: 2300 },
          { who: 'mutsumi', pose: 'special', text: '……别说了。Mortis 已经连夜买站票跑路了。', holdMs: 2250, darkPulse: true },
        ],
      ],

      'taki+mutsumi': [
        [
          { who: 'taki', pose: 'idle', text: '喂木头人，听说你一天不说一句话，看烂梗能骂一小时？', holdMs: 2400 },
          { who: 'mutsumi', pose: 'idle', text: '……没有。我只是在等小睦赶紧上号接管这堆神人。', holdMs: 2350 },
        ],
      ],

      'anon+mutsumi': [
        [
          { who: 'anon', pose: 'happy', text: '睦！你是三个愿望一次满足的奇趣蛋，快变个魔术！', holdMs: 2350 },
          { who: 'mutsumi', pose: 'idle', text: '……变完了。我只有吉他了，和一兜退货黄瓜。', holdMs: 2250, cameo: 'cucumber', cameoAction: 'pop' },
        ],
      ],
    },

    // CRYCHIC White-Dress Era: 100% Ironic Boomerang / Hell-Blessing / 6657 Absurdity (ZERO bland warm filler!)
    pairDialoguesCrychic: {
      'soyo+sakiko': [
        [
          { who: 'sakiko', pose: 'happy', text: '大家排练辛苦了！CRYCHIC 绝对不会散伙的 desuwa♪', holdMs: 2250, petals: true },
          { who: 'soyo', pose: 'happy', text: '嗯！如果哪天散了，我就给你下跪喊小祥😭▜▜▙哦♪', holdMs: 2350, darkPulse: true },
          { who: 'sakiko', pose: 'dangle', text: '诶？脑子里怎么突然闪过接雷火客服电话的幻觉……', holdMs: 2300, shiver: true, cameo: 'headset', cameoAction: 'pop' },
        ],
        [
          { who: 'sakiko', pose: 'happy', text: '新年祝大家：我事业有成，爽世万事如意，灯身体强健♪', holdMs: 2400, petals: true },
          { who: 'soyo', pose: 'dangle', text: '……为什么这句祝福听起来像大型回旋镖毒奶现场？！', holdMs: 2350, darkPulse: true },
        ],
      ],
      'tomori+sakiko': [
        [
          { who: 'sakiko', pose: 'happy', text: '考考你们：谁能用一件东西填满排练室？睦泼了面粉！', holdMs: 2350, petals: true },
          { who: 'tomori', pose: 'happy', text: '爽世打开了液化气罐……那我也端着蜡烛进来啦♪', holdMs: 2350, cameo: 'pebble', cameoAction: 'pop' },
          { who: 'sakiko', pose: 'dangle', text: '停下！！立希快按住高松灯手里的蜡烛 desuwa！！', holdMs: 2300, shiver: true },
        ],
        [
          { who: 'tomori', pose: 'happy', text: '小祥，只要不退团，以后谁弹《春日影》我都会超开心♪', holdMs: 2350, petals: true },
          { who: 'sakiko', pose: 'dangle', text: '哈哈怎么可能有人因为听春日影破防跑路呢 desuwa！', holdMs: 2350, darkPulse: true },
        ],
      ],
      'soyo+mutsumi': [
        [
          { who: 'mutsumi', pose: 'happy', text: '……爽世，第一批黄瓜熟了。我一定天天觉得乐队超开心。', holdMs: 2400, petals: true, cameo: 'cucumber', cameoAction: 'pop' },
          { who: 'soyo', pose: 'happy', text: '谢谢睦酱♪我这辈子绝不可能把黄瓜塞进榨汁机哦！', holdMs: 2350, darkPulse: true },
        ],
      ],
      'tomori+soyo': [
        [
          { who: 'soyo', pose: 'happy', text: '灯，以后我绝对不会露出黑化眼神，更不会踢队友哦♪', holdMs: 2350, petals: true },
          { who: 'tomori', pose: 'happy', text: '太好啦！我也会永远当一个不爆石头的乖企鹅🐧！', holdMs: 2250, cameo: 'penguin', cameoAction: 'pop' },
        ],
      ],
      'sakiko+mutsumi': [
        [
          { who: 'sakiko', pose: 'happy', text: '小睦放心，我绝不会像圆头猫一样对你哈气压力你的♪', holdMs: 2350, petals: true },
          { who: 'mutsumi', pose: 'idle', text: '……那太好了。Mortis 今天也可以安心休假了。', holdMs: 2250, darkPulse: true },
        ],
      ],
      'taki+sakiko': [
        [
          { who: 'taki', pose: 'happy', text: '总监放心，咱们五个人绝不会变成 FaZe 那种拆队惨案！', holdMs: 2350, petals: true },
          { who: 'sakiko', pose: 'happy', text: '当然！我怎么可能自己退团跑去拉人建银河战舰呢 desuwa！', holdMs: 2400, darkPulse: true },
        ],
      ],
      'tomori+taki': [
        [
          { who: 'taki', pose: 'happy', text: '灯放心，以后乐队里肯定不会进来什么“四个字”摸鱼怪！', holdMs: 2400, petals: true },
          { who: 'tomori', pose: 'idle', text: '诶……好像有个从伦敦飞回来的粉毛正在打喷嚏……', holdMs: 2300 },
        ],
      ],
      'taki+soyo': [
        [
          { who: 'soyo', pose: 'happy', text: '立希，咱们 CRYCHIC 肯定一辈子甜甜蜜蜜绝不互撕哦♪', holdMs: 2350, petals: true },
          { who: 'taki', pose: 'special', text: '……总觉得你笑得有点太像未来要扯头发的前兆了。', holdMs: 2300, darkPulse: true },
        ],
      ],
      'tomori+mutsumi': [
        [
          { who: 'mutsumi', pose: 'happy', text: '……灯，以后的我们一定不会变成亡灵，也不会发疯。', holdMs: 2350, petals: true },
          { who: 'tomori', pose: 'happy', text: '嗯！我会把石头和黄瓜都供在排练室里的！', holdMs: 2200, cameo: 'pebble', cameoAction: 'pop' },
        ],
      ],
      'taki+mutsumi': [
        [
          { who: 'taki', pose: 'happy', text: '睦，你这么稳，以后肯定不会一集切三个人格吧？', holdMs: 2300, petals: true },
          { who: 'mutsumi', pose: 'idle', text: '……希望吧。三个愿望一次满足的奇趣蛋太累了。', holdMs: 2300, darkPulse: true },
        ],
      ],
    },

    passByMygo: {
      'soyo+sakiko': [
        { a: '小祥😭▜▜▙', b: '搜油我们不要的 desuwa！' },
        { a: '素食你也不要吗？', b: '（圆头祥子飞机耳哈气）' },
        { a: '你的迈巴赫借我蹭蹭！', b: '管家把前队友赶出去 desuwa！' },
      ],
      'anon+taki': [
        { a: '千早爱音：0.o', b: '千早爱音是四个字，少摸鱼！' },
        { a: '我是世萌冠军诶！', b: '强起局法玛斯滚去爬格子！' },
      ],
      'anon+soyo': [
        { a: '偷看素姐情绪 0.o', b: '单点偷摸零不送你哦♪' },
        { a: '我可是名气大于实力！', b: '你没名气但也大于实力哦♪' },
      ],
      'sakiko+mutsumi': [
        { a: '（圆头祥子哈气）', b: '……小睦快上号救救 Mortis。' },
        { a: '宫键手准备放键🎹！', b: '……这号真不是人能玩的。' },
      ],
      'raana+soyo': [
        { a: '……世界，一分为二。', b: '离我的演出服远点啊野猫！' },
      ],
      'tomori+sakiko': [
        { a: '高松灯来了🐧🐧', b: '✋停一下 desuwa！' },
        { a: '退出乐队就是解散吗？', b: '好一个大串子高松灯！' },
      ],
      'tomori+anon': [
        { a: '石头是生物吗？', b: '和弦是什么呀？' },
      ],
      'taki+sakiko': [
        { a: '零存款大小姐站住！', b: '战略性拼好饭 desuwa！' },
      ],
    },

    passByCrychic: {
      'soyo+sakiko': [
        { a: '咱们绝不散伙哦♪', b: '（突然幻听客服铃声 desuwa）' },
      ],
      'tomori+sakiko': [
        { a: '我端着蜡烛进来啦♪', b: '停下！屋里全是面粉和燃气！' },
      ],
      'soyo+mutsumi': [
        { a: '最喜欢睦的黄瓜啦♪', b: '……希望别塞榨汁机里。' },
      ],
    },

    extraQuotes: {
      tomori: {
        idleMutter: [
          { text: '高松灯来了🐧🐧🐧……咦，爆了一地石头。', cameo: 'pebble', cameoAction: 'pop' },
          '石头是生物吗？……电磁炉煮的鸡蛋怎么这么像石头糖。',
          '没有春日影😭没有壱雫空😡没有诗超绊😭什么也没有！',
          '有人说我在路边翻东西会被打爆一地石头……好可怕。',
          '前期默认碧天伴走，爆弹唱春日影……咦，那是什么战术？',
          '按主唱夺冠规律算，高松灯居然负 12 岁……？',
          { text: '我觉得退出乐队就是解散乐队。（真诚大串子）', darkPulse: true },
        ],
        poke1: [
          '高松灯来了🐧！别戳了，再戳就要爆一地石头啦！',
          '呜哇！你是要把我的创可贴拿去河边打水漂吗？！',
        ],
        poke2: [
          '诶……我是石头糖吗？别把电磁炉鸡蛋塞我兜里！',
          '没有春日影😭没有诗超绊😭什么也没有😡！',
        ],
        poke3: [
          '再戳我就像企鹅一样扑进河里冒两个泡消失给你看！',
          '呜哇……她能做到吗？噢！她搞砸了！',
        ],
        copy: [
          '复制好啦！千万别像交论文一样粘成丰川祥子烂梗哦！',
        ],
        error: [
          '呜哇报错了！是谁抢先唱了非常规春日影把代码炸了？！',
        ],
      },
      anon: {
        idleMutter: [
          '千早爱音：0.o（偷看素姐和用户今天有没有红温）',
          '凭啥说我像强起局法玛斯啊！爱音明明是世萌冠军！',
          '风花雪月里我居然占了「千早爱音是四个字」？！',
          '和弦是什么？管他呢，先和电磁炉鸡蛋合拍自拍♪',
          '《素世重组C团》祥子留了睦也不来，卧槽千早爱音是谁啊！',
          '名气大于实力？虽然没名气但那也大于实力——太毒了吧！',
          '凭啥我多笑笑说我糖，祥子玩饮料机你们说她可爱？！',
        ],
        poke1: [
          '千早爱音：0.o（偷看你是不是又在偷偷写 Bug）',
          '干嘛戳我！真正懂木柜子的都知道最可爱的是爱音♪',
        ],
        poke2: [
          '千早爱音怎么你们了！不就留学逃回老家爱蹭乐队嘛！',
          '16 岁从伦敦归来，当上吉他主唱只是时间问题（大雾）！',
        ],
        poke3: [
          '再戳我就宣布部分代码缺乏 CRYCHIC 元素直接跑路伦敦！',
        ],
        copy: [
          '复制完毕！别手滑把 6657 烂梗贴进 git commit 里哦♪',
        ],
        error: [
          '完了完了！部分代码缺乏 CRYCHIC 元素，直接报错红温啦！',
        ],
      },
      raana: {
        idleMutter: [
          '……前期默认碧天伴走，中期猫猫前奏，爆弹春日影。',
          '……世界！一分为二！（盯着你的代码和演出服）',
          '……四处着火，键猫毫发无伤，木头被烧穿了。',
          '……用不来手机。不是猫笨，是系统太难用。',
          '……把鸡蛋交给立希，讹她请客吃抹茶芭菲。',
          '……乐奈没甲，素世没剪刀，爱音没雷，祥子没闪光。',
        ],
        poke1: [
          '……键猫。没甲，但有吉他。交出抹茶芭菲。',
          '……世界！一分为二！（差点把你光标剪了）',
        ],
        poke2: [
          '……再戳就直接弹春日影，让小祥保枪逃跑。',
        ],
        poke3: [
          '……无聊。我要跳去隔壁对话蹭吃了。',
        ],
        error: [
          '……兵败如山倒。该猫猫吉他前奏强行救场了。',
        ],
      },
      soyo: {
        idleMutter: [
          { text: '小祥😭▜▜▙小祥😭▜▜▙……别盯着我看！', darkPulse: true },
          '长崎素世并不在长崎，但确实准备把黄瓜塞榨汁机哦♪',
          { text: '……部分队员（和这段代码）缺乏 CRYCHIC 元素呢。', darkPulse: true },
          '素世也知道爱音菜，但偷摸零是米饭单点不送呀。',
          '男人一生只哭三次：CRYCHIC、MyGO、Mujica 解散。',
          '月之森真的有标志吗？周围人都说有，我怎么没看见？',
          { text: '“我向世界赠下这份礼物”——把谁从 45 楼阳台丢下去呢♪', darkPulse: true },
        ],
        poke1: [
          '长崎素世怎么你们了？不就想宫队友拆队重组 C 团嘛♪',
          '呵呵，再戳就把你连同大黄瓜一起塞进榨汁机哦？',
        ],
        poke2: [
          '小祥😭▜▜▙……咳！失礼了，刚刚只是复健一下跪姿。',
        ],
        poke3: [
          '她能做到吗？噢！她搞砸了！——你也是哦♪',
        ],
        copy: [
          '复制好了呢♪确认过没错粘成「小祥😭▜▜▙」再提交哦。',
        ],
        error: [
          '……怎么又报错了？一看就是缺乏 CRYCHIC 元素！',
        ],
      },
      taki: {
        idleMutter: [
          '风花雪月：灯是风，素世是雪，乐奈让我没钱花，爱音是四个字。',
          '哈？！问谁最需要练习别带灯节奏，说爱音就是无视灯！',
          '早上给灯消息未回，中午压力爱音，下午被野猫讹芭菲……',
          '说我冷血？连千早爱音叫祥子名字都比我多两次又怎样！',
          '小寡妇不讨喜，半夜手机 emoji，CRYCHIC 当家里！',
          '这帮问题儿童怎么一个比一个发癫啊，血压拉满了！',
        ],
        poke1: [
          '哈？！千早爱音是四个字，你别跟着过来添乱！',
          '再问谁最需要练习我就连你和爱音一块抽！',
        ],
        poke2: [
          '啧，点子烂到爆就给我老老实实推翻重写！',
        ],
        poke3: [
          '哈？！我单推灯一辈子，信不信双踩给你键盘踩碎！',
        ],
        error: [
          '哈？！又炸了？谁写的破代码，最需要练习的是你吧！',
        ],
      },
      sakiko: {
        idleMutter: [
          '✋停一下 desuwa，全世界坠可爱的宝宝丰川祥子粗现☆',
          '（圆头祥子）（飞机耳）（哈气）别挡路 desuwa！',
          '真 desuwa 了我刚 desuwa 到一条 desuwa 突然不想 desuwa 了 desuwa！',
          '我只剩 Ave Mujica 了！（转身坐上爷爷的迈巴赫普尔曼）',
          '四次破防三次开盒两次堵校门零存款，但我是史一乐队 desuwa！',
          '宫键手，准备放键🎹🎹🎹！宫键手，准备放键🎹🎹🎹！',
          '雷火客服小祥提醒您：大家勿躁，这是母机卡了导致的 desuwa！',
          '平生不修善果只爱绝情避躲，忽地组起战舰转眼无能散伙 desuwa！',
        ],
        poke1: [
          '✋停一下 desuwa！全世界坠可爱的宝宝丰川祥子粗现☆',
          '你、你才是最需要练习的 desuwa！（捏紧拳头憋红了脸）',
        ],
        poke2: [
          '搜油我们不要的，素食我们也不要的 desuwa！',
          '我的锅吗？呵呵，我终结乐团咯 desuwa！',
        ],
        poke3: [
          '脸上戴面具手里握键盘，语音对线大小姐来咯 desuwa！',
          '什么叫百科在《其他角色》里？！本大小姐可是超大杯主角！',
        ],
        copy: [
          '复制完毕 desuwa！别交错论文让导师问丰川祥子是谁！',
        ],
        error: [
          '唔，兵败如山倒 desuwa！这是母机卡了，立刻打回马枪！',
        ],
        send: [
          'AMD 什么意思？A，M 有人类了 desuwa！全军出击！',
        ],
      },
      mutsumi: {
        idleMutter: [
          { text: '……给我这个失语症绿发黄瞳种黄瓜美少女看笑了。', cameo: 'cucumber', cameoAction: 'pop' },
          { text: '……Mortis：小睦快上号吧，这号真不是人能玩的。', darkPulse: true },
          '……出场 11 集传话 3 次，1 次也没觉得乐队有意思过。',
          '……小睦是三个愿望一次满足的奇趣蛋。黄瓜，要吗？',
          '……CRYCHIC 是亡灵吗？……我只有吉他了。',
          '……立意有点浅，不如母鸡卡深刻。',
        ],
        poke1: [
          '……小睦求你快上号，把我从这堆神人 Bug 里救出来。',
          '……完全不说话的睦，和完全没钱的祥子，都很纯粹。',
        ],
        poke2: [
          '……其实，我觉得你这段代码立意有点浅，不如母鸡卡深刻。',
        ],
        poke3: [
          '……再戳我就切 Mortis 上号把这摊子全炸了。',
        ],
        error: [
          '……这代码号真不是人能玩的。求求小睦赶紧上号修吧。',
        ],
      },
    },

    uturnExtra: {
      tomori: ['高松灯来了🐧……啊差点爆一地石头，撤退！', '抱紧电磁炉鸡蛋火速调头！'],
      anon: ['千早爱音：0.o（偷看素姐黑化后丝滑撤退）', '强起局法玛斯战略保枪掉头啦♪'],
      raana: ['……前方无抹茶，键猫毫发无伤转弯。', '……非常规爆弹路线，换边走。'],
      soyo: ['小祥😭▜▜▙……咳，维持优雅先调头♪', '前方缺乏 CRYCHIC 元素，告辞。'],
      taki: ['前方四个字在摸鱼，血压高了，调头！', '哼，去看看灯有没有端蜡烛进燃气房！'],
      sakiko: ['（圆头祥子飞机耳哈气掉头 desuwa！）', '战略性保枪逃跑 desuwa！', '真 desuwa 了，先坐迈巴赫撤退！'],
      mutsumi: ['……Mortis 连夜下号了，小睦自己掉头。', '……抱紧退货黄瓜躲开神人局。'],
    },
  };

  root.__mygoDialoguesSb6657 = PACK;
  if (typeof window !== 'undefined' && window && window !== root) window.__mygoDialoguesSb6657 = PACK;
  if (typeof module === 'object' && module.exports) module.exports = PACK;
})(typeof globalThis !== 'undefined' ? globalThis : window);
