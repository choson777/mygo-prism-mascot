// MyGO!!!!! x CRYCHIC Interactive Chibi Mascot Rig Engine (v2: Gravity Aesthetic · Zero Overlap · Pair Dialogues · Rich Memes)
// Drop-in API compatible with Obsidian Prism's __agDualMascotRig (zero external deps, 0fps idle sleep)
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.__mygoMascotRig = api;
  root.__agDualMascotRig = api;
  if (typeof window !== 'undefined' && window && window !== root) {
    window.__mygoMascotRig = api;
    window.__agDualMascotRig = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function (G) {
  'use strict';

  const { max, min, round, abs, floor, random, sin, cos, PI, hypot } = Math;
  const clamp = (v, lo, hi) => max(lo, min(hi, v));
  const isFin = Number.isFinite;
  const nowMs = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());

  const STYLE_ID = 'mygo-prism-mascot-css';
  const CHAR_ORDER = ['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi'];
  const BAND_PRESETS = Object.freeze({
    mygo5: { label: 'MyGO!!!!! 5人', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki'] },
    crychic5: { label: 'CRYCHIC 白裙 5人', era: 'crychic', roster: ['tomori', 'soyo', 'taki', 'sakiko', 'mutsumi'] },
    all7: { label: '全 7 人大乱炖', era: 'mygo', roster: ['tomori', 'anon', 'raana', 'soyo', 'taki', 'sakiko', 'mutsumi'] },
  });

  // Base spacing for 80px reference canvas; locked to crisp 40px mini pixel scale (~31px tall, Retina 2x exact)!
  const CHAR_MIN_DIST = 62;
  const SIZE_PRESETS = Object.freeze({
    xs: { id: 'xs', px: 40, label: '迷你 40', shortLabel: '迷你' },
  });
  const DEFAULT_SIZE = 'xs';

  const CHAR_PROFILES = Object.freeze({
    tomori: {
      id: 'tomori',
      name: '高松灯',
      color: '#77BBDD',
      camp: 'claude',
      favoriteFeed: 'pebble',
      walkFacesLeft: false,
      quotes: {
        poke1: ['高松灯来了🐧！别戳了，再戳就要爆一地石头啦！', '呜哇！石头是生物吗？CRYCHIC 是亡灵吗？！'],
        poke2: ['没有春日影😭没有壱雫空😡没有诗超绊😭什么也没有！', '你是要把我的创可贴和石头拿去河边打水漂吗？！'],
        poke3: ['再戳我就像企鹅一样扑进河里冒两个泡消失给你看！', '呜哇……她能做到吗？噢！她搞砸了！'],
        poke4: ['我觉得退出乐队就是解散乐队！（真诚大串子直球）'],
        sulk: ['既然大家都要走，那我端着蜡烛进面粉液化气房啦！', '没有春日影什么也没有😡！我要变成潮虫滚走了！'],
        pet: ['……摸完头就不许退团，跟我组一辈子乐队哦！', '哇……比电磁炉煮的石头鸡蛋还要暖和！'],
        dangle: ['呜哇哇！口袋要倒空了，要爆一地石头和创可贴了！', '好高……像被仁菜抓着在舞台上转圈一样晕！'],
        tossAngry: ['太过分了！就算被摔扁也要念诗超绊把你绑一辈子！'],
        wake: ['唔……刚梦到按主唱夺冠规律算我只有负 12 岁……'],
        feedPebble: ['哇！圆滚滚的石头糖！快藏好别被路人打爆出来！'],
        feedParfait: ['抹茶芭菲……闻到香味键猫乐奈要来剪演出服了！'],
        feedCucumber: ['睦酱的小黄瓜！快藏好，素世正提着榨汁机过来呢！'],
        feedTea: ['热红茶……喝完就能大声唱非常规春日影了吧！'],
        feedHeadset: ['这是……雷火客服小祥语音对线用的耳机吗？！'],
        send: ['前期默认碧天伴走，决胜局爆弹诗超绊冲呀！', '把这坨代码变成呐喊唱出来，绝不保枪逃跑！'],
        complete: ['居然跑通了！这次没有搞砸，奖励一颗石头糖🐧！'],
        error: ['呜哇报错了！她能做到吗？噢！她搞砸了！！', '没有春日影😭没有通过😡什么也没有！不要解散啊！'],
        vialHigh: ['上下文快爆一地石头啦！快 /compact 塞进宝物盒！'],
        copy: ['复制好啦！千万别像交论文一样粘成丰川祥子烂梗！'],
        queuePunt: ['呜哇——？！什么队列框直接把我顶得爆一地石头！！', '被地板弹射起步了！！我的歌词本和企鹅——！！'],
        roofDrop: ['诶？！地板怎么像 CRYCHIC 一样突然没了？！', '呜哇——要像企鹅一样掉进河里冒泡泡了！！'],
        hardLand: ['呜……摔成石头糖了……创可贴全贴不上心口啦！', '好晕……眼里全是负 12 岁的星星……'],
        crossFlyOut: ['呜哇哇——高松灯来了🐧🐧空降隔壁对话！！'],
        crossLandIn: ['咳……高松灯空降成功🐧！这里有石头和一辈子吗？', '摔得好痛……谁把我当鸡蛋扔过来了？！'],
        witnessCrossLand: ['诶？！天上空降了一个木柜子，没爆一地石头吧？！'],
        showcase: ['♪（紧握立麦疯狂呐喊诗超绊，重力场直接拉满！）'],
      },
    },
    soyo: {
      id: 'soyo',
      name: '长崎爽世',
      color: '#EAB308',
      camp: 'gemini',
      favoriteFeed: 'tea',
      walkFacesLeft: false,
      quotes: {
        poke1: ['长崎素世怎么你们了？不就想宫队友拆队重组 C 团嘛♪', '呵呵，再戳就把你和睦的黄瓜一起塞榨汁机哦？'],
        poke2: ['小祥😭▜▜▙……咳！别看，我只是日常复健下跪姿势！', '我知道爱音菜，但偷摸零是米饭单点不送才留下的呀♪'],
        poke3: ['……你这个人，满脑子都只想着戳人呢。', '再戳一下，我就宣布你缺乏 CRYCHIC 元素哦♪'],
        poke4: ['“我向世界赠下这份礼物”——想被从 45 楼阳台丢下去吗？'],
        sulk: ['男人一生只哭三次：CRYCHIC、MyGO、Mujica 解散！', '小祥😭▜▜▙小祥😭▜▜▙为什么要演奏春日影！！'],
        pet: ['呵呵……手法还行，姑且先不把你踢出 C 团重组名单咯♪', '既然摸了我头，那就要替我把小祥从迈巴赫上拽下来哦♪'],
        dangle: ['呀？！放开长崎素世！谁准你拎着我像拎黄瓜一样！', '快放下来！不然连你一起塞进榨汁机打成汁哦！'],
        tossAngry: ['够了！！我向世界赠下这份礼物——今天必须扯你头发！'],
        wake: ['失礼了……刚梦到素世重组 C 团，结果祥子留了睦也不来。'],
        feedTea: ['呵呵，喝口红茶压压黑化值，顺便想想怎么踢掉爱音♪'],
        feedParfait: ['甜度不错♪比某只乱剪我演出服的野猫懂事多了。'],
        feedPebble: ['灯爆出来的石头？既然是偷摸零的，我就勉强收下咯♪'],
        feedCucumber: ['呵呵，这么大的黄瓜塞进榨汁机一定会出好多水呢！', '……若叶睦，我都说过了不需要黄瓜，拿走！！'],
        feedHeadset: ['客服小祥的耳机？！小祥😭▜▜▙你果然在接雷火客服吗！'],
        send: ['低音部稳住了哦♪但先说好，出锅了我可要露出坚毅眼神的。', '交给我吧，只要别突然弹非常规春日影就行♪'],
        complete: ['居然跑通了？看来这段代码还是有点 CRYCHIC 元素的嘛♪'],
        error: ['……她能做到吗？噢！她搞砸了！我就知道缺乏 C 团元素！', '为什么要写出这种 Bug？！好不容易才维持住的一切！'],
        vialHigh: ['上下文塞成这样，不 /compact 就要像 C 团一样散伙了哦♪'],
        copy: ['复制好了呢♪确认过没粘成「小祥😭▜▜▙」再发出去哦。'],
        queuePunt: ['呀？！哪来的队列框敢顶飞长崎素世？！', '太失礼了！裙子和黑化表情全被顶乱了啦！！'],
        roofDrop: ['等等！脚下怎么像祥子退团一样说塌就塌？！', '呀——！要从 45 楼阳台掉下去了！！'],
        hardLand: ['唔……这冲击力比被祥子甩门还痛！', '……给我记住，下次直接把你踢出乐队哦♪'],
        crossFlyOut: ['呀？！别把长崎素世当搜油炸鸡往隔壁扔啊！！'],
        crossLandIn: ['……小祥在隔壁吗？没有？那谁把我扔过来的！', '失礼了……居然像 45 楼空投礼物一样登场♪'],
        witnessCrossLand: ['哎呀，怎么空降个缺乏 CRYCHIC 元素的家伙过来？'],
        showcase: ['♪（黑脸狂弹四弦重低音贝斯，压迫感直接拉满！）'],
      },
    },
    sakiko: {
      id: 'sakiko',
      name: '丰川祥子',
      color: '#60A5FA',
      camp: 'gpt',
      favoriteFeed: 'tea',
      walkFacesLeft: false,
      quotes: {
        poke1: ['✋停一下 desuwa！全世界坠可爱的宝宝丰川祥子粗现☆', '（圆头祥子）（飞机耳）（哈气）别碰大小姐 desuwa！'],
        poke2: ['搜油我们不要的，素食我们也不要的 desuwa！', '真 desuwa 了，我刚想 desuwa 就被你戳得不想 desuwa 了！'],
        poke3: ['（捏紧拳头憋红了脸）你、你才是最需要练习的 desuwa！', '脸上戴面具手里握键盘，语音对线大小姐出击 desuwa！'],
        poke4: ['我的锅吗？呵呵，我终结乐团咯 desuwa！（破防跑路）'],
        sulk: ['我只剩 Ave Mujica 了！（带着无限悲哀坐上爷爷迈巴赫）', '平生不修善果只爱绝情避躲，转眼无能散伙 desuwa！'],
        pet: ['哼……看在你没点搜油炸鸡的份上，准许摸一下 desuwa。', '别把大小姐当圆头猫摸！哈气……咳，仅此一次 desuwa！'],
        dangle: ['放肆！管家快把拎起丰川大小姐的木柜子赶出去！', '别抓披肩晃！四次破防三次开盒的形象全毁了 desuwa！'],
        tossAngry: ['不可理喻！你满脑子都只想着甩人，这样的乐队解散吧！'],
        wake: ['咳……刚梦到百科把我从《其他角色》升成超大杯主角了 desuwa。'],
        feedTea: ['嗯，比拼好饭配的冰水强多了，算你懂事 desuwa。'],
        feedParfait: ['甜点不错……但我现在满脑子只有怎么把银河战舰焊死！'],
        feedPebble: ['高松灯路边爆出来的石头？快收好别划伤我感染矿石病！'],
        feedCucumber: ['睦的黄瓜？总比搜油炸鸡和素食沙拉好点 desuwa。'],
        feedHeadset: ['雷火客服小祥为您服务：大家勿躁，这是母机卡了导致的！'],
        send: ['宫键手，准备放键🎹🎹🎹！AMD，M 有人类了 desuwa！', '我们是史一乐队！比孤独摇滚更孤独，出击 desuwa！'],
        complete: ['完美收尾 desuwa！不愧是超大杯丰川祥子，正式开启王朝🏆！'],
        error: ['唔，兵败如山倒 desuwa！这是母机卡了，立刻打回马枪！'],
        vialHigh: ['上下文爆表了 desuwa！再不 /compact 就要零存款破防了！'],
        copy: ['复制好了 desuwa！别交错论文让导师问丰川祥子是谁！'],
        queuePunt: ['放肆！！谁允许队列框顶撞迈巴赫大小姐的 desuwa！！', '（圆头祥子应激弹射）什么东西把大小姐顶飞了！！'],
        roofDrop: ['休想——脚下怎么像 Ave Mujica 一样瞬间崩盘了？！', '哇啊！本大小姐要保枪逃跑了 desuwa！！'],
        hardLand: ['咳……请全武道馆看我摔跟头是吧！刚才统统忘掉！', '啧……这地板比客服椅还硬 desuwa！'],
        crossFlyOut: ['放肆！！别把超大杯干员丰川祥子当包裹乱扔 desuwa！！'],
        crossLandIn: ['✋停一下 desuwa！全世界坠可爱的宝宝空降占领本窗口☆', '哼……谁把我扔过来的？管家把他赶出迈巴赫 desuwa！'],
        witnessCrossLand: ['什么野蛮木柜子直接空降排练室？哈气 desuwa！'],
        showcase: ['♪（戴上面具狂敲黑白键盘，键盘侠对线攻速拉满 desuwa！）'],
      },
    },
    anon: {
      id: 'anon',
      name: '千早爱音',
      color: '#FF8899',
      camp: 'whale',
      favoriteFeed: 'parfait',
      walkFacesLeft: false,
      quotes: {
        poke1: ['千早爱音：0.o（偷看你和素姐今天有没有红温）', '凭啥说我像强起局法玛斯！爱音明明是世萌冠军诶！'],
        poke2: ['千早爱音怎么你们了！不就留学逃回老家爱蹭乐队嘛！', '凭啥我多笑笑说我糖，祥子玩饮料机你们说她可爱？！'],
        poke3: ['再戳我就问立希：风花雪月里凭啥「千早爱音是四个字」？！', '名气大于实力？虽然没名气但那也大于实力——太过分了！'],
        poke4: ['停下！再戳我当场宣布缺乏 CRYCHIC 元素买票逃回伦敦！！'],
        sulk: ['呜哇——《素世重组C团》祥子留了睦也不来，千早爱音是谁啊！', '全员重女加发癫，就我一个法玛斯正常人扛全队啊！！'],
        pet: ['诶嘿嘿～真正懂木柜子的果然知道最可爱的是爱音♪', '快夸快夸！16 岁从伦敦归来当上吉他主唱指日可待♪'],
        dangle: ['救命啊！素世是不是又要把我从 45 楼阳台丢下去啦！！', '快放开世萌冠军！手机和自拍角度全毁了啦！！'],
        tossAngry: ['太过分了！我要发动态控诉你们虐待强起局法玛斯！！'],
        wake: ['哈欠～刚梦到在伦敦被粉丝包围……才不是早早退学呢！'],
        feedPebble: ['灯路边爆出来的石头糖！先别动，让爱音合拍张自拍♪'],
        feedParfait: ['抹茶芭菲！先拍照发动态，再防着野猫过来抢♪'],
        feedCucumber: ['睦的大黄瓜？拿去给素世会被塞榨汁机吧，溜了溜了！'],
        feedTea: ['伦敦留学同款红茶！（虽然只待了一周但气势拉满♪）'],
        feedHeadset: ['雷火客服同款耳机！借我戴着拍一张「母机卡了」自拍♪'],
        send: ['和弦是什么？管他呢！看强起局法玛斯强行开火♪', 'Anon Tokyo 闪亮登场！这波绝对名气大于实力！'],
        complete: ['搞定收工！爱音酱爆种一次印象深刻，快点赞♪'],
        error: ['完了完了！部分代码缺乏 CRYCHIC 元素，直接报错啦！！'],
        vialHigh: ['上下文爆表啦！再不 /compact 就要卡成母机卡了！'],
        copy: ['复制完毕！别手滑把 6657 烂梗贴进提交记录里哦♪'],
        queuePunt: ['呜哇——？！什么队列框把我像法玛斯一样弹飞了！！', '救命啊！素世你别从地板底下把我往 45 楼顶啊！！'],
        roofDrop: ['诶？！地板怎么塌了？爱音要直接坠机回伦敦啦！！', '救命啊——谁把部分地板元素给踢了！！'],
        hardLand: ['好痛痛痛……幸好脸没着地，刚才不准截屏发贴吧！', '咳咳……世萌冠军落地姿势绝对满分（其实摔超痛）！'],
        crossFlyOut: ['呜哇——千早爱音免费航空直飞隔壁对话啦！！'],
        crossLandIn: ['咳咳……尊贵的世萌冠军千早爱音闪亮空降登场♪'],
        witnessCrossLand: ['哇啊？！天上掉下来一个木柜子！快让我合拍张自拍！！'],
        showcase: ['♪（猛扫粉色电吉他，虽然不知道和弦是什么但气势 100 分！）'],
      },
    },
    raana: {
      id: 'raana',
      name: '要乐奈',
      color: '#4ADE80',
      camp: 'gemini',
      favoriteFeed: 'parfait',
      walkFacesLeft: false,
      quotes: {
        poke1: ['……键猫。没甲，但有吉他。交出抹茶芭菲。', '……世界！一分为二！（盯着你的鼠标和演出服）'],
        poke2: ['……再戳就把鸡蛋交给立希，讹她请客吃芭菲。', '……有趣的女人。再戳直接弹非常规春日影。'],
        poke3: ['……乐奈没甲，素世没剪刀，你没抹茶。无聊。', '……四处着火，键猫毫发无伤。再戳跑路了。'],
        poke4: ['（原地液化成一滩键猫，直接把你的代码一分为二）'],
        sulk: ['……无聊。去隔壁对话弹春日影把小祥弹成路边。', '……手机用不来不是猫笨，是系统太难用。睡了。'],
        pet: ['……呼噜呼噜。（键猫毫发无伤，准许继续摸）', '……手法不错。比立希掏钱买芭菲还顺手。'],
        dangle: ['（像被拎住后颈的流浪键猫一样彻底液化下垂）', '……风吹着挺凉快。有抹茶味就放我下去。'],
        tossAngry: ['……吵死了！（不看气氛狂飙春日影前奏引爆全场）'],
        wake: ['……嗅嗅。闻到前期默认碧天伴走的味道了。'],
        feedPebble: ['灯爆出来的石头。……不能吃，但亮晶晶。'],
        feedParfait: ['抹茶芭菲！！（异色瞳核爆发光，立希钱包-1♪）'],
        feedCucumber: ['绿色的。……木头被烧穿的同类。不要。'],
        feedTea: ['烫嘴。猫舌头喝不了。换抹茶芭菲。'],
        feedHeadset: ['……小祥保枪跑路掉的耳机。不要。'],
        send: ['……前期默认碧天伴走，中期猫猫吉他前奏。', '……爆弹春日影，开始。'],
        complete: ['……键猫毫发无伤，弹爽了。立希结账。'],
        error: ['……兵败如山倒。该猫猫即兴吉他强行救场了。'],
        vialHigh: ['……太挤了。一分为二，/compact。'],
        copy: ['……抄好了。世界，一分为二。'],
        queuePunt: ['喵？！（被弹到半空面无表情，键猫毫发无伤）', '……飞起来了。高处更好找抹茶芭菲。'],
        roofDrop: ['……脚下空了。（半空翻身猫式保枪落地）'],
        hardLand: ['……（稳稳落地，键猫毫发无伤，舔手背）'],
        crossFlyOut: ['……喵。（流浪键猫飞去隔壁对话蹭吃）'],
        crossLandIn: ['……这里有抹茶芭菲吗？没有我就剪演出服。'],
        witnessCrossLand: ['……哦。天上掉木柜子了。有趣。'],
        showcase: ['♪（突然开启不读空气的神级速弹，直接把祥子弹成路边！）'],
      },
    },
    taki: {
      id: 'taki',
      name: '椎名立希',
      color: '#818CF8',
      camp: 'claude',
      favoriteFeed: 'tea',
      walkFacesLeft: false,
      quotes: {
        poke1: ['哈？！千早爱音是四个字，你别跟着过来添乱！', '再问谁最需要练习我就连你和爱音一块抽！'],
        poke2: ['风花雪月：灯是风，素世是雪，乐奈让我没钱花，别戳我！', '啧，点子烂到爆就给我老老实实推翻重写！'],
        poke3: ['哈？！问谁最需要练习别带灯节奏，说爱音就是无视灯！', '早上灯消息未回，中午压力爱音，现在还得应付你？！'],
        poke4: ['够了！！谁再敢在灯面前端蜡烛进面粉房我就双踩踩碎他！'],
        sulk: ['啧……小寡妇不讨喜，野猫讹芭菲，四个字天天摸鱼！', '说我冷血？连千早爱音叫祥子都比我多两次又怎样！'],
        pet: ['喂！！别把外壳坚硬的酒心巧克力当猫摸啊！！（爆红）', '……哼，看在你没带灯节奏的份上，仅此一次！'],
        dangle: ['喂！！快把老娘放下来！不然双踩给你鼓皮踩爆！', '谁准你拎鼓手领子的！太丢人了快松手！'],
        tossAngry: ['哈？！把老娘当法玛斯乱甩是吧，今天必须单挑！'],
        wake: ['啧……刚梦到乐奈又讹了我三杯抹茶芭菲，气醒了！'],
        feedPebble: ['灯爆出来的石头糖？……哼，那我贴身收着就是了。'],
        feedParfait: ['甜死了……拿去堵那只让我每月没钱花的野猫嘴！'],
        feedCucumber: ['睦的滞销黄瓜？拿去塞长崎素世榨汁机别找我！'],
        feedTea: ['RiNG 冰美式红茶……喝完继续通宵盯爱音爬格子！'],
        feedHeadset: ['……丰川祥子当网络喷子语音对线的破耳机？晦气！'],
        send: ['全员别掉拍！四个字不许摸鱼，跟着军鼓给我冲！', '节奏我来兜底，谁敢写一坨垃圾代码我直接哈气！'],
        complete: ['总算像点样子了！灯唱得真好——爱音你少得意！'],
        error: ['哈？！又炸了？谁写的破代码，最需要练习的是你吧！'],
        vialHigh: ['上下文塞成这样怎么跑？赶紧 /compact 别等爆房！'],
        copy: ['抄好了就赶紧用！别像爱音一样粘成 6657 烂梗！'],
        queuePunt: ['哈？！哪来的破队列框敢顶飞老娘？！鼓棒飞了！！', '呜哇——谁在下面点着液化气罐了把全队顶上天了？！'],
        roofDrop: ['喂！脚下怎么塌了？灯抓紧我别摔着！！'],
        hardLand: ['痛死了……这屋顶比丰川祥子摔的门还硬！', '咳……不准笑！爱音你敢拍照我就扯你刘海！'],
        crossFlyOut: ['喂！！别把鼓手当快递往隔壁扔啊！！灯我马上回来！'],
        crossLandIn: ['啧……落地还算稳！灯你在隔壁没事吧？！'],
        witnessCrossLand: ['哈？！天上又掉下来一个问题儿童？！'],
        showcase: ['♪（怒气化作核爆双踩与金镲炸响，直接把血压敲穿！）'],
      },
    },
    mutsumi: {
      id: 'mutsumi',
      name: '若叶睦',
      color: '#6EE7B7',
      camp: 'gpt',
      favoriteFeed: 'cucumber',
      walkFacesLeft: false,
      quotes: {
        poke1: ['……小睦求你快上号，把我从这堆神人里救出来。', '……给我这个失语症绿发黄瞳种黄瓜美少女看笑了。'],
        poke2: ['……我觉得你这一下戳得立意有点浅，不如母鸡卡深刻。', '……完全不说话的睦，和完全没钱的祥子，都很纯粹。'],
        poke3: ['……再戳我就切 Mortis 上号，把这摊子全炸了。', '……出场 11 集传话 3 次，1 次也没觉得被戳开心过。'],
        poke4: ['……小睦是三个愿望一次满足的奇趣蛋。但现在要裂开了。'],
        sulk: ['……我从来，没有觉得乐队和写代码开心过。', '……Mortis 已经连夜下号跑路了。只剩我抱黄瓜。'],
        pet: ['……像温室里的阳光。Mortis 稍微愿意再多代打两分钟。', '……谢谢。比听祥子像圆头猫哈气舒服多了。'],
        dangle: ['……浮起来了。这号真不是人能玩的。', '……风有点冷。别把我兜里的黄瓜抖掉了。'],
        tossAngry: ['……好晕。我只有吉他了，别再乱甩奇趣蛋了。'],
        wake: ['……刚梦到素世没把我的黄瓜塞进榨汁机。真美。'],
        feedPebble: ['……灯路边爆出来的石头糖。很像不会吵架的同伴。'],
        feedParfait: ['……绿色的，但不是黄瓜。拿去喂毫发无伤的键猫吧。'],
        feedCucumber: ['……！新鲜大黄瓜！快藏好，素世正提着榨汁机巡逻。'],
        feedTea: ['……温温的。比月之森人格分裂现场安静多了。'],
        feedHeadset: ['……小祥戴面具握键盘当网络喷子语音对线用的。'],
        send: ['……嗯。小睦上号，把七弦和代码一起弹完。', '……希望这波不是神人局。开始了。'],
        complete: ['……跑通了。立意勉强赶上母鸡卡了。'],
        error: ['……这代码号真不是人能玩的。求求小睦赶紧上号修吧。'],
        vialHigh: ['……装不下了。快 /compact，不然要像木头一样烧穿了。'],
        copy: ['……抄好了。没有夹带烂梗，放心。'],
        queuePunt: ['……哇。（平淡地被顶上天，黄瓜还在怀里）', '……飞得好高。Mortis 在半空申请下号。'],
        roofDrop: ['……脚下，像 CRYCHIC 一样空了。'],
        hardLand: ['……有点痛。但黄瓜没进榨汁机，算赢。'],
        crossFlyOut: ['……要飞去隔壁神人局了。（面无表情）'],
        crossLandIn: ['……着陆了。小睦上号成功，黄瓜给你。'],
        witnessCrossLand: ['……天上掉下来一个木柜子。很纯粹。'],
        showcase: ['♪（面无表情狂飙七弦扫拨，一秒真情流露降维打击！）'],
      },
    },
  });

  // Pair Encounter Multi-Turn Dialogues!
  // Each script is an array of turns: { who: 'A' | 'B', pose, text, holdMs, darkPulse?, shiver?, rain?, petals? }
  const PAIR_DIALOGUES = Object.freeze({
    'soyo+sakiko': {
      mygo: [
        [
          { who: 'soyo', pose: 'special', text: '小祥……只要是我能做的，我什么都愿意做！', holdMs: 2100, darkPulse: true, shiver: true, rain: true },
          { who: 'sakiko', pose: 'special', text: '你这个人，满脑子都只想着自己呢。', holdMs: 2200, rain: true },
          { who: 'soyo', pose: 'special', text: '……小祥……不要走……', holdMs: 1700, darkPulse: true },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '小祥，CRYCHIC 的大家明明曾经那么开心……', holdMs: 2000 },
          { who: 'sakiko', pose: 'special', text: '早就结束了，爽世。我是来结束这一切的。', holdMs: 2100 },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '小祥……你最近是不是在偷偷打工？脸色不太好……', holdMs: 2100 },
          { who: 'sakiko', pose: 'dangle', text: '什、什么打工？！多管闲事！我好得很！', holdMs: 2000, shiver: true },
        ],
        [
          { who: 'sakiko', pose: 'special', text: '……你打算把过去背负到什么时候？', holdMs: 1900 },
          { who: 'soyo', pose: 'special', text: '那对我来说……是很重要的回忆啊。', holdMs: 2000, darkPulse: true },
        ],
      ],
      crychic: [
        [
          { who: 'soyo', pose: 'happy', text: '小祥，红茶刚泡好，练完春日影一起喝吧♪', holdMs: 2000, petals: true },
          { who: 'sakiko', pose: 'happy', text: '嗯！有爽世在，排练室总是很温暖呢。', holdMs: 2000, petals: true },
        ],
        [
          { who: 'sakiko', pose: 'happy', text: '能和大家组成 CRYCHIC，真是命运的安排呢。', holdMs: 2000, petals: true },
          { who: 'soyo', pose: 'happy', text: '嗯……真希望能一直这样下去呢，小祥。', holdMs: 2000 },
        ],
        [
          { who: 'soyo', pose: 'work', text: '这段贝斯过门，小祥觉得怎么样？', holdMs: 1900 },
          { who: 'sakiko', pose: 'work', text: '非常温柔的音色！和我的键盘绝配呢♪', holdMs: 1900 },
        ],
      ],
    },
    'tomori+soyo': {
      mygo: [
        [
          { who: 'tomori', pose: 'happy', text: '那个……小爽，我在路边捡到很圆的潮虫……', holdMs: 2100 },
          { who: 'soyo', pose: 'dangle', text: '潮、潮虫？！灯，那个还是先放回草丛里吧……', holdMs: 2100 },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '小爽……你会突然从乐队里消失吗……？', holdMs: 2000, shiver: true },
          { who: 'soyo', pose: 'idle', text: '……真是沉重的问题呢。放心吧，现在不会了。', holdMs: 2100 },
        ],
        [
          { who: 'tomori', pose: 'work', text: '新写的歌词，有点迷茫的感觉……可以吗？', holdMs: 2000 },
          { who: 'soyo', pose: 'happy', text: '没关系哦，迷茫也是我们 MyGO 的特色嘛。', holdMs: 2000 },
        ],
        [
          { who: 'soyo', pose: 'idle', text: '灯，又在往口袋里塞创可贴和小石头了？', holdMs: 1900 },
          { who: 'tomori', pose: 'happy', text: '嗯！如果大家心里受伤了，就可以马上贴上！', holdMs: 2100 },
        ],
      ],
      crychic: [
        [
          { who: 'tomori', pose: 'happy', text: '小爽的贝斯声，听起来让人好安心……', holdMs: 2000, petals: true },
          { who: 'soyo', pose: 'happy', text: '呵呵，灯只要放心唱出心里的歌就行哦♪', holdMs: 2000 },
        ],
        [
          { who: 'soyo', pose: 'happy', text: '灯，白色演出服很适合你呢。', holdMs: 1800, petals: true },
          { who: 'tomori', pose: 'special', text: '真、真的吗……谢谢小爽……！', holdMs: 1900 },
        ],
      ],
    },
    'tomori+sakiko': {
      mygo: [
        [
          { who: 'tomori', pose: 'idle', text: '小祥……这本新歌词，你愿意看一眼吗……？', holdMs: 2100 },
          { who: 'sakiko', pose: 'special', text: '……抱歉，小灯。现在的我没有那个余裕。', holdMs: 2100 },
        ],
        [
          { who: 'tomori', pose: 'happy', text: '小祥，手看起来冷冷的……创可贴，给你。', holdMs: 2000 },
          { who: 'sakiko', pose: 'idle', text: '……笨蛋。（悄悄把创可贴收进了口袋）', holdMs: 2100 },
        ],
        [
          { who: 'tomori', pose: 'special', text: '我是不是……一直都在做错事……', holdMs: 1900, shiver: true },
          { who: 'sakiko', pose: 'special', text: '错的从来不是你，小灯。……祝你幸福。', holdMs: 2200, rain: true },
        ],
        [
          { who: 'sakiko', pose: 'idle', text: '你还在写那些像呐喊一样的歌词吗？', holdMs: 1900 },
          { who: 'tomori', pose: 'work', text: '嗯……因为不唱出来的话，就变成人类不了了。', holdMs: 2200 },
        ],
      ],
      crychic: [
        [
          { who: 'tomori', pose: 'idle', text: '小祥……真的要和我这种人组乐队吗？', holdMs: 2000, petals: true },
          { who: 'sakiko', pose: 'happy', text: '当然！小灯的文字，是真正的灵魂呐喊呀！', holdMs: 2100, petals: true },
        ],
        [
          { who: 'sakiko', pose: 'happy', text: '来，小灯，把你笔记本里的诗变成春日影吧♪', holdMs: 2000, petals: true },
          { who: 'tomori', pose: 'happy', text: '嗯！和小祥一起的话，好像不再害怕了！', holdMs: 2000 },
        ],
        [
          { who: 'tomori', pose: 'happy', text: '这颗光滑的小石头，送给小祥当护身符……', holdMs: 2000 },
          { who: 'sakiko', pose: 'happy', text: '呵呵，我会当成宝物好好珍藏的。', holdMs: 1900 },
        ],
      ],
    },
    'tomori+taki': {
      mygo: [
        [
          { who: 'taki', pose: 'special', text: '灯，刚才那家伙没欺负你吧？有事立刻告诉我！', holdMs: 2100 },
          { who: 'tomori', pose: 'happy', text: '没、没有啦立希酱……大家都在好好帮我呢。', holdMs: 2000 },
        ],
        [
          { who: 'tomori', pose: 'work', text: '立希酱，这段歌词的节奏，我总有点跟不上……', holdMs: 2000 },
          { who: 'taki', pose: 'happy', text: '别急，我的鼓会一直配合你的呼吸的。慢慢来。', holdMs: 2100 },
        ],
      ],
      crychic: [
        [
          { who: 'taki', pose: 'happy', text: '灯，穿上白色演出服很有主唱的气势了嘛。', holdMs: 2000, petals: true },
          { who: 'tomori', pose: 'special', text: '诶、立希酱夸我了……好开心……！', holdMs: 1900 },
        ],
      ],
    },
    'anon+taki': {
      mygo: [
        [
          { who: 'anon', pose: 'happy', text: '立希～我刚拍了张超好看的乐队宣传照，快看！', holdMs: 2100 },
          { who: 'taki', pose: 'special', text: '哈？！练琴时间你在玩手机？！给我回去爬格子！', holdMs: 2100, shiver: true },
          { who: 'anon', pose: 'special', text: '呜哇立希好凶！我要逃回英国啦！！', holdMs: 1900 },
        ],
        [
          { who: 'taki', pose: 'idle', text: '千早爱音，刚才副歌你又漏弹了两个和弦吧。', holdMs: 2000 },
          { who: 'anon', pose: 'dangle', text: '诶？！我明明靠气势糊弄过去了才对呀！', holdMs: 2000 },
        ],
      ],
    },
    'anon+soyo': {
      mygo: [
        [
          { who: 'anon', pose: 'special', text: '爽世！你刚才眼神又变黑了！求你别黑化啊！', holdMs: 2100 },
          { who: 'soyo', pose: 'idle', text: '呵呵，爱音酱你在说什么呢？我一直都很温柔哦～', holdMs: 2100, darkPulse: true },
        ],
        [
          { who: 'anon', pose: 'happy', text: '爽世的衣服品味超好诶，下次一起去逛街吧！', holdMs: 2000 },
          { who: 'soyo', pose: 'happy', text: '嗯，如果爱音酱不乱买奇怪的饰品的话，可以哦♪', holdMs: 2000 },
        ],
      ],
    },
    'anon+tomori': {
      mygo: [
        [
          { who: 'anon', pose: 'happy', text: '灯！迷路也没关系，我们一起迷路到天涯海角吧！', holdMs: 2100 },
          { who: 'tomori', pose: 'happy', text: '嗯……爱音酱愿意拉住我的手，真是太好了。', holdMs: 2100 },
        ],
        [
          { who: 'tomori', pose: 'idle', text: '爱音酱……为什么总是这么耀眼呢？', holdMs: 1900 },
          { who: 'anon', pose: 'happy', text: '嘿嘿，被灯这么说我都不好意思了啦～', holdMs: 1900 },
        ],
      ],
    },
    'anon+sakiko': {
      mygo: [
        [
          { who: 'anon', pose: 'dangle', text: '诶？！你就是传说中 CRYCHIC 的大小姐小祥？！', holdMs: 2100 },
          { who: 'sakiko', pose: 'special', text: '……请不要用那么随意的称呼，陌生人。', holdMs: 2100 },
          { who: 'anon', pose: 'special', text: '好、好冷的气场！救命啊爽世！！', holdMs: 1800, shiver: true },
        ],
      ],
    },
    'soyo+mutsumi': {
      mygo: [
        [
          { who: 'mutsumi', pose: 'happy', text: '……爽世。给你。（默默递出刚摘的新鲜黄瓜）', holdMs: 2100 },
          { who: 'soyo', pose: 'special', text: '……我都说过了，我不需要黄瓜！', holdMs: 2100, darkPulse: true, shiver: true },
          { who: 'mutsumi', pose: 'special', text: '……我从来，没有觉得乐队开心过。', holdMs: 2100 },
        ],
        [
          { who: 'soyo', pose: 'special', text: '睦……小祥到底怎么了，你什么都知道对吧？', holdMs: 2100, darkPulse: true },
          { who: 'mutsumi', pose: 'idle', text: '……小祥她，快坏掉了。', holdMs: 2000, rain: true },
        ],
      ],
      crychic: [
        [
          { who: 'mutsumi', pose: 'happy', text: '……爽世，这是我种的第一批黄瓜。', holdMs: 2000, petals: true },
          { who: 'soyo', pose: 'happy', text: '谢谢睦酱，看起来非常新鲜呢，回去做沙拉吧♪', holdMs: 2100, petals: true },
        ],
      ],
    },
    'sakiko+mutsumi': {
      mygo: [
        [
          { who: 'sakiko', pose: 'special', text: '睦，不要再和过去扯上关系了。跟我走。', holdMs: 2100, rain: true },
          { who: 'mutsumi', pose: 'idle', text: '……嗯。只要小祥需要，我都在。', holdMs: 2000 },
        ],
        [
          { who: 'mutsumi', pose: 'happy', text: '……小祥，脸色很差。吃点黄瓜补充水分吧。', holdMs: 2000 },
          { who: 'sakiko', pose: 'idle', text: '……笨蛋，谢了。（接过收了起来）', holdMs: 2000 },
        ],
      ],
      crychic: [
        [
          { who: 'sakiko', pose: 'happy', text: '睦的吉他音色，总是那么温柔清澈呢♪', holdMs: 2000, petals: true },
          { who: 'mutsumi', pose: 'happy', text: '……能和小祥一起弹琴，很开心。', holdMs: 2000, petals: true },
        ],
      ],
    },
    'raana+tomori': {
      mygo: [
        [
          { who: 'raana', pose: 'idle', text: '……有趣的女人。', holdMs: 1800 },
          { who: 'tomori', pose: 'special', text: '诶、诶？！乐奈酱是在说我吗……？！', holdMs: 2000, shiver: true },
        ],
        [
          { who: 'raana', pose: 'special', text: '（蜷在灯脚边打盹）……唱吧。', holdMs: 1900 },
          { who: 'tomori', pose: 'happy', text: '嗯！乐奈酱听着的话，我就能唱出来！', holdMs: 2000 },
        ],
      ],
    },
    'raana+taki': {
      mygo: [
        [
          { who: 'raana', pose: 'happy', text: '……抹茶芭菲。', holdMs: 1700 },
          { who: 'taki', pose: 'special', text: '哈？！刚才不是才吃过一杯吗！你这野猫胃是无底洞吗！', holdMs: 2200 },
        ],
        [
          { who: 'taki', pose: 'idle', text: '喂野猫，排练别随便失踪啊。', holdMs: 1900 },
          { who: 'raana', pose: 'idle', text: '……有灯在的地方，我会来。', holdMs: 1900 },
        ],
      ],
    },
    'raana+soyo': {
      mygo: [
        [
          { who: 'raana', pose: 'idle', text: '（盯着爽世）……气场黑黑的。', holdMs: 1900 },
          { who: 'soyo', pose: 'dangle', text: '乐、乐奈酱，不可以随便说这么失礼的话哦！', holdMs: 2100 },
        ],
      ],
    },
    'raana+anon': {
      mygo: [
        [
          { who: 'anon', pose: 'happy', text: '乐奈酱！双吉他合拍一张嘛，看镜头！', holdMs: 2000 },
          { who: 'raana', pose: 'special', text: '（直接趴地变液态猫，无视镜头）', holdMs: 2000 },
        ],
      ],
    },
    'taki+soyo': {
      mygo: [
        [
          { who: 'taki', pose: 'special', text: '长崎爽世，你最好别再搞什么小动作。', holdMs: 2000 },
          { who: 'soyo', pose: 'idle', text: '哎呀，立希还是老样子，防备心这么重呢～', holdMs: 2000 },
        ],
      ],
      crychic: [
        [
          { who: 'soyo', pose: 'happy', text: '立希的鼓点稳稳托着我的贝斯，合奏好舒服呢♪', holdMs: 2100, petals: true },
          { who: 'taki', pose: 'happy', text: '哼……节奏组本来就该互相兜底嘛。', holdMs: 1900 },
        ],
      ],
    },
    'taki+sakiko': {
      mygo: [
        [
          { who: 'taki', pose: 'special', text: '丰川祥子！你当初一声不吭退出，欠灯一个解释！', holdMs: 2200 },
          { who: 'sakiko', pose: 'special', text: '我没有任何向你解释的义务，椎名立希。', holdMs: 2100, rain: true },
        ],
      ],
      crychic: [
        [
          { who: 'sakiko', pose: 'happy', text: '立希的编曲节奏感真强，春日影多亏了你！', holdMs: 2000, petals: true },
          { who: 'taki', pose: 'happy', text: '什、什么啊突然夸人……快继续练吧！', holdMs: 1900 },
        ],
      ],
    },
    'tomori+mutsumi': {
      mygo: [
        [
          { who: 'tomori', pose: 'happy', text: '睦酱种的小黄瓜……翠绿得像颗星星呢。', holdMs: 2000 },
          { who: 'mutsumi', pose: 'happy', text: '……嗯。灯想要的话，全给你。', holdMs: 2000 },
        ],
      ],
      crychic: [
        [
          { who: 'mutsumi', pose: 'happy', text: '……灯的歌词，我很喜欢。', holdMs: 1900, petals: true },
          { who: 'tomori', pose: 'happy', text: '谢谢睦酱……！我会更认真写的！', holdMs: 1900 },
        ],
      ],
    },
    'taki+mutsumi': {
      mygo: [
        [
          { who: 'taki', pose: 'idle', text: '睦……你还好吗？别什么都闷在心里。', holdMs: 2000 },
          { who: 'mutsumi', pose: 'idle', text: '……嗯。立希还是那么温柔。', holdMs: 1900 },
        ],
      ],
      crychic: [
        [
          { who: 'taki', pose: 'happy', text: '睦，吉他音量再推高一点也没关系哦。', holdMs: 2000, petals: true },
          { who: 'mutsumi', pose: 'happy', text: '……嗯。谢谢立希。', holdMs: 1800 },
        ],
      ],
    },
    'anon+mutsumi': {
      mygo: [
        [
          { who: 'anon', pose: 'happy', text: '哇，睦同学好酷！要不要教我七弦吉他呀？', holdMs: 2100 },
          { who: 'mutsumi', pose: 'happy', text: '……先给你一根黄瓜。', holdMs: 1900 },
        ],
      ],
    },
    'raana+sakiko': {
      mygo: [
        [
          { who: 'raana', pose: 'idle', text: '（嗅嗅）……好沉重的味道。', holdMs: 1900 },
          { who: 'sakiko', pose: 'special', text: '哪里冒出来的流浪吉他手……请离我远点！', holdMs: 2100 },
        ],
      ],
    },
    'raana+mutsumi': {
      mygo: [
        [
          { who: 'raana', pose: 'idle', text: '……吉他，弹得不错。', holdMs: 1800 },
          { who: 'mutsumi', pose: 'happy', text: '……嗯。抹茶，没有；黄瓜，有。', holdMs: 2000 },
        ],
      ],
    },
  });

  // Head-stepping ("踩头叠叠乐") banter: key = `${riderId}->${holderId}`
  const HEAD_STEP_BANTER = Object.freeze({
    'soyo->sakiko': {
      rider: '小祥，这样我就不会再弄丢你了吧……',
      holder: '放、放肆！！快从大小姐头顶下来！！',
      riderPose: 'happy',
      holderPose: 'dangle',
    },
    'sakiko->soyo': {
      rider: '哼，勉强借你当一下舞台好了。',
      holder: '……再踩下去的话，我可是会黑化的哦？',
      riderPose: 'idle',
      holderPose: 'special',
    },
    'tomori->sakiko': {
      rider: '呜哇……小祥的头发好软……对、对不起！',
      holder: '……别乱动，小灯！要摔下去了！',
      riderPose: 'special',
      holderPose: 'dangle',
    },
    'sakiko->tomori': {
      rider: '……站稳了，小灯。（放轻了脚步）',
      holder: '呜……只要大家不解散，我可以撑住的……！',
      riderPose: 'idle',
      holderPose: 'special',
    },
    'tomori->soyo': {
      rider: '小爽，这里好高……像在天文馆看星星一样……',
      holder: '呵呵，抓稳别掉下来哦，灯♪',
      riderPose: 'happy',
      holderPose: 'happy',
    },
    'soyo->tomori': {
      rider: '灯，没压痛你吧？稍微借一下肩膀哦～',
      holder: '没、没关系……小爽很轻的……！',
      riderPose: 'happy',
      holderPose: 'idle',
    },
    'anon->taki': {
      rider: '哇哈哈！视野超好，来拍张高空自拍～',
      holder: '千早爱音！！快给我从头上滚下来！！',
      riderPose: 'happy',
      holderPose: 'special',
    },
    'tomori->taki': {
      rider: '立希酱的肩膀，好稳好安心……',
      holder: '哼，抓紧别摔了，灯！我撑一整天都没问题！',
      riderPose: 'happy',
      holderPose: 'happy',
    },
    'raana->tomori': {
      rider: '（在灯头顶蜷成猫）……暖和。',
      holder: '乐、乐奈酱在我头上睡着了……我不敢动了……',
      riderPose: 'special',
      holderPose: 'special',
    },
    'raana->taki': {
      rider: '……高处视野好。抹茶芭菲在哪？',
      holder: '喂野猫！别把我的头当猫爬架啊！！',
      riderPose: 'idle',
      holderPose: 'special',
    },
    'mutsumi->soyo': {
      rider: '……爽世。从上面递黄瓜，给你。',
      holder: '……若叶睦，你立刻给我下来！！',
      riderPose: 'happy',
      holderPose: 'special',
    },
    'raana->sakiko': {
      rider: '……软软的蓝头发。',
      holder: '放肆！！哪来的野猫踩在大小姐头顶！！',
      riderPose: 'special',
      holderPose: 'dangle',
    },
  });

  const MINI_DEFS = Object.freeze([
    { id: 'penguin', name: '发条企鹅', quote: '咔哒咔哒♪', facesLeft: false },
    { id: 'matchaCat', name: '抹茶流浪猫', quote: '喵～（不读空气）', facesLeft: false },
    { id: 'cucumberPot', name: '迈腿黄瓜盆栽', quote: '……（默默迈步）', facesLeft: false },
  ]);

  // ALL 9 Character x Mini Critter Encounter Dialogues (2 rotating scripts each!)
  const CHAR_MINI_ENCOUNTERS = Object.freeze({
    'tomori+penguin': [
      { charPose: 'happy', charText: '哇……是发条企鹅！创可贴贴牢了吗？', miniText: '咔哒咔哒♪', fx: 'hearts' },
      { charPose: 'happy', charText: '企鹅君，我们一起去水族馆看大家吧……', miniText: '咔哒！♥', fx: 'notes' },
    ],
    'tomori+matchaCat': [
      { charPose: 'happy', charText: '猫猫头顶长出小叶子了……好可爱……', miniText: '喵～♪', fx: 'hearts' },
      { charPose: 'idle', charText: '那个……可以轻轻摸一下吗？不会吓到你吧？', miniText: '咕噜咕噜…', fx: 'sparks' },
    ],
    'tomori+cucumberPot': [
      { charPose: 'happy', charText: '是睦酱照顾的小黄瓜盆栽！长出腿来散步了呢……', miniText: '……♪', fx: 'sparks' },
      { charPose: 'idle', charText: '小黄瓜也在认真走路呢……我也不能迷路。', miniText: '哒哒哒…', fx: 'notes' },
    ],
    'soyo+cucumberPot': [
      { charPose: 'special', charText: '……为什么这盆黄瓜会自己长腿靠近我？！走开！', miniText: '……（递黄瓜）', darkPulse: true, shiver: true, repelMini: true, bond: 'cucumber_reject' },
      { charPose: 'special', charText: '……睦？别把黄瓜往我这边推啊！我真的不需要！', miniText: '！（掉头快跑）', darkPulse: true, shiver: true, repelMini: true, bond: 'cucumber_reject' },
    ],
    'soyo+matchaCat': [
      { charPose: 'happy', charText: '哎呀，是乐奈酱常喂的那只异色瞳小猫吗？乖哦～', miniText: '喵呜♪', fx: 'hearts' },
      { charPose: 'idle', charText: '不可以扑我的裙摆哦，呵呵～真拿你没办法。', miniText: '喵！（蹭腿）', fx: 'notes' },
    ],
    'soyo+penguin': [
      { charPose: 'happy', charText: '是灯最宝贝的发条企鹅呢，摇摇晃晃的好可爱。', miniText: '咔哒♪', fx: 'hearts' },
      { charPose: 'idle', charText: '发条快停了吗？我帮你稍微拧紧一点吧～', miniText: '咔哒咔哒！', fx: 'sparks' },
    ],
    'sakiko+matchaCat': [
      { charPose: 'happy', charText: '哪里来的流浪猫……哼，毛色倒还算干净。', miniText: '喵～（不读空气）', fx: 'sparks' },
      { charPose: 'idle', charText: '别蹭我的披肩……（但并没有躲开）', miniText: '咕噜♪', fx: 'hearts' },
    ],
    'sakiko+penguin': [
      { charPose: 'idle', charText: '……是小灯的企鹅玩具吗。步伐倒是和她一样笨拙。', miniText: '咔哒…？', fx: 'sparks' },
      { charPose: 'happy', charText: '发条松了可不行。勉为其难帮你上紧吧。', miniText: '咔哒咔哒♪', fx: 'notes' },
    ],
    'sakiko+cucumberPot': [
      { charPose: 'idle', charText: '睦的黄瓜盆栽怎么自己走过来了……真叫人头疼。', miniText: '……（点头）', fx: 'q' },
      { charPose: 'special', charText: '……替我向睦问好吧。告诉她别太操心了。', miniText: '……♪', fx: 'sparks' },
    ],
  });

  // Brief lines for 2.5D Pass-By ("擦肩经过") & Mutual U-Turn ("互相调头") — 100% pure unhinged fallbacks!
  const PASS_BY_LINES = Object.freeze({
    'soyo+sakiko': {
      mygo: [{ a: '小祥😭▜▜▙', b: '搜油我们不要的 desuwa！' }],
      crychic: [{ a: '咱们绝不散伙哦♪', b: '（突然幻听客服铃声 desuwa）' }],
    },
    'tomori+soyo': {
      mygo: [{ a: '高松灯来了🐧🐧', b: '单点偷摸零不送爱音哦♪' }],
      crychic: [{ a: '我端蜡烛进屋啦♪', b: '等等液化气罐还没关！' }],
    },
    'tomori+sakiko': {
      mygo: [{ a: '退出乐队就是解散吗？', b: '好一个大串子高松灯！' }],
      crychic: [{ a: '以后谁弹春日影我都开心♪', b: '哈哈绝不可能破防 desuwa！' }],
    },
  });

  const UTURN_LINES = Object.freeze({
    tomori: ['高松灯来了🐧……差点爆一地石头，火速调头！'],
    soyo: ['小祥😭▜▜▙……咳，前方缺乏 CRYCHIC 元素，告辞！'],
    sakiko: ['（圆头祥子飞机耳哈气掉头 desuwa！）'],
    anon: ['千早爱音：0.o（偷看素姐黑化后丝滑保枪撤退）'],
    raana: ['……前方无抹茶，键猫毫发无伤转弯。'],
    taki: ['前方四个字在摸鱼，血压高了，调头！'],
    mutsumi: ['……Mortis 连夜下号了，小睦自己掉头。'],
  });

  const TEA_SVG_URI =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
        `<ellipse cx="30" cy="52" rx="22" ry="6" fill="#e2e8f0" stroke="#4a3728" stroke-width="3"/>` +
        `<path d="M14 26 h32 v14 c0 8-7 13-16 13 s-16-5-16-13 z" fill="#fffdf9" stroke="#4a3728" stroke-width="3"/>` +
        `<path d="M46 30 c7 0 9 4 9 8 s-3 8-9 8" fill="none" stroke="#4a3728" stroke-width="3.5" stroke-linecap="round"/>` +
        `<ellipse cx="30" cy="26" rx="16" ry="4.5" fill="#d97706" stroke="#4a3728" stroke-width="2.5"/>` +
        `<path d="M24 18 q-2-5 2-9 M33 17 q-2-5 2-9" fill="none" stroke="#fef3c7" stroke-width="2.5" stroke-linecap="round"/>` +
      `</svg>`
    );

  const HEADSET_SVG_URI =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
        `<path d="M14 34 a18 18 0 0 1 36 0" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round"/>` +
        `<rect x="9" y="29" width="10" height="16" rx="4" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5"/>` +
        `<rect x="45" y="29" width="10" height="16" rx="4" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5"/>` +
        `<path d="M48 44 q-2 10-16 10" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>` +
        `<circle cx="30" cy="54" r="3.5" fill="#1e293b"/>` +
      `</svg>`
    );

  const FEED_ITEMS = Object.freeze([
    { id: 'pebble', label: '创可贴石头', propKey: 'pebble', emoji: '🩹' },
    { id: 'parfait', label: '抹茶芭菲', propKey: 'parfait', emoji: '🍨' },
    { id: 'cucumber', label: '新鲜黄瓜', propKey: 'cucumber', emoji: '🥒' },
    { id: 'tea', label: 'RiNG 红茶', propKey: 'tea', emoji: '☕' },
    { id: 'headset', label: '客服耳机', propKey: 'headset', emoji: '🎧' },
  ]);

  const HABITAT_DEFS = Object.freeze({
    planetarium: {
      name: '天文馆星光瓶',
      light: 'prism',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><rect x="10" y="5" width="12" height="4" rx="1.5" fill="#b07d4f" stroke="#2d2438" stroke-width="1.5"/><path d="M8 10 h16 l2 4 v18 a4 4 0 0 1-4 4 H10 a4 4 0 0 1-4-4 V14 z" fill="#1e2952" stroke="#7dd3fc" stroke-width="1.6"/><circle cx="13" cy="18" r="1.6" fill="#fef08a"/><circle cx="20" cy="22" r="2" fill="#bae6fd"/><circle cx="15" cy="28" r="1.4" fill="#f9a8d4"/><path d="M16 13 l1 2.4 2.4 1 -2.4 1 -1 2.4 -1-2.4 -2.4-1 2.4-1z" fill="#fff"/></svg>`,
    },
    ringCoffee: {
      name: 'RiNG 冰美式',
      light: null,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><path d="M18 4 l3 10" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><rect x="7" y="13" width="18" height="3.5" rx="1.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/><path d="M9 16.5 h14 l-2 17.5 h-10 z" fill="#78350f" stroke="#334155" stroke-width="1.5"/><rect x="11" y="21" width="10" height="6" rx="1" fill="#fef3c7"/><text x="16" y="25.5" font-size="4.5" font-family="sans-serif" font-weight="700" fill="#78350f" text-anchor="middle">RiNG</text></svg>`,
    },
    rainWindow: {
      name: 'CRYCHIC 雨夜窗',
      light: 'prism',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><rect x="4" y="4" width="24" height="30" rx="2.5" fill="#172554" stroke="#94a3b8" stroke-width="2"/><line x1="16" y1="4" x2="16" y2="34" stroke="#94a3b8" stroke-width="1.5"/><line x1="4" y1="19" x2="28" y2="19" stroke="#94a3b8" stroke-width="1.5"/><path d="M9 9 l-2 5 M22 8 l-2 5 M11 23 l-2 5 M23 24 l-2 5" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    },
    treasureBox: {
      name: '灯的宝物盒',
      light: 'warm',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><rect x="4" y="16" width="24" height="17" rx="3" fill="#d4a373" stroke="#4a3728" stroke-width="1.6"/><path d="M4 21 h24" stroke="#4a3728" stroke-width="1.4"/><ellipse cx="12" cy="14" rx="4.5" ry="3" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/><rect x="15" y="11" width="10" height="4.5" rx="2" transform="rotate(-15 20 13)" fill="#fff" stroke="#64748b" stroke-width="1.2"/><circle cx="16" cy="24" r="2" fill="#facc15"/></svg>`,
    },
    ampSpeaker: {
      name: 'Livehouse 音箱',
      light: 'warm',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><rect x="4" y="8" width="24" height="27" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1.8"/><rect x="7" y="11" width="18" height="4" rx="1" fill="#f59e0b"/><circle cx="16" cy="25" r="7.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/><circle cx="16" cy="25" r="2.8" fill="#64748b"/></svg>`,
    },
    cucumberPlanter: {
      name: '睦的黄瓜盆栽',
      light: null,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><path d="M8 23 h16 l-2 11 h-12 z" fill="#c26d43" stroke="#4a3728" stroke-width="1.5"/><rect x="6.5" y="20" width="19" height="3.5" rx="1" fill="#d97757" stroke="#4a3728" stroke-width="1.5"/><path d="M16 20 V9 M16 14 c-5-3-7 1-4 4 M16 12 c5-3 7 1 4 4" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/><ellipse cx="21" cy="17" rx="2.3" ry="5" transform="rotate(18 21 17)" fill="#16a34a" stroke="#14532d" stroke-width="1"/></svg>`,
    },
    musicStand: {
      name: '春日影乐谱架',
      light: 'warm',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><line x1="16" y1="20" x2="16" y2="34" stroke="#475569" stroke-width="2.2"/><path d="M9 35 l7-3 7 3" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><rect x="5" y="7" width="22" height="14" rx="1.5" fill="#fffbeb" stroke="#475569" stroke-width="1.6"/><path d="M8 11 h16 M8 14.5 h16 M8 18 h12" stroke="#94a3b8" stroke-width="1"/><circle cx="13" cy="14" r="1.5" fill="#3b82f6"/><circle cx="20" cy="12" r="1.5" fill="#ec4899"/></svg>`,
    },
    hourglass: {
      name: '祥子排练沙漏',
      light: 'warm',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 38"><rect x="7" y="5" width="18" height="3" rx="1" fill="#ca8a04"/><rect x="7" y="31" width="18" height="3" rx="1" fill="#ca8a04"/><path d="M9 8 h14 l-5.5 11.5 L23 31 H9 l5.5-11.5 z" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5"/><path d="M12 11 h8 l-4 7 z M11 30 h10 l-5-6 z" fill="#f59e0b"/></svg>`,
    },
  });

  const HABITAT_MODES = Object.freeze(Object.keys(HABITAT_DEFS));

  const RIG_CSS = `
.mygo-mascot-stage{position:relative;width:100%;height:84px;pointer-events:none;user-select:none;overflow:visible;--mygo-sz:40px;--mygo-act-h:44px;--mygo-shw:19px;--mygo-shh:4px;--mygo-hab-w:18px;--mygo-hab-h:22px}
.mygo-mascot-stage[data-mygo-hidden="1"]>:not(.mygo-toggle-btn){display:none!important}
.ag-cs-crab[data-ag-mascot-sb-yield="1"] .mygo-actor,.ag-cs-crab[data-ag-mascot-sb-yield="1"] .mygo-toggle-btn{pointer-events:none!important;cursor:default!important}
.mygo-toggle-btn{position:absolute;right:4px;bottom:4px;z-index:82;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;padding:0;border-radius:999px;border:1px solid rgba(148,163,184,.36);background:rgba(18,20,28,.72);color:#e2e8f0;font-size:10px;line-height:1;font-weight:700;cursor:pointer;pointer-events:auto;opacity:.28;transition:opacity 150ms ease,transform 150ms ease,background 150ms ease,border-color 150ms ease}
html[data-ag-cs-theme="light"] .mygo-toggle-btn{background:rgba(255,253,249,.86);color:#475569;border-color:rgba(100,116,139,.3)}
.mygo-toggle-btn:hover,.mygo-toggle-btn:focus-visible{opacity:1;transform:scale(1.1);border-color:#60a5fa;outline:none}
.mygo-mascot-stage[data-mygo-hidden="1"] .mygo-toggle-btn{opacity:.38;width:auto;padding:0 6px;gap:3px;font-size:9.5px;font-weight:600}
.mygo-mascot-stage[data-mygo-hidden="1"] .mygo-toggle-btn:hover{opacity:1}
.mygo-mascot-stage[data-portal-target="1"]::before{content:"松手空投着陆 ↓";position:absolute;inset:8px 8px 2px;border:2px dashed rgba(96,165,250,.78);border-radius:12px;background:rgba(96,165,250,.11);color:#3b82f6;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:18;animation:mygoPortalPulse 900ms ease-in-out infinite}
html[data-ag-cs-theme="dark"] .mygo-mascot-stage[data-portal-target="1"]::before{color:#93c5fd;background:rgba(96,165,250,.16)}
.mygo-portal-flyer{position:fixed;left:0;top:0;width:var(--mygo-sz,40px);height:var(--mygo-sz,40px);pointer-events:none;z-index:99999;will-change:transform}
.mygo-portal-flyer canvas{width:var(--mygo-sz,40px);height:var(--mygo-sz,40px);display:block;image-rendering:pixelated}
.mygo-portal-flyer-tag{position:absolute;left:50%;bottom:calc(var(--mygo-sz,40px) - 2px);transform:translateX(-50%);white-space:nowrap;padding:2px 6px;border-radius:7px;font-size:9.5px;line-height:1.25;font-weight:500;background:rgba(18,20,28,.92);color:#f8fafc;border:1px solid rgba(148,163,184,.36);box-shadow:0 4px 10px rgba(0,0,0,.24)}
html[data-ag-cs-theme="light"] .mygo-portal-flyer-tag{background:rgba(255,253,249,.96);color:#1e293b;border-color:rgba(100,116,139,.3)}
.mygo-actor{position:absolute;left:0;bottom:0;width:var(--mygo-sz,40px);height:var(--mygo-act-h,44px);pointer-events:auto;cursor:grab;touch-action:none;will-change:transform;outline:none}
.mygo-actor[data-dragging="1"]{cursor:grabbing!important}
.mygo-actor::after{content:"";position:absolute;left:50%;bottom:2px;width:var(--mygo-shw,19px);height:var(--mygo-shh,4px);transform:translateX(-50%);border-radius:999px;background:radial-gradient(50% 50% at 50% 50%,rgba(0,0,0,.32),rgba(0,0,0,.11) 60%,transparent);pointer-events:none;z-index:0;transition:opacity .15s ease,transform .15s ease}
.mygo-actor[data-air="1"]::after{opacity:.14;transform:translateX(-50%) scale(.7)}
.mygo-actor-canvas{position:relative;z-index:1;width:var(--mygo-sz,40px);height:var(--mygo-sz,40px);margin-top:4px;display:block;pointer-events:none;image-rendering:pixelated;transform-origin:50% 95%}
.mygo-mini-group{position:absolute;left:10px;bottom:2px;height:40px;pointer-events:none;z-index:26}
.mygo-mini-canvas{position:absolute;left:0;bottom:0;width:40px;height:40px;pointer-events:auto;cursor:grab;touch-action:none;image-rendering:pixelated;transform-origin:20px 38px;will-change:transform}
.mygo-mini-canvas[data-dragging="1"]{cursor:grabbing!important}
.mygo-mini-bubble{position:absolute;left:0;bottom:42px;transform:translateX(-50%) scale(.92);padding:2px 7px;border-radius:8px;font-size:10px;font-weight:600;white-space:nowrap;pointer-events:none;z-index:66;opacity:0;transition:opacity 160ms ease,transform 160ms ease;background:rgba(18,20,28,.9);color:#f8fafc;border:1px solid rgba(148,163,184,.36);box-shadow:0 4px 12px rgba(0,0,0,.22)}
html[data-ag-cs-theme="light"] .mygo-mini-bubble{background:rgba(255,253,249,.96);color:#1e293b;border-color:rgba(100,116,139,.28)}
.mygo-mini-bubble[data-show="1"]{opacity:1;transform:translateX(-50%) scale(1)}
.mygo-fx-canvas{position:absolute;left:0;bottom:0;pointer-events:none;z-index:45;image-rendering:pixelated}
.mygo-bubble-layer{position:absolute;inset:0;pointer-events:none;z-index:72;overflow:visible}
.mygo-bubble{position:absolute;left:0;bottom:36px;transform:translate3d(0,3px,0) scale(.96);max-width:144px;width:max-content;padding:2px 6px;border-radius:7px;font-size:9.5px;line-height:1.28;font-weight:500;white-space:normal;text-align:center;pointer-events:none;z-index:72;opacity:0;transition:opacity 150ms ease,transform 170ms cubic-bezier(.22,1,.36,1);background:var(--mygo-bubble-bg,rgba(18,20,28,.94));color:var(--mygo-bubble-fg,#f8fafc);border:1px solid var(--mygo-bubble-bd,rgba(148,163,184,.34));box-shadow:0 4px 10px rgba(0,0,0,.22)}
html[data-ag-cs-theme="light"] .mygo-bubble{--mygo-bubble-bg:rgba(255,253,249,.97);--mygo-bubble-fg:#1e293b;--mygo-bubble-bd:rgba(100,116,139,.26);box-shadow:0 4px 10px rgba(15,23,42,.11)}
.mygo-bubble[data-show="1"]{opacity:1;transform:translate3d(0,0,0) scale(1)}
.mygo-bubble::after{content:"";position:absolute;left:var(--tail-x,50%);top:100%;margin-left:-3.5px;border:3.5px solid transparent;border-top-color:var(--mygo-bubble-bg,rgba(18,20,28,.94))}
.mygo-bubble[data-side="right"]{text-align:left}
.mygo-bubble[data-side="right"]::after{left:-7px;top:50%;margin-left:0;margin-top:-3.5px;border-top-color:transparent;border-right-color:var(--mygo-bubble-bg,rgba(18,20,28,.94))}
.mygo-bubble[data-side="left"]{text-align:right}
.mygo-bubble[data-side="left"]::after{left:100%;top:50%;margin-left:0;margin-top:-3.5px;border-top-color:transparent;border-left-color:var(--mygo-bubble-bg,rgba(18,20,28,.94))}
.mygo-feed-menu{position:absolute;z-index:85;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:6px 8px;border-radius:13px;background:rgba(16,18,26,.95);border:1px solid rgba(148,163,184,.34);box-shadow:0 12px 28px rgba(0,0,0,.42);backdrop-filter:blur(12px);pointer-events:auto;transform:translate(-50%,-100%);animation:mygoPopIn 150ms cubic-bezier(.22,1,.36,1)}
html[data-ag-cs-theme="light"] .mygo-feed-menu{background:rgba(255,253,249,.97);border-color:rgba(100,116,139,.28);box-shadow:0 12px 24px rgba(15,23,42,.16)}
.mygo-feed-row{display:flex;align-items:center;gap:4px}
.mygo-preset-row{display:flex;align-items:center;justify-content:center;gap:4px;padding-top:4px;border-top:1px solid rgba(148,163,184,.22)}
.mygo-preset-pill{border:1px solid rgba(148,163,184,.3);background:rgba(148,163,184,.1);color:inherit;font-size:10px;font-weight:600;padding:3px 7px;border-radius:7px;cursor:pointer;white-space:nowrap}
.mygo-preset-pill:hover,.mygo-preset-pill[data-active="1"]{border-color:#60a5fa;background:rgba(96,165,250,.22)}
.mygo-feed-btn{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 6px;border-radius:9px;border:1px solid transparent;background:transparent;color:#e2e8f0;font-size:10px;cursor:pointer;transition:transform 120ms ease,background 120ms ease,border-color 120ms ease;white-space:nowrap}
html[data-ag-cs-theme="light"] .mygo-feed-btn{color:#1e293b}
.mygo-feed-btn:hover{background:rgba(125,211,252,.16);border-color:rgba(125,211,252,.45);transform:translateY(-2px)}
.mygo-feed-btn img{width:24px;height:24px;object-fit:contain;image-rendering:pixelated;display:block}
.mygo-habitat{position:absolute;right:26px;bottom:4px;width:var(--mygo-hab-w,20px);height:var(--mygo-hab-h,24px);z-index:12;pointer-events:none;background-repeat:no-repeat;background-size:contain;background-position:bottom center;overflow:visible}
.mygo-habitat[data-light]::before{content:"";position:absolute;left:50%;top:45%;width:42px;height:38px;transform:translate(-50%,-50%);border-radius:50%;z-index:-1;pointer-events:none;animation:mygoHabBreath 4.6s ease-in-out infinite}
.mygo-habitat[data-light="warm"]::before{background:radial-gradient(circle,rgba(251,191,36,.32) 0%,rgba(245,158,11,.11) 48%,transparent 78%)}
.mygo-habitat[data-light="prism"]::before{background:radial-gradient(circle,rgba(125,211,252,.34) 0%,rgba(129,140,248,.13) 50%,transparent 78%)}
@keyframes mygoHabBreath{0%,100%{opacity:.72}50%{opacity:1}}
@keyframes mygoPopIn{from{opacity:0;transform:translate(-50%,-92%) scale(.92)}to{opacity:1;transform:translate(-50%,-100%) scale(1)}}
@keyframes mygoPortalPulse{0%,100%{opacity:.72}50%{opacity:1}}
`;

  function ensureStyle(doc) {
    if (!doc?.head) return;
    let el = doc.getElementById(STYLE_ID);
    if (!el) {
      el = doc.createElement('style');
      el.id = STYLE_ID;
      el.setAttribute('data-ag-owned', '1');
      doc.head.appendChild(el);
    }
    if (el.textContent !== RIG_CSS) el.textContent = RIG_CSS;
  }

  function loadImages(atlas, onReady) {
    const cache = { chars: {}, minis: {}, props: {} };
    let pending = 0;
    const doneOne = () => { pending -= 1; if (pending <= 0 && onReady) onReady(); };
    const loadUri = (uri, assign) => {
      if (!uri || typeof Image !== 'function') return;
      pending += 1;
      const img = new Image();
      img.onload = () => { assign(img); doneOne(); };
      img.onerror = doneOne;
      img.src = uri;
    };

    if (atlas?.chars) {
      for (const [cid, eras] of Object.entries(atlas.chars)) {
        cache.chars[cid] = {};
        for (const [era, poses] of Object.entries(eras)) {
          cache.chars[cid][era] = {};
          for (const [pose, uri] of Object.entries(poses)) loadUri(uri, (im) => { cache.chars[cid][era][pose] = im; });
        }
      }
    }
    if (atlas?.minis) {
      for (const [mid, uri] of Object.entries(atlas.minis)) loadUri(uri, (im) => { cache.minis[mid] = im; });
    }
    if (atlas?.props) {
      for (const [pid, uri] of Object.entries(atlas.props)) loadUri(uri, (im) => { cache.props[pid] = im; });
    }
    loadUri(TEA_SVG_URI, (im) => { cache.props.tea = im; });
    loadUri(HEADSET_SVG_URI, (im) => { cache.props.headset = im; });
    if (pending === 0 && onReady) onReady();
    return cache;
  }

  // Smooth, re-sorting 1D separation solver with optional 2.5D pass-through exemption & per-frame step cap (ZERO teleport pops!)
  function resolveStrictSeparation(bodies, stageMinX, stageMaxX, minGap = 16, canPass = null, maxStep = Infinity) {
    const clampB = (b) => {
      if (!b.locked) b.cx = clamp(b.cx, stageMinX + b.halfW, stageMaxX - b.halfW);
    };
    if (bodies.length < 2) {
      if (bodies.length === 1) clampB(bodies[0]);
      return;
    }
    const origCx = isFin(maxStep) ? bodies.map((b) => b.cx) : null;
    const span = max(60, stageMaxX - stageMinX);
    const totalW = bodies.reduce((s, b) => s + b.halfW * 2, 0);
    const effGap = min(minGap, max(2, (span - totalW) / (bodies.length - 1)));
    const ordered = bodies.slice();
    ordered.forEach(clampB);
    for (let it = 0; it < 12; it++) {
      ordered.sort((a, b) => (a.cx - b.cx) || String(a.ent?.id || '').localeCompare(String(b.ent?.id || '')));
      let moved = false;
      // Check ALL non-exempt overlapping pairs (not just i,i+1) so a walking passerby between two idle chars NEVER hides them from separating!
      for (let i = 0; i < ordered.length - 1; i++) {
        const l = ordered[i];
        for (let j = i + 1; j < ordered.length; j++) {
          const r = ordered[j];
          const req = l.halfW + r.halfW + effGap;
          const dist = r.cx - l.cx;
          if (dist >= req - 0.1) break;
          if (canPass && canPass(l.ent, r.ent)) continue;
          const ov = req - dist;
          moved = true;
          if (l.locked && r.locked) continue;
          if (l.locked) r.cx += ov;
          else if (r.locked) l.cx -= ov;
          else { l.cx -= ov * 0.5; r.cx += ov * 0.5; }
          clampB(l); clampB(r);
        }
      }
      if (!moved) break;
    }
    if (origCx) {
      for (let i = 0; i < bodies.length; i++) {
        if (bodies[i].locked) continue;
        const d = bodies[i].cx - origCx[i];
        if (abs(d) > maxStep) bodies[i].cx = clamp(origCx[i] + (d > 0 ? maxStep : -maxStep), stageMinX + bodies[i].halfW, stageMaxX - bodies[i].halfW);
      }
    }
  }

  function pick(arr) {
    return Array.isArray(arr) && arr.length ? arr[floor(random() * arr.length)] : '';
  }

  // Merge sb6657 ("木柜子") primary unhinged vault + ONLY high-intensity dark/pullHair/cameo MyGO scripts (ZERO mild/polite filler!)
  function buildDialogueVault(win) {
    const sbPack = win?.__mygoDialoguesSb6657 || G?.__mygoDialoguesSb6657 || null;
    const mygoPack = win?.__mygoDialoguesMygo || G?.__mygoDialoguesMygo || null;

    const pairs = {};
    const ensurePair = (k) => (pairs[k] || (pairs[k] = { mygo: [], crychic: [] }));
    const addScript = (list, sc) => {
      if (!Array.isArray(sc) || !sc.length) return;
      const sig = sc[0]?.text || '';
      if (sig && list.some((ex) => ex[0]?.text === sig)) return;
      list.push(sc);
    };
    const isHighIntensity = (sc) => Array.isArray(sc) && sc.some((t) => t && (t.pullHair || t.darkPulse || t.cameo));

    // 1. Prioritize sb6657 unhinged MyGO/Mujica & CRYCHIC boomerang scripts FIRST!
    if (sbPack?.pairDialoguesMygo) {
      for (const [k, scripts] of Object.entries(sbPack.pairDialoguesMygo)) {
        const dst = ensurePair(k);
        if (Array.isArray(scripts)) scripts.forEach((sc) => addScript(dst.mygo, sc));
      }
    }
    if (sbPack?.pairDialoguesCrychic) {
      for (const [k, scripts] of Object.entries(sbPack.pairDialoguesCrychic)) {
        const dst = ensurePair(k);
        if (Array.isArray(scripts)) scripts.forEach((sc) => addScript(dst.crychic, sc));
      }
    }
    // 2. Keep ONLY high-intensity dark / hair-pull / cameo scripts from mygoPack (drop all mild filler!)
    if (mygoPack?.pairDialoguesMygo) {
      for (const [k, scripts] of Object.entries(mygoPack.pairDialoguesMygo)) {
        const dst = ensurePair(k);
        if (Array.isArray(scripts)) scripts.filter(isHighIntensity).forEach((sc) => addScript(dst.mygo, sc));
      }
    }
    // 3. Ensure every CRYCHIC pair has unhinged fallback if needed
    for (const [k, dst] of Object.entries(pairs)) {
      if (!dst.crychic.length && dst.mygo.length) dst.crychic = dst.mygo.slice(0, 2);
    }

    const passBy = {};
    const ensurePass = (k) => (passBy[k] || (passBy[k] = { mygo: [], crychic: [] }));
    if (sbPack?.passByMygo) {
      for (const [k, lines] of Object.entries(sbPack.passByMygo)) {
        if (Array.isArray(lines)) ensurePass(k).mygo.push(...lines);
      }
    }
    if (sbPack?.passByCrychic) {
      for (const [k, lines] of Object.entries(sbPack.passByCrychic)) {
        if (Array.isArray(lines)) ensurePass(k).crychic.push(...lines);
      }
    }
    for (const [k, eras] of Object.entries(PASS_BY_LINES)) {
      const dst = ensurePass(k);
      if (!dst.mygo.length && Array.isArray(eras.mygo)) dst.mygo.push(...eras.mygo);
      if (!dst.crychic.length && Array.isArray(eras.crychic)) dst.crychic.push(...eras.crychic);
    }

    const headStep = { ...HEAD_STEP_BANTER, ...(mygoPack?.headStepBanter || {}) };
    const uturn = {};
    for (const cid of CHAR_ORDER) {
      const sbU = sbPack?.uturnExtra?.[cid] || [];
      uturn[cid] = sbU.length ? sbU.slice() : (UTURN_LINES[cid] || []).slice();
    }
    const extraQuotes = sbPack?.extraQuotes || {};
    return { pairs, passBy, headStep, uturn, extraQuotes };
  }

  function pairKeyOf(idA, idB, pairsDb = PAIR_DIALOGUES) {
    if (pairsDb[`${idA}+${idB}`]) return `${idA}+${idB}`;
    if (pairsDb[`${idB}+${idA}`]) return `${idB}+${idA}`;
    return null;
  }

  let stageUid = 0;

  function mountDualMascotStage(hostEl, options = {}) {
    if (!hostEl) return null;
    const doc = hostEl.ownerDocument;
    const win = doc?.defaultView || (typeof window !== 'undefined' ? window : G);
    ensureStyle(doc);

    const atlas = options.atlas || win?.__mygoMascotAtlas || G?.__mygoMascotAtlas || {};
    const bondMod = win?.__mygoMascotBond || G?.__mygoMascotBond || null;
    const bondStore = bondMod?.createBondStore ? bondMod.createBondStore(win, { storage: options.storage, onChange: options.onBondChange }) : null;
    const vault = buildDialogueVault(win);
    const getQuotePool = (charId, key) => {
      const base = CHAR_PROFILES[charId]?.quotes?.[key] || [];
      const extra = vault.extraQuotes?.[charId]?.[key] || [];
      return extra.length ? [...base, ...extra] : base;
    };
    const stageId = options.stageId || `stage-${++stageUid}`;
    const stageLabel = options.stageLabel || (stageId === 'side' ? '侧边对话' : '主对话');
    const allowEmptyRoster = Boolean(options.allowEmptyRoster);
    const recoilEl = options.recoilEl || null;
    const portalHub = win ? (win.__mygoPortalHub = win.__mygoPortalHub || { stages: new Map(), flying: 0 }) : { stages: new Map(), flying: 0 };

    let era = options.era === 'crychic' ? 'crychic' : 'mygo';
    let bubblesEnabled = options.bubblesEnabled !== false;
    let camp = options.camp || 'claude';
    let streaming = !!options.streaming;
    let streamTier = Number(options.streamTier || 2);
    let hasError = !!options.hasError;
    let reducedMotion = !!options.reducedMotion;
    // Physical patrolling mini critters are intentionally removed; meme objects now appear cleanly as dialogue-triggered cameos!
    let miniPileEnabled = false;
    let activeRosterIds = Array.isArray(options.roster)
      ? options.roster.filter((id) => CHAR_PROFILES[id])
      : ['tomori', 'anon', 'raana', 'soyo', 'taki'];
    if (!allowEmptyRoster && !activeRosterIds.length) activeRosterIds = ['tomori', 'anon', 'raana', 'soyo', 'taki'];
    let dozing = false;
    let disposed = false;
    let parked = false;
    let hiddenMode = Boolean(options.hidden);
    let lastActivityAt = nowMs();
    let habitatPreview = 'auto';
    let scheduleUntil = 0;
    let openFeedMenu = null;
    let activeDramaUntil = 0;
    let nextAutoDialogueAt = nowMs() + 9000 + floor(random() * 6000);
    let nextIdleMutterAt = nowMs() + 18000 + floor(random() * 12000);
    let dialogueSerial = 0;
    let bubbleZSeq = 10;
    const pairDialogueCursor = new Map();
    const pairEncounterCooldown = new Map();
    const pairActionCooldown = new Map();

    const DOZE_AFTER_MS = options.dozeAfterMs || 55000;
    const resolveSizeKey = (val) => {
      if (typeof val === 'string' && SIZE_PRESETS[val]) return val;
      if (typeof val === 'number' && isFin(val)) {
        const hit = Object.values(SIZE_PRESETS).find((s) => s.px === round(val));
        if (hit) return hit.id;
      }
      return DEFAULT_SIZE;
    };
    let sizeKey = resolveSizeKey(options.size);
    let actorCss = SIZE_PRESETS[sizeKey].px;
    const sc = () => actorCss / 80;
    const halfCss = () => actorCss * 0.5;
    const MINI_CSS = 40;
    const dpr = () => min(win?.devicePixelRatio || 1, 2);

    const pendingTimers = new Set();
    const later = (ms, fn) => {
      const id = setTimeout(() => {
        pendingTimers.delete(id);
        if (!disposed) fn();
      }, ms);
      pendingTimers.add(id);
      return id;
    };

    hostEl.replaceChildren?.();
    const stageEl = doc.createElement('div');
    stageEl.className = 'mygo-mascot-stage';
    stageEl.setAttribute('data-mygo-era', era);
    const applyStageSizeVars = () => {
      const k = sc();
      stageEl.setAttribute('data-mygo-size', sizeKey);
      stageEl.style?.setProperty?.('--mygo-sz', `${actorCss}px`);
      stageEl.style?.setProperty?.('--mygo-act-h', `${actorCss + 4}px`);
      stageEl.style?.setProperty?.('--mygo-shw', `${max(18, round(38 * k))}px`);
      stageEl.style?.setProperty?.('--mygo-shh', `${max(4, round(7 * k))}px`);
      stageEl.style?.setProperty?.('--mygo-hab-w', `${max(18, round(28 * k))}px`);
      stageEl.style?.setProperty?.('--mygo-hab-h', `${max(22, round(34 * k))}px`);
    };
    applyStageSizeVars();
    hostEl.appendChild(stageEl);

    const habitatEl = doc.createElement('div');
    habitatEl.className = 'mygo-habitat';
    stageEl.appendChild(habitatEl);

    const miniGroupEl = doc.createElement('div');
    miniGroupEl.className = 'mygo-mini-group';
    stageEl.appendChild(miniGroupEl);

    const fxCanvas = doc.createElement('canvas');
    fxCanvas.className = 'mygo-fx-canvas';
    stageEl.appendChild(fxCanvas);

    // Static, non-vibrating speech bubble layer completely decoupled from actor transforms & canvas repaints!
    const bubbleLayer = doc.createElement('div');
    bubbleLayer.className = 'mygo-bubble-layer';
    stageEl.appendChild(bubbleLayer);

    // Unobtrusive 1-click roof toggle button (zero-CPU sleep when hidden; click or Option+Shift+M to toggle!)
    let toggleBtn = null;
    const syncToggleBtn = () => {
      if (!toggleBtn) return;
      if (hiddenMode) {
        toggleBtn.textContent = '🐧';
        toggleBtn.title = '一键唤出 MyGO 桌宠 (Option+Shift+M)';
        toggleBtn.setAttribute('aria-label', '一键唤出 MyGO 桌宠');
        toggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        toggleBtn.textContent = '×';
        toggleBtn.title = '一键收起桌宠 (Option+Shift+M)';
        toggleBtn.setAttribute('aria-label', '一键收起桌宠');
        toggleBtn.setAttribute('aria-pressed', 'false');
      }
    };
    const setHidden = (nextHidden, notifyCb = false) => {
      const h = Boolean(nextHidden);
      if (h === hiddenMode) {
        if (hiddenMode) stageEl.setAttribute('data-mygo-hidden', '1');
        else stageEl.removeAttribute('data-mygo-hidden');
        syncToggleBtn();
        return hiddenMode;
      }
      hiddenMode = h;
      if (hiddenMode) {
        stageEl.setAttribute('data-mygo-hidden', '1');
        closeFeedMenu();
        activeActors().forEach(hideBubble);
        particles.length = 0;
        if (rafId) { win.cancelAnimationFrame?.(rafId); rafId = 0; }
      } else {
        stageEl.removeAttribute('data-mygo-hidden');
        wakeActivity();
        lastFrameAt = nowMs();
        if (!disposed && !rafId) rafId = win.requestAnimationFrame(loop);
      }
      syncToggleBtn();
      if (notifyCb && typeof options.onHiddenChange === 'function') {
        try { options.onHiddenChange(hiddenMode); } catch {}
      }
      return hiddenMode;
    };
    if (options.showQuickToggle !== false) {
      toggleBtn = doc.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'mygo-toggle-btn';
      toggleBtn.setAttribute('data-mygo-toggle', '1');
      toggleBtn.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); });
      toggleBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        setHidden(!hiddenMode, true);
      });
      stageEl.appendChild(toggleBtn);
      syncToggleBtn();
    }
    if (hiddenMode) stageEl.setAttribute('data-mygo-hidden', '1');

    let imgCache = { chars: {}, minis: {}, props: {} };

    const stageWidth = () => max(200, hostEl.clientWidth || stageEl.clientWidth || 720);
    // Dynamic real visible ceiling height (aligned to conversation pane / window top bar — ZERO mid-air invisible wall!)
    const stageCeilingY = () => {
      try {
        const sr = stageEl.getBoundingClientRect?.();
        if (sr && isFin(sr.bottom) && sr.bottom > 120) {
          let topEdge = 6;
          const pane = stageEl.closest?.('[data-testid="conversation-view"], [data-tiling-pane], [data-testid="side-question-panel"], [data-testid="agent-side-panel"], .stage-pane, .side-conv-box');
          if (pane && pane.getBoundingClientRect) {
            const pr = pane.getBoundingClientRect();
            if (pr && isFin(pr.top) && pr.top >= 0 && pr.top < sr.bottom - 140) topEdge = max(topEdge, pr.top + 4);
          }
          const headroom = sr.bottom - topEdge - actorCss - 6;
          return -clamp(round(headroom), 260, 960);
        }
      } catch {}
      return -520;
    };
    const stageBoundsX = () => {
      const w = stageWidth();
      return { minX: w < 300 ? 6 : 16, maxX: max(140, w - (options.showHabitat === false ? 10 : max(34, round(56 * sc())))) };
    };
    if (options.showHabitat === false) habitatEl.style.display = 'none';

    // Never shake the host composer dialog box or stage frame — ground impact stays purely on canvas dust/shockwave/squash!
    const pulseStageRecoil = () => {};

    // Particles
    const particles = [];
    let atmosphereMode = null;
    let atmosphereUntil = 0;

    const spawnParticles = (kind, cx, cy, count = 8, extra = {}) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= 160) particles.shift();
        if (kind === 'dust') {
          const dir = extra.dir !== undefined ? extra.dir : (i % 2 === 0 ? -1 : 1);
          const spread = extra.spread || 1;
          particles.push({
            kind: 'dust',
            x: cx + dir * (4 + random() * 10),
            y: cy - random() * 5,
            vx: dir * (1.1 + random() * 2.4) * spread,
            vy: -(0.35 + random() * 1.45),
            life: 0,
            maxLife: 18 + floor(random() * 12),
            size: random() < 0.45 ? 6 : 4,
          });
        } else if (kind === 'impactRing') {
          particles.push({
            kind: 'impactRing',
            x: cx,
            y: cy,
            maxW: extra.maxW || 44,
            life: 0,
            maxLife: 15,
            color: extra.color || null,
          });
        } else if (kind === 'blastUp') {
          particles.push({
            kind: 'blastUp',
            x: cx + (i - (count - 1) * 0.5) * 9 + (random() - 0.5) * 4,
            y: cy,
            vy: -(4.2 + random() * 2.6),
            h: 10 + floor(random() * 12),
            life: 0,
            maxLife: 14 + floor(random() * 6),
          });
        } else if (kind === 'skidSpark') {
          const dir = extra.dir || -1;
          particles.push({
            kind: 'skidSpark',
            x: cx + dir * 6,
            y: cy - 2,
            vx: dir * (1.2 + random() * 2.0),
            vy: -(0.8 + random() * 1.5),
            life: 0,
            maxLife: 12 + floor(random() * 8),
            color: i % 2 ? '#facc15' : '#fffbeb',
          });
        } else if (kind === 'hearts' || kind === 'notes' || kind === 'sparks' || kind === 'sweat' || kind === 'vein' || kind === 'q' || kind === 'bang') {
          const ang = -PI * (0.24 + random() * 0.52);
          const spd = 0.75 + random() * 1.35;
          particles.push({
            kind,
            x: cx + (random() - 0.5) * 24,
            y: cy + (random() - 0.5) * 12,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 0.35,
            life: 0,
            maxLife: 34 + floor(random() * 18),
            color: extra.color || ['#77BBDD', '#FF8899', '#EAB308', '#60A5FA', '#4ADE80'][i % 5],
            text: extra.text || (kind === 'hearts' ? '♥' : kind === 'notes' ? (i % 2 ? '♪' : '♫') : kind === 'sparks' ? '✦' : kind === 'sweat' ? '💧' : kind === 'vein' ? '💢' : kind === 'q' ? '?' : '!'),
            size: extra.size || (12 + random() * 4),
          });
        } else if (kind === 'propFly') {
          particles.push({
            kind: 'propFly',
            propKey: extra.propKey,
            x: cx,
            y: cy,
            vx: extra.vx ?? 0,
            vy: extra.vy ?? -4.8,
            rot: 0,
            vrot: extra.vrot ?? 0.2,
            life: 0,
            maxLife: extra.maxLife || 42,
            gravity: extra.gravity ?? 0.25,
            size: extra.size || 36,
          });
        } else if (kind === 'propCameo') {
          particles.push({
            kind: 'propCameo',
            propKey: extra.propKey,
            x: cx,
            y: cy,
            vx: extra.vx ?? 0,
            vy: extra.vy ?? -3.8,
            dir: extra.dir || 1,
            bounced: 0,
            life: 0,
            maxLife: extra.maxLife || 112,
            size: extra.size || 40,
          });
        } else if (kind === 'hairStrand') {
          const dir = i % 2 === 0 ? -1 : 1;
          particles.push({
            kind: 'hairStrand',
            x: cx + (random() - 0.5) * 18,
            y: cy + (random() - 0.5) * 10,
            vx: dir * (1.2 + random() * 2.2),
            vy: -(1.8 + random() * 2.4),
            rot: random() * PI,
            vrot: dir * (0.18 + random() * 0.22),
            color: extra.color || '#EAB308',
            life: 0,
            maxLife: 24 + floor(random() * 14),
          });
        } else if (kind === 'darkAura') {
          particles.push({
            kind: 'darkAura',
            x: cx + (random() - 0.5) * 48,
            y: cy + (random() - 0.5) * 20,
            vx: (random() - 0.5) * 0.45,
            vy: -0.75 - random() * 1.0,
            life: 0,
            maxLife: 30 + floor(random() * 18),
            size: 6 + random() * 7,
          });
        }
      }
    };

    const setAtmosphere = (mode, durMs) => {
      atmosphereMode = mode;
      atmosphereUntil = nowMs() + durMs;
    };

    // Tactile pixel ground-contact impact burst (dust puffs + shockwave line + friction sparks + micro recoil)
    const spawnGroundImpact = (cx, impactSpeed = 4.5, vx = 0, isMini = false) => {
      const heavy = impactSpeed >= 5.2 || abs(vx) >= 4.2;
      const puffN = isMini ? 4 : heavy ? 10 : 6;
      spawnParticles('dust', cx, 0, puffN, { spread: heavy ? 1.25 : 0.9 });
      spawnParticles('impactRing', cx, 0, 1, { maxW: isMini ? 24 : heavy ? 54 : 36 });
      if (heavy && !isMini) {
        spawnParticles('skidSpark', cx, 0, 5, { dir: vx >= 0 ? -1 : 1 });
        pulseStageRecoil();
      }
    };

    // Entities
    const actors = Object.create(null);
    const minis = MINI_DEFS.map((def, idx) => ({
      id: def.id,
      name: def.name,
      quote: def.quote,
      facesLeft: !!def.facesLeft,
      isMini: true,
      x: 18 + idx * 52,
      y: 0,
      vx: 0,
      vy: 0,
      dir: idx % 2 === 0 ? 1 : -1,
      speed: [0.42, 0.54, 0.36][idx],
      rot: 0,
      dragging: false,
      ballistic: false,
      stackedOn: null,
      hopUntil: 0,
      dashUntil: 0,
      lastReactAt: 0,
      bubbleUntil: 0,
      bubbleEl: null,
      el: null,
      ctx: null,
    }));

    // Dialogue-triggered meme pixel object cameo ('pop' beside speaker or 'fling' smacked away!)
    const spawnCameoProp = (propKey, actor, action = 'pop') => {
      if (!propKey || !actor) return;
      const hasAsset = Boolean(
        imgCache.minis[propKey] || imgCache.props[propKey] ||
        atlas?.minis?.[propKey] || atlas?.props?.[propKey] ||
        propKey === 'tea' || propKey === 'headset'
      );
      if (!hasAsset) return;
      const k = sc();
      const facing = actor.mirror ? -1 : 1;
      const cx = clamp(entCx(actor) + facing * round(34 * k), 20, stageWidth() - 20);
      if (action === 'fling') {
        spawnParticles('propFly', entCx(actor) + facing * round(14 * k), (actor.y || 0) - round(34 * k), 1, {
          propKey, vx: facing * 6.8, vy: -6.2, vrot: facing * 0.36, maxLife: 48, size: max(22, round(38 * k)),
        });
        spawnParticles('sparks', entCx(actor) + facing * round(16 * k), (actor.y || 0) - round(36 * k), 4, { color: actor.profile.color });
      } else {
        spawnParticles('propCameo', cx, -10, 1, { propKey, vx: facing * 0.6, vy: -3.8, dir: facing, maxLife: 112, size: max(24, round(40 * k)) });
        spawnParticles('sparks', cx, -round(26 * k), 3, { color: actor.profile.color });
      }
      recordBond('mini_critters', actor.id);
    };

    // Iconic MyGO!!!!! Hair-Pulling Brawl Physics!
    const triggerHairPull = (puller, victim, durMs = 1350) => {
      if (!puller || !victim || puller === victim || puller.dragging || victim.dragging) return false;
      const now = nowMs();
      const k = sc();
      const lungeOff = max(10, round(18 * k));
      const edgePad = max(24, round(42 * k));
      clearPassState(puller);
      clearPassState(victim);
      detachFromStack(puller);
      detachFromStack(victim);
      const pullerLeft = entCx(puller) <= entCx(victim);
      const mid = clamp((entCx(puller) + entCx(victim)) * 0.5, stageBoundsX().minX + edgePad, stageBoundsX().maxX - edgePad);
      // Smooth athletic lunge target (ZERO 1-frame teleport pop!)
      puller.brawlTargetCx = mid + (pullerLeft ? -lungeOff : lungeOff);
      victim.brawlTargetCx = mid + (pullerLeft ? lungeOff : -lungeOff);
      puller.mirror = !pullerLeft;
      victim.mirror = pullerLeft;
      puller.y = victim.y = 0;
      puller.ballistic = victim.ballistic = false;
      puller.strollMode = victim.strollMode = 'idle';

      puller.brawlRole = 'puller';
      puller.brawlPartnerId = victim.id;
      puller.brawlUntil = now + durMs;
      victim.brawlRole = 'victim';
      victim.brawlPartnerId = puller.id;
      victim.brawlUntil = now + durMs;

      puller.overridePose = 'special';
      puller.overrideUntil = max(puller.overrideUntil, now + durMs + 200);
      victim.overridePose = 'dangle';
      victim.overrideUntil = max(victim.overrideUntil, now + durMs + 200);
      victim.shiverUntil = now + durMs;
      if (puller.id === 'soyo') puller.darkAuraUntil = max(puller.darkAuraUntil, now + durMs + 400);

      spawnParticles('vein', entCx(puller), -round(48 * k), 2, { color: '#ef4444' });
      spawnParticles('hairStrand', entCx(victim), -round(46 * k), 6, { color: victim.profile.color });
      spawnParticles('dust', mid, 0, 5, { spread: 1.05 });
      recordBond('hair_pull', [puller.id, victim.id]);
      return true;
    };

    const activeActors = () => activeRosterIds.map((id) => actors[id]).filter(Boolean);
    const allEnts = () => activeActors();
    const getEnt = (id) => actors[id] || null;
    const entHalfW = (e) => (e.isMini ? 17 : max(11, round((activeRosterIds.length >= 5 ? 21 : 26) * sc())));
    const curMinDist = () => max(26, round((activeRosterIds.length >= 5 ? 48 : CHAR_MIN_DIST) * sc()));
    const entCx = (e) => (e.isMini ? 10 + e.x + 20 : e.x + halfCss());
    const setEntCx = (e, cx) => {
      const { minX, maxX } = stageBoundsX();
      const hw = entHalfW(e);
      const c = clamp(cx, minX + hw, maxX - hw);
      if (e.isMini) e.x = c - 30;
      else e.x = c - halfCss();
    };
    // Crisp foot-on-crown head-stepping step height scaled cleanly across xs/sm/md/lg!
    const mountStepH = (holder, rider) => (!holder ? round(48 * sc()) : holder.isMini ? 26 : rider?.isMini ? round(51 * sc()) : max(24, round(52 * sc())));
    const stackDepth = (ent) => {
      let d = 0;
      let cur = ent;
      const seen = new Set();
      while (cur?.stackedOn && !seen.has(cur.stackedOn)) {
        seen.add(cur.stackedOn);
        cur = getEnt(cur.stackedOn);
        d += 1;
      }
      return d;
    };
    const findDirectRider = (holderId) => allEnts().find((e) => e.stackedOn === holderId) || null;
    const getTowerRoot = (id) => {
      let cur = getEnt(id);
      const seen = new Set();
      while (cur?.stackedOn && !seen.has(cur.id)) {
        seen.add(cur.id);
        const base = getEnt(cur.stackedOn);
        if (!base) break;
        cur = base;
      }
      return cur;
    };
    const getTowerMembers = (anyId) => {
      const root = getTowerRoot(anyId);
      if (!root) return [];
      const chain = [root.id];
      let curId = root.id;
      while (chain.length < 10) {
        const nxt = findDirectRider(curId);
        if (!nxt || chain.includes(nxt.id)) break;
        chain.push(nxt.id);
        curId = nxt.id;
      }
      return chain;
    };
    const footYOf = (ent) => {
      if (!ent) return 0;
      let y = 0;
      let cur = ent;
      const seen = new Set([ent.id]);
      while (cur?.stackedOn && !seen.has(cur.stackedOn)) {
        seen.add(cur.stackedOn);
        const base = getEnt(cur.stackedOn);
        if (!base) break;
        y -= mountStepH(base, cur);
        cur = base;
      }
      return (cur ? cur.y || 0 : 0) + y;
    };
    const syncTowerFrom = (root, clampToStage = true) => {
      if (!root) return;
      const chain = getTowerMembers(root.id);
      if (chain.length < 2) return;
      const rcx = entCx(root);
      let yCursor = root.y || 0;
      for (let i = 1; i < chain.length; i++) {
        const prev = getEnt(chain[i - 1]);
        const rider = getEnt(chain[i]);
        if (!rider || rider.dragging) break;
        yCursor -= mountStepH(prev, rider);
        if (clampToStage && !root.dragging) setEntCx(rider, rcx);
        else rider.x = root.x;
        rider.y = yCursor;
        if (root.dragging) {
          rider.rot = root.rot * 0.75;
          rider.balRot = root.rot * 0.45;
          rider.vx = root.vx;
          rider.vy = root.vy;
        }
      }
    };
    const syncStacks = () => {
      for (const root of allEnts()) {
        if (root.stackedOn) continue;
        syncTowerFrom(root, !root.dragging);
      }
    };

    // Single source of truth: is this actor ACTUALLY walking this frame?
    // Prevents passingMap from freezing overlapped actors when dozing / streaming / hasError / reducedMotion / drama interrupts a walk!
    const isTrulyWalking = (a, now) => Boolean(
      a && !reducedMotion && !dozing && !streaming && !hasError &&
      !a.dragging && !a.ballistic && !a.skidding && !a.stackedOn &&
      now >= a.overrideUntil && now >= a.stepBackUntil && now >= a.brawlUntil &&
      a.strollMode === 'walk'
    );

    // Multi-partner 2.5D pass-through map: ONLY exempts separation while at least one actor is TRULY WALKING!
    // If both stop walking for any reason (including dozing/streaming/error/drama), separation smoothly glides them apart at 0.75 px/frame!
    const isActivelyPassing = (a, b, now) => {
      if (!a || !b) return false;
      if ((a.brawlPartnerId === b.id && now < a.brawlUntil) || (b.brawlPartnerId === a.id && now < b.brawlUntil)) return true;
      const inPass = (a.passingMap?.get(b.id) || 0) > now || (b.passingMap?.get(a.id) || 0) > now;
      if (!inPass) return false;
      return isTrulyWalking(a, now) || isTrulyWalking(b, now);
    };

    const clearPassState = (actor) => {
      if (!actor?.passingMap) return;
      for (const pid of actor.passingMap.keys()) {
        const other = actors[pid];
        if (other?.passingMap) {
          other.passingMap.delete(actor.id);
          if (other.passingMap.size === 0) other.depthLayer = 0;
        }
      }
      actor.passingMap.clear();
      actor.depthLayer = 0;
    };

    const enforceCharSeparation = (lockedId = null, maxStep = Infinity) => {
      const now = nowMs();
      const { minX, maxX } = stageBoundsX();
      const grounded = [];
      for (const a of activeActors()) {
        if (a.stackedOn || a.dragging || a.ballistic || a.skidding || now < a.brawlUntil || (a.y || 0) < -3) continue;
        grounded.push({ ent: a, cx: entCx(a), halfW: entHalfW(a), locked: a.id === lockedId });
      }
      const minGap = max(8, round(15 * sc()));
      resolveStrictSeparation(grounded, minX, maxX, minGap, (ea, eb) => isActivelyPassing(ea, eb, now), maxStep);
      for (const g of grounded) if (!g.locked) setEntCx(g.ent, g.cx);
      syncStacks();
    };

    const recordBond = (entryId, who) => {
      if (!bondStore) return;
      const res = bondStore.record(entryId, who, Date.now());
      if (res?.discoveredNew || res?.leveledUpSpecies?.length) {
        const targets = Array.isArray(who) ? who : who ? [who] : activeRosterIds;
        for (const id of targets) {
          const a = actors[id];
          if (a) {
            spawnParticles(res.leveledUpSpecies?.includes(id) ? 'hearts' : 'sparks', entCx(a), (a.y || 0) - round(72 * sc()), res.leveledUpSpecies?.includes(id) ? 8 : 5, { color: a.profile.color });
          }
        }
        if (typeof options.onToast === 'function') {
          const msg = res.leveledUpSpecies?.length
            ? `羁绊升级！${res.leveledUpSpecies.map((id) => CHAR_PROFILES[id]?.name || id).join('、')} 羁绊提升`
            : `解锁新图鉴：${res.item?.title || entryId}`;
          options.onToast(msg);
        }
      }
    };

    // Smoothly track character real movement (walk / drag / throw / skid / stacked ride),
    // while staying 100% ROCK-STEADY during vibration (shiver / hair-pull tug / idle breath / squash / 2.5D depth)!
    const positionBubble = (actor, now, isInit = false) => {
      const b = actor?.bubbleEl;
      if (!b) return;
      const sw = stageWidth();
      const k = sc();
      const cx = round(clamp(entCx(actor), 18, max(18, sw - 18)));
      const yPos = actor.stackedOn ? footYOf(actor) : (actor.y || 0);
      const lift = max(0, round(-yPos));
      const hasRider = Boolean(findDirectRider(actor.id));
      const rootEnt = actor.stackedOn ? getTowerRoot(actor.id) : actor;
      const isLunging = now < actor.brawlUntil && isFin(actor.brawlTargetCx) && abs(actor.brawlTargetCx - entCx(actor)) > 1;
      const isMovingReal = Boolean(
        isLunging || actor.dragging || actor.ballistic || actor.skidding || actor.strollMode === 'walk' || (actor.stepBackUntil > now) ||
        (rootEnt && rootEnt !== actor && (rootEnt.dragging || rootEnt.ballistic || rootEnt.skidding || rootEnt.strollMode === 'walk'))
      );
      const isVibrating = !isInit && !isMovingReal && (now < actor.shiverUntil || now < actor.brawlUntil);
      // Freeze bubble during pure vibration/shiver/brawl tug unless real movement shifts the character!
      if (isVibrating && isFin(actor._bubAnchorCx) && abs(cx - actor._bubAnchorCx) < 6 && abs(lift - (actor._bubAnchorLift || 0)) < 4) {
        return;
      }

      if (b.offsetWidth > 0) actor._bubEstW = round(b.offsetWidth);
      const estW = actor._bubEstW || round(min(144, max(48, String(b.textContent || '').length * 9.5 + 14)));
      const sideOff = max(15, round(28 * k));
      const baseBottom = round(actorCss * 0.85) + 2;
      const sideBottom = max(12, round(24 * k));

      let nextLeft, nextBottom, nextTail = null;
      if (hasRider) {
        if (isInit || !actor._bubSide) actor._bubSide = cx > sw * 0.58 ? 'left' : 'right';
        else if (actor._bubSide === 'right' && cx > sw * 0.72) actor._bubSide = 'left';
        else if (actor._bubSide === 'left' && cx < sw * 0.28) actor._bubSide = 'right';
        if (b.getAttribute('data-side') !== actor._bubSide) b.setAttribute('data-side', actor._bubSide);
        nextLeft = actor._bubSide === 'left'
          ? round(clamp(cx - sideOff - estW, 4, max(4, sw - estW - 4)))
          : round(clamp(cx + sideOff, 4, max(4, sw - estW - 4)));
        nextBottom = sideBottom + lift;
      } else {
        if (actor._bubSide) { actor._bubSide = ''; b.removeAttribute('data-side'); }
        nextLeft = round(clamp(cx - estW * 0.5, 4, max(4, sw - estW - 4)));
        nextTail = round(clamp(cx - nextLeft, 9, max(9, estW - 9)));
        nextBottom = baseBottom + lift;
      }

      if (isInit || actor._bubLeft !== nextLeft) {
        actor._bubLeft = nextLeft;
        b.style.left = `${nextLeft}px`;
      }
      if (isInit || actor._bubBottom !== nextBottom) {
        actor._bubBottom = nextBottom;
        b.style.bottom = `${nextBottom}px`;
      }
      if (nextTail !== null && (isInit || actor._bubTailX !== nextTail)) {
        actor._bubTailX = nextTail;
        b.style.setProperty?.('--tail-x', `${nextTail}px`);
      }
      actor._bubAnchorCx = cx;
      actor._bubAnchorLift = lift;
    };

    const showBubble = (actor, text, durationMs = 2000) => {
      if (!actor?.bubbleEl || !text || !bubblesEnabled) return;
      const now = nowMs();
      const b = actor.bubbleEl;
      b.textContent = text;
      b.style.borderColor = `${actor.profile.color}90`;
      bubbleZSeq += 1;
      b.style.zIndex = String(bubbleZSeq);
      actor._bubSide = '';
      actor._bubEstW = round(b.offsetWidth || min(144, max(48, text.length * 9.5 + 14)));
      actor._bubLeft = null;
      actor._bubBottom = null;
      actor._bubTailX = null;
      b.removeAttribute('data-side');
      positionBubble(actor, now, true);
      b.setAttribute('data-show', '1');
      actor.bubbleUntil = now + durationMs;
    };

    const hideBubble = (actor) => {
      if (!actor?.bubbleEl) return;
      actor.bubbleUntil = 0;
      actor.bubbleEl.removeAttribute('data-show');
    };

    const closeFeedMenu = () => {
      if (openFeedMenu) { openFeedMenu.remove(); openFeedMenu = null; }
    };

    const setActorPose = (actor, pose, durMs, opts = {}) => {
      if (!actor) return;
      const now = nowMs();
      actor.overridePose = pose;
      actor.overrideUntil = now + durMs;
      if (pose !== 'walk') {
        actor.strollMode = 'idle';
        actor.strollUntil = max(actor.strollUntil || 0, now + durMs + 1200);
        clearPassState(actor);
      }
      if (opts.mirror !== undefined) actor.mirror = !!opts.mirror;
      if (opts.patrolDir !== undefined) actor.patrolDir = opts.patrolDir;
      if (opts.darkPulse) actor.darkAuraUntil = now + durMs;
      // Keep emotional shiver ultra-brief (<=240ms) and gentle — zero harsh buzzing!
      if (opts.shiver) actor.shiverUntil = now + min(durMs, 240);
      if (opts.liveBeat) actor.liveBeatUntil = now + durMs;
      if (opts.calm) actor.calmUntil = now + durMs;
      if (opts.squash) { actor.sqX = opts.squash[0]; actor.sqY = opts.squash[1]; }
      if (opts.quote) showBubble(actor, opts.quote, max(1650, min(2800, durMs)));
      if (opts.fx) spawnParticles(opts.fx, entCx(actor), (actor.y || 0) - round(66 * sc()), opts.fxCount || 5, { color: actor.profile.color });
    };

    const createActor = (id, idx) => {
      const profile = CHAR_PROFILES[id];
      const wrap = doc.createElement('div');
      wrap.className = 'mygo-actor';
      wrap.setAttribute('data-char-id', id);
      wrap.setAttribute('role', 'button');
      wrap.setAttribute('aria-label', profile.name);

      const cv = doc.createElement('canvas');
      cv.className = 'mygo-actor-canvas';
      const d = dpr();
      cv.width = round(actorCss * d);
      cv.height = round(actorCss * d);

      const bubble = doc.createElement('div');
      bubble.className = 'mygo-bubble';
      bubbleLayer.appendChild(bubble);

      wrap.appendChild(cv);
      stageEl.insertBefore(wrap, fxCanvas);

      const actor = {
        id,
        profile,
        isMini: false,
        x: 160 + idx * 120,
        y: 0,
        vx: 0,
        vy: 0,
        rot: 0,
        balRot: 0,
        sqX: 1,
        sqY: 1,
        mirror: false,
        patrolDir: idx % 2 === 0 ? 1 : -1,
        dragging: false,
        ballistic: false,
        skidding: false,
        hangUntil: 0,
        _hardSlam: false,
        _crossLanding: false,
        stackedOn: null,
        prevCx: null,
        overridePose: null,
        overrideUntil: 0,
        bubbleUntil: 0,
        darkAuraUntil: 0,
        shiverUntil: 0,
        liveBeatUntil: 0,
        calmUntil: 0,
        pokeCount: 0,
        pokeActionCursor: idx,
        lastPokeAt: 0,
        throws: 0,
        lastThrowAt: 0,
        strollMode: 'idle',
        strollUntil: nowMs() + 1800 + idx * 1300 + floor(random() * 1600),
        passingMap: new Map(),
        depthLayer: 0,
        depthY: 0,
        turnCooldownUntil: 0,
        renderVx: 0,
        walkDist: 0,
        blockedMs: 0,
        _bobY: 0,
        _shX: 0,
        brawlRole: null,
        brawlPartnerId: null,
        brawlUntil: 0,
        stepBackVx: 0,
        stepBackUntil: 0,
        phase: idx * 2.1,
        el: wrap,
        canvas: cv,
        ctx: cv.getContext('2d'),
        bubbleEl: bubble,
      };
      actors[id] = actor;
      bindPointer(actor);
      return actor;
    };

    const dirtyAll = () => {};

    const showMiniBubble = (m, text, durMs = 1700) => {
      if (!m?.bubbleEl || !text || !bubblesEnabled) return;
      m.bubbleEl.textContent = text;
      m.bubbleEl.setAttribute('data-show', '1');
      m.bubbleUntil = nowMs() + durMs;
    };

    const hideMiniBubble = (m) => {
      if (!m?.bubbleEl) return;
      m.bubbleUntil = 0;
      m.bubbleEl.removeAttribute('data-show');
    };

    const mountMiniNodes = () => {
      miniGroupEl.replaceChildren?.();
      miniGroupEl.style.display = 'none';
    };

    const layoutHomePositions = () => {
      const list = activeActors();
      const { minX, maxX } = stageBoundsX();
      const usable = max(160, maxX - minX);
      const leftReserve = usable > 460 && miniPileEnabled ? 130 : 12;
      const rightStart = minX + leftReserve;
      const rightSpan = max(160, maxX - rightStart);
      const maxStep = max(46, round(92 * sc()));
      const step = min(maxStep, max(curMinDist() + 2, rightSpan / max(1, list.length)));
      const totalSpan = step * max(0, list.length - 1);
      const baseCx = rightStart + max(round(36 * sc()), (rightSpan - totalSpan) * 0.5);
      list.forEach((a, i) => {
        if (a.dragging || a.stackedOn) return;
        setEntCx(a, baseCx + i * step);
        a.y = 0;
      });
      enforceCharSeparation();
    };

    const syncRoster = (relayout = true) => {
      const keep = new Set(activeRosterIds);
      for (const oldId of Object.keys(actors)) {
        if (!keep.has(oldId)) {
          clearPassState(actors[oldId]);
          detachFromStack(actors[oldId]);
          actors[oldId].bubbleEl?.remove();
          actors[oldId].el?.remove();
          delete actors[oldId];
        }
      }
      activeRosterIds.forEach((id, idx) => {
        if (!actors[id]) createActor(id, idx);
      });
      if (relayout) layoutHomePositions();
    };

    // Habitat rendering
    const resolveHabitatMode = () => {
      if (habitatPreview !== 'auto') return habitatPreview;
      if (Date.now() < scheduleUntil) return 'hourglass';
      if (era === 'crychic') return 'rainWindow';
      const h = new Date().getHours();
      if (h >= 21 || h < 6) return 'planetarium';
      if (h < 11) return 'ringCoffee';
      if (h < 16) return 'treasureBox';
      return 'ampSpeaker';
    };

    const renderHabitat = () => {
      const mode = resolveHabitatMode();
      const def = HABITAT_DEFS[mode] || HABITAT_DEFS.planetarium;
      habitatEl.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(def.svg)}")`;
      habitatEl.title = def.name;
      if (def.light) habitatEl.setAttribute('data-light', def.light);
      else habitatEl.removeAttribute('data-light');
    };

    // Alternating Multi-Turn Pair Encounter Dialogue Runner (ZERO teleport snaps!)
    const runPairDialogue = (actorA, actorB, forcedScriptIdx = null, opts = {}) => {
      if (!actorA || !actorB || actorA === actorB) return false;
      const pKey = pairKeyOf(actorA.id, actorB.id, vault.pairs);
      if (!pKey) return false;
      const eraPool = vault.pairs[pKey]?.[era]?.length ? vault.pairs[pKey][era] : vault.pairs[pKey]?.mygo;
      if (!eraPool?.length) return false;

      const now = nowMs();
      const serial = (dialogueSerial += 1);
      const cursorKey = `${pKey}:${era}`;
      const curIdx = forcedScriptIdx !== null
        ? ((forcedScriptIdx % eraPool.length) + eraPool.length) % eraPool.length
        : (pairDialogueCursor.get(cursorKey) || 0) % eraPool.length;
      pairDialogueCursor.set(cursorKey, curIdx + 1);
      const script = eraPool[curIdx];

      clearPassState(actorA);
      clearPassState(actorB);
      detachFromStack(actorA);
      detachFromStack(actorB);
      actorA.skidding = actorB.skidding = false;
      actorA.stepBackUntil = actorB.stepBackUntil = 0;
      actorA.hangUntil = actorB.hangUntil = 0;

      const leftEnt = entCx(actorA) <= entCx(actorB) ? actorA : actorB;
      const rightEnt = leftEnt === actorA ? actorB : actorA;
      // Preserve natural positions on walking encounters (ZERO teleport pop!); only face each other cleanly
      const kDlg = sc();
      if (opts.reposition === true && abs(entCx(rightEnt) - entCx(leftEnt)) > max(96, round(160 * kDlg))) {
        const padDlg = max(36, round(64 * kDlg));
        const offDlg = max(18, round(34 * kDlg));
        const midCx = clamp((entCx(actorA) + entCx(actorB)) * 0.5, stageBoundsX().minX + padDlg, stageBoundsX().maxX - padDlg);
        setEntCx(leftEnt, midCx - offDlg);
        setEntCx(rightEnt, midCx + offDlg);
        leftEnt.y = rightEnt.y = 0;
        leftEnt.ballistic = rightEnt.ballistic = false;
        enforceCharSeparation(null, 0.45);
      } else {
        leftEnt.y = rightEnt.y = 0;
        leftEnt.ballistic = rightEnt.ballistic = false;
      }

      // Face each other cleanly
      leftEnt.mirror = false;
      rightEnt.mirror = true;

      let totalMs = 0;
      for (const turn of script) totalMs += (turn.holdMs || 1950) + 180;
      activeDramaUntil = now + totalMs + 400;
      pairEncounterCooldown.set(pKey, now + totalMs + 28000);
      pairActionCooldown.set(pKey, now + totalMs + 6000);
      nextAutoDialogueAt = now + totalMs + 20000 + floor(random() * 12000);

      // Pause ALL bystander walkers cleanly during active drama; clearPassState lets smooth separation (0.95 px/frame) glide any overlapping pair apart in ~0.4s without bulldozing crowds!
      for (const other of activeActors()) {
        if (other !== leftEnt && other !== rightEnt && other.strollMode === 'walk') {
          other.strollMode = 'idle';
          clearPassState(other);
          other.strollUntil = max(other.strollUntil, now + totalMs + 800);
        }
      }

      // Keep both in attentive facing stance during conversation
      setActorPose(leftEnt, 'idle', totalMs + 250, { calm: true, mirror: false });
      setActorPose(rightEnt, 'idle', totalMs + 250, { calm: true, mirror: true });
      hideBubble(leftEnt);
      hideBubble(rightEnt);

      let offset = 60;
      script.forEach((turn) => {
        const speaker = turn.who === actorA.id ? actorA : turn.who === actorB.id ? actorB : (turn.who === 'A' ? actorA : actorB);
        const listener = speaker === actorA ? actorB : actorA;
        const hold = turn.holdMs || 1950;
        later(offset, () => {
          if (serial !== dialogueSerial || speaker.dragging || listener.dragging) return;
          hideBubble(listener);
          if (turn.rain) setAtmosphere('rain', hold + 900);
          if (turn.petals) setAtmosphere('petals', hold + 900);
          if (turn.darkPulse) spawnParticles('darkAura', entCx(speaker), -round(46 * sc()), 10);
          if (turn.cameo) spawnCameoProp(turn.cameo, speaker, turn.cameoAction || 'pop');
          setActorPose(speaker, turn.pose || (turn.pullHair ? 'special' : 'idle'), hold + 120, {
            calm: true,
            darkPulse: !!turn.darkPulse,
            shiver: !!turn.shiver,
            quote: turn.text,
            mirror: speaker === rightEnt,
          });
          if (turn.pullHair) triggerHairPull(speaker, listener, min(1450, hold));
        });
        offset += hold + 180;
      });

      recordBond('pair_dialogue', [actorA.id, actorB.id]);
      if (pKey === 'soyo+sakiko' && era === 'mygo' && curIdx === 0) recordBond('rain_farewell', ['soyo', 'sakiko']);
      if (pKey === 'soyo+mutsumi' && era === 'mygo') recordBond('mutsumi_cucumber', ['soyo', 'mutsumi']);
      if (pKey === 'tomori+taki') recordBond('taki_guard', ['taki', 'tomori']);
      if (era === 'crychic') recordBond('crychic_memory', [actorA.id, actorB.id]);
      return true;
    };

    // Feeding system (Soyo cucumber reject + Sakiko customer-service headset breakdown!)
    const feedActor = (actor, itemId = null) => {
      if (!actor || actor.isMini || disposed) return false;
      closeFeedMenu();
      wakeActivity();
      const item = itemId || actor.profile.favoriteFeed || 'tea';
      const feedMeta = FEED_ITEMS.find((f) => f.id === item) || FEED_ITEMS[0];
      const cx = entCx(actor);
      const fy = actor.y || 0;

      // Landmine 1: Soyo + Cucumber!
      if (actor.id === 'soyo' && item === 'cucumber') {
        setActorPose(actor, 'special', 3200, {
          calm: true, darkPulse: true, shiver: true, squash: [1.06, 0.94],
          quote: pick(actor.profile.quotes.feedCucumber),
        });
        const kFeed = sc();
        spawnParticles('darkAura', cx, fy - round(48 * kFeed), 14);
        spawnParticles('propFly', cx, fy - round(42 * kFeed), 1, {
          propKey: 'cucumber', vx: actor.mirror ? -6.8 : 6.8, vy: -6.2, vrot: 0.4, maxLife: 46, size: max(20, round(32 * kFeed)),
        });
        setAtmosphere('dark', 2200);
        recordBond('cucumber_reject', 'soyo');
        return true;
      }

      // Landmine 2: Sakiko + Customer Service Headset!
      if (actor.id === 'sakiko' && item === 'headset') {
        const kFeed = sc();
        setActorPose(actor, 'dangle', 3000, {
          calm: true, shiver: true, squash: [1.05, 0.95],
          quote: pick(actor.profile.quotes.feedHeadset),
          fx: 'sweat', fxCount: 6,
        });
        spawnParticles('propFly', cx + round(22 * kFeed), fy - round(76 * kFeed), 1, {
          propKey: 'headset', vx: -1.4, vy: -1.4, vrot: 0.05, gravity: 0.14, maxLife: 24, size: max(18, round(28 * kFeed)),
        });
        recordBond('customer_service', 'sakiko');
        return true;
      }

      // Special 3: Raana + Parfait (happy hop -> liquid cat melt!) or dislikes (turns & steps back)
      if (actor.id === 'raana' && item === 'parfait') {
        if (!actor.stackedOn && !actor.ballistic) launchBallistic(actor, 0, -4.2, { hardSlam: false });
        setActorPose(actor, 'happy', 1500, { calm: true, quote: pick(actor.profile.quotes.feedParfait), fx: 'hearts', fxCount: 5 });
        later(1450, () => {
          if (!disposed && !actor.dragging) setActorPose(actor, 'special', 2000, { calm: true, quote: '……吃饱了。（原地融化成液态猫）', fx: 'hearts', fxCount: 3 });
        });
        recordBond('raana_cat', 'raana');
        return true;
      }
      if (actor.id === 'raana' && (item === 'cucumber' || item === 'tea')) {
        actor.mirror = !actor.mirror;
        if (!actor.stackedOn) { actor.stepBackVx = (actor.mirror ? -1 : 1) * 1.6; actor.stepBackUntil = nowMs() + 240; }
        setActorPose(actor, 'idle', 2000, { calm: true, quote: pick(actor.profile.quotes[item === 'cucumber' ? 'feedCucumber' : 'feedTea']), fx: 'sweat', fxCount: 2 });
        recordBond('poke', 'raana');
        return true;
      }

      // Special 4: Anon + Parfait/Headset (selfie excitement hop!)
      if (actor.id === 'anon' && (item === 'parfait' || item === 'headset')) {
        if (!actor.stackedOn && !actor.ballistic) launchBallistic(actor, 0, -4.4, { hardSlam: false });
        setActorPose(actor, 'happy', 2200, { calm: true, quote: pick(actor.profile.quotes[item === 'parfait' ? 'feedParfait' : 'feedHeadset']), fx: 'sparks', fxCount: 6 });
        recordBond(item === 'parfait' ? 'feed_parfait' : 'feed_favorite', 'anon');
        return true;
      }

      // Special 5: Mutsumi + Cucumber (deadpan bliss + pops a second cucumber cameo!)
      if (actor.id === 'mutsumi' && item === 'cucumber') {
        setActorPose(actor, 'happy', 2300, { calm: true, quote: pick(actor.profile.quotes.feedCucumber), fx: 'hearts', fxCount: 4 });
        spawnCameoProp('cucumberPot', actor, 'pop');
        recordBond('mutsumi_cucumber', 'mutsumi');
        return true;
      }

      // Special 6: Taki + Pebble (shy turn-away for Tomori!)
      if (actor.id === 'taki' && item === 'pebble') {
        const origM = actor.mirror;
        actor.mirror = !origM;
        setActorPose(actor, 'idle', 2200, { calm: true, quote: pick(actor.profile.quotes.feedPebble), fx: 'hearts', fxCount: 3 });
        later(650, () => { if (!actor.dragging && actor.strollMode !== 'walk') actor.mirror = origM; });
        recordBond('feed_favorite', 'taki');
        return true;
      }

      const kFeed = sc();
      spawnParticles('propFly', cx + (actor.mirror ? -round(24 * kFeed) : round(24 * kFeed)), fy - round(74 * kFeed), 1, {
        propKey: feedMeta.propKey, vx: actor.mirror ? 1.3 : -1.3, vy: -1.2, vrot: 0.06, gravity: 0.14, maxLife: 24, size: max(18, round(28 * kFeed)),
      });

      const isFav = item === actor.profile.favoriteFeed;
      const qMap = { pebble: 'feedPebble', parfait: 'feedParfait', cucumber: 'feedCucumber', tea: 'feedTea', headset: 'feedHeadset' };
      const pose = item === 'headset' ? 'idle' : isFav ? 'happy' : item === 'cucumber' && actor.id === 'sakiko' ? 'special' : 'happy';
      setActorPose(actor, pose, 2300, {
        calm: true,
        squash: [1.06, 0.95],
        quote: pick(actor.profile.quotes[qMap[item] || 'feedTea']),
        fx: isFav ? 'hearts' : 'sparks',
        fxCount: isFav ? 6 : 4,
      });
      if (actor.id === 'raana' && item === 'parfait') recordBond('raana_cat', 'raana');
      else if (actor.id === 'mutsumi' && item === 'cucumber') recordBond('mutsumi_cucumber', 'mutsumi');
      else if (item === 'parfait') recordBond('feed_parfait', actor.id);
      else if (isFav) recordBond('feed_favorite', actor.id);
      else recordBond('poke', actor.id);
      return true;
    };

    const showFeedWheel = (actor) => {
      closeFeedMenu();
      const menu = doc.createElement('div');
      menu.className = 'mygo-feed-menu';
      const cx = clamp(entCx(actor), 156, max(156, stageWidth() - 156));
      menu.style.left = `${cx}px`;
      menu.style.top = `${max(6, 84 - round(actorCss * 0.92) + (actor.y || 0) - 6)}px`;

      const row = doc.createElement('div');
      row.className = 'mygo-feed-row';
      for (const f of FEED_ITEMS) {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'mygo-feed-btn';
        const imgUri = f.propKey === 'tea' ? TEA_SVG_URI : f.propKey === 'headset' ? HEADSET_SVG_URI : atlas?.props?.[f.propKey];
        if (imgUri) {
          const im = doc.createElement('img');
          im.src = imgUri; im.alt = f.label;
          btn.appendChild(im);
        } else {
          const sp = doc.createElement('span');
          sp.textContent = f.emoji; sp.style.fontSize = '18px';
          btn.appendChild(sp);
        }
        const lbl = doc.createElement('span');
        lbl.textContent = f.label;
        btn.appendChild(lbl);
        btn.addEventListener('click', (ev) => { ev.stopPropagation(); feedActor(actor, f.id); });
        row.appendChild(btn);
      }
      menu.appendChild(row);

      if (options.showQuickSwitch !== false) {
        const pRow = doc.createElement('div');
        pRow.className = 'mygo-preset-row';
        for (const [key, label] of [['mygo5', '🎸 MyGO 5人'], ['crychic5', '🌸 CRYCHIC白裙'], ['all7', '✨ 全7人']]) {
          const pb = doc.createElement('button');
          pb.type = 'button';
          pb.className = 'mygo-preset-pill';
          pb.textContent = label;
          pb.addEventListener('click', (ev) => {
            ev.stopPropagation();
            closeFeedMenu();
            const pre = BAND_PRESETS[key];
            if (typeof options.onPresetSelect === 'function') options.onPresetSelect(key, pre);
            else {
              era = pre.era;
              stageEl.setAttribute('data-mygo-era', era);
              activeRosterIds = pre.roster.slice();
              syncRoster();
              renderHabitat();
              setAtmosphere(era === 'crychic' ? 'petals' : 'live', 2200);
            }
          });
          pRow.appendChild(pb);
        }
        const hidePill = doc.createElement('button');
        hidePill.type = 'button';
        hidePill.className = 'mygo-preset-pill';
        hidePill.textContent = '😴 收起';
        hidePill.title = '一键收起桌宠 (Option+Shift+M)';
        hidePill.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeFeedMenu();
          setHidden(true, true);
        });
        pRow.appendChild(hidePill);
        menu.appendChild(pRow);
      }

      stageEl.appendChild(menu);
      openFeedMenu = menu;
    };

    // Flagship Multi-Beat Band Dramas (Authentic Gravity Vibe — Calm, Dramatic, Iconic!)
    const runDrama = (kind) => {
      const now = nowMs();
      wakeActivity();
      const tomori = actors.tomori;
      const soyo = actors.soyo;
      const sakiko = actors.sakiko;
      const anon = actors.anon;
      const raana = actors.raana;
      const taki = actors.taki;
      const mutsumi = actors.mutsumi;

      // New Phase 2 Signature Dramas!
      if (kind === 'takiProtect' && taki) {
        activeDramaUntil = now + 3800;
        activeActors().forEach(hideBubble);
        setActorPose(taki, 'special', 2600, { calm: true, quote: '谁敢让灯为难，先过我椎名立希这关！', fx: 'bang', fxCount: 4 });
        if (tomori) later(1300, () => setActorPose(tomori, 'happy', 2000, { calm: true, quote: '立希酱……谢谢你一直护着我……', fx: 'hearts', fxCount: 4 }));
        recordBond('taki_guard', tomori ? ['taki', 'tomori'] : 'taki');
        return true;
      }
      if (kind === 'anonEscape' && anon) {
        activeDramaUntil = now + 3600;
        activeActors().forEach(hideBubble);
        setActorPose(anon, 'special', 2200, { calm: true, shiver: true, quote: '气氛太沉重啦！！Anon Tokyo 申请紧急逃回英国！！', fx: 'sweat', fxCount: 5 });
        if (taki) later(1350, () => { hideBubble(anon); setActorPose(taki, 'special', 1900, { calm: true, quote: '千早爱音！不许临阵脱逃，给我站住！', fx: 'vein', fxCount: 4 }); });
        recordBond('anon_london', 'anon');
        return true;
      }
      if (kind === 'raanaParfait' && raana) {
        activeDramaUntil = now + 3600;
        activeActors().forEach(hideBubble);
        feedActor(raana, 'parfait');
        later(1700, () => {
          if (disposed || raana.dragging) return;
          setActorPose(raana, 'special', 2200, { calm: true, quote: '……吃饱了。（原地融化成液态猫）', fx: 'hearts', fxCount: 4 });
        });
        return true;
      }
      if (kind === 'mutsumiCucumber' && mutsumi) {
        if (soyo) return runPairDialogue(soyo, mutsumi, 0);
        setActorPose(mutsumi, 'happy', 2400, { calm: true, quote: '……刚摘的黄瓜，给你。', fx: 'sparks', fxCount: 4 });
        recordBond('mutsumi_cucumber', 'mutsumi');
        return true;
      }
      if (kind === 'anonSaint' && anon) {
        const serial = (dialogueSerial += 1);
        activeDramaUntil = now + 5400;
        activeActors().forEach(hideBubble);
        setActorPose(anon, 'happy', 1900, { calm: true, quote: '好！今天也由圣爱音把大家凝聚在一起♪', fx: 'sparks', fxCount: 4 });
        later(1700, () => {
          if (serial !== dialogueSerial) return;
          hideBubble(anon);
          if (soyo) setActorPose(soyo, 'special', 1800, { calm: true, darkPulse: true, quote: '……可是我还是忘不了 CRYCHIC 啊。' });
          else if (tomori) setActorPose(tomori, 'idle', 1800, { calm: true, quote: '爱音酱……能一辈子不离开我吗……' });
        });
        later(3400, () => {
          if (serial !== dialogueSerial) return;
          if (soyo) hideBubble(soyo);
          if (tomori) hideBubble(tomori);
          setActorPose(anon, 'special', 2200, { calm: true, shiver: true, quote: '全员都是重力女，就我一个正常人扛全队啊！！', fx: 'sweat', fxCount: 5 });
          recordBond('anon_london', 'anon');
        });
        return true;
      }
      if (kind === 'hairPull') {
        const serial = (dialogueSerial += 1);
        const preferred = [
          ['soyo', 'sakiko', '别想逃走啊小祥！把 CRYCHIC 还给我！！', '放、放肆！！别扯大小姐的纵卷发！！'],
          ['taki', 'anon', '千早爱音！不练琴还敢自拍，头发伸过来！！', '疼疼疼！！椎名立希别扯我刘海啊！！'],
          ['taki', 'soyo', '长崎爽世，你到底利用了灯多久？！', '松手啊立希！我的头发要被扯乱了！！'],
          ['soyo', 'anon', '爱音酱……笑够了吗？我可没同意组什么新乐队。', '呜哇爽世黑化扯人头发啦！救命啊灯！！'],
          ['soyo', 'mutsumi', '若叶睦！你明知道小祥在哪里却不告诉我！！', '……疼。别扯……黄瓜要掉了。'],
          ['taki', 'sakiko', '丰川祥子！把灯弄哭之后一句交代都没有吗？！', '无礼！！立刻把你的脏手从我头发上拿开！！'],
        ];
        const matches = preferred.filter((cand) => actors[cand[0]] && actors[cand[1]]);
        const p = matches.length ? matches[(pairDialogueCursor.get('__hairPull') || 0) % matches.length] : null;
        if (matches.length) pairDialogueCursor.set('__hairPull', (pairDialogueCursor.get('__hairPull') || 0) + 1);
        const list = activeActors();
        const puller = p ? actors[p[0]] : list[0];
        const victim = p ? actors[p[1]] : list[1];
        if (!puller || !victim) return false;
        const line1 = p ? p[2] : `站住！${victim.profile.name}你给我解释清楚！！`;
        const line2 = p ? p[3] : `疼疼疼！！别扯我头发啊${puller.profile.name}！！`;
        activeDramaUntil = now + 4200;
        activeActors().forEach(hideBubble);
        triggerHairPull(puller, victim, 1850);
        showBubble(puller, line1, 1850);
        later(1050, () => {
          if (serial !== dialogueSerial || victim.dragging) return;
          hideBubble(puller);
          showBubble(victim, line2, 2000);
        });
        return true;
      }
      if (kind === 'bandNaming') {
        const serial = (dialogueSerial += 1);
        activeDramaUntil = now + 5400;
        activeActors().forEach(hideBubble);
        if (anon) setActorPose(anon, 'happy', 1900, { calm: true, quote: '队名我想好了！就叫「Anon Tokyo」怎么样♪', fx: 'sparks', fxCount: 4 });
        later(1750, () => {
          if (serial !== dialogueSerial) return;
          if (anon) hideBubble(anon);
          if (taki) setActorPose(taki, 'special', 1800, { calm: true, quote: '哈？！立刻否决！你脑子里只有自己名字吗！', fx: 'vein', fxCount: 4 });
          else if (soyo) setActorPose(soyo, 'idle', 1800, { calm: true, quote: '呵呵……这个队名稍微有点太个人主义了哦。' });
        });
        later(3500, () => {
          if (serial !== dialogueSerial) return;
          if (taki) hideBubble(taki);
          if (soyo) hideBubble(soyo);
          if (tomori) setActorPose(tomori, 'happy', 2200, { calm: true, quote: '迷失也没关系……叫「MyGO!!!!!」，好不好？', fx: 'hearts', fxCount: 5 });
          recordBond('lifetime_band', activeRosterIds);
        });
        return true;
      }

      // 1. Soyo x Sakiko Iconic Rain Scene ("什么都愿意做 / 满脑子都只想着自己呢") vs CRYCHIC Warmth
      if (kind === 'rainFarewell' || kind === 'soyoSakiko') {
        if (!soyo || !sakiko) return false;
        return runPairDialogue(soyo, sakiko, 0);
      }

      // 2. Full 4-Beat "为什么要演奏春日影？！" Scene!
      if (kind === 'haruhikage') {
        const serial = (dialogueSerial += 1);
        activeDramaUntil = now + 6600;
        activeActors().forEach(hideBubble);
        if (era === 'crychic') {
          setAtmosphere('petals', 5400);
          for (const a of activeActors()) {
            setActorPose(a, 'work', 5000, { calm: true, liveBeat: true, fx: 'notes', fxCount: 4 });
          }
          if (tomori) showBubble(tomori, '♪ 枯萎的花朵，终究也会向阳绽放……', 2000);
          later(1800, () => {
            if (serial !== dialogueSerial) return;
            activeActors().forEach(hideBubble);
            if (soyo) showBubble(soyo, '♪ 最珍贵的春日影……不想结束呢。', 1800);
          });
          later(3500, () => {
            if (serial !== dialogueSerial) return;
            activeActors().forEach(hideBubble);
            if (sakiko) setActorPose(sakiko, 'happy', 2200, { calm: true, quote: '嗯，五个人一起把春日影唱给更多人听吧♪' });
          });
          recordBond('crychic_memory', activeRosterIds);
        } else {
          // Beat 1: Tomori grips her stand mic and sings while MyGO members play their own instruments!
          if (tomori) setActorPose(tomori, 'work', 1700, { calm: true, liveBeat: true, quote: '♪ 枯萎的花朵，也终将绽放……', fx: 'notes', fxCount: 5 });
          if (anon) setActorPose(anon, 'work', 2800, { calm: true, liveBeat: true });
          if (raana) setActorPose(raana, 'work', 2800, { calm: true, liveBeat: true });
          if (taki) setActorPose(taki, 'work', 2800, { calm: true, liveBeat: true });
          // Beat 2: Sakiko freezes & opens umbrella
          later(1400, () => {
            if (serial !== dialogueSerial) return;
            setAtmosphere('rain', 4800);
            if (sakiko) setActorPose(sakiko, 'special', 4600, { calm: true, quote: '……这首曲子……怎么会……！' });
          });
          // Beat 3: Soyo snaps into Dark Soyo!!
          later(2800, () => {
            if (serial !== dialogueSerial) return;
            setAtmosphere('dark', 3600);
            if (soyo) {
              setActorPose(soyo, 'special', 3600, { calm: true, darkPulse: true, shiver: true, quote: '……为什么要演奏春日影？！' });
              spawnParticles('darkAura', entCx(soyo), -48, 18);
            }
          });
          // Beat 4: Tomori/Anon/Mutsumi reaction!
          later(4500, () => {
            if (serial !== dialogueSerial) return;
            if (soyo) hideBubble(soyo);
            if (mutsumi) setActorPose(mutsumi, 'special', 2200, { calm: true, quote: '……我从来，没有觉得乐队开心过。' });
            else if (anon) setActorPose(anon, 'special', 2200, { calm: true, shiver: true, quote: '诶？！大家怎么突然修罗场了？！' });
            else if (tomori) setActorPose(tomori, 'special', 2200, { calm: true, shiver: true, quote: '诶？！小爽……对、对不起……！' });
            recordBond('haruhikage_shock', activeRosterIds);
          });
        }
        return true;
      }

      // 3. Restrained, Heavy, Authentic "一辈子组乐队" (NOT hyperactive bouncing!)
      if (kind === 'lifetimeBand') {
        const serial = (dialogueSerial += 1);
        activeDramaUntil = now + 5400;
        activeActors().forEach(hideBubble);
        if (tomori) {
          setActorPose(tomori, 'idle', 2400, { calm: true, shiver: true, quote: '那个……能和我，一辈子组乐队吗……？' });
        }
        later(2000, () => {
          if (serial !== dialogueSerial) return;
          if (tomori) hideBubble(tomori);
          if (soyo) {
            setActorPose(soyo, era === 'crychic' ? 'happy' : 'idle', 2000, {
              calm: true,
              quote: era === 'crychic' ? '嗯……一辈子在一起哦，灯。' : '……「一辈子」，别那么轻易说出口啊。',
              fx: era === 'crychic' ? 'hearts' : 'sweat', fxCount: 3,
            });
          }
        });
        later(3700, () => {
          if (serial !== dialogueSerial) return;
          if (soyo) hideBubble(soyo);
          if (sakiko) {
            setActorPose(sakiko, era === 'crychic' ? 'happy' : 'special', 2200, {
              calm: true,
              quote: era === 'crychic' ? '真是沉重呢，小灯。不过，现在的我愿意答应你。' : '背负他人的人生……你真的有那份觉悟吗？',
            });
          }
          recordBond('lifetime_band', activeRosterIds);
        });
        return true;
      }

      // 4. Customer Service Sakiko Easter Egg
      if (kind === 'customerService' && sakiko) {
        return feedActor(sakiko, 'headset');
      }

      // 5. Focused Mini Live — EVERY member plays their OWN canonical instrument!
      if (kind === 'liveEncore') {
        const serial = (dialogueSerial += 1);
        const LIVE_LINES = {
          tomori: '♪（紧握立式麦克风）迷失也没关系，把呐喊唱出来……！',
          anon: '♪ 粉红电吉他登场！快看爱音酱苦练的和弦扫弦！',
          raana: '♪（翠绿电吉他高速速弹炸裂全场！）……有趣。',
          soyo: '♪ 四弦贝斯的沉重低音，会牢牢托住整支乐队哦。',
          taki: '♪（军鼓过门 + 金镲炸响！）都别抢拍，跟紧我的鼓点！',
          sakiko: '♪ 键盘全速展开——忘掉一切，沉醉于旋律吧！',
          mutsumi: '♪（清冷精准的七弦电吉他分解和弦）……在弹了。',
        };
        activeDramaUntil = now + 4800;
        setAtmosphere('live', 4800);
        const list = activeActors();
        list.forEach(hideBubble);
        for (const a of list) {
          setActorPose(a, 'work', 4500, { calm: true, liveBeat: true, fx: 'notes', fxCount: 4 });
        }
        // Stagger 2 clean vocal/instrument callouts so bubbles never overlap!
        const lead = tomori || sakiko || list[0];
        const second = list.find((a) => a !== lead && (a.id === 'raana' || a.id === 'taki' || a.id === 'soyo' || a.id === 'anon' || a.id === 'mutsumi')) || list[1];
        if (lead) showBubble(lead, LIVE_LINES[lead.id] || '♪ 全员演奏开始！', 2200);
        if (second) {
          later(2100, () => {
            if (serial !== dialogueSerial || second.dragging) return;
            if (lead) hideBubble(lead);
            showBubble(second, LIVE_LINES[second.id] || '♪ 演奏继续！', 2200);
          });
        }
        recordBond('live_encore', activeRosterIds);
        return true;
      }

      // 6. Tomori's Weird Collection (Pillbug / Band-aid / Penguin Leaf)
      if (kind === 'tomoriTreasure' && tomori) {
        const buddy = soyo || sakiko;
        if (buddy) return runPairDialogue(tomori, buddy, 0);
        setActorPose(tomori, 'happy', 2600, { calm: true, quote: '你看……这片落叶的形状，像一只小企鹅呢。', fx: 'sparks', fxCount: 4 });
        recordBond('tomori_pebble', 'tomori');
        return true;
      }

      // 7. Random Pair Chat Demo button
      if (kind === 'pairChat') {
        const list = activeActors();
        if (list.length < 2) return false;
        const i = floor(random() * list.length);
        const j = (i + 1 + floor(random() * (list.length - 1))) % list.length;
        return runPairDialogue(list[i], list[j]);
      }

      return false;
    };

    const trySnapHeadStep = (mover) => {
      const moverChain = getTowerMembers(mover.id);
      const mcx = entCx(mover);
      const mfy = mover.y || 0;
      for (const cand of allEnts()) {
        const root = getTowerRoot(cand.id);
        if (!root || moverChain.includes(root.id) || root.dragging || root.ballistic || root.skidding || (root.passingMap && root.passingMap.size > 0)) continue;
        const baseChain = getTowerMembers(root.id);
        if (baseChain.length + moverChain.length > 7) continue;
        const top = getEnt(baseChain[baseChain.length - 1]);
        if (!top || top.dragging || top.ballistic) continue;
        const perchY = footYOf(top) - mountStepH(top, mover);
        const kSnap = sc();
        const snapX = max(20, round(34 * kSnap));
        const snapDown = max(18, round(30 * kSnap));
        const snapUp = max(24, round(40 * kSnap));
        if (abs(mcx - entCx(top)) <= snapX && mfy <= perchY + snapDown && mfy >= perchY - snapUp) {
          // Hilarious Easter Egg: putting walking cucumber pot on Soyo's head -> instant Dark Soyo shake-off!!
          if (mover.isMini && mover.id === 'cucumberPot' && top.id === 'soyo') {
            mover.stackedOn = null;
            mover.y = perchY;
            launchBallistic(mover, top.mirror ? -6.4 : 6.4, -5.8);
            setActorPose(top, 'special', 2600, { calm: true, darkPulse: true, shiver: true, squash: [1.12, 0.88], quote: '……快把这盆黄瓜从我头上拿下去！！' });
            spawnParticles('darkAura', entCx(top), -38, 12);
            recordBond('cucumber_reject', 'soyo');
            return true;
          }
          mover.stackedOn = top.id;
          mover.y = 0;
          mover.vx = mover.vy = mover.rot = 0;
          mover.ballistic = false;
          mover.skidding = false;
          mover.strollMode = 'idle';
          clearPassState(mover);
          if (mover.overridePose === 'walk') mover.overridePose = null;
          top.sqX = 1.07; top.sqY = 0.93;
          syncStacks();
          if (mover.isMini && !top.isMini) {
            const q = mover.id === 'matchaCat'
              ? (top.id === 'sakiko' ? '诶？！流浪猫怎么爬到头顶上了……别乱抓头发！' : top.id === 'tomori' ? '猫猫坐在头顶好暖和……' : '哎呀，小猫真会找地方呢～')
              : mover.id === 'penguin'
                ? (top.id === 'tomori' ? '企鹅坐上来了！贴好创可贴别摔下来哦' : '企鹅玩具跑头顶上来了呢……')
                : '头顶好像长出奇怪的盆栽了……';
            setActorPose(top, top.id === 'sakiko' && mover.id === 'matchaCat' ? 'dangle' : 'happy', 2100, { calm: true, quote: q, fx: 'hearts', fxCount: 4 });
            recordBond('mini_critters', top.id);
          } else if (!mover.isMini && !top.isMini) {
            const serial = (dialogueSerial += 1);
            const banter = vault.headStep[`${mover.id}->${top.id}`] || {
              rider: `${top.profile.name}，借一下头顶看风景哦～`,
              holder: `喂，${mover.profile.name}，快下来啦……！`,
              riderPose: 'happy',
              holderPose: 'dangle',
            };
            spawnParticles('sparks', entCx(top), perchY - 4, 5, { color: mover.profile.color });
            if (banter.pullHair) {
              spawnParticles('hairStrand', entCx(top), -round(44 * sc()), 5, { color: top.profile.color });
              spawnParticles('vein', entCx(top), -round(58 * sc()), 2, { color: '#ef4444' });
            }
            activeDramaUntil = nowMs() + 3600;
            hideBubble(mover); hideBubble(top);
            setActorPose(mover, banter.riderPose || 'happy', 2200, { calm: true, quote: banter.rider });
            later(1400, () => {
              if (serial !== dialogueSerial || top.dragging) return;
              hideBubble(mover);
              setActorPose(top, banter.holderPose || 'dangle', 2200, { calm: true, shiver: true, quote: banter.holder });
            });
          }
          recordBond('pair_dialogue', baseChain.concat(moverChain).filter((id) => actors[id]));
          return true;
        }
      }
      return false;
    };

    const detachFromStack = (pulled) => {
      const upper = findDirectRider(pulled.id);
      pulled.stackedOn = null;
      if (upper) {
        upper.y = footYOf(upper);
        upper.stackedOn = null;
        upper.ballistic = true;
        upper.vx = 0;
        upper.vy = 0.6;
      }
    };

    const launchBallistic = (ent, vx0, vy0, opts = {}) => {
      if (!ent.isMini) clearPassState(ent);
      ent.ballistic = true;
      ent.skidding = false;
      ent.hangUntil = 0;
      ent.stepBackUntil = 0;
      ent.vx = clamp(vx0, -22, 22);
      ent.vy = clamp(vy0, -18, 18);
      ent._bounces = 0;
      ent._hardSlam = Boolean(opts.hardSlam || hypot(ent.vx, ent.vy) >= 7.5);
      ent._crossLanding = Boolean(opts.crossLanding);
      ent._flingTier = Number(opts.flingTier || 0);
      if (!ent.isMini) {
        ent.strollMode = 'idle';
        ent.overridePose = 'dangle';
        ent.overrideUntil = nowMs() + 2400;
      }
    };

    // Cross-Pane Portal Hub helpers (Side Conversation <-> Main Conversation parabolic throw!)
    const getPeerStages = () => {
      const out = [];
      for (const p of portalHub.stages.values()) {
        if (p && p.id !== stageId && p.hostEl?.isConnected !== false) out.push(p);
      }
      return out;
    };

    const clearAllDropHighlights = () => {
      for (const p of portalHub.stages.values()) p.setDropHighlight(false);
    };

    const findPeerAtPoint = (clientX, clientY, pad = 64) => {
      for (const p of getPeerStages()) {
        const r = p.getHitRect();
        if (!r) continue;
        if (clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - 96 && clientY <= r.bottom + pad) {
          return p;
        }
      }
      return null;
    };

    const findPeerInThrowDir = (vx) => {
      const myR = stageEl.getBoundingClientRect?.();
      if (!myR || abs(vx) < 4.2) return null;
      const myCx = myR.left + myR.width * 0.5;
      let best = null;
      let bestDist = Infinity;
      for (const p of getPeerStages()) {
        const pr = p.getHitRect();
        if (!pr) continue;
        const pcx = pr.left + pr.width * 0.5;
        if ((vx > 0 && pcx > myCx + 40) || (vx < 0 && pcx < myCx - 40)) {
          const d = abs(pcx - myCx);
          if (d < bestDist) { bestDist = d; best = p; }
        }
      }
      return best;
    };

    const launchCrossPaneFlight = (charId, dstPeer, opts = {}) => {
      if (!dstPeer || !CHAR_PROFILES[charId]) return false;
      const actor = actors[charId];
      if (!actor) return false;
      const srcRect = stageEl.getBoundingClientRect?.();
      const dstRect = dstPeer.getStageRect?.();
      if (!srcRect || !dstRect) return false;

      const hCss = halfCss();
      const startX = isFin(opts.startClientX) ? opts.startClientX : srcRect.left + entCx(actor);
      const startY = isFin(opts.startClientY) ? opts.startClientY : srcRect.bottom + (actor.y || 0) - hCss;
      const targetX = isFin(opts.dropClientX)
        ? clamp(opts.dropClientX, dstRect.left + hCss, dstRect.right - hCss)
        : dstRect.left + dstRect.width * (0.34 + random() * 0.32);
      const targetY = dstRect.bottom - hCss;
      const dirX = targetX >= startX ? 1 : -1;
      const flyImg = getSpriteImg(charId, 'dangle') || getSpriteImg(charId, 'idle');
      const flyQuote = pick(CHAR_PROFILES[charId].quotes.crossFlyOut);

      // Remove cleanly from source stage (leaving dust puff at takeoff!)
      spawnParticles('dust', entCx(actor), 0, 6, { dir: -dirX, spread: 1.1 });
      spawnParticles('blastUp', entCx(actor), -6, 4);
      activeRosterIds = activeRosterIds.filter((id) => id !== charId);
      syncRoster(false);
      enforceCharSeparation(null, 0.45);
      if (typeof options.onRosterChange === 'function') {
        try { options.onRosterChange(activeRosterIds.slice(), { reason: 'cross-throw-out', charId, toStage: dstPeer.id }); } catch {}
      }

      // If no DOM / headless Node test, land immediately
      if (!doc.body || typeof win.requestAnimationFrame !== 'function' || reducedMotion) {
        dstPeer.acceptIncomingChar(charId, { landingClientX: targetX, incomingVx: dirX * 5.2, incomingVy: 7.4, fromLabel: stageLabel });
        return true;
      }

      // Spawn crisp 2x viewport-level parabolic pixel flyer + 2 pixel afterimages!
      const flyCss = actorCss;
      const flyHalf = flyCss * 0.5;
      const flyer = doc.createElement('div');
      flyer.className = 'mygo-portal-flyer';
      flyer.style.setProperty('--mygo-sz', `${flyCss}px`);
      const fcv = doc.createElement('canvas');
      const d = dpr();
      fcv.width = round(flyCss * d);
      fcv.height = round(flyCss * d);
      const fctx = fcv.getContext('2d');
      fctx.setTransform(d, 0, 0, d, 0, 0);
      fctx.imageSmoothingEnabled = false;
      if (flyImg) {
        fctx.save();
        fctx.translate(flyHalf, flyHalf);
        if (dirX < 0) fctx.scale(-1, 1);
        fctx.drawImage(flyImg, -flyHalf, -flyHalf, flyCss, flyCss);
        fctx.restore();
      }
      flyer.appendChild(fcv);

      if (bubblesEnabled && flyQuote) {
        const tag = doc.createElement('div');
        tag.className = 'mygo-portal-flyer-tag';
        tag.style.borderColor = `${CHAR_PROFILES[charId].color}aa`;
        tag.textContent = flyQuote;
        flyer.appendChild(tag);
      }

      // Afterimage ghost trail
      const ghosts = [];
      for (let g = 0; g < 2; g++) {
        const gd = doc.createElement('div');
        gd.className = 'mygo-portal-flyer';
        gd.style.setProperty('--mygo-sz', `${flyCss}px`);
        gd.style.opacity = g === 0 ? '0.42' : '0.2';
        gd.style.zIndex = String(99997 - g);
        const gcv = doc.createElement('canvas');
        gcv.width = fcv.width; gcv.height = fcv.height;
        const gctx = gcv.getContext('2d');
        gctx.imageSmoothingEnabled = false;
        gctx.drawImage(fcv, 0, 0);
        gd.appendChild(gcv);
        doc.body.appendChild(gd);
        ghosts.push(gd);
      }
      doc.body.appendChild(flyer);

      const dist = hypot(targetX - startX, targetY - startY);
      const durMs = clamp(dist * 0.95, 380, 620);
      const arcH = clamp(dist * 0.28, 72, 165);
      const t0 = nowMs();
      const hist = [];
      portalHub.flying += 1;

      const stepFly = (now) => {
        const p = clamp((now - t0) / durMs, 0, 1);
        const x = startX + (targetX - startX) * p;
        const y = startY + (targetY - startY) * p - 4 * arcH * p * (1 - p);
        const rot = dirX * (p * 340);
        flyer.style.transform = `translate3d(${round(x - flyHalf)}px, ${round(y - flyHalf)}px, 0) rotate(${round(rot)}deg)`;
        hist.push({ x, y, rot });
        if (hist.length > 8) hist.shift();
        for (let g = 0; g < ghosts.length; g++) {
          const h = hist[max(0, hist.length - 1 - (g + 1) * 2)] || { x, y, rot };
          ghosts[g].style.transform = `translate3d(${round(h.x - flyHalf)}px, ${round(h.y - flyHalf)}px, 0) rotate(${round(h.rot)}deg)`;
        }
        if (p < 1) {
          win.requestAnimationFrame(stepFly);
        } else {
          flyer.remove();
          ghosts.forEach((gd) => gd.remove());
          portalHub.flying = max(0, portalHub.flying - 1);
          dstPeer.acceptIncomingChar(charId, {
            landingClientX: targetX,
            incomingVx: dirX * clamp(dist / 85, 3.8, 7.2),
            incomingVy: 8.2,
            fromLabel: stageLabel,
          });
        }
      };
      win.requestAnimationFrame(stepFly);
      return true;
    };

    const acceptIncomingChar = (charId, opts = {}) => {
      if (disposed || !CHAR_PROFILES[charId]) return false;
      wakeActivity();
      if (!activeRosterIds.includes(charId)) {
        activeRosterIds = [...activeRosterIds, charId];
        syncRoster(false);
        if (typeof options.onRosterChange === 'function') {
          try { options.onRosterChange(activeRosterIds.slice(), { reason: 'cross-throw-in', charId, fromLabel: opts.fromLabel }); } catch {}
        }
      }
      const actor = actors[charId];
      if (!actor) return false;
      const sr = stageEl.getBoundingClientRect?.();
      const localCx = sr && isFin(opts.landingClientX)
        ? clamp(opts.landingClientX - sr.left, stageBoundsX().minX + 28, stageBoundsX().maxX - 28)
        : stageWidth() * 0.5;
      actor.stackedOn = null;
      setEntCx(actor, localCx);
      actor.y = -24;
      actor.mirror = (opts.incomingVx || 0) < 0;
      launchBallistic(actor, opts.incomingVx ?? 4.8, opts.incomingVy ?? 7.8, { hardSlam: true, crossLanding: true });
      actor._crossFrom = opts.fromLabel || '隔壁对话';

      // Startle existing grounded teammates cleanly after newcomer's impact line (comic turn-taking, zero moonwalking!)
      const witnesses = activeActors().filter((o) => o !== actor && !o.dragging);
      if (witnesses.length) {
        const w = witnesses[0];
        later(1450, () => {
          if (disposed || w.dragging) return;
          hideBubble(actor);
          setActorPose(w, 'dangle', 1900, { calm: true, shiver: true, mirror: entCx(actor) < entCx(w), quote: pick(w.profile.quotes.witnessCrossLand), fx: 'bang', fxCount: 3 });
        });
      }
      recordBond('cross_throw', charId);
      return true;
    };

    // Rich 5-Action Click / Poke Variety (Startled Hop / Turn-Peek / Shy Step-Back / Instrument Showcase / Meme Breakdown!)
    const triggerPoke = (actor) => {
      const now = nowMs();
      const wasDozing = dozing;
      wakeActivity();
      clearPassState(actor);
      actor.strollMode = 'idle';
      actor.strollUntil = now + 3200;
      if (wasDozing) {
        setActorPose(actor, 'idle', 1800, { calm: true, squash: [1.1, 0.9], quote: pick(getQuotePool(actor.id, 'wake')), fx: 'sweat', fxCount: 3 });
        recordBond('sleep_wake', actor.id);
        return;
      }
      if (now - actor.lastPokeAt > 4800) actor.pokeCount = 0;
      actor.pokeCount += 1;
      actor.lastPokeAt = now;

      // Rapid 4th & 5th clicks escalate into ALL 7 characters' own signature physical breakdowns!
      if (actor.pokeCount === 4) {
        if (!actor.stackedOn) {
          actor.stepBackVx = (actor.mirror ? 1 : -1) * 1.6;
          actor.stepBackUntil = now + 240;
        }
        setActorPose(actor, 'special', 2100, {
          calm: true, darkPulse: actor.id === 'soyo', shiver: actor.id === 'tomori',
          squash: [1.06, 0.94], quote: pick(getQuotePool(actor.id, 'poke4')), fx: 'bang', fxCount: 3,
        });
        recordBond('poke', actor.id);
        return;
      }
      if (actor.pokeCount >= 5) {
        actor.pokeCount = 0;
        let fxKind = 'vein';
        if (actor.id === 'sakiko') {
          actor.mirror = !actor.mirror;
          setAtmosphere('rain', 2400);
        } else if (actor.id === 'soyo') {
          spawnParticles('darkAura', entCx(actor), (actor.y || 0) - 44, 12);
        } else if (actor.id === 'tomori') {
          spawnCameoProp('pebble', actor, 'pop');
          fxKind = 'sweat';
        } else if (actor.id === 'anon') {
          const dashDir = entCx(actor) > stageWidth() * 0.5 ? -1 : 1;
          actor.mirror = dashDir < 0;
          if (!actor.stackedOn) { actor.stepBackVx = dashDir * 3.4; actor.stepBackUntil = now + 340; }
          spawnParticles('dust', entCx(actor), 0, 5, { dir: -dashDir, spread: 0.9 });
          fxKind = 'sweat';
        } else if (actor.id === 'raana') {
          spawnCameoProp('matchaCat', actor, 'pop');
          fxKind = 'notes';
        } else if (actor.id === 'taki') {
          const stepDir = actor.mirror ? -1 : 1;
          if (!actor.stackedOn) { actor.stepBackVx = stepDir * 2.2; actor.stepBackUntil = now + 200; }
          spawnParticles('dust', entCx(actor), 0, 5, { spread: 1.0 });
        } else if (actor.id === 'mutsumi') {
          spawnCameoProp('cucumber', actor, 'pop');
          setAtmosphere('rain', 1800);
          fxKind = 'sweat';
        }
        setActorPose(actor, 'special', 2800, {
          calm: true, darkPulse: actor.id === 'soyo', shiver: actor.id === 'tomori',
          squash: [1.07, 0.93], quote: pick(getQuotePool(actor.id, 'sulk')), fx: fxKind, fxCount: 4,
        });
        recordBond('poke', actor.id);
        return;
      }

      // Clicks 1~3 cycle across 4 distinct physical pixel animations for ALL 7 characters!
      const actionOrder = ['hop', 'turnPeek', 'stepBack', 'showcase'];
      const act = actionOrder[actor.pokeActionCursor % actionOrder.length];
      actor.pokeActionCursor += 1;
      const qKey = actor.pokeCount === 1 ? 'poke1' : actor.pokeCount === 2 ? 'poke2' : 'poke3';

      if (act === 'hop') {
        if (!actor.stackedOn && !actor.ballistic) {
          spawnParticles('dust', entCx(actor), 0, 4, { spread: 0.75 });
          launchBallistic(actor, (random() - 0.5) * 0.9, -4.4, { hardSlam: false });
          actor.overridePose = (actor.id === 'sakiko' || actor.id === 'taki' || actor.id === 'mutsumi') ? 'idle' : 'happy';
          actor.overrideUntil = now + 1500;
        }
        showBubble(actor, pick(getQuotePool(actor.id, qKey)), 1700);
        spawnParticles('bang', entCx(actor), (actor.y || 0) - 56, 2, { color: actor.profile.color });
      } else if (act === 'turnPeek') {
        const origMirror = actor.mirror;
        actor.mirror = !origMirror;
        const coolChar = actor.id === 'sakiko' || actor.id === 'taki' || actor.id === 'mutsumi';
        setActorPose(actor, coolChar ? 'idle' : 'happy', 1650, {
          calm: true, squash: [1.06, 0.94], quote: pick(getQuotePool(actor.id, qKey)),
          fx: coolChar ? 'sparks' : 'hearts', fxCount: 4,
        });
        later(420, () => { if (!actor.dragging && actor.strollMode !== 'walk') actor.mirror = origMirror; });
      } else if (act === 'stepBack') {
        const backDir = actor.mirror ? 1 : -1;
        if (!actor.stackedOn) {
          actor.stepBackVx = backDir * 1.7;
          actor.stepBackUntil = now + 260;
          spawnParticles('dust', entCx(actor), 0, 3, { dir: -backDir, spread: 0.7 });
        }
        setActorPose(actor, (actor.id === 'tomori' || actor.id === 'anon') ? 'special' : 'idle', 1450, {
          calm: true, squash: [0.95, 1.05],
          quote: pick(getQuotePool(actor.id, qKey)), fx: 'sweat', fxCount: 2,
        });
      } else {
        const showQuote = pick(getQuotePool(actor.id, 'showcase')) || pick(getQuotePool(actor.id, qKey));
        setActorPose(actor, 'work', 2000, {
          calm: true, liveBeat: true, squash: [1.05, 0.95],
          quote: showQuote, fx: 'notes', fxCount: 5,
        });
      }
      recordBond('poke', actor.id);
    };

    // Pointer Handling (Click / Long-Press Pet / Drag-to-Chat Zero-Overlap / Right-Click 5-Item Feed Wheel)
    const bindPointer = (ent) => {
      const dom = ent.el;
      if (!dom) return;
      let downX = 0, downY = 0, startX = 0, startY = 0, lastT = 0, moved = false, petTm = 0, petted = false, activePid = null;
      let dragGhost = null;
      let dragGhostOffsetY = 40;
      let lastClientX = 0, lastClientY = 0;
      let hoveredPeer = null;
      let dragTrail = [];

      const setTowerOpacity = (val) => {
        for (const id of getTowerMembers(ent.id)) {
          const m = getEnt(id);
          if (m?.el) m.el.style.opacity = val;
        }
      };

      const destroyDragGhost = () => {
        if (dragGhost) { dragGhost.remove(); dragGhost = null; }
        setTowerOpacity('');
        clearAllDropHighlights();
        hoveredPeer = null;
      };

      const ensureDragGhost = () => {
        if (dragGhost || ent.isMini || !doc.body) return;
        const chain = getTowerMembers(ent.id);
        const stepH = mountStepH(ent, ent);
        const totalH = actorCss + (chain.length - 1) * stepH;
        const g = doc.createElement('div');
        g.className = 'mygo-portal-flyer';
        g.style.setProperty('--mygo-sz', `${actorCss}px`);
        g.style.height = `${totalH}px`;
        const gcv = doc.createElement('canvas');
        const d = dpr();
        gcv.width = round(actorCss * d);
        gcv.height = round(totalH * d);
        gcv.style.height = `${totalH}px`;
        const gctx = gcv.getContext('2d');
        gctx.setTransform(d, 0, 0, d, 0, 0);
        gctx.imageSmoothingEnabled = false;
        for (let i = 0; i < chain.length; i++) {
          const m = getEnt(chain[i]);
          if (!m) continue;
          const im = getSpriteImg(m.id, 'dangle') || getSpriteImg(m.id, 'idle');
          const topY = totalH - actorCss - i * stepH;
          if (im) gctx.drawImage(im, 0, topY, actorCss, actorCss);
        }
        g.appendChild(gcv);
        doc.body.appendChild(g);
        dragGhost = g;
        dragGhostOffsetY = totalH - halfCss();
        setTowerOpacity('0');
      };

      const onMove = (ev) => {
        if (activePid !== null && ev.pointerId !== activePid) return;
        lastClientX = ev.clientX; lastClientY = ev.clientY;
        const dx = ev.clientX - downX;
        const dy = ev.clientY - downY;
        if (!moved && hypot(dx, dy) > (ent.isMini ? 3 : 6)) {
          moved = true;
          clearTimeout(petTm);
          closeFeedMenu();
          // Detach ONLY from anyone below `ent` — keep every stacked rider ON `ent`'s head so the whole stack moves together!!
          ent.stackedOn = null;
          if (!ent.isMini) clearPassState(ent);
          ent.dragging = true;
          ent.ballistic = false;
          ent.skidding = false;
          ent.hangUntil = 0;
          ent.stepBackUntil = 0;
          if (!ent.isMini) ent.strollMode = 'idle';
          dom.setAttribute('data-dragging', '1');
          for (const cid of getTowerMembers(ent.id)) {
            const m = getEnt(cid);
            if (m && m !== ent) {
              m.ballistic = false;
              m.skidding = false;
              m.strollMode = 'idle';
              hideBubble(m);
            }
          }
          if (!ent.isMini) showBubble(ent, pick(ent.profile.quotes.dangle), 1400);
        }
        if (!moved) return;
        const now = nowMs();
        const dt = max(6, now - lastT);
        const { minX, maxX } = stageBoundsX();
        const hw = entHalfW(ent);
        const prevCx = entCx(ent);
        const hasPeers = !ent.isMini && getPeerStages().length > 0;
        const rawCx = startX + dx;
        const rawY = startY + dy;
        const ceilY = stageCeilingY();
        const softStart = ceilY + 48;
        const applyDragCeil = (ry) => {
          if (ry >= softStart) return ry;
          const over = softStart - ry;
          return softStart - 48 * (1 - Math.exp(-over / 64));
        };
        const nextCx = hasPeers ? rawCx : clamp(rawCx, minX + hw, maxX - hw);
        const nextY = hasPeers ? clamp(applyDragCeil(rawY), ceilY, 380) : clamp(applyDragCeil(rawY), ceilY, 0);
        ent.vx = ent.vx * 0.45 + ((nextCx - prevCx) / dt) * 10;
        ent.vy = ent.vy * 0.45 + ((nextY - ent.y) / dt) * 10;
        ent.rot = clamp(-ent.vx * 0.45, -8, 8);
        dragTrail.push({ x: ev.clientX, y: ev.clientY, t: now });
        while (dragTrail.length > 10 || (dragTrail.length > 2 && now - dragTrail[0].t > 95)) dragTrail.shift();

        if (hasPeers) {
          const outOfOwn = rawCx < minX - 10 || rawCx > maxX + 10 || rawY < ceilY - 24 || rawY > 56;
          hoveredPeer = findPeerAtPoint(ev.clientX, ev.clientY);
          clearAllDropHighlights();
          if (hoveredPeer) hoveredPeer.setDropHighlight(true);
          if (outOfOwn || hoveredPeer) {
            ensureDragGhost();
            if (dragGhost) {
              dragGhost.style.transform = `translate3d(${round(ev.clientX - halfCss())}px, ${round(ev.clientY - dragGhostOffsetY)}px, 0) rotate(${round(ent.rot)}deg)`;
            }
          } else if (dragGhost) {
            destroyDragGhost();
          }
          ent.x = nextCx - halfCss();
          ent.y = nextY;
          syncTowerFrom(ent, false);
        } else {
          setEntCx(ent, nextCx);
          ent.y = nextY;
          syncTowerFrom(ent, true);
        }
        lastT = now;
      };

      const onUp = (ev) => {
        if (activePid !== null && ev.pointerId !== activePid) return;
        clearTimeout(petTm);
        win.removeEventListener('pointermove', onMove, true);
        win.removeEventListener('pointerup', onUp, true);
        win.removeEventListener('pointercancel', onUp, true);
        try { dom.releasePointerCapture?.(activePid); } catch {}
        activePid = null;

        const targetPeerOnDrop = hoveredPeer || (!ent.isMini ? findPeerAtPoint(ev.clientX || lastClientX, ev.clientY || lastClientY) : null);
        destroyDragGhost();

        if (moved) {
          ent.dragging = false;
          dom.removeAttribute('data-dragging');
          // Compute true physical flick velocity from rolling 90ms pointer trail!
          const upNow = nowMs();
          let flickVx = 0, flickVy = 0;
          if (dragTrail.length >= 2 && upNow - dragTrail[dragTrail.length - 1].t <= 95) {
            const first = dragTrail[0];
            const last = dragTrail[dragTrail.length - 1];
            const spanMs = max(14, last.t - first.t);
            flickVx = clamp(((last.x - first.x) / spanMs) * 16.67, -22, 22);
            flickVy = clamp(((last.y - first.y) / spanMs) * 16.67, -18, 18);
          }
          dragTrail = [];
          ent.vx = flickVx;
          ent.vy = flickVy;
          const speed = hypot(ent.vx, ent.vy);
          // 3-tier force classification: 0=gentle (<3.5), 1=medium (3.5..9.5), 2=super-fling (>=9.5)
          const flingTier = speed >= 9.5 ? 2 : speed >= 3.5 ? 1 : 0;
          const carriedChain = getTowerMembers(ent.id);
          const carryingRiders = carriedChain.length > 1;

          // 0. Cross-Pane Throw (Dragged over Side/Main peer OR fast flick from the edge facing that peer!)
          if (!ent.isMini) {
            const { minX: bMinX, maxX: bMaxX } = stageBoundsX();
            const curCx = entCx(ent);
            const nearFlickEdge = (ent.vx > 0 && curCx >= bMaxX - 105) || (ent.vx < 0 && curCx <= bMinX + 105);
            const flickPeer = !targetPeerOnDrop && speed >= 8.5 && nearFlickEdge ? findPeerInThrowDir(ent.vx) : null;
            const crossPeer = targetPeerOnDrop || flickPeer;
            if (crossPeer) {
              const cxClient = isFin(ev.clientX) && ev.clientX > 0 ? ev.clientX : lastClientX;
              const cyClient = isFin(ev.clientY) && ev.clientY > 0 ? ev.clientY : lastClientY;
              const riders = carriedChain.slice(1).map((id) => getEnt(id)).filter(Boolean);
              for (const r of riders) r.stackedOn = null;
              launchCrossPaneFlight(ent.id, crossPeer, {
                startClientX: cxClient,
                startClientY: cyClient,
                dropClientX: targetPeerOnDrop ? cxClient : undefined,
                vx: ent.vx,
                vy: ent.vy,
              });
              riders.forEach((r, idx) => {
                later((idx + 1) * 90, () => {
                  if (disposed || !actors[r.id]) return;
                  launchCrossPaneFlight(r.id, crossPeer, {
                    startClientX: cxClient,
                    startClientY: cyClient - (idx + 1) * mountStepH(ent, r),
                    dropClientX: targetPeerOnDrop ? cxClient + (idx + 1) * max(12, round(18 * sc())) : undefined,
                    vx: ent.vx,
                    vy: ent.vy - 1.2,
                  });
                });
              });
              return;
            }
            setEntCx(ent, entCx(ent));
            ent.y = clamp(ent.y, stageCeilingY(), 0);
            syncTowerFrom(ent, true);
          }

          // 1. Dropped gently ABOVE another character's head -> Head-Step Stacking ("踩头叠叠乐") carrying the whole stack!
          if (flingTier === 0 && (ent.y || 0) < -18 && trySnapHeadStep(ent)) {
            return;
          }

          // 2. Carrying stacked riders & dropped gently/moderately (<7.5) -> KEEP THE WHOLE TOWER INTACT!
          if (carryingRiders && speed < 7.5) {
            if (flingTier === 0 && (ent.y || 0) >= -3) {
              ent.y = 0; ent.vx = ent.vy = ent.rot = 0;
              for (const cid of carriedChain.slice(1)) { const r = getEnt(cid); if (r) r.rot = r.balRot = 0; }
              syncTowerFrom(ent, true);
              enforceCharSeparation(null, 0.45);
            } else {
              launchBallistic(ent, ent.vx * 0.65, min(0.5, ent.vy * 0.55), { hardSlam: false, flingTier });
            }
            return;
          }

          // 3. Dropped gently BESIDE another character on the ground (solo) -> Zero-overlap side-by-side Pair Dialogue!!
          if (!ent.isMini && !carryingRiders && flingTier === 0) {
            let nearest = null;
            let bestDist = Infinity;
            const dropChatRange = max(60, round(105 * sc()));
            for (const other of activeActors()) {
              if (other === ent || other.dragging || other.stackedOn || other.ballistic || other.skidding) continue;
              const d = abs(entCx(ent) - entCx(other));
              if (d < dropChatRange && d < bestDist) { bestDist = d; nearest = other; }
            }
            if (nearest) {
              ent.y = 0; ent.vx = ent.vy = ent.rot = 0;
              runPairDialogue(ent, nearest, null, { reposition: false });
              return;
            }
          }

          // 4. Force-scaled ballistic throw! Super-fling (>=9.5) bursts stacked riders & flies faster/further!
          if (carryingRiders) {
            carriedChain.slice(1).forEach((cid, idx) => {
              const r = getEnt(cid);
              if (!r) return;
              r.stackedOn = null;
              launchBallistic(r, ent.vx * 0.92 + (idx % 2 === 0 ? 1.8 : -1.8), ent.vy * 0.85 - (idx + 1) * 1.5, { hardSlam: true, flingTier });
            });
          }
          if (!ent.isMini && flingTier >= 1) {
            const w = Date.now();
            ent.throws = w - ent.lastThrowAt > 8000 ? 1 : ent.throws + 1;
            ent.lastThrowAt = w;
          }
          const scaleVx = flingTier === 2 ? 1.05 : flingTier === 1 ? 0.85 : 0.45;
          const scaleVy = flingTier === 2 ? 0.96 : flingTier === 1 ? 0.82 : 0.45;
          const liftVy = flingTier >= 1 && abs(ent.vx) >= 4.5 && ent.vy > -2.0 ? min(ent.vy * scaleVy, -1.6 - flingTier * 0.7) : ent.vy * scaleVy;
          if (flingTier === 2) spawnParticles('sparks', entCx(ent), (ent.y || 0) - 32, 6, { color: ent.profile.color });
          launchBallistic(ent, ent.vx * scaleVx, liftVy, { hardSlam: flingTier >= 2 || speed >= 7.5, flingTier });
          return;
        }
        if (ent.isMini) {
          const now = nowMs();
          if (ent.id === 'penguin') {
            ent.dashUntil = now + 950;
            ent.hopUntil = now + 500;
            showMiniBubble(ent, '咔哒咔哒！加速♪', 1400);
            spawnParticles('dust', entCx(ent), 0, 4, { dir: -ent.dir, spread: 0.9 });
          } else if (ent.id === 'matchaCat') {
            ent.ballistic = true; ent.vy = -5.2; ent.vx = ent.dir * 1.4;
            showMiniBubble(ent, '喵呜～♪', 1400);
            spawnParticles('hearts', entCx(ent), -30, 3);
          } else {
            ent.dir = -ent.dir;
            ent.ballistic = true; ent.vy = -4.2; ent.vx = ent.dir * 1.8;
            showMiniBubble(ent, '！（害羞逃走）', 1400);
            spawnParticles('bang', entCx(ent), -30, 2);
          }
          recordBond('mini_critters', activeRosterIds);
          return;
        }
        if (!petted) triggerPoke(ent);
      };

      dom.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        ev.stopPropagation();
        closeFeedMenu();
        wakeActivity();
        if (!ent.isMini && ev.altKey) { feedActor(ent); return; }
        activePid = ev.pointerId ?? null;
        try { dom.setPointerCapture?.(activePid); } catch {}
        downX = ev.clientX; downY = ev.clientY;
        startX = entCx(ent); startY = ent.stackedOn ? footYOf(ent) : ent.y || 0;
        lastT = nowMs(); moved = false; petted = false;
        dragTrail = [{ x: ev.clientX, y: ev.clientY, t: lastT }];
        ent.vx = ent.vy = 0;
        win.addEventListener('pointermove', onMove, true);
        win.addEventListener('pointerup', onUp, true);
        win.addEventListener('pointercancel', onUp, true);

        if (!ent.isMini) {
          petTm = setTimeout(() => {
            if (!moved && !disposed) {
              petted = true;
              setActorPose(ent, 'happy', 1700, { calm: true, squash: [1.06, 0.95], quote: pick(getQuotePool(ent.id, 'pet')), fx: 'hearts', fxCount: 5 });
              recordBond('pet', ent.id);
            }
          }, 350);
        }
      });

      if (!ent.isMini) {
        dom.addEventListener('contextmenu', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          showFeedWheel(ent);
        });
      }
    };

    const onDocPointerDown = (ev) => {
      if (openFeedMenu && !openFeedMenu.contains(ev.target)) closeFeedMenu();
    };
    doc.addEventListener('pointerdown', onDocPointerDown, true);

    const wakeActivity = () => {
      lastActivityAt = nowMs();
      if (dozing) dozing = false;
    };

    // Gentle autonomous nudge + rare quiet solo idle muttering (ZERO spam!)
    let theaterTimer = 0;
    const scheduleTheater = () => {
      clearTimeout(theaterTimer);
      theaterTimer = setTimeout(() => {
        if (disposed) return;
        const now = nowMs();
        const busy = streaming || hasError || dozing || now < activeDramaUntil || activeActors().some((a) => a.dragging || a.ballistic);
        if (!busy && !reducedMotion && !doc.hidden && !parked) {
          const list = activeActors();
          const anyBubble = list.some((a) => now < a.bubbleUntil);
          if (list.length && !anyBubble && now >= nextIdleMutterAt && random() < 0.55) {
            const speaker = pick(list.filter((a) => !a.stackedOn && now >= a.overrideUntil));
            const mutters = speaker ? getQuotePool(speaker.id, 'idleMutter') : [];
            if (speaker && mutters.length) {
              const raw = pick(mutters);
              const txt = typeof raw === 'string' ? raw : raw?.text;
              if (txt) showBubble(speaker, txt, 2300);
              if (raw && typeof raw === 'object') {
                if (raw.darkPulse) { speaker.darkAuraUntil = now + 2200; spawnParticles('darkAura', entCx(speaker), -44, 8); }
                if (raw.cameo) spawnCameoProp(raw.cameo, speaker, raw.cameoAction || 'pop');
              }
              nextIdleMutterAt = now + 26000 + floor(random() * 16000);
            }
          }
        }
        scheduleTheater();
      }, 9500 + floor(random() * 4500));
    };

    const resolveActorPose = (a, now) => {
      if (a.dragging) return 'dangle';
      if (a.skidding) return 'dangle';
      if (a.stackedOn) {
        const root = getTowerRoot(a.id);
        if (root && root.dragging) return 'dangle';
        if (a.overridePose && now < a.overrideUntil && a.overridePose !== 'walk') return a.overridePose;
        if (a.overridePose && now >= a.overrideUntil) a.overridePose = null;
        return hasError ? 'special' : 'idle';
      }
      if (a.overridePose && now < a.overrideUntil) return a.overridePose;
      if (a.overridePose && now >= a.overrideUntil) a.overridePose = null;
      if (hasError) return 'special';
      if (streaming) {
        const isLeader = a.profile.camp === camp || activeActors()[0] === a;
        return isLeader || streamTier >= 3 ? 'work' : 'idle';
      }
      if (dozing) return 'idle';
      return a.strollMode || 'idle';
    };

    const getSpriteImg = (charId, pose) => {
      const eras = imgCache.chars[charId];
      if (!eras) return null;
      const curEra = eras[era] || eras.mygo || eras.crychic;
      if (!curEra) return null;
      return curEra[pose] || curEra.idle || Object.values(curEra)[0] || null;
    };

    // Main 60fps physics & encounter check
    let rafId = 0;
    let lastFrameAt = nowMs();
    const collisionCooldown = new Map();
    const HIT_BY_FRIEND_LINES = Object.freeze({
      tomori: ['呜哇？！怎么有人像保龄球一样飞过来了……！', '好痛……大家撞成一团了……'],
      anon: ['痛痛痛！！别把队友拿来砸爱音酱啊！！', '呜哇！头发和吉他都要被撞飞啦！'],
      raana: ['喵呜！（被撞飞后翻身轻巧落地）', '……撞到了。有趣。'],
      soyo: ['呀？！谁把人往我身上甩的……我要生气了哦。', '太过分了！裙子都被撞皱了啦！'],
      taki: ['哈？！长没长眼睛啊你！！撞死我了！', '喂！别拿人当保龄球砸过来啊！！'],
      sakiko: ['放肆！！竟敢用这种野蛮方式冲撞大小姐！！', '咳……谁允许你们在排练室搞连环车祸的！'],
      mutsumi: ['……被撞飞了。口袋里的黄瓜，好像断了。', '……好痛。（面无表情地滑行）'],
    });

    const resolveBallisticCollisions = (a, list, now) => {
      const spd = hypot(a.vx, a.vy);
      if (spd < 2.6) return;
      const aTower = new Set(getTowerMembers(a.id));
      const ax = entCx(a);
      const ay = a.y || 0;
      const kCol = sc();
      const hitW = max(22, round(38 * kCol));
      const hitH = max(32, round(58 * kCol));
      for (const b of list) {
        if (b === a || b.dragging || aTower.has(b.id)) continue;
        if (now < (a._roofPuntUntil || 0) && now < (b._roofPuntUntil || 0)) continue;
        const bx = entCx(b);
        const by = b.stackedOn ? footYOf(b) : (b.y || 0);
        if (abs(ax - bx) >= hitW || abs(ay - by) >= hitH) continue;
        const ck = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
        if ((collisionCooldown.get(ck) || 0) > now) continue;
        collisionCooldown.set(ck, now + 320);

        const dir = abs(a.vx) >= 1.2 ? (a.vx >= 0 ? 1 : -1) : (bx >= ax ? 1 : -1);
        const imp = spd;
        const bRiders = getTowerMembers(b.id).slice(1).map((id) => getEnt(id)).filter(Boolean);
        b.stackedOn = null;
        clearPassState(b);
        b.brawlRole = null; b.brawlPartnerId = null; b.brawlUntil = 0;
        b.stepBackUntil = 0;
        b.strollMode = 'idle';

        // Transfer momentum proportionally: hard hit launches victim (chain-reaction bowling!), medium hit skids victim!
        if (imp >= 6.4) {
          const knockVx = dir * clamp(imp * 0.72, 4.4, 15.5);
          const knockVy = -clamp(imp * 0.34, 2.8, 6.8);
          launchBallistic(b, knockVx, knockVy, { hardSlam: imp >= 10.0, flingTier: imp >= 10.0 ? 2 : 1 });
        } else if (b.ballistic || (b.y || 0) < -4) {
          // Never snap an already airborne actor back down to y=0!
          b.vx = clamp((b.vx || 0) + dir * clamp(imp * 0.42, 1.4, 3.6), -14, 14);
          b.vy = min(b.vy || 0, -2.2);
        } else {
          b.y = 0;
          b.ballistic = false;
          b.vx = dir * clamp(imp * 0.62, 2.2, 5.0);
          b.skidding = true;
        }
        bRiders.forEach((r, idx) => {
          r.stackedOn = null;
          launchBallistic(r, dir * (2.6 + idx * 1.1), -4.2 - idx * 1.0, { hardSlam: false, flingTier: 1 });
        });

        a.vx = a.vx * 0.36 - dir * 1.2;
        if (a.ballistic) a.vy = min(a.vy, -2.0);
        a.sqX = 0.93; a.sqY = 1.07;
        b.sqX = 0.91; b.sqY = 1.09;
        b.overridePose = 'dangle';
        b.overrideUntil = max(b.overrideUntil, now + 950);

        const mx = (ax + bx) * 0.5;
        const my = min(ay, by) - round(28 * kCol);
        spawnParticles('sparks', mx, my, imp >= 8 ? 7 : 4, { color: b.profile.color });
        spawnParticles('bang', mx, my - 8, 2, { color: '#ef4444' });
        spawnParticles('dust', bx, 0, 5, { dir, spread: 1.0 });
        if (!b.bubbleUntil || now >= b.bubbleUntil) {
          for (const o of list) { if (o !== b) hideBubble(o); }
          showBubble(b, pick(HIT_BY_FRIEND_LINES[b.id] || ['呜哇？！撞到了！！']), 1750);
        }
        recordBond('bowling_strike', [a.id, b.id]);
      }
    };

    const CEIL_BONK_LINES = Object.freeze({
      tomori: ['呜哇！头顶磕到窗口顶栏了，满眼都是星星石头！！', '好痛……像企鹅一头撞上玻璃天花板了……'],
      anon: ['痛痛痛！！撞到顶栏把爱音的漂亮刘海都磕塌啦！！', '喂！谁把天花板修这么低撞世萌冠军的头啊！！'],
      raana: ['……喵！（头顶磕顶棚后空中翻身，键猫毫发无伤）', '……上面硬硬的。没有抹茶芭菲。'],
      soyo: ['呀——！竟敢拿窗口顶栏撞长崎素世，你给我等着♪', '痛死了！优雅的发型全被天花板磕乱了啦！！'],
      taki: ['痛死了！！谁他妈把老娘往窗口天花板上砸啊？！', '啧……头顶起包了！再甩我就拿鼓棒抽你！'],
      sakiko: ['放肆！！谁把天花板修这么低撞到大小姐的圆头了 desuwa！！', '（圆头祥子磕顶应激）好痛！快叫迈巴赫管家来拆屋顶！'],
      mutsumi: ['……磕到头了。好像比被爽世骂还晕。', '……上面有顶栏。Mortis 申请先下号避避风头。'],
    });

    const stepPhysics = (now, dtScale) => {
      const { minX, maxX } = stageBoundsX();
      if (!streaming && !hasError && !dozing && now - lastActivityAt > DOZE_AFTER_MS) dozing = true;

      const list = activeActors();
      for (const a of list) {
        a.sqX += (1 - a.sqX) * min(1, 0.26 * dtScale);
        a.sqY += (1 - a.sqY) * min(1, 0.26 * dtScale);

        if (a.bubbleUntil && now >= a.bubbleUntil) hideBubble(a);

        // Active Hair-Pulling Brawl physics!
        if (a.brawlUntil && !a.dragging) {
          if (now < a.brawlUntil) {
            if (isFin(a.brawlTargetCx)) {
              const diff = a.brawlTargetCx - entCx(a);
              if (abs(diff) > 0.4) {
                const step = clamp(diff, -2.8 * dtScale, 2.8 * dtScale);
                setEntCx(a, entCx(a) + step);
              }
            }
            const partner = actors[a.brawlPartnerId];
            if (partner && !partner.dragging) {
              if (a.brawlRole === 'victim' && random() < 0.24) {
                spawnParticles('hairStrand', entCx(a), -round(44 * sc()), 1, { color: a.profile.color });
                spawnParticles('dust', entCx(a), 0, 1, { spread: 0.85 });
              } else if (a.brawlRole === 'puller' && random() < 0.12) {
                spawnParticles('vein', entCx(a), -round(48 * sc()), 1, { color: '#ef4444' });
              }
            }
            continue;
          } else {
            const wasVictim = a.brawlRole === 'victim';
            const partner = actors[a.brawlPartnerId];
            const awayDir = partner ? (entCx(a) >= entCx(partner) ? 1 : -1) : 1;
            a.brawlRole = null; a.brawlPartnerId = null; a.brawlUntil = 0; a.brawlTargetCx = null;
            if (wasVictim) {
              a.vx = awayDir * 2.2;
              a.skidding = true;
              a.sqX = 1.07; a.sqY = 0.93;
              spawnParticles('dust', entCx(a), 0, 4, { dir: -awayDir, spread: 0.9 });
            } else {
              a.sqX = 1.05; a.sqY = 0.95;
            }
          }
        }

        // Wile E. Coyote mid-air hang when Queue roof drops out from under feet!
        if (a.hangUntil && !a.dragging) {
          if (now < a.hangUntil) {
            a.rot = sin(now * 0.024) * 1.5;
            continue;
          }
          a.hangUntil = 0;
          launchBallistic(a, (random() - 0.5) * 1.0, 1.8, { hardSlam: true });
        }

        if (a.ballistic && !a.dragging) {
          // Gentle high-arc upward air drag + smooth gravity so normal/strong throws form natural parabolas!
          if (a.vy < -3.5) a.vy *= Math.pow(0.986, dtScale);
          a.vy += 0.48 * dtScale;
          a.vx *= Math.pow(0.988, dtScale);
          let cx = entCx(a) + a.vx * dtScale;
          const hw = entHalfW(a);
          const wallRestit = (a._flingTier || 0) >= 2 ? 0.62 : 0.44;
          if (cx < minX + hw) {
            cx = minX + hw;
            if (abs(a.vx) >= 3.0) { a.sqX = 0.92; a.sqY = 1.08; spawnParticles('dust', cx, a.y - 16, 4, { dir: 1 }); spawnParticles('sparks', cx, a.y - 26, 3); }
            a.vx = -wallRestit * a.vx;
          }
          if (cx > maxX - hw) {
            cx = maxX - hw;
            if (abs(a.vx) >= 3.0) { a.sqX = 0.92; a.sqY = 1.08; spawnParticles('dust', cx, a.y - 16, 4, { dir: -1 }); spawnParticles('sparks', cx, a.y - 26, 3); }
            a.vx = -wallRestit * a.vx;
          }
          setEntCx(a, cx);
          const ceilY = stageCeilingY();
          const nextY = a.y + a.vy * dtScale;
          if (nextY <= ceilY && a.vy < 0) {
            // Hit real window/pane top bar -> instant elastic head-bonk rebound (NEVER stuck scraping an invisible ceiling!)
            const bonkSpd = abs(a.vy);
            a.y = ceilY;
            a.vy = max(1.8, bonkSpd * 0.42);
            a.vx *= 0.86;
            a.sqX = 1.16; a.sqY = 0.82;
            a.rot = clamp(a.rot + (a.vx >= 0 ? -12 : 12), -18, 18);
            a.shiverUntil = max(a.shiverUntil || 0, now + 260);
            const headY = ceilY - round(actorCss * 0.82);
            spawnParticles('sparks', cx, headY, bonkSpd >= 6 ? 6 : 3, { color: '#facc15' });
            spawnParticles('bang', cx, headY - 4, 2, { color: a.profile.color });
            spawnParticles('dust', cx, headY, 4, { spread: 1.0 });
            if (!a.isMini && bonkSpd >= 4.0 && (!a._lastCeilBonkAt || now - a._lastCeilBonkAt > 1200)) {
              a._lastCeilBonkAt = now;
              showBubble(a, pick(CEIL_BONK_LINES[a.id] || ['好痛！头顶撞到窗口顶栏了！！']), 1700);
            }
          } else {
            a.y = nextY;
            a.rot = clamp(-a.vx * 0.65, -14, 14);
          }
          if ((a._flingTier || 0) >= 2 && random() < 0.35) {
            spawnParticles('sparks', cx, a.y - 28, 1, { color: a.profile.color });
          }

          resolveBallisticCollisions(a, list, now);

          if (a.vy >= 0 && !a._crossLanding && (a._flingTier || 0) === 0 && trySnapHeadStep(a)) continue;
          if (a.y >= 0 && a.vy > 0) {
            const impactVy = abs(a.vy);
            a.y = 0;
            if (impactVy >= 6.5 && (a._bounces || 0) < 1) {
              a.vy = -impactVy * 0.28;
              a.vx *= 0.84;
              a._bounces = (a._bounces || 0) + 1;
              a.sqX = 1.08;
              a.sqY = 0.92;
              spawnGroundImpact(entCx(a), impactVy, a.vx, false);
            } else {
              a.ballistic = false;
              a.vy = 0;
              a.sqX = 1.07; a.sqY = 0.93;
              spawnGroundImpact(entCx(a), max(2.6, impactVy), a.vx, false);
              if (abs(a.vx) >= 1.5) {
                a.skidding = true;
              } else {
                a.vx = 0; a.rot = 0;
              }
              if (a._crossLanding) {
                a._crossLanding = false;
                a._hardSlam = false;
                setActorPose(a, a.id === 'sakiko' ? 'idle' : 'special', 2400, {
                  calm: true, shiver: true, quote: pick(a.profile.quotes.crossLandIn), fx: 'sparks', fxCount: 5,
                });
              } else if (a.throws >= 3) {
                a.throws = 0;
                a._hardSlam = false;
                setActorPose(a, 'special', 2400, { calm: true, darkPulse: a.id === 'soyo', shiver: true, quote: pick(a.profile.quotes.tossAngry), fx: 'vein', fxCount: 5 });
                recordBond('toss_angry', a.id);
              } else if (a._hardSlam) {
                a._hardSlam = false;
                const keepBubble = now < a.bubbleUntil;
                setActorPose(a, a.id === 'tomori' ? 'special' : 'idle', 1700, {
                  calm: true, shiver: true,
                  quote: keepBubble ? '' : pick(a.profile.quotes.hardLand),
                  fx: 'sparks', fxCount: 4,
                });
              } else if (a.overridePose === 'dangle') {
                a.overridePose = null;
              }
              enforceCharSeparation(null, 0.45);
            }
          }
        } else if (a.skidding && !a.dragging) {
          let cx = entCx(a) + a.vx * dtScale;
          const hw = entHalfW(a);
          if (cx <= minX + hw) { cx = minX + hw; a.vx = -a.vx * 0.35; spawnParticles('dust', cx, 0, 3, { dir: 1 }); }
          if (cx >= maxX - hw) { cx = maxX - hw; a.vx = -a.vx * 0.35; spawnParticles('dust', cx, 0, 3, { dir: -1 }); }
          setEntCx(a, cx);
          resolveBallisticCollisions(a, list, now);
          a.vx *= Math.pow((a._flingTier || 0) >= 2 ? 0.89 : 0.84, dtScale);
          a.rot = clamp(a.vx * 0.6, -5, 5);
          if (random() < 0.55) {
            spawnParticles('dust', cx, 0, 1, { dir: a.vx >= 0 ? -1 : 1, spread: 0.7 });
            if (abs(a.vx) > 2.2) spawnParticles('skidSpark', cx, 0, 1, { dir: a.vx >= 0 ? -1 : 1 });
          }
          if (abs(a.vx) < 0.34) {
            a.vx = 0; a.rot = 0; a.skidding = false; a._flingTier = 0;
            a.sqX = 1.05; a.sqY = 0.95;
            enforceCharSeparation(null, 0.45);
          }
        } else if (!a.dragging && !a.stackedOn) {
          // Prune 2.5D pass-through entries cleanly once geometrically cleared, expired, OR both stopped walking (NEVER freeze overlapped on doze/stream/error!)
          if (a.passingMap.size > 0) {
            const clearDist = entHalfW(a) * 2 + max(10, round(20 * sc()));
            const aWalking = isTrulyWalking(a, now);
            for (const [pid, capUntil] of a.passingMap.entries()) {
              const other = actors[pid];
              const d = other ? abs(entCx(a) - entCx(other)) : Infinity;
              const oWalking = isTrulyWalking(other, now);
              if (!other || d >= clearDist || now >= capUntil || (!aWalking && !oWalking)) {
                a.passingMap.delete(pid);
                if (other?.passingMap) {
                  other.passingMap.delete(a.id);
                  if (other.passingMap.size === 0) other.depthLayer = 0;
                }
              }
            }
            if (a.passingMap.size === 0) a.depthLayer = 0;
            else if (aWalking) a.strollUntil = max(a.strollUntil, now + 900);
          }

          // Smoothly ease 2.5D depth offset (zero abrupt ±2px pop!)
          const targetDepthY = a.depthLayer === 1 ? 2 : a.depthLayer === -1 ? -2 : 0;
          a.depthY += (targetDepthY - a.depthY) * min(1, 0.22 * dtScale);

          // Pause ambient walking cleanly during active band dramas & clear pass exemptions so smooth separation (0.95 px/frame) resolves any partial overlap without crowd bulldozing!
          if (now < activeDramaUntil && a.strollMode === 'walk') {
            a.strollMode = 'idle';
            clearPassState(a);
            a.strollUntil = max(a.strollUntil, activeDramaUntil + 800);
          }

          // Handle hurried shy step-back poke micro-slide
          if (a.stepBackUntil && now < a.stepBackUntil) {
            const nextCx = clamp(entCx(a) + a.stepBackVx * dtScale, minX + entHalfW(a), maxX - entHalfW(a));
            setEntCx(a, nextCx);
            if (random() < 0.32) spawnParticles('dust', nextCx, 0, 1, { dir: a.stepBackVx > 0 ? -1 : 1, spread: 0.55 });
          } else {
            if (a.stepBackUntil) { a.stepBackUntil = 0; a.stepBackVx = 0; }

            // Calm, leisurely independent stroll state machine (max 2 concurrent walkers on 5~7 char roof!)
            if (!reducedMotion && !dozing && !streaming && !hasError && now > activeDramaUntil && now >= a.overrideUntil && now >= a.strollUntil && a.passingMap.size === 0) {
              const maxWalkers = list.length >= 4 ? 2 : 1;
              const curWalkers = list.filter((o) => o !== a && o.strollMode === 'walk' && !o.dragging && !o.stackedOn).length;
              if (a.strollMode === 'walk') {
                if (random() < 0.32) {
                  a.strollMode = 'work';
                  a.strollUntil = now + 4500 + floor(random() * 3500);
                } else {
                  a.strollMode = 'idle';
                  a.strollUntil = now + 4000 + floor(random() * 4200);
                }
              } else if (curWalkers < maxWalkers && random() < 0.44) {
                a.strollMode = 'walk';
                a.strollUntil = now + 3800 + floor(random() * 3600);
                const cx = entCx(a);
                const hw = entHalfW(a);
                if (cx < minX + hw + 55) a.patrolDir = 1;
                else if (cx > maxX - hw - 55) a.patrolDir = -1;
                else a.patrolDir = random() < 0.5 ? -1 : 1;
                a.mirror = a.patrolDir < 0;
              } else {
                a.strollMode = random() < 0.25 ? 'work' : 'idle';
                a.strollUntil = now + 3800 + floor(random() * 3800);
              }
            }

            const pose = resolveActorPose(a, now);
            if (pose === 'walk' && !reducedMotion) {
              // Sync facing with movement direction EVERY walk tick (zero moonwalking!)
              a.mirror = a.patrolDir < 0;
              // Leisurely calm stroll speed: 0.30 px/frame (~18 px/sec) in open space.
              // While actively passing a teammate (< 54px): brisk polite "excuse me" step (~56 px/sec, clears in ~1.4s).
              // If two overlapping walkers share the SAME patrolDir, leader speeds up & trailer yields so relative speed is NEVER 0!
              let isOverlappingPass = false;
              let baseSpd = 0.30;
              const passZone = entHalfW(a) * 2 + max(8, round(12 * sc()));
              if (a.passingMap.size > 0) {
                let mustYield = false;
                for (const pid of a.passingMap.keys()) {
                  const other = actors[pid];
                  if (!other) continue;
                  const distP = abs(entCx(a) - entCx(other));
                  if (distP < passZone) {
                    isOverlappingPass = true;
                    if (isTrulyWalking(other, now) && other.patrolDir === a.patrolDir) {
                      const lead = (entCx(a) - entCx(other)) * a.patrolDir;
                      const aAhead = lead > 0.5 || (abs(lead) <= 0.5 && a.id < other.id);
                      if (aAhead) baseSpd = max(baseSpd, 1.08);
                      else mustYield = true;
                    } else {
                      baseSpd = max(baseSpd, 1.05);
                    }
                  }
                }
                if (mustYield && baseSpd < 1.02) baseSpd = 0.16;
              }
              const carryMul = (!isOverlappingPass && findDirectRider(a.id)) ? 0.65 : 1.0;
              const stepPx = a.patrolDir * baseSpd * carryMul * dtScale;
              const nextCx = entCx(a) + stepPx;
              const hw = entHalfW(a);
              // Directional wall turn (fixes the 2px wall deadlock trap completely!)
              if (nextCx <= minX + hw + 2 && a.patrolDir < 0) {
                setEntCx(a, minX + hw + 2);
                a.patrolDir = 1; a.mirror = false;
                a.turnCooldownUntil = now + 1200;
              } else if (nextCx >= maxX - hw - 2 && a.patrolDir > 0) {
                setEntCx(a, maxX - hw - 2);
                a.patrolDir = -1; a.mirror = true;
                a.turnCooldownUntil = now + 1200;
              } else {
                setEntCx(a, nextCx);
              }
            }
          }
        }

        if (a.stackedOn) {
          const base = getEnt(a.stackedOn);
          const dx = base && base.prevCx !== null ? entCx(base) - base.prevCx : 0;
          a.balRot = a.balRot * 0.82 + clamp(-dx * 1.2, -3, 3) * 0.18;
        } else {
          a.balRot = 0;
        }

        const kFx = sc();
        if (now < a.darkAuraUntil && random() < 0.24) spawnParticles('darkAura', entCx(a), (a.y || 0) - round(44 * kFx), 1);
        if (resolveActorPose(a, now) === 'work' && !dozing && !a.dragging && random() < 0.016) {
          spawnParticles('notes', entCx(a) + (a.mirror ? -round(14 * kFx) : round(14 * kFx)), (a.y || 0) - round(56 * kFx), 1, { color: a.profile.color, size: max(9, round(12 * kFx)) });
        }
        if (dozing && random() < 0.018) spawnParticles('notes', entCx(a) + round(16 * kFx), (a.y || 0) - round(70 * kFx), 1, { text: 'z', color: '#94a3b8', size: max(9, round(11 * kFx)) });
      }

      // 3-Way Probabilistic Walking Encounters (Low Auto-Dialogue Rate + Closing-Velocity Check + Zero 60Hz Jitter!):
      // When off global cooldown: ~16% Pair Dialogue | ~56% Smooth 2.5D Pass-By | ~28% Polite U-Turn
      if (!dozing && now > activeDramaUntil && !streaming && !hasError) {
        const handled = new Set();
        let dramaStarted = false;
        const kEnc = sc();
        const trigDist = entHalfW(list[0] || { isMini: false }) * 2 + max(12, round(24 * kEnc));
        const ovThr = max(24, round(44 * kEnc));
        const uturnClose = max(26, round(48 * kEnc));
        for (let i = 0; i < list.length && !dramaStarted; i++) {
          const a = list[i];
          if (a.dragging || a.ballistic || a.skidding || a.stackedOn || now < a.overrideUntil || now < a.stepBackUntil) continue;
          const aWalk = resolveActorPose(a, now) === 'walk';
          for (let j = i + 1; j < list.length; j++) {
            const b = list[j];
            if (b.dragging || b.ballistic || b.skidding || b.stackedOn || now < b.overrideUntil || now < b.stepBackUntil) continue;
            if (isActivelyPassing(a, b, now)) continue;
            const bWalk = resolveActorPose(b, now) === 'walk';
            if (!aWalk && !bWalk) continue;

            const cxA = entCx(a), cxB = entCx(b);
            const dist = abs(cxA - cxB);
            if (dist > trigDist) continue;

            // Require TRUE relative closing velocity so parallel same-direction walkers never falsely trigger encounters!
            const relX = cxB - cxA;
            const vxA = aWalk ? a.patrolDir * (findDirectRider(a.id) ? 0.65 : 1.0) : 0;
            const vxB = bWalk ? b.patrolDir * (findDirectRider(b.id) ? 0.65 : 1.0) : 0;
            const closingVel = relX > 0 ? (vxA - vxB) : relX < 0 ? (vxB - vxA) : 1;
            if (closingVel <= 0.05) continue;

            // Check wall dead-end clearance: never choose 2.5D pass-by into a dead-end wall behind a teammate!
            const hwCheck = entHalfW(a);
            const clearNeed = hwCheck * 2 + max(11, round(22 * kEnc));
            const aDeadEnd = aWalk && ((a.patrolDir < 0 && (cxB - (minX + hwCheck) < clearNeed)) || (a.patrolDir > 0 && ((maxX - hwCheck) - cxB < clearNeed)));
            const bDeadEnd = bWalk && ((b.patrolDir < 0 && (cxA - (minX + hwCheck) < clearNeed)) || (b.patrolDir > 0 && ((maxX - hwCheck) - cxA < clearNeed)));
            const deadEndWall = aDeadEnd || bDeadEnd;

            const pk = pairKeyOf(a.id, b.id, vault.pairs) || `${a.id}+${b.id}`;
            // If heading into a wall dead-end -> ALWAYS polite U-turn instead of walking into wall & bouncing back through them!
            // If already mid-pass with another partner behind us, wait until dist <= uturnClose so we finish clearing the prior partner cleanly first!
            const aStillOverlappingOther = a.passingMap.size > 0 && [...a.passingMap.keys()].some((pid) => pid !== b.id && actors[pid] && abs(cxA - entCx(actors[pid])) < ovThr);
            const bStillOverlappingOther = b.passingMap.size > 0 && [...b.passingMap.keys()].some((pid) => pid !== a.id && actors[pid] && abs(cxB - entCx(actors[pid])) < ovThr);
            const canUturnNow = (!aStillOverlappingOther && !bStillOverlappingOther) || dist <= uturnClose;
            if (deadEndWall && dist >= ovThr && canUturnNow) {
              const aLeft = cxA <= cxB;
              if (aDeadEnd) {
                a.patrolDir = aLeft ? -1 : 1; a.mirror = a.patrolDir < 0;
                a.turnCooldownUntil = now + 1400;
                a.strollUntil = max(a.strollUntil, now + 2400);
              }
              if (bDeadEnd) {
                b.patrolDir = aLeft ? 1 : -1; b.mirror = b.patrolDir < 0;
                b.turnCooldownUntil = now + 1400;
                b.strollUntil = max(b.strollUntil, now + 2400);
              }
              pairActionCooldown.set(pk, now + 2800);
              handled.add(a.id); handled.add(b.id);
              continue;
            }

            // If either actor is ALREADY mid-pass (crossing a crowd) OR on cooldown -> silently register 2.5D pass-through so a 3rd actor never sandwiches them onto the 2nd!
            if (a.passingMap.size > 0 || b.passingMap.size > 0 || handled.has(a.id) || handled.has(b.id) || now < (pairActionCooldown.get(pk) || 0)) {
              const capUntil = now + 6500;
              a.passingMap.set(b.id, capUntil);
              b.passingMap.set(a.id, capUntil);
              if (a.depthLayer === 0 && b.depthLayer === 0) { a.depthLayer = 1; b.depthLayer = -1; }
              else if (a.depthLayer === 0) a.depthLayer = -b.depthLayer;
              else if (b.depthLayer === 0) b.depthLayer = -a.depthLayer;
              continue;
            }

            const bothFree = a.passingMap.size === 0 && b.passingMap.size === 0;
            const dlgOffCd = now >= nextAutoDialogueAt && now >= (pairEncounterCooldown.get(pk) || 0);
            const roll = random();
            handled.add(a.id);
            handled.add(b.id);

            if (bothFree && dlgOffCd && roll < 0.16 && vault.pairs[pk]) {
              // Outcome 1 (~16% when off global cooldown): Stop in place (ZERO teleport!) & play one of their rich dialogues!
              a.strollMode = 'idle'; b.strollMode = 'idle';
              a.strollUntil = now + 6400; b.strollUntil = now + 6400;
              const pool = vault.pairs[pk]?.[era]?.length ? vault.pairs[pk][era] : vault.pairs[pk]?.mygo || [];
              const pickIdx = pool.length > 1 ? floor(random() * pool.length) : 0;
              runPairDialogue(a, b, pickIdx, { reposition: false });
              dramaStarted = true;
              break;
            } else if (bothFree && roll < 0.60 && now >= a.turnCooldownUntil && now >= b.turnCooldownUntil) {
              // Outcome 2 (~44%): Polite U-Turn ONLY for walking actor(s) (keeps roof clean with less overlapping!)
              pairActionCooldown.set(pk, now + 3600);
              const aLeft = cxA <= cxB;
              if (aWalk) {
                a.patrolDir = aLeft ? -1 : 1; a.mirror = a.patrolDir < 0;
                a.turnCooldownUntil = now + 1600;
                a.strollUntil = max(a.strollUntil, now + 2600);
              }
              if (bWalk) {
                b.patrolDir = aLeft ? 1 : -1; b.mirror = b.patrolDir < 0;
                b.turnCooldownUntil = now + 1600;
                b.strollUntil = max(b.strollUntil, now + 2600);
              }
              const anyBub = list.some((x) => now < x.bubbleUntil);
              if (!anyBub && random() < 0.18) {
                const talker = aWalk ? a : b;
                showBubble(talker, pick(vault.uturn[talker.id]), 1500);
              }
            } else {
              // Outcome 3 (~40%): Smooth multi-partner 2.5D Pass-By (6.5s finite budget; clears immediately once separated or stopped!)
              pairActionCooldown.set(pk, now + 3800);
              const capUntil = now + 6500;
              a.passingMap.set(b.id, capUntil);
              b.passingMap.set(a.id, capUntil);
              if (a.depthLayer === 0 && b.depthLayer === 0) {
                a.depthLayer = 1; b.depthLayer = -1;
              } else if (a.depthLayer === 0) {
                a.depthLayer = -b.depthLayer;
              } else if (b.depthLayer === 0) {
                b.depthLayer = -a.depthLayer;
              }
              if (aWalk) a.strollUntil = max(a.strollUntil, now + 6000);
              if (bWalk) b.strollUntil = max(b.strollUntil, now + 6000);

              const anyBub = list.some((x) => now < x.bubbleUntil);
              if (!anyBub && random() < 0.18) {
                const lines = vault.passBy[pk]?.[era]?.length ? vault.passBy[pk][era] : vault.passBy[pk]?.mygo;
                if (lines?.length) {
                  const pairLine = pick(lines);
                  const [idA] = pk.split('+');
                  const first = a.id === idA ? a : b;
                  const second = first === a ? b : a;
                  const mySerial = dialogueSerial;
                  showBubble(first, pairLine.a, 1450);
                  later(820, () => {
                    if (!disposed && mySerial === dialogueSerial && nowMs() > activeDramaUntil && !second.dragging) {
                      hideBubble(first);
                      showBubble(second, pairLine.b, 1500);
                    }
                  });
                }
              }
            }
          }
        }
      }

      // Framerate-independent smooth non-overlapping separation (~54 px/s per side on 60Hz/120Hz/144Hz -> resolves overlap in ~0.5s without snapping!)
      enforceCharSeparation(list.find((a) => a.dragging)?.id || null, clamp(0.90 * dtScale, 0.25, 1.4));

      // Measure actual post-separation ground velocity for 100% velocity-locked walk animation (ZERO treadmilling!)
      for (const a of list) {
        const curCx = entCx(a);
        const actualDx = a.prevCx !== null ? curCx - a.prevCx : 0;
        const vel = actualDx / max(0.5, dtScale);
        a.renderVx = a.renderVx * 0.55 + vel * 0.45;
        if (resolveActorPose(a, now) === 'walk' && !a.dragging && !a.ballistic && !a.stackedOn) {
          a.walkDist += abs(actualDx);
          if (abs(a.renderVx) < 0.05 && a.passingMap.size === 0) {
            a.blockedMs += dtScale * 16.67;
            if (a.blockedMs > 380) {
              a.blockedMs = 0;
              a.strollMode = 'idle';
              a.strollUntil = now + 2600 + floor(random() * 2000);
            }
          } else {
            a.blockedMs = 0;
          }
        } else {
          a.blockedMs = 0;
        }
      }
      for (const e of allEnts()) e.prevCx = entCx(e);

      // Mini critters patrol across FULL roof width + ALL 9 Character x Mini Critter Encounter Dialogues!
      if (miniPileEnabled && !reducedMotion && !dozing) {
        const hiX = max(140, stageWidth() - 84);
        for (const m of minis) {
          if (m.bubbleUntil && now >= m.bubbleUntil) hideMiniBubble(m);
          if (m.dragging || m.stackedOn) continue;
          if (m.hangUntil && !m.dragging) {
            if (now < m.hangUntil) { m.rot = sin(now * 0.1) * 8; continue; }
            m.hangUntil = 0; m.ballistic = true; m.vy = 1.5;
          }
          if (m.ballistic) {
            m.vy += 0.45 * dtScale; m.x += m.vx * dtScale; m.y += m.vy * dtScale;
            m.rot = clamp(-m.vx * 2.2, -24, 24);
            if (m.x < 6) { m.x = 6; m.vx = -m.vx * 0.5; }
            if (m.x > hiX) { m.x = hiX; m.vx = -m.vx * 0.5; }
            if (m.y >= 0) {
              const imp = abs(m.vy);
              m.y = 0;
              if (imp > 2.6 && (m._bounces || 0) < 1) {
                m.vy = -imp * 0.36; m.vx *= 0.75; m._bounces = 1;
                spawnGroundImpact(entCx(m), imp, m.vx, true);
              } else {
                m.ballistic = false; m.vx = m.vy = m.rot = 0; m._bounces = 0;
                spawnGroundImpact(entCx(m), 3.0, 0, true);
              }
            }
            continue;
          }
          const spdMul = now < m.dashUntil ? 2.4 : 1.0;
          m.x += m.dir * m.speed * spdMul * dtScale;
          if (m.x <= 6) { m.x = 6; m.dir = 1; }
          if (m.x >= hiX) { m.x = hiX; m.dir = -1; }

          // Character x Mini Critter Encounter Dialogues (ALL 9 pairs!)
          if (now - m.lastReactAt > 8500 && now > activeDramaUntil) {
            for (const a of list) {
              if (a.dragging || a.ballistic || a.stackedOn || now < a.overrideUntil) continue;
              if (abs(entCx(m) - entCx(a)) < 40) {
                const scripts = CHAR_MINI_ENCOUNTERS[`${a.id}+${m.id}`];
                if (!scripts?.length) continue;
                m.lastReactAt = now;
                if (random() < 0.72) {
                  const sc = pick(scripts);
                  a.mirror = entCx(m) < entCx(a);
                  m.hopUntil = now + 620;
                  if (sc.repelMini) {
                    m.dir = entCx(m) <= entCx(a) ? -1 : 1;
                    m.dashUntil = now + 700;
                  }
                  showMiniBubble(m, sc.miniText, 1850);
                  setActorPose(a, sc.charPose || 'happy', 2200, {
                    calm: true, darkPulse: !!sc.darkPulse, shiver: !!sc.shiver,
                    quote: sc.charText, fx: sc.fx, fxCount: sc.fx ? 4 : 0,
                  });
                  recordBond(sc.bond || 'mini_critters', a.id);
                } else {
                  // Quiet cute pass-by hop
                  m.hopUntil = now + 450;
                  showMiniBubble(m, m.quote, 1200);
                }
                break;
              }
            }
          }
        }
      }

      // Ambient atmosphere particles
      if (atmosphereMode && now < atmosphereUntil && !reducedMotion) {
        const sw = stageWidth();
        if (atmosphereMode === 'rain' && random() < 0.72) {
          particles.push({ kind: 'rain', x: random() * sw, y: -120, vx: -1.6, vy: 9.2, life: 0, maxLife: 22 });
        } else if (atmosphereMode === 'petals' && random() < 0.28) {
          particles.push({ kind: 'petal', x: random() * sw, y: -125, vx: -0.6 - random() * 0.7, vy: 0.9 + random() * 0.7, rot: random() * 6, vrot: 0.06, life: 0, maxLife: 115 });
        } else if (atmosphereMode === 'live' && random() < 0.22) {
          spawnParticles('notes', 60 + random() * (sw - 120), -24 - random() * 54, 1);
        }
      } else if (atmosphereMode && now >= atmosphereUntil) {
        atmosphereMode = null;
      }
    };

    const drawActorsAndFx = (now) => {
      const d = dpr();
      for (const a of activeActors()) {
        const pose = resolveActorPose(a, now);
        const yPos = a.stackedOn ? footYOf(a) : (a.y || 0);
        const isAir = a.dragging || a.ballistic || yPos < -4;
        a.el.setAttribute('data-air', isAir ? '1' : '0');

        const t = now * 0.001 + a.phase;
        let bobY = 0;
        let tilt = a.dragging || a.ballistic ? a.rot : a.balRot;
        const hasRider = Boolean(findDirectRider(a.id));
        let sx = a.sqX * (hasRider ? 1.04 : 1);
        let sy = a.sqY * (hasRider ? 0.95 : 1);
        let drawPose = pose;
        const isCalm = now < a.calmUntil;

        if (!reducedMotion) {
          if (pose === 'idle') {
            // Ultra-calm 1px discrete idle breath (zero harsh bobbing!)
            bobY = sin(t * 1.5) > 0.78 ? -1 : 0;
          } else if (pose === 'walk') {
            if (abs(a.renderVx) > 0.06) {
              const stepPhase = (a.walkDist * 0.22) % (PI * 2);
              const stride = sin(stepPhase);
              bobY = abs(stride) > 0.55 ? -1 : 0;
              drawPose = stride >= 0 ? 'walk' : 'idle';
            } else {
              drawPose = 'idle';
            }
          } else if (pose === 'dangle') {
            tilt += sin(now * 0.008 + a.phase) * 1.0;
          } else if (pose === 'happy' && !isCalm) {
            bobY = sin(now * 0.007 + a.phase) > 0.55 ? -1 : 0;
          } else if (pose === 'work') {
            const rate = now < a.liveBeatUntil ? 0.011 : streaming && streamTier >= 3 ? 0.009 : 0.005;
            bobY = sin(now * rate + a.phase) > 0.45 ? -1 : 0;
          }
          const isBrawl = now < a.brawlUntil;
          if (isBrawl) {
            // Calm, readable ~2.5 Hz anime tug-tug (zero epileptic buzzing!)
            const dirSign = a.mirror ? -1 : 1;
            const tugWave = sin(now * 0.016);
            if (a.brawlRole === 'puller') {
              tilt += dirSign * (3 + tugWave * 1.2);
              bobY = 0;
            } else {
              const reactWave = sin(now * 0.016 + 0.7);
              tilt += dirSign * (4 + reactWave * 1.6);
              bobY = 0;
            }
          }
          const shRem = max(0, a.shiverUntil - now);
          const shDecay = min(1, shRem / 240);
          const shX = isBrawl && a.brawlRole === 'victim'
            ? sin(now * 0.016 + 0.7) * 0.9
            : isBrawl && a.brawlRole === 'puller'
              ? (a.mirror ? -1 : 1) * (0.5 + 0.5 * sin(now * 0.016)) * 1.1
              : shRem > 0 ? sin(now * 0.03) * 0.8 * shDecay : 0;
          a._bobY = bobY;
          a._shX = shX;
          const rootEnt = a.stackedOn ? getTowerRoot(a.id) : null;
          const inheritBob = rootEnt && !rootEnt.isMini ? (rootEnt._bobY || 0) + (rootEnt.depthY || 0) : 0;
          // Keep outer wrapper & speech bubble 100% rock-steady (apply micro shX/bobY ONLY to pixel sprite inside canvas!)
          a.el.style.transform = `translate3d(${round(a.x)}px, ${round(yPos + (a.stackedOn ? inheritBob : a.depthY))}px, 0)`;
        } else {
          a._bobY = 0;
          a._shX = 0;
          a.el.style.transform = `translate3d(${round(a.x)}px, ${round(yPos)}px, 0)`;
        }
        const depth = stackDepth(a);
        const towerRoot = a.stackedOn ? getTowerRoot(a.id) : null;
        const passZ = a.depthLayer === 1 ? 3 : a.depthLayer === -1 ? -2 : 0;
        a.el.style.zIndex = (a.dragging || towerRoot?.dragging) ? String(55 + depth) : String(24 + depth * 6 + passZ);
        if (a.bubbleUntil && now < a.bubbleUntil) positionBubble(a, now, false);

        const ctx = a.ctx;
        if (!ctx) continue;
        const tw = round(actorCss * d);
        if (a.canvas.width !== tw) { a.canvas.width = tw; a.canvas.height = tw; }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, actorCss, actorCss);
        ctx.imageSmoothingEnabled = false;

        const img = getSpriteImg(a.id, drawPose);
        if (img) {
          const flipSprite = drawPose === 'walk' && a.profile.walkFacesLeft ? !a.mirror : a.mirror;
          const drawShX = reducedMotion ? 0 : round(a._shX || 0);
          const drawBobY = reducedMotion ? 0 : round(a._bobY || 0);
          ctx.save();
          ctx.translate(actorCss / 2 + drawShX, actorCss - 2 + drawBobY);
          if (tilt) ctx.rotate((tilt * PI) / 180);
          ctx.scale(flipSprite ? -sx : sx, sy);
          if (dozing && !a.dragging) ctx.globalAlpha = 0.86;
          ctx.drawImage(img, -actorCss / 2, -(actorCss - 2), actorCss, actorCss);
          ctx.restore();
        }
      }

      // Draw mini critters
      if (miniPileEnabled) {
        for (const m of minis) {
          if (!m.el || !m.ctx) continue;
          const hop = !reducedMotion && !dozing && !m.dragging && !m.stackedOn
            ? (now < m.hopUntil ? -abs(sin(now * 0.022)) * 8 : -abs(sin(now * 0.009 + m.x * 0.08)) * 1.6)
            : 0;
          const mx = m.stackedOn ? entCx(getTowerRoot(m.id)) - 30 : m.x;
          const my = m.stackedOn ? footYOf(m) : (m.y || 0);
          m.el.style.transform = `translate3d(${round(mx)}px, ${round(my + hop)}px, 0) rotate(${round(m.rot)}deg)`;
          m.el.style.zIndex = m.dragging ? '56' : String(26 + stackDepth(m) * 6);
          if (m.bubbleEl) {
            m.bubbleEl.style.left = `${round(mx + 20)}px`;
            m.bubbleEl.style.bottom = `${round(42 - my)}px`;
          }

          const ctx = m.ctx;
          const tw = round(MINI_CSS * d);
          if (m.el.width !== tw) { m.el.width = tw; m.el.height = tw; }
          ctx.setTransform(d, 0, 0, d, 0, 0);
          ctx.clearRect(0, 0, MINI_CSS, MINI_CSS);
          ctx.imageSmoothingEnabled = false;
          const im = imgCache.minis[m.id];
          if (im) {
            const flipMini = m.facesLeft ? m.dir > 0 : m.dir < 0;
            ctx.save();
            ctx.translate(MINI_CSS / 2, MINI_CSS / 2);
            if (flipMini) ctx.scale(-1, 1);
            ctx.drawImage(im, -MINI_CSS / 2, -MINI_CSS / 2, MINI_CSS, MINI_CSS);
            ctx.restore();
          }
        }
      }

      // Draw FX canvas (260px default headroom, expanding dynamically up to real window top when high-altitude bonk particles exist!)
      const sw = stageWidth();
      let minPy = 0;
      for (let i = 0; i < particles.length; i++) if (particles[i].y < minPy) minPy = particles[i].y;
      const sh = clamp(max(260, round(-minPy + 64)), 260, 960);
      if (particles.length || atmosphereMode === 'dark') {
        const fw = round(sw * d), fh = round(sh * d);
        if (fxCanvas.width !== fw || fxCanvas.height !== fh) {
          fxCanvas.width = fw; fxCanvas.height = fh;
          fxCanvas.style.width = `${sw}px`; fxCanvas.style.height = `${sh}px`;
        }
        const fx = fxCanvas.getContext('2d');
        fx.setTransform(d, 0, 0, d, 0, 0);
        fx.imageSmoothingEnabled = false;
        fx.clearRect(0, 0, sw, sh);
        const isDarkTheme = doc?.documentElement?.getAttribute?.('data-ag-cs-theme') === 'dark';

        if (atmosphereMode === 'dark' && now < atmosphereUntil) {
          const grad = fx.createLinearGradient(0, 0, 0, sh);
          grad.addColorStop(0, 'rgba(26, 12, 48, 0)');
          grad.addColorStop(1, 'rgba(26, 12, 48, 0.24)');
          fx.fillStyle = grad;
          fx.fillRect(0, 0, sw, sh);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += 1;
          if (p.life > p.maxLife) { particles.splice(i, 1); continue; }
          const a = 1 - p.life / p.maxLife;
          p.x += p.vx || 0; p.y += p.vy || 0;
          const py = sh - 6 + p.y;

          if (p.kind === 'dust') {
            p.vx *= 0.90; p.vy *= 0.92;
            const sz = a > 0.45 ? p.size : max(2, p.size - 2);
            fx.fillStyle = isDarkTheme
              ? `rgba(203, 213, 225, ${(0.72 * a).toFixed(2)})`
              : `rgba(148, 138, 122, ${(0.68 * a).toFixed(2)})`;
            fx.fillRect(round(p.x - sz / 2), round(py - sz), sz, sz);
          } else if (p.kind === 'impactRing') {
            const prog = p.life / p.maxLife;
            const w = round(8 + (p.maxW - 8) * Math.sqrt(prog));
            fx.fillStyle = isDarkTheme
              ? `rgba(226, 232, 240, ${(0.82 * a).toFixed(2)})`
              : `rgba(100, 116, 139, ${(0.72 * a).toFixed(2)})`;
            fx.fillRect(round(p.x - w / 2), round(py - 2), w, 2);
            if (prog < 0.65) {
              fx.fillRect(round(p.x - w / 2 - 4), round(py - 6), 2, 4);
              fx.fillRect(round(p.x + w / 2 + 2), round(py - 6), 2, 4);
            }
          } else if (p.kind === 'blastUp') {
            fx.fillStyle = isDarkTheme
              ? `rgba(186, 230, 253, ${(0.78 * a).toFixed(2)})`
              : `rgba(59, 130, 246, ${(0.58 * a).toFixed(2)})`;
            fx.fillRect(round(p.x), round(py - p.h), 2, p.h);
          } else if (p.kind === 'skidSpark') {
            p.vy += 0.12;
            fx.fillStyle = p.color;
            fx.globalAlpha = min(1, a * 1.4);
            fx.fillRect(round(p.x), round(py - 2), 2, 2);
            fx.globalAlpha = 1;
          } else if (p.kind === 'rain') {
            fx.strokeStyle = `rgba(147, 197, 253, ${(0.55 * a).toFixed(2)})`;
            fx.lineWidth = 1.4;
            fx.beginPath(); fx.moveTo(p.x, py); fx.lineTo(p.x - 4, py + 14); fx.stroke();
          } else if (p.kind === 'petal') {
            p.rot += p.vrot; p.x += sin(p.life * 0.1) * 0.5;
            fx.save(); fx.translate(p.x, py); fx.rotate(p.rot);
            fx.fillStyle = `rgba(255, 209, 224, ${(0.85 * a).toFixed(2)})`;
            fx.beginPath(); fx.ellipse(0, 0, 4.5, 2.5, 0, 0, PI * 2); fx.fill(); fx.restore();
          } else if (p.kind === 'darkAura') {
            fx.fillStyle = `rgba(88, 28, 135, ${(0.42 * a).toFixed(2)})`;
            fx.beginPath(); fx.arc(p.x, py, p.size * (0.6 + 0.5 * a), 0, PI * 2); fx.fill();
          } else if (p.kind === 'propFly') {
            p.vy += p.gravity; p.rot += p.vrot;
            const im = imgCache.minis[p.propKey] || imgCache.props[p.propKey];
            if (im) {
              fx.save(); fx.globalAlpha = min(1, a * 1.6); fx.translate(p.x, py); fx.rotate(p.rot);
              fx.drawImage(im, -p.size / 2, -p.size / 2, p.size, p.size); fx.restore();
            }
          } else if (p.kind === 'propCameo') {
            // Crisp 2x pixel dialogue-summoned cameo prop: pops in, lands with 1 cute hop, bobs cleanly, vanishes!
            if (p.y < 0 || p.vy < 0) {
              p.vy += 0.34;
              if (p.y >= 0 && p.vy > 0) {
                p.y = 0;
                if (p.bounced < 1) { p.vy = -1.9; p.vx *= 0.4; p.bounced = 1; }
                else { p.vy = 0; p.vx = 0; }
              }
            }
            const im = imgCache.minis[p.propKey] || imgCache.props[p.propKey];
            if (im) {
              const fadeIn = min(1, p.life / 8);
              const fadeOut = min(1, (p.maxLife - p.life) / 14);
              const hopBob = p.bounced >= 1 && p.y >= 0 ? (sin(p.life * 0.16) > 0.65 ? -2 : 0) : 0;
              fx.save();
              fx.globalAlpha = min(fadeIn, fadeOut);
              fx.translate(round(p.x), round(sh - 4 + p.y + hopBob));
              if (p.dir < 0) fx.scale(-1, 1);
              fx.drawImage(im, -p.size / 2, -p.size, p.size, p.size);
              fx.restore();
            }
          } else if (p.kind === 'hairStrand') {
            p.vy += 0.16; p.rot += p.vrot;
            fx.save();
            fx.globalAlpha = min(1, a * 1.4);
            fx.translate(round(p.x), round(py));
            fx.rotate(p.rot);
            fx.fillStyle = p.color;
            fx.fillRect(-3, -1, 6, 2);
            fx.fillStyle = '#18181b';
            fx.fillRect(2, -1, 2, 2);
            fx.restore();
          } else {
            fx.save(); fx.globalAlpha = min(1, a * 1.4);
            fx.font = `700 ${round(p.size)}px system-ui, sans-serif`; fx.textAlign = 'center';
            fx.fillStyle = p.color; fx.fillText(p.text, p.x, py); fx.restore();
          }
        }
      } else if (fxCanvas.width > 0) {
        fxCanvas.width = 0; fxCanvas.height = 0;
      }
    };

    const loop = (now) => {
      if (disposed || hiddenMode) { rafId = 0; return; }
      if (!doc.hidden && !parked) {
        const dtScale = clamp((now - lastFrameAt) / 16.6667, 0.4, 2.4);
        stepPhysics(now, dtScale);
        drawActorsAndFx(now);
      }
      lastFrameAt = now;
      rafId = win.requestAnimationFrame(loop);
    };

    // Slash Command Theaters (100% Pure 6657 x Unhinged BangDream Energy!)
    const SLASH_THEATERS = {
      plan() {
        const LINES = {
          sakiko: '银河战舰作战计划出炉！不许当神人队友 desuwa！',
          taki: '计划表列好了！千早爱音是四个字，不许摸鱼！',
          tomori: '前期默认碧天伴走，决胜局爆弹春日影……记好了🐧！',
          soyo: '计划很完美呢♪第一步：踢掉缺乏 CRYCHIC 元素的代码。',
          anon: '哇计划超稳！先让强起局法玛斯合拍一张自拍♪',
          raana: '……计划？世界一分为二，完了去吃抹茶芭菲。',
          mutsumi: '……嗯。求小睦按计划上号，别再打神人局了。',
        };
        const list = activeActors();
        list.forEach((a) => setActorPose(a, a.id === 'tomori' || a.id === 'sakiko' || a.id === 'taki' ? 'work' : 'idle', 2600, { calm: true, fx: 'sparks', fxCount: 3 }));
        const lead = actors.sakiko || actors.taki || actors.tomori || list[0];
        if (lead) showBubble(lead, LINES[lead.id] || '银河战舰计划启动 desuwa！', 2400);
        recordBond('slash_theater', activeRosterIds);
      },
      compact() {
        const LINES = {
          tomori: '把爆一地的石头糖和旧对话全塞回宝物盒啦🐧！',
          soyo: '清理掉所有搜油冗余，上下文瞬间充满 C 团元素♪',
          sakiko: '零存款也要精简内存，这叫战略性拼好饭 desuwa！',
          anon: '瘦身成功！再也不怕母机卡了变 PPT 啦♪',
          taki: '早该把这堆神人冗余全清干净了！',
          raana: '……一分为二，轻了。键猫毫发无伤。',
          mutsumi: '……把多余的像剪黄瓜藤一样剪掉了。',
        };
        const list = activeActors();
        list.forEach((a) => setActorPose(a, 'happy', 2500, { calm: true, fx: 'sparks', fxCount: 3 }));
        const lead = actors.tomori || actors.anon || actors.soyo || list[0];
        if (lead) showBubble(lead, LINES[lead.id] || '上下文瘦身完毕 desuwa！', 2400);
        recordBond('slash_theater', activeRosterIds);
      },
      boost() {
        const BOOST_LINES = {
          tomori: '没有春日影什么也没有！全力爆弹诗超绊冲啊🐧！',
          anon: '强起局法玛斯爆种一次！看世萌冠军火力全开♪',
          raana: '……非常规春日影速弹！直接把祥子弹成路边！',
          soyo: '黑化低音拉满！谁拖后腿就从 45 楼阳台丢下去♪',
          taki: '核爆双踩提速！四个字跟不上我就抽断鼓棒！',
          sakiko: '宫键手准备放键🎹！AMD 有人类了，银河战舰冲 desuwa！',
          mutsumi: '……小睦亲自上号七弦降维打击，立意拉满。',
        };
        setAtmosphere('live', 2600);
        const list = activeActors();
        for (const a of list) {
          setActorPose(a, 'work', 2600, { calm: true, liveBeat: true, fx: 'sparks', fxCount: 4 });
        }
        if (list[0]) showBubble(list[0], BOOST_LINES[list[0].id] || '全员发癫全力演奏！', 2400);
        recordBond('slash_theater', activeRosterIds);
      },
      teamwork() { runDrama('liveEncore'); recordBond('slash_theater', activeRosterIds); },
      swarm() { runDrama('liveEncore'); recordBond('slash_theater', activeRosterIds); },
      schedule() {
        const LINES = {
          sakiko: '倒计时定好了！雷火客服晚班绝不迟到 desuwa！',
          taki: '定时提醒设好了！迟到的全罚抄「千早爱音是四个字」！',
          soyo: '时间表定好咯♪敢鸽的话我可是会堵校门开盒的哦。',
          anon: '闹钟设好啦！绝对不逃回伦敦（大概）♪',
          tomori: '记下约定时间了……不会像企鹅一样掉进河里的！',
          raana: '……到点有抹茶芭菲就来。没有就剪演出服。',
          mutsumi: '……到点叫小睦上号，Mortis 先休眠。',
        };
        scheduleUntil = Date.now() + 1800000;
        renderHabitat();
        const list = activeActors();
        list.forEach((a) => setActorPose(a, 'work', 2400, { calm: true, fx: 'notes', fxCount: 3 }));
        const lead = actors.sakiko || actors.taki || actors.soyo || list[0];
        if (lead) showBubble(lead, LINES[lead.id] || '排练倒计时已启动 desuwa！', 2400);
        recordBond('slash_theater', activeRosterIds);
      },
      'grill-me'() {
        const LINES = {
          sakiko: '（圆头祥子哈气）你这方案立意浅得像没过审 desuwa！',
          soyo: '……她能做到吗？噢！她搞砸了！重写吧亲爱的♪',
          taki: '哈？！点子烂到爆！最需要练习的就是你吧！',
          anon: '千早爱音：0.o（全员红温拷问，法玛斯先溜为敬！）',
          tomori: '呜哇……这方案是不是缺乏一辈子组乐队的觉悟……',
          raana: '……无聊。直接把方案一分为二。',
          mutsumi: '……我觉得这方案立意有点浅，不如母鸡卡深刻。',
        };
        const list = activeActors();
        list.forEach((a) => setActorPose(a, 'special', 2600, { calm: true, darkPulse: a.id === 'soyo', fx: 'q', fxCount: 2 }));
        const lead = actors.sakiko || actors.taki || actors.soyo || list[0];
        if (lead) showBubble(lead, LINES[lead.id] || '接受木柜子灵魂拷问吧！', 2500);
        recordBond('slash_theater', activeRosterIds);
      },
      learn() {
        const LEARN_LINES = {
          tomori: '把 6657 烂梗和诗超绊全抄进歌词本里了🐧！',
          anon: '学会新和弦啦！虽然还是不知道和弦是什么♪',
          raana: '……新指法，记住了。比手机系统好用。',
          soyo: '学到了新的宫队友与修 Bug 话术呢♪',
          taki: '新节奏记熟了，这下谁也别想在拍子上摆烂！',
          sakiko: '超大杯丰川祥子进化完毕 desuwa！考号 6657！',
          mutsumi: '……记住了。下次小睦上号能少打点神人局。',
        };
        const list = activeActors();
        for (const a of list) {
          setActorPose(a, 'work', 2600, { calm: true, fx: 'sparks', fxCount: 3 });
        }
        if (list[0]) showBubble(list[0], LEARN_LINES[list[0].id] || '全员进化完毕 desuwa！', 2400);
        recordBond('slash_theater', activeRosterIds);
      },
      browser() {
        const LINES = {
          tomori: '去网上查查石头到底是不是生物🐧……',
          anon: '快搜百科确认一下丰川祥子是不是还在《其他角色》里♪',
          raana: '……帮键猫搜最近的抹茶芭菲和演出服剪刀。',
          soyo: '查查月之森到底有没有标志，顺便搜一下小祥住哪♪',
          taki: '正经查文档！谁敢搜 6657 烂梗摸鱼我抽谁！',
          sakiko: '检索情报 desuwa！顺便看看谁又侵犯春日影著作权！',
          mutsumi: '……搜一下怎么防止大黄瓜被塞进榨汁机。',
        };
        const list = activeActors();
        list.forEach((a) => setActorPose(a, 'idle', 2400, { calm: true }));
        const lead = actors.anon || actors.tomori || list[0];
        if (lead) showBubble(lead, LINES[lead.id] || '联网吃瓜检索中 desuwa！', 2300);
        recordBond('slash_theater', activeRosterIds);
      },
      haruhikage() { runDrama('haruhikage'); },
      forever() { runDrama('lifetimeBand'); },
      live() { runDrama('liveEncore'); },
    };

    const NOTIFY = {
      activity() { wakeActivity(); },
      'slash-cmd'(p) {
        const cmd = String(p?.cmd || '').replace(/^\/+/, '').trim().toLowerCase();
        if (SLASH_THEATERS[cmd]) SLASH_THEATERS[cmd]();
        else NOTIFY.send();
      },
      send() {
        const list = activeActors();
        const lead = list.find((a) => a.profile.camp === camp) || list[0];
        if (lead) setActorPose(lead, 'work', 1600, { calm: true, quote: pick(lead.profile.quotes.send), fx: 'notes', fxCount: 3 });
        recordBond('send_salute', lead ? lead.id : activeRosterIds);
      },
      'effort-tier'(p) {
        const tier = String(p?.tier || '').toLowerCase();
        if (tier === 'high' || tier === 'xhigh') {
          setAtmosphere('live', 2000);
          for (const a of activeActors()) setActorPose(a, 'work', 2000, { calm: true, liveBeat: true, fx: 'sparks', fxCount: 4 });
          recordBond('camp_handoff', activeRosterIds);
        }
      },
      'vial-high'() {
        const list = activeActors();
        if (!list.length) return;
        const leftMost = list.reduce((b, c) => (c.x < b.x ? c : b), list[0]);
        setActorPose(leftMost, 'special', 2800, { calm: true, shiver: true, quote: pick(leftMost.profile.quotes.vialHigh), fx: 'sweat', fxCount: 4 });
        recordBond('band_crisis', leftMost.id);
      },
      'code-copied'() {
        const lead = activeActors()[0];
        if (lead) setActorPose(lead, 'happy', 1500, { calm: true, quote: pick(lead.profile.quotes.copy), fx: 'notes', fxCount: 3 });
        recordBond('code_copied', activeRosterIds);
      },
      'files-changed'() {
        for (const a of activeActors()) setActorPose(a, 'work', 1400, { calm: true });
        recordBond('files_changed', activeRosterIds);
      },
      complete() { runDrama('liveEncore'); recordBond('task_complete', activeRosterIds); },
      'aura-complete'() { runDrama('liveEncore'); recordBond('task_complete', activeRosterIds); },
      streamDone(p) {
        if (p?.error) {
          setAtmosphere('dark', 2400);
          for (const a of activeActors()) setActorPose(a, 'special', 2400, { calm: true, shiver: true, darkPulse: a.id === 'soyo', quote: pick(a.profile.quotes.error), fx: 'sweat', fxCount: 4 });
          recordBond('band_crisis', activeRosterIds);
        } else NOTIFY.complete();
      },
      campSwitch() {
        const lead = activeActors().find((a) => a.profile.camp === camp) || activeActors()[0];
        if (lead) setActorPose(lead, 'idle', 1400, { calm: true, squash: [1.05, 0.96], quote: `${lead.profile.name}，接手这一节的演奏。`, fx: 'sparks', fxCount: 4 });
        recordBond('camp_handoff', activeRosterIds);
      },
      ripple(p) {
        const x = Number(p?.x);
        if (!isFin(x)) return;
        const now = nowMs();
        for (const a of activeActors()) {
          if (resolveActorPose(a, now) !== 'walk' && !a.dragging && !a.ballistic) a.mirror = x < entCx(a);
        }
      },
      'host-sleep'(p) { parked = !!p?.sleep; },
      'roof-land'() {
        for (const a of activeActors()) {
          a.sqX = 1.18; a.sqY = 0.84;
          spawnGroundImpact(entCx(a), 4.6, 0, false);
        }
      },
      // Queue popup suddenly rises under feet -> PUNT everyone skyward with panicked expressions & crash-landing!!
      'roof-punt'(p) {
        const dPx = clamp(Number(p?.deltaPx) || 54, 24, 120);
        const now = nowMs();
        const ents = allEnts();
        const depths = new Map(ents.map((e) => [e.id, stackDepth(e)]));
        const actorsList = activeActors();
        const speakerId = actorsList.length ? actorsList[floor(random() * actorsList.length)].id : null;
        pulseStageRecoil();
        for (const e of ents) {
          if (e.dragging) continue;
          const depth = depths.get(e.id) || 0;
          e.stackedOn = null;
          e.hangUntil = 0;
          e.skidding = false;
          e.y = 0;
          e._roofPuntUntil = now + 520;
          const launchVy = -(7.6 + dPx * 0.055 + depth * 1.8 + random() * 1.4);
          const launchVx = (random() - 0.5) * 3.6;
          launchBallistic(e, launchVx, launchVy, { hardSlam: true });
          const cx = entCx(e);
          spawnParticles('blastUp', cx, 0, e.isMini ? 3 : 6);
          spawnParticles('dust', cx, 0, e.isMini ? 4 : 8, { spread: 1.25 });
          if (!e.isMini) {
            spawnParticles('bang', cx, -round(54 * sc()), 2, { color: e.profile.color });
            e.shiverUntil = now + 360;
            if (e.id === speakerId) {
              showBubble(e, pick(e.profile.quotes.queuePunt), 2000);
            } else {
              hideBubble(e);
            }
          }
        }
        if (actorsList.length) recordBond('queue_punt', actorsList.map((a) => a.id));
      },
      // Queue popup collapses -> Wile E. Coyote 145ms mid-air hang ("脚下踩空！") then slam onto lowered roof!
      'roof-drop'(p) {
        const dPx = clamp(Number(p?.deltaPx) || 54, 24, 120);
        const now = nowMs();
        const actorsList = activeActors();
        const speakerId = actorsList.length ? actorsList[floor(random() * actorsList.length)].id : null;
        for (const e of allEnts()) {
          if (e.dragging) continue;
          e.stackedOn = null;
          e.ballistic = false;
          e.skidding = false;
          e.y = -dPx;
          e.hangUntil = now + 145;
          e._hardSlam = true;
          if (!e.isMini) {
            e.overridePose = 'dangle';
            e.overrideUntil = now + 1800;
            e.shiverUntil = now + 260;
            spawnParticles('sweat', entCx(e), -dPx - round(46 * sc()), 2);
            if (e.id === speakerId) {
              showBubble(e, pick(e.profile.quotes.roofDrop), 1600);
            }
          }
        }
      },
    };

    // Register this stage in the cross-pane portal hub (Side <-> Main throw!)
    const portalHandle = {
      id: stageId,
      label: stageLabel,
      hostEl,
      stageEl,
      getStageRect: () => stageEl.getBoundingClientRect?.() || null,
      getHitRect: () => {
        const sr = stageEl.getBoundingClientRect?.();
        const rr = recoilEl?.getBoundingClientRect?.();
        if (sr && rr) {
          return {
            left: min(sr.left, rr.left),
            right: max(sr.right, rr.right),
            top: min(sr.top, rr.top),
            bottom: max(sr.bottom, rr.bottom),
            width: max(sr.right, rr.right) - min(sr.left, rr.left),
            height: max(sr.bottom, rr.bottom) - min(sr.top, rr.top),
          };
        }
        return sr || rr || null;
      },
      setDropHighlight: (on) => {
        if (on) stageEl.setAttribute('data-portal-target', '1');
        else stageEl.removeAttribute('data-portal-target');
      },
      hasChar: (id) => Boolean(actors[id]),
      getRosterIds: () => activeRosterIds.slice(),
      acceptIncomingChar,
      throwOutChar: (charId, dstPeer) => launchCrossPaneFlight(charId, dstPeer),
    };
    portalHub.stages.set(stageId, portalHandle);

    // Live dynamic proportional resize (preserves every character's exact visual center!)
    const applySize = (nextSize) => {
      const nk = resolveSizeKey(nextSize);
      if (nk === sizeKey) return sizeKey;
      const savedCxs = new Map(activeActors().map((a) => [a.id, entCx(a)]));
      sizeKey = nk;
      actorCss = SIZE_PRESETS[sizeKey].px;
      applyStageSizeVars();
      for (const a of activeActors()) {
        if (!a.stackedOn && !a.dragging && savedCxs.has(a.id)) setEntCx(a, savedCxs.get(a.id));
      }
      syncStacks();
      enforceCharSeparation(null, 0.45);
      return sizeKey;
    };

    // Init
    imgCache = loadImages(atlas, () => { if (!disposed) dirtyAll(); });
    syncRoster();
    mountMiniNodes();
    renderHabitat();
    scheduleTheater();
    let ro = null;
    if (typeof ResizeObserver === 'function') {
      let lastW = hostEl.clientWidth || 0;
      ro = new ResizeObserver(() => {
        if (disposed) return;
        const w = hostEl.clientWidth || 0;
        if (w > 0 && abs(w - lastW) >= 8) {
          lastW = w;
          const { minX, maxX } = stageBoundsX();
          for (const a of activeActors()) {
            if (!a.dragging && !a.stackedOn) setEntCx(a, clamp(entCx(a), minX + entHalfW(a), maxX - entHalfW(a)));
          }
          enforceCharSeparation(null, 0.45);
        }
      });
      try { ro.observe(hostEl); } catch {}
    }
    if (!hiddenMode) rafId = win.requestAnimationFrame(loop);

    return {
      setState(next = {}) {
        if (next.hidden !== undefined) setHidden(next.hidden, false);
        if (next.era && (next.era === 'mygo' || next.era === 'crychic') && next.era !== era) {
          era = next.era;
          stageEl.setAttribute('data-mygo-era', era);
          renderHabitat();
          setAtmosphere(era === 'crychic' ? 'petals' : 'rain', 2200);
          const ERA_LINES = era === 'crychic'
            ? {
                tomori: '白裙子穿好啦！今天端着蜡烛去面粉燃气房排练🐧♪',
                soyo: '白月光 C 团绝对不会散伙哦♪散了我当场小祥😭▜▜▙！',
                sakiko: '✋停一下 desuwa，全员白裙毒奶回旋镖模式启动☆',
                taki: '哼，这会儿还没有什么「千早爱音是四个字」来烦我！',
                mutsumi: '……太好了。此时此刻，Mortis 还没被逼到连夜下号。',
                anon: '千早爱音：0.o（诶？为什么 CRYCHIC 白裙服没有我份？！）',
                raana: '……白裙子。要是现在弹春日影会怎样呢。',
              }
            : {
                tomori: '切回 MyGO!!!!! 啦！没有春日影什么也没有🐧！',
                soyo: '……梦醒了，继续把黄瓜塞榨汁机重组乐队咯♪',
                sakiko: '✋停一下 desuwa！超大杯干员丰川祥子回归战场！',
                taki: '切回现实了！四个字别偷懒，给我滚去爬格子！',
                mutsumi: '……梦醒了。小睦求你赶紧上号接管这堆神人。',
                anon: '终于回到世萌冠军的主场啦！法玛斯强起局出发♪',
                raana: '……前期默认碧天伴走，爆弹春日影。有趣。',
              };
          const list = activeActors();
          list.forEach((a) => setActorPose(a, era === 'crychic' ? 'happy' : 'idle', 1900, { calm: true }));
          const lead = actors.soyo || actors.tomori || actors.sakiko || list[0];
          if (lead) showBubble(lead, ERA_LINES[lead.id] || '', 2100);
          if (era === 'crychic') recordBond('crychic_memory', activeRosterIds);
        }
        if (next.bubblesEnabled !== undefined) {
          bubblesEnabled = !!next.bubblesEnabled;
          if (!bubblesEnabled) activeActors().forEach(hideBubble);
        }
        if (next.camp !== undefined && next.camp !== camp) { camp = next.camp; NOTIFY.campSwitch(); }
        if (next.streaming !== undefined) streaming = !!next.streaming;
        if (next.streamTier !== undefined) streamTier = Number(next.streamTier || 2);
        if (next.hasError !== undefined) {
          const wasErr = hasError;
          hasError = !!next.hasError;
          if (hasError && !wasErr) NOTIFY.streamDone({ error: true });
        }
        if (next.reducedMotion !== undefined) reducedMotion = !!next.reducedMotion;
        if (next.miniPileEnabled !== undefined && !!next.miniPileEnabled !== miniPileEnabled) {
          miniPileEnabled = !!next.miniPileEnabled;
          mountMiniNodes();
          layoutHomePositions();
        }
        if (next.size !== undefined) applySize(next.size);
        if (Array.isArray(next.roster)) {
          activeRosterIds = next.roster.filter((id) => CHAR_PROFILES[id]);
          if (!allowEmptyRoster && !activeRosterIds.length) activeRosterIds = ['tomori'];
          syncRoster();
        }
      },
      getStageId() { return stageId; },
      getRosterIds() { return activeRosterIds.slice(); },
      throwToPeer(peerStageId, charId = null) {
        const peer = portalHub.stages.get(peerStageId) || getPeerStages()[0];
        if (!peer) return false;
        const cid = charId && actors[charId] ? charId : activeRosterIds[activeRosterIds.length - 1];
        if (!cid) return false;
        return launchCrossPaneFlight(cid, peer);
      },
      summonCharFromPeer(charId) {
        if (actors[charId]) return true;
        for (const p of getPeerStages()) {
          if (p.hasChar(charId)) return p.throwOutChar(charId, portalHandle);
        }
        return false;
      },
      notify(ev, payload = {}) {
        if (disposed || hiddenMode) return;
        if (ev !== 'host-sleep') wakeActivity();
        NOTIFY[ev]?.(payload);
      },
      onUserType(text = '') {
        if (disposed || hiddenMode) return;
        wakeActivity();
        const s = String(text || '');
        if (nowMs() > activeDramaUntil) {
          if (/6657|木柜子|desuwa|ですわ|迈巴赫|拼好饭|搜油|素食|母鸡卡|mujica/i.test(s)) {
            const lead = actors.sakiko || actors.soyo || actors.anon || activeActors()[0];
            if (lead) {
              const pool = getQuotePool(lead.id, 'idleMutter').map((it) => (typeof it === 'string' ? it : it?.text)).filter(Boolean);
              const sbHits = pool.filter((t) => /desuwa|6657|木柜子|迈巴赫|搜油|素食|法玛斯|四个字|小祥|奇趣蛋|Mortis|一分为二|石头糖/i.test(t));
              setActorPose(lead, lead.id === 'sakiko' ? 'happy' : 'special', 2400, { calm: true, quote: pick(sbHits.length ? sbHits : pool), fx: 'sparks', fxCount: 4 });
              activeDramaUntil = nowMs() + 2600;
              return;
            }
          }
          if (/法玛斯|风花雪月|四个字/i.test(s) && actors.anon && actors.taki) { runPairDialogue(actors.anon, actors.taki, -1); return; }
          if (/mortis|莫提斯/i.test(s) && actors.mutsumi) {
            setActorPose(actors.mutsumi, 'special', 2400, { calm: true, darkPulse: true, quote: '……Mortis：小睦快上号吧，这号真不是人能玩的。', fx: 'sweat', fxCount: 3 });
            activeDramaUntil = nowMs() + 2600;
            return;
          }
          if (/扯头发|打架|撕逼|互撕/i.test(s)) { runDrama('hairPull'); return; }
          if (/春日影|haruhikage/i.test(s)) { runDrama('haruhikage'); return; }
          if (/一辈子|一生|forever/i.test(s)) { runDrama('lifetimeBand'); return; }
          if (/什么都愿意做|求求你|满脑子/i.test(s)) { runDrama('rainFarewell'); return; }
          if (/黄瓜|开心过/i.test(s)) { if (actors.mutsumi && actors.soyo) runDrama('mutsumiCucumber'); else if (actors.soyo) feedActor(actors.soyo, 'cucumber'); return; }
          if (/客服|打工|忘掉一切/i.test(s) && actors.sakiko) { feedActor(actors.sakiko, 'headset'); return; }
          if (/英国|伦敦|爱音/i.test(s) && actors.anon) { runDrama('anonEscape'); return; }
          if (/抹茶|芭菲|乐奈|猫/i.test(s) && actors.raana) { runDrama('raanaParfait'); return; }
          if (/护灯|立希/i.test(s) && actors.taki) { runDrama('takiProtect'); return; }
          if (/创可贴|企鹅|潮虫|石头/i.test(s) && actors.tomori) { runDrama('tomoriTreasure'); return; }
        }
        const tail = s.trimEnd().slice(-2);
        if (/[?？]$/.test(tail)) {
          for (const a of activeActors()) setActorPose(a, 'idle', 900, { calm: true, fx: 'q', fxCount: 2 });
          recordBond('typing_punct', activeRosterIds);
        } else if (/[!！]$/.test(tail)) {
          for (const a of activeActors()) setActorPose(a, 'idle', 850, { calm: true, squash: [1.05, 0.96], fx: 'bang', fxCount: 2 });
          recordBond('typing_punct', activeRosterIds);
        } else {
          const typist = actors.tomori || activeActors().find((a) => a.profile.camp === camp) || activeActors()[0];
          if (typist && !typist.dragging && nowMs() > typist.overrideUntil) {
            setActorPose(typist, 'work', 1400, { calm: true });
          }
        }
      },
      poke(id) { const a = actors[id] || activeActors()[0]; if (a) triggerPoke(a); },
      feed(id, item) { const a = actors[id] || activeActors()[0]; return a ? feedActor(a, item) : false; },
      triggerDrama: runDrama,
      triggerPairChat: () => runDrama('pairChat'),
      triggerDemo(kind) {
        if (kind === 'doze') { dozing = true; return; }
        if (kind === 'wake') { wakeActivity(); return; }
        if (kind === 'stack') {
          const list = activeActors();
          if (list.length >= 2) {
            const idx = (pairDialogueCursor.get('__demoStack') || 0) % list.length;
            pairDialogueCursor.set('__demoStack', idx + 1);
            const holder = list[idx];
            const rider = list[(idx + 1) % list.length];
            detachFromStack(rider);
            rider.stackedOn = null;
            setEntCx(rider, entCx(holder));
            rider.y = footYOf(holder) - mountStepH(holder, rider);
            trySnapHeadStep(rider);
          }
          return;
        }
        if (kind === 'unstack') {
          for (const e of allEnts()) { e.stackedOn = null; e.y = 0; }
          layoutHomePositions();
          return;
        }
        if (kind === 'toss') {
          const list = activeActors();
          if (list.length) {
            const idx = (pairDialogueCursor.get('__demoToss') || 0) % list.length;
            pairDialogueCursor.set('__demoToss', idx + 1);
            const a = list[idx];
            const dir = entCx(a) > stageWidth() * 0.5 ? -1 : 1;
            detachFromStack(a);
            a.y = -12;
            launchBallistic(a, dir * 12.2, -3.0, { hardSlam: true, flingTier: 2 });
          }
          return;
        }
        if (kind === 'queuePunt') { NOTIFY['roof-punt']({ deltaPx: 56 }); return; }
        if (kind === 'roofDrop') { NOTIFY['roof-drop']({ deltaPx: 56 }); return; }
        if (kind === 'cucumberSoyo' && actors.soyo) { feedActor(actors.soyo, 'cucumber'); return; }
        if (kind === 'customerService' && actors.sakiko) { feedActor(actors.sakiko, 'headset'); return; }
        if (runDrama(kind)) return;
        if (typeof kind === 'string' && kind.startsWith('/')) { NOTIFY['slash-cmd']({ cmd: kind }); return; }
        NOTIFY[kind]?.({});
      },
      setHabitatPreview(mode = 'auto') {
        habitatPreview = mode === 'auto' || HABITAT_DEFS[mode] ? mode : 'auto';
        renderHabitat();
        return resolveHabitatMode();
      },
      setRimLight() {},
      syncPowerState() {},
      park(on = true) { parked = !!on; },
      resume() { parked = false; wakeActivity(); },
      getBondState() { return bondStore?.getSnapshot() || null; },
      resetBond() { bondStore?.reset(); },
      flushBond() { return bondStore?.flush() || false; },
      getState() { return { era, size: sizeKey, sizePx: actorCss, hidden: hiddenMode, bubblesEnabled, camp, streaming, hasError, dozing, miniPileEnabled, roster: activeRosterIds.slice(), habitat: resolveHabitatMode() }; },
      setHidden(on) { return setHidden(on, true); },
      toggleHidden() { return setHidden(!hiddenMode, true); },
      destroy() { this.dispose(); },
      dispose() {
        disposed = true;
        portalHub.stages.delete(stageId);
        clearAllDropHighlights();
        closeFeedMenu();
        clearTimeout(theaterTimer);
        pendingTimers.forEach(clearTimeout);
        pendingTimers.clear();
        if (rafId) win.cancelAnimationFrame?.(rafId);
        try { ro?.disconnect?.(); } catch {}
        doc.removeEventListener('pointerdown', onDocPointerDown, true);
        bondStore?.dispose();
        stageEl.remove();
      },
    };
  }

  return {
    CHAR_ORDER, BAND_PRESETS, SIZE_PRESETS, DEFAULT_SIZE, CHAR_PROFILES, PAIR_DIALOGUES, HEAD_STEP_BANTER, MINI_DEFS, FEED_ITEMS, HABITAT_MODES, HABITAT_DEFS,
    mountDualMascotStage,
  };
});
