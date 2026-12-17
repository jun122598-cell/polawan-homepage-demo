'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const txt=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(n,size=18)=>'<svg data-glyph="'+n+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[n]+'</svg>';
all('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon,e.dataset.icon==='polar'?26:18));
const users=[
 ['PolaWan 官方','产品动态与使用指南','star'],['阿青设计','视觉设计师 · 广告创意',0],['陈工','全栈开发者 · 自动化',1],['林一','独立开发者 · AI 应用',2],['知行智能','企业数字化服务','知'],['远山旅行','旅行策划师','山'],['许舟','海外营销','舟'],['我','社区成员','我']
];
const products=[
 {name:'CallWan',title:'AI 营销大师',desc:'海报创作、营销视频、智能获客',score:'9.6',reviews:128,link:'studio'},
 {name:'MaaSWan',title:'一站式大模型服务平台',desc:'多模型接入、调用与用量管理',score:'9.5',reviews:96,link:'models'}
];
const discussions=[
 [0,'官方动态','2 小时前','CallWan 海报技能更新｜一张商品图，三种雪季大片','这次我们用一副雪镜试了三种构图。人物近景突出镜片反光，滑行动作展示佩戴效果，最后一张把细节留给产品。你最喜欢哪一张？',156,2436,'winter','海报设计',[[1,'第二张适合门店的大屏。我想给左边留出放活动标题的位置，怎么描述？'],[0,'试试加上「滑雪者位于右侧三分之一，左侧留出大面积蓝天，不生成文字」。'],[3,'我会用第一张做封面，点进来再放第三张产品特写。']]],
 [1,'作品展示','3 小时前','用 CallWan 做节日海报，我先把文案拿掉了','以前一上来就写满活动信息，出来的图总是太挤。这次先让画面只保留主角和一束光，再把日期和店名排进去。12 张海报用同样的光线和留白，换了主角也能看出是同一家店。',132,1870,'','海报设计',[[4,'横版和竖版都沿用同一张底图吗？'],[1,'我把光源和主色写在每一条描述里，比例和主体位置单独调。']]],
 [2,'需求发布','5 小时前','想自动汇总门店要货单，漏报的门店也得看得见','30 家门店每周各交一张表，总部需要按货号汇总。最怕把没交表的门店算成要货量为零，有做过类似流程的伙伴吗？',58,940,'','流程自动化',[[3,'我会先用门店名册核对填报情况，再按货号汇总。已交和未交最好分成两个页签。']]],
 [0,'官方动态','昨天 10:20','MaaSWan 使用指南｜同一封询盘，四个模型怎么选？','把询盘交给四个模型，要求它们只提取数量、交期和寄样地址。再试一封没有写交期的邮件，看看哪个模型能把缺失的内容留空。',121,1756,'models','模型接入',[[2,'可以加一个原文引用字段，方便核对每个值。'],[6,'我们还会把英文日期换成不同写法再测一遍。']]],
 [3,'问题求助','昨天 14:30','MaaSWan 测试和正式环境的用量怎么分开看？','两套环境都在调用同一个模型。想把调试时产生的用量单独列出来，大家通常是按密钥分，还是按项目分？',73,1207,'','模型接入',[[2,'我们给两套环境各用一个密钥，服务端日志另外标记项目和环境。']]],
 [4,'经验分享','2 天前','客服把对话转给销售时，最该带上哪句话？','我们把客户的原话放到了摘要前面。比起“有采购意向”，销售更想看到“先寄两件试试，月底再定”。你们还保留哪些字段？',86,1260,'','AI 获客',[[1,'还有上次答应客户的跟进时间，漏掉这个很容易错过机会。']]],
 [5,'经验分享','3 天前','景区半日游的路线，实地走一遍就改了','原先按距离排了三个点，到了现场才发现第二站下午才开放。现在先给 CallWan 写清楚开放时间、换乘和步行距离，再让它排半日游。',47,689,'','流程自动化',[]],
 [6,'问题求助','3 天前','在海外评论里找客户，哪些提问值得先回？','除了价格和运费，我们还发现询问本地插头规格的人更容易继续聊。想问问做海外市场的朋友，你们会优先回复哪类问题？',45,588,'','AI 获客',[[4,'先回有明确时间和数量的，也别漏了售后问题。']]],
 [0,'官方动态','4 天前','CallWan 实用技巧｜把评论里的采购线索整理成表','把询价、规格、到货时间分成三列，额外保留一列原始评论。这样下一次联系对方时，就知道该从哪里接着聊。',39,465,'leads','AI 获客',[]],
 [2,'经验分享','6 天前','复盘一次表格识别，最容易被忽略的是空白行','采购单中间经常夹着小计和空行，直接求和容易重复。我们先给每一行标注类型，只汇总明细，再拿小计做校验。',29,370,'','流程自动化',[]],
 [1,"作品展示","6 天前","把一张春季上新海报拆成了三种尺寸","先在正方形画幅里定下主体，再分别向上和向左留白。这样竖屏能放日期，横屏也有空间写店名。",27,369,"","海报设计",[[5,"刚好也要给景区大屏做横版，打算试试。"]]],
 [4,"需求发布","6 天前","需要把客户问过的规格带进打样单","同一位客户可能问过三种尺寸，最后只选了一种。希望生成打样单时能附上确认规格的原话，方便业务员核对。",25,340,"","流程自动化",[[2,"规格变更后，上一版打样单还需要保留吗？"]]],
 [3,"经验分享","7 天前","给模型做了一套只有八道题的小测验","我挑了四条顺利解决的工单和四条最后转给同事的工单。换模型之前，先看它在哪些时候会主动追问。",26,328,"","模型接入",[]],
 [0,"官方动态","7 天前","CallWan 客服技巧｜客户问能不能团购，先问什么？","先问数量，再看是否要分批发货。把这两个问题写进客服知识库，销售接手时就能直接准备报价。",23,310,"consult","AI 获客",[[6,"我们还要确认是不是同一个收货地址。"]]],
 [5,"问题求助","7 天前","给亲子游做海报，怎么让人一眼看出适合几岁？","主图是孩子在林间散步，年龄范围放在角落总被忽略。放进主标题又显得太长，你们会怎么排？",24,353,"","海报设计",[[1,"可以把适合年龄和步行时长排在一起，放到标题下面。"]]],
 [6,"经验分享","8 天前","第一封回信里，我把产品目录换成了两张对比图","客户问的是两种灯罩的透光效果。我用相同灯泡拍了两张图，列出色温和尺寸，第二天就收到了寄样地址。",22,346,"","AI 获客",[]],
 [2,"问题求助","8 天前","同一个产品有三个叫法，表格去重怎么处理？","门店写简称，仓库用旧名，供应商只发货号。我准备让模型先匹配别名，低把握的留给采购确认。有人做过吗？",20,287,"","流程自动化",[[4,"货号相同也要看包装单位，整箱和单件容易合到一起。"]]],
 [0,"官方动态","8 天前","MaaSWan 接入笔记｜试一试只换模型，不换问题","把同一段客户访谈交给不同模型，各提炼出三条需求，并附上原句。对照原文，很快就能看出哪些细节被漏掉了。",22,341,"","模型接入",[]],
 [1,"经验分享","8 天前","拍玻璃杯，最难的是让杯沿看得见","用 CallWan 做浅色背景时，我在描述里加了一句“杯沿有一圈细窄的深色反光”。白底上终于能看清玻璃的厚度。",19,288,"","海报设计",[[3,"这招也适合透明包装。"]]],
 [3,"需求发布","9 天前","想找做过多语言产品资料检索的开发者","我们有中英两版说明书，版本号有时不同。希望先按型号和版本定位，再把回答对应到文档页码。",18,275,"","模型接入",[]],
 [4,"经验分享","9 天前","跟进客户时，我把提醒时间改成了客户约定的日期","之前每天都翻一遍客户表。现在把“周四确认样品”和“下月再联系”分开记，早上先看今天答应过谁。",17,246,"retain","AI 获客",[[6,"涉及海外客户的话，还得记下对方当地时间。"]]],
 [5,"作品展示","9 天前","一条雨天路线，换了三个不同的开场","我用 CallWan 给同一条路线写了三个开头。最后留下的是“下雨的上午，先去老茶馆听一场评书”，读起来更像当地朋友的建议。",15,233,"","AI 获客",[]],
 [2,"经验分享","9 天前","工单周报多加了一列，复盘会快了不少","原来的表里只有问题和处理结论。补上“上次出现时间”之后，大家很快就能从本周工单里挑出反复出现的老问题。",14,208,"","流程自动化",[]],
 [6,"问题求助","9 天前","海外客户发来一张手绘草图，怎么把需求问清楚？","草图只有正面，没有标厚度和材质。我想把每次都要问的细节整理成一份简短的问题清单，大家通常还会确认什么？",13,202,"","AI 获客",[[2,"先确认比例和尺寸单位，再问用途。"]]],
 [1,"经验分享","10 天前","面包店的橱窗海报，我把拍摄时间写进了描述里","想要刚开门那会儿的光，写“温暖”总会得到一片橙黄。我换成“早上七点，阳光斜穿过百叶窗，切面上有一条亮边”，连面包上的小气孔都看得清了。",24,405,"","海报设计",[[5,"想借这个法子试试民宿早餐，窗外正好有一排竹子。"]]],
 [3,"问题求助","10 天前","模型回复到一半断了，继续写会重复上一段吗？","我做了一个访谈整理工具。长访谈偶尔只生成前几节，点继续后会把上一节的开头再写一遍。大家是按小节分别请求，还是拿最后几行去重？",19,321,"","模型接入",[[2,"我先让它列小标题，给每节编个号，哪节没写完就单独重跑那一节。"]]],
 [6,"经验分享","11 天前","询盘里一句“能印我的名字吗”，可能有两种意思","有人只想买一只刻字水杯，也有人在给整支球队订礼物。我给 CallWan 的回复要求里加了一句，先问对方想印几个不同的名字。接下来该发哪本样册就清楚了。",22,369,"","AI 获客",[]],
 [4,"需求发布","12 天前","找伙伴一起做展会样品的借还登记","同一台样机一天会借给好几个展位，撤展时很难找。希望扫码能看到最后一次交接的展位、时间和经手人，现场网络差的时候也能先记下来。",15,283,"","流程自动化",[]],
 [0,"官方动态","12 天前","CallWan 创作技巧｜让反光材质在白底上也有轮廓","试试把“银色耳机，纯白背景”补成“耳机左侧映出一条窄黑边，右侧有柔和的长条高光，底部保留接触阴影”。先看缩略图，能认出轮廓再做大图。",26,482,"","海报设计",[]],
 [5,"问题求助","13 天前","客人问“老人能走吗”，你们会怎么写路线介绍？","我们整理了最近的咨询，发现“轻松徒步”对每个人的意思都不一样。现在准备把最长连续步行时间和台阶数放到行程开头，还缺什么信息？",18,316,"","AI 获客",[[1,"姥姥出门最关心中间有没有能坐下来歇脚的地方。"],[5,"收到，把沿路能休息的点标到地图上。"]]],
 [2,"经验分享","14 天前","一串有前导零的货号，帮我发现了导出问题","模型返回的货号是 00127，到了业务表里只剩 127。查到最后是导出时把整列当成了数字。现在回归测试里固定有三种货号，带零、带横杠和纯字母。",23,388,"","模型接入",[]],
 [1,"作品展示","14 天前","一张只露出半个杯把的咖啡节预告","第一张让杯把从右侧探进画面，第二张露出杯沿和拉花，最后一张才放完整杯子和地址。三张并排时，杯子的影子刚好连成一条线。",21,395,"","海报设计",[]],
 [6,"需求发布","15 天前","想给外贸样册做一轮英文搜索词整理","我们内部按产品系列命名，客户来信却常写“能塞进飞机座椅下的包”。手头有一批去掉客户信息的英文问句，想找熟悉箱包的伙伴一起归类，保留买家原本的说法。",14,231,"","AI 获客",[]],
 [3,"经验分享","16 天前","给自动生成的周报加了一个“上周没做完”","以前每到周五都要翻聊天记录找遗留项。现在我先取上周还没勾掉的任务，跟这周的完成记录对一遍，剩下的放到周报第一行，开会方便多了。",24,446,"","流程自动化",[]],
 [0,"官方动态","16 天前","MaaSWan 调试笔记｜把第一行和最后一行的时间分开记","比较长文生成速度时，可以在应用里记三个时间点，发出请求、看到第一段内容、收到完整结果。用同一篇原文重复几次，就能分清读者等的是开头还是全文。",20,359,"","模型接入",[[3,"我还会记一下输出字数，不然短回复看起来总是更快。"]]],
 [4,"问题求助","17 天前","客户中途改了收货日期，旧提醒怎么处理？","我们现在按出货计划给仓库发提醒，销售改期后偶尔会收到新旧两条消息。想听听大家的做法，直接覆盖原任务还是给每次变更留个版本？",12,210,"","流程自动化",[[2,"变更记录留着，真正发消息前再按订单号读一次最新日期。"]]],
 [5,"作品展示","18 天前","把一条老街的三段声音做成了海报","清早的车铃、午后的茶壶、入夜的木门，各选一个细节做主角。三张画面都从行人的视线高度出发，最后一句文案写的是“这条街，几点来都不一样”。",25,453,"","海报设计",[]],
 [6,"经验分享","19 天前","把“适合谁”换成客户常用的问法，留言变具体了","一款折叠桌，原来的标题写“适合户外爱好者”。我挑了几条高频评论，让 CallWan 按原话改，最后用了“两个人坐下，还能摆下一只炉子吗？”现在大家会直接问桌面尺寸。",16,302,"","AI 获客",[]],
 [3,"需求发布","20 天前","想找有方言访谈整理经验的开发者","手里有一批已经转成文字的访谈，同一条街在不同人口中有三个叫法。希望整理时能把别名归到同一地点，又能点回原句核对。有做过地名词表的朋友吗？",13,241,"","模型接入",[]],
 [2,"问题求助","20 天前","跨月的夜班记录，大家算在哪一天？","车间晚上八点交班，第二天早八点结束。现在看板按零点切开，一个班的产量被拆到两个月。财务和现场看的是两种报表，想听听类似项目怎么处理。",17,327,"","流程自动化",[[4,"我们保留实际发生时间，另加一列班次日期，两张报表各取一列。"]]],
 [1,"经验分享","21 天前","一套海报放上手机看，我删掉了第三行字","电脑上看字够大，放进群聊预览就只剩色块了。现在交稿前我会把三张图发给自己，先不点开，能读清产品名和活动日期才算过。",22,409,"","海报设计",[]],
 [0,"官方动态","22 天前","CallWan 使用技巧｜从售前提问里挑下一条视频选题","把最近一周的常见问题按使用场景分组，再挑一个能拍出来的问题。比如“收起来占多大地方”，可以直接从收纳包放进后备箱的镜头开始。",21,371,"","AI 获客",[]],
 [4,"经验分享","23 天前","给维修工单分派人员，先把设备别名收齐了","师傅口中的“小蓝机”、采购单上的型号和系统里的资产编号，指的是同一台设备。第一次试运行分错了组，后来给每台机器加上现场叫法，老师傅也不用改习惯。",20,345,"","流程自动化",[]],
 [5,"需求发布","24 天前","想做一套雨天也能用的城市漫步路线图","同一条街晴天走河岸，雨天走骑楼。希望两张图的起点和方向完全一致，切换时一眼就能看出哪几段改道。站点和手绘草图都有了，想找位擅长信息排版的设计师。",11,212,"","海报设计",[]],
 [3,"经验分享","25 天前","模型换了，导出的表头也跟着变了","我在 MaaSWan 上对比几种模型整理读书笔记的效果。“原文摘录”有时会变成“引用”，导入时就空了一列。现在字段名由程序固定，模型只负责填写内容。",19,314,"","模型接入",[]],
 [6,"问题求助","26 天前","同一个采购项目来了两封邮件，要合并跟进吗？","一家公司的设计师在问色卡，采购在问包装箱尺寸。两个名字、同一款产品，我怕各自跟进会重复寄样，也怕合在一起漏掉细节。大家怎么记这类线索？",13,247,"","AI 获客",[[4,"可以共用一张项目卡，下面分别留两个人的跟进记录和待办。"]]],
 [2,"经验分享","27 天前","月底对账慢，卡在一列看不见的空格上","供应商发来的表里，有的订单号尾部多了一个全角空格。现在导入时先复制一列做清理，匹配结果和原始编号并排放，核对起来省心很多。",16,294,"","流程自动化",[]],
 [1,"问题求助","28 天前","海报从屏幕搬到灯箱，深蓝色怎么保住层次？","给夜跑活动做了张深蓝底的主视觉，手机上能看见远处的楼群，灯箱打样后几乎和天空融在一起。下次打样前，想先做几块不同亮度的小样，有人试过吗？",12,223,"","海报设计",[]],
 [0,"官方动态","29 天前","MaaSWan 实践笔记｜给摘要留一道原文核对题","准备一段同时提到计划日期和实际日期的会议记录，请模型写一行摘要，再单独摘出支持结论的原句。核对时留意“准备”“已经”“推迟”这几个词，时间线上的偏差很容易看出来。",18,336,"","模型接入",[]]
].map(([user,kind,time,title,body,likes,views,media,topic,replies],i)=>({id:'p'+(i+1),user,kind,time,title,body,likes,views,media,topic,replies,image:['leads','consult','retain'].includes(media)?'../assets/cw-'+media+'.png':''}));
// Preserve the IDs used by existing shared links and saved reactions.
const videos=[
 {"id":"v1","before":"p2","user":4,"kind":"作品展示","time":"2 小时前","title":"红色收音机的 8 秒花絮，从布景到海报","body":"先拍实物，再用 CallWan 做海报。把背景换成暖黄，只留一句「随身收听，旋钮调频」。你会选哪一帧做封面？","likes":48,"views":729,"topic":"海报设计","replies":[[1,"我选旋钮的近景，金属反光很漂亮。"],[4,"我们也试了近景，最后给首页留了带提手的全景。"]],"clip":"cut-create","duration":"00:08"},
 {"id":"v2","before":"p12","user":0,"kind":"官方动态","time":"6 天前","title":"MaaSWan 的开场动画，哪一帧是起点？","body":"一束光从交汇处穿过，绕成一个「∞」。这次把首页的文字和按钮都拿掉了，给大家看看完整的 12 秒。","likes":29,"views":602,"topic":"模型接入","replies":[[3,"看到中间那束光绕回来，才发现两边的速度不一样。"]],"clip":"maas","duration":"00:12"},
 {"id":"v3","before":"p15","user":6,"kind":"经验分享","time":"8 天前","title":"客户只问了一句「能寄样吗」，下一步怎么跟？","body":"我把这封英文询盘放进 CallWan，先看它提取了什么，再检查待办里有没有漏掉收件地址。","likes":18,"views":276,"topic":"AI 获客","replies":[[2,"寄样前会先确认型号吗？"],[6,"会，我把型号和收件地址放在同一封邮件里确认。"]],"clip":"cut-abroad","duration":"00:08"}
];
const timeline=discussions.flatMap(p=>{
 const entry=p.id==='p7'?{...p,clip:'cut-travel',duration:'00:08'}:p;
 return [...videos.filter(v=>v.before===p.id),entry];
});
// Forum posts share the same account and reaction IDs as the community home.
const friends=[8,9,10,11,12,13];
users.push(['溪河','@xihe','溪'],['liz','@10005234','L'],['localhost','@localhost','lo'],['落叶','@luoye','落'],['Y4tacker','@y4tacker','Y'],['缱绻怡然','@10000000','缱'],['某连锁餐饮','餐饮门店运营','餐'],['科创园 A 区','园区服务','园']);
const forumOnly=[
 ['f1',1,'作品展示','1 天前','用 CallWan 做了一组节日海报，12 张只花了 3.6 元','给门店做节日海报，我把商品图和品牌色固定下来，只换节日背景。12 张里，店长最喜欢留白最多的那一张。',132,1986,[[8,'想看看不同节日的配色怎么选。']]],
 ['f2',4,'经验分享','1 天前','园区企业想做的 10 个 AI 小场景，哪个先做？','我们走访了 36 家企业，呼声最高的是合同初审，其次是门店海报和客服。你会从哪一项开始？',86,1240,[[2,'先做海报，拿现有素材就可以试。'],[3,'合同初审可以先核对日期、金额和附件是否齐全。']]],
 ['d1',14,'需求发布','1 天前','求助：好生意销售数据自动同步到飞书多维表','希望每天把各门店前一天的销售数据从好生意同步到飞书多维表，同一笔订单重复同步时只更新一次。',24,513,[],'¥3,000 – 8,000',2],
 ['f3',2,'问题求助','1 天前','需求诊断出的说明书，还缺什么？','这次生成的说明书列出了业务流程和交付物。我还想加上预算区间和验收标准，你们会补哪些内容？',41,782,[[6,'希望能列出我要提前准备的资料，尤其是数据权限。']]],
 ['d2',15,'需求发布','2 天前','园区访客登记想做一个智能前台','访客到前台后，希望系统能识别预约、自动通知被访人。临时到访和多人同行也需要能登记。',18,420,[],'¥10,000 – 20,000',4],
 ['f4',8,'经验分享','1 小时前','产品主图想留白，先告诉 CallWan 标题放在哪儿','我把“简洁一点”换成“商品放右下角，左边留出半张图排两行字”，再做横版时就不用来回移动商品了。',39,576,[[1,'我也会提前留好价格的位置。']]],
 ['f5',9,'作品展示','4 小时前','一张菜单，给堂食和外卖各排了一版','堂食版放了食材和产地，外卖版只留下菜名、照片和分量。两版共用同一组菜品图，后面上新也好改。',33,457,[]],
 ['f6',10,'问题求助','6 小时前','MaaSWan 长文提取，怎么把页码带回结果里？','我在整理几份产品手册。希望每条参数旁边都能看到原文页码，方便销售回查，大家是怎么处理跨页表格的？',28,321,[[3,'切分前保留每页编号，表格跨页时把两个页码都传进去。']]],
 ['f7',11,'经验分享','2 天前','给民宿拍短片，开头留给推窗的那几秒','同一组素材，我剪了客房和窗外两个开头。朋友看完窗外那版，第一句就问山里的雾几点散，后来我把拍摄时间也标上了。',37,614,[]],
 ['f8',12,'经验分享','3 天前','对比两个模型时，我先把品牌名藏起来','拿十封旧工单做盲测，客服只看答复有没有漏掉客户的最后一个问题。长对话里，这一点比回复长短更有区分度。',26,336,[]],
 ['f9',13,'问题求助','5 天前','同一款杯子有六个颜色，怎么保证场景图不偏色？','想把白底图换成窗边的自然光，米白和浅灰总会混在一起。有没有适合这类商品的布光描述？',22,304,[[1,'保留原始商品图层，只换背景试试。']]]
].map(([id,user,kind,time,title,body,likes,views,replies,budget,respondents=0])=>({id,user,kind,time,title,body,likes,views,replies,budget,respondents}));
const forumTabs=['热门帖子','仅看关注','最新发布','近期回复','我的帖子','我的收藏'];
const mineTab=forumTabs.indexOf('我的帖子'),savedTab=forumTabs.indexOf('我的收藏');
const curated=['f1','f2','d1','v1','f3','d2','p1','f4','p4','f5','p3','p5','p7','f6','p6','p8','f7','p9','p10','v2','f8','p12','f9','v3'];
const catalog=new Map([...timeline,...forumOnly].map(p=>[p.id,p]));
const forumFeed=[...curated.map(id=>catalog.get(id)),...timeline.filter(p=>!curated.includes(p.id))];
let forumTab=0;
const proposalsOpen=new Set(),proposalDrafts={};
function age(p){
 if(p.user===7)return -Number(p.id.slice(1));
 if(p.time.startsWith('昨天'))return 48-parseInt(p.time.slice(3))-Number(p.time.slice(-2))/60;
 return parseInt(p.time)*(p.time.includes('天')?24:1)
}
function forumResults(){
 const list=[...state.custom,...forumFeed];
 switch(forumTab){
 case 1:return list.filter(p=>state.following.includes(p.user));
 case 2:return list.sort((a,b)=>age(a)-age(b));
 case 3:return list.filter(p=>replies(p).length).sort((a,b)=>(state.lastReply[b.id]||0)-(state.lastReply[a.id]||0)||age(a)-age(b));
 case mineTab:return state.custom.filter(p=>p.user===7);
 case savedTab:return state.saved.slice().reverse().map(post).filter(Boolean);
 default:return list;
 }
}
function forumControls(){
 const bar=$('#forumTabs');
 if(forumTab===mineTab&&location.hash!=='#forum/mine')history.replaceState(history.state,'','#forum/mine');
 else if(forumTab!==mineTab&&location.hash==='#forum/mine')history.replaceState(history.state,'','#forum');
 bar.innerHTML=forumTabs.map((s,i)=>btn('tab',i,s,'forumTab','aria-pressed="'+(i===forumTab)+'" aria-controls="feed"')).join('');
}
function demand(p){
 const own=p.user===7,answered=state.proposals[p.id],total=(p.respondents||0)+Number(!!answered);
 const label=total?'已有 '+total+' 位开发者应答':'等待开发者应答';
 const budget=p.budget||'面议',currency=/^\d/.test(budget)?'¥':'';
 const open=proposalsOpen.has(p.id);
 return '<div class="demand"><div class="terms"><span class="amount">预算 '+currency+txt(budget)+'</span><span>'+label+'</span>'+
  (own?'':btn('respond',p.id,answered?icon('check',15)+'已应答':'我来应答',answered?'submitted':'primary','aria-expanded="'+open+'" aria-controls="offer-'+p.id+'"'))+
  '</div><div id="offer-'+p.id+'" '+(open?'':'hidden')+'>'+
  (answered?'<div class="myOffer"><b>我的应答</b><p>'+txt(answered)+'</p></div>':own?'':'<form class="proposal" data-proposal="'+p.id+'"><textarea rows="3" maxlength="1000" required aria-label="应答内容" placeholder="介绍你的方案、预计交付时间和报价…">'+txt(proposalDrafts[p.id]||'')+'</textarea><div class="inline">'+btn('cancelProposal',p.id,'取消')+'<button class="primary" type="submit">提交应答</button></div></form>')+'</div></div>'
}
function sendProposal(form){
 const id=form.dataset.proposal,value=form.querySelector('textarea').value.trim();
 if(!value)return notice('请填写应答内容');
 if(state.proposals[id])return;
 state.proposals[id]=value;
 if(!persist()){delete state.proposals[id];return}
 proposalsOpen.delete(id);delete proposalDrafts[id];
 form.closest('.demand').outerHTML=demand(post(id));notice('应答已提交')
}


const types=['全部','官方动态','作品展示','经验分享','问题求助','需求发布'];
const sections=[[0,'house','社区首页'],[2,'messages-square','交流论坛'],[1,'chart-no-axes-column','产品排行'],[3,'clipboard-list','需求广场'],[4,'shopping-bag','积分商城']];
const topics=['海报设计','模型接入','AI 获客','流程自动化'];
const key='polawan-community-20261216',state={custom:[],liked:[],saved:[],following:[],replies:{},lastReply:{},proposals:{},viewed:[],points:10,gifts:[],draft:{}};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch(e){notice('存储空间不足，请减少图片后再试');return false}}
const posts=()=>[...state.custom,...timeline], post=id=>catalog.get(id)||state.custom.find(p=>p.id===id);
const count=p=>p.likes+Number(state.liked.includes(p.id));
const replies=p=>p.replies.concat(state.replies[p.id]||[]);
const views=p=>p.views+Number(state.viewed.includes(p.id));
const dialog=$('#dialog');
let expanded=false,mode=0,filter='全部',term='',topic='',user=null,openComments=new Set(),commentDrafts={},attachment='',timeId;
function notice(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(timeId);timeId=setTimeout(()=>$('#toast').hidden=true,2100)}
function modal(title,html){$('#dialog h3').textContent=title;$('#details').innerHTML=html;if(!dialog.open)dialog.showModal()}
function btn(a,id,content,cls='',attr=''){return '<button type="button" class="'+cls+'" data-act="'+a+'" data-id="'+txt(id)+'" '+attr+'>'+content+'</button>'}
function avatar(i){
 const photo=users[i][2];
 if(typeof photo==='number')return '<span class="avatar pic pos'+photo+'"><img src="./faces.webp" alt=""></span>';
 return '<span class="avatar av'+i+'">'+(photo==='star'?icon('polar',26):i===7?icon('user-round',22):photo)+'</span>'
}
function author(i,badge=false){return '<span class="author">'+users[i][0]+(i===0?icon('badge-check',17):'')+(badge?'<span class="devBadge">'+icon('medal',14)+'金牌开发者</span>':'')+'</span>'}
function follow(i){const on=state.following.includes(i);return i===7?'':btn('follow',i,(on?icon('check',14):icon('plus',14))+(on?'已关注':mode===2&&friends.includes(i)?'关注 TA':'关注'),'follow','aria-pressed="'+on+'" aria-label="'+(on?'取消关注':'关注')+users[i][0]+'"')}
function inPoints(){return mode===4&&['#shop/points','#shop/tasks','#shop/ledger','#shop/rules'].includes(location.hash)}
function sideNav(){
 if(inPoints())$('.score').setAttribute('aria-current','page');else $('.score').removeAttribute('aria-current');
 $('#sections').innerHTML=sections.map(([i,g,label])=>btn('menu',i,icon(g,21)+label,'sectionBtn',!inPoints()&&mode===i?'aria-current="page"':'')).join('');
 $('#topics').innerHTML=topics.map(s=>btn('topic',s,icon('hash',16)+s,'topic','aria-pressed="'+(topic===s)+'"')).join('');
 $('.score b').textContent=state.points;$('.score .level').textContent='Lv.'+(1+Math.floor(Math.sqrt((state.earned??state.points)/20)))
}
function drawProducts(){
 $('#pair').innerHTML=products.map((p,i)=>'<a class="product '+(i?'violet':'sky')+'" href="../index.html#'+p.link+'" aria-label="了解 '+p.name+'"><img alt="" src="./'+p.name.toLowerCase()+'-scene.webp"><div><div class="productName">'+p.name+icon('arrow-up-right',19)+'</div><p>'+p.title+'</p><div class="rating">'+icon('star',16)+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></div></div></a>').join('')
}
function drawReviews(){
 const top=[...products].sort((a,b)=>Number(b.score)-Number(a.score));
 $('#reviews').innerHTML=top.map((p,i)=>'<a class="review" href="../index.html#'+p.link+'"><span class="rankno">0'+(i+1)+'</span><img src="./'+p.name.toLowerCase()+'.webp" alt=""><span class="reviewName"><strong>'+p.name+'</strong><small>'+p.reviews+' 条评价</small></span><span class="reviewScore">'+icon('star',15)+p.score+'</span></a>').join('')
}
function userLine(i,meta=users[i][1],badge=false){return '<div class="person">'+btn('person',i,avatar(i)+'<span>'+author(i,badge)+'<small>'+meta+'</small></span>','personName')+follow(i)+'</div>'}
const heads=['CallWan 海报技能更新','节日海报，先把文案拿掉','门店要货单如何自动汇总？','MaaSWan 四款模型实测','如何区分测试和正式用量？','转交线索时，请保留客户原话','半日游路线的实地复盘','海外评论里，哪些值得先回？','把评论里的采购线索整理成表','表格识别别漏掉空白行'];
// 热议榜前三名。沿用原有 24 × 23 的名次栏，不影响标题对齐。
function hotCrown(i){
 const [top,base,light,fold,ink]=[
   ['#fff6bf','#ffc836','#ffe477','#e59b11','#9c6200'],
   ['#f4f6fa','#bcc5d2','#dbe2ed','#99a4b4','#536073'],
   ['#ffe2b4','#f19846','#ffca82','#d2762c','#974612']
 ][i];
 const digit=[
   'M10.55 12.1 12.35 10.75V16.6',
   'M10.15 12.45C10.19 10.18 13.9 10.04 13.86 12.22C13.86 13.57 11.69 14.68 10.12 16.45H14.05',
   'M10.25 11.43C11.08 10.32 13.75 10.42 13.75 11.92C13.75 12.97 12.83 13.43 11.76 13.43C12.86 13.43 14 13.9 14 15.04C14 16.83 11.09 17.12 10.1 15.76'
 ][i];
 const id='hot-crown-'+(i+1);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" role="img" aria-label="第 ${i+1} 名">
 <defs><linearGradient id="${id}" x1="0%" y1="0%" x2="20%" y2="100%"><stop stop-color="${top}"/><stop offset="1" stop-color="${base}"/></linearGradient></defs>
 <path fill="${fold}" d="m4.8 6.15 5.7 5.7-5.05 3.9ZM19.2 6.15l-5.7 5.7 5.05 3.9Z"/>
 <path fill="url(#${id})" d="M.45 7.5 7.1 10.7 12 4.4l4.9 6.3 6.65-3.2-4 11.45H4.45Z"/>
 <path fill="${light}" d="m.45 7.5 6.65 3.2 1.22 8.25H4.45Z"/>
 <path fill="${fold}" fill-opacity=".7" d="m23.55 7.5-6.65 3.2-1.22 8.25h3.87Z"/>
 <path fill="#fff" fill-opacity=".45" d="m.45 7.5 6.65 3.2 1.22 8.25ZM12 4.4l4.9 6.3-1.34-.45-3.74-4.59Z"/>
 <path fill="none" stroke="${ink}" stroke-width="1.38" stroke-linecap="round" stroke-linejoin="round" d="${digit}"/>
 </svg>`;
}
function ranking(){

 const num=i=>i<3?hotCrown(i):'<span class="rankno">'+('0'+(i+1)).slice(-2)+'</span>';
 const rankPosts=posts().filter(p=>p.user===7||!p.time.endsWith('天前')||parseInt(p.time,10)<=7).sort((a,b)=>(count(b)+replies(b).length*3)-(count(a)+replies(a).length*3));
 const list=rankPosts.map((p,i)=>btn('open',p.id,num(i)+'<span><span class="headline">'+txt(heads[discussions.findIndex(d=>d.id===p.id)]||p.title||p.body.slice(0,32))+'</span><small>'+count(p)+' 赞　'+replies(p).length+' 评论</small></span>','rankItem'));
 $('#leaders').innerHTML=list.slice(0,expanded?list.length:6).join('');
 $('.wide').hidden=list.length<=6;
 $('.wide').setAttribute('aria-expanded',String(expanded));
 $('.wide').innerHTML=(expanded?'收起榜单':'查看更多')+icon(expanded?'chevron-left':'chevron-right',15);
 $('#people').innerHTML=[1,2,3,4,5,6].map(i=>userLine(i)).join('');

}
function clipPlayer(p){
 const local=p.clip==='upload';
 const src=local?'':('../assets/'+p.clip+'.mp4'),poster=local?txt(p.poster):'./video-'+p.clip+'.jpg';
 const label=txt(p.title||p.body.slice(0,32));
 return '<div class="postClip'+((p.clip==='maas'||local)?' cinema':'')+'">'+
  '<video playsinline preload="none" poster="'+poster+'" data-src="'+src+'" aria-label="'+label+'"></video>'+
  '<button type="button" class="clipCover" aria-label="播放视频，'+label+'，'+p.duration+'"><span class="playIcon"><svg width="36" height="36" aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 16.7135V7.17501C8.5 6.94818 8.572 6.77126 8.716 6.64426C8.86 6.51743 9.02908 6.45401 9.22325 6.45401C9.28208 6.45401 9.34525 6.46068 9.41275 6.47401C9.48025 6.48751 9.5465 6.51093 9.6115 6.54426L17.1152 11.348C17.2256 11.425 17.3099 11.5119 17.3682 11.6088C17.4266 11.7054 17.4557 11.8173 17.4557 11.9443C17.4557 12.0711 17.4266 12.1829 17.3682 12.2798C17.3099 12.3766 17.2256 12.4635 17.1152 12.5405L9.6115 17.3443C9.54633 17.3776 9.47983 17.4009 9.412 17.4143C9.34433 17.4278 9.28108 17.4345 9.22225 17.4345C9.02792 17.4345 8.859 17.3711 8.7155 17.2443C8.57183 17.1173 8.5 16.9403 8.5 16.7135Z" fill="#F8F9FC"/></svg></span><span class="clipTime">'+p.duration+'</span></button></div>'
}
const postFeed=$('#feed');
new MutationObserver(changes=>{
 for(const change of changes)for(const node of change.removedNodes){
  if(node.nodeType===1)node.querySelectorAll('video[src^="blob:"]').forEach(v=>URL.revokeObjectURL(v.src))
 }
}).observe(postFeed,{childList:true});
function resetClip(v){
 if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src);
 v.controls=false;v.nextElementSibling.hidden=false;
 v.removeAttribute('src');v.load()
}
postFeed.addEventListener('click',async e=>{
 const button=e.target.closest('.clipCover');if(!button)return;
 const v=button.previousElementSibling;
 button.hidden=true;
 try{
  if(v.dataset.src)v.src=v.dataset.src;
  else{
   const file=await videoFile(v.closest('article').id);
   if(!v.isConnected)return;
   if(!file){button.hidden=false;notice('找不到视频文件');return}
   v.src=URL.createObjectURL(file);
  }
  v.controls=true;
  if(e.detail===0)v.focus({preventScroll:true});
  await v.play()
 }catch(error){
  if(!v.isConnected||error.name==='AbortError')return;
  resetClip(v);notice('视频未能播放，请点击封面重试')
 }
});
postFeed.addEventListener('play',e=>{
 if(e.target.tagName!=='VIDEO')return;
 postFeed.querySelectorAll('video').forEach(v=>{if(v!==e.target&&!v.paused)v.pause()})
},true);
postFeed.addEventListener('ended',e=>{
 if(e.target.tagName==='VIDEO')resetClip(e.target)
},true);
function photos(p){
 if(p.clip)return clipPlayer(p);
 if(p.media==='winter')return '<div class="triptych">'+['镜片反光','雪道腾跃','雪镜特写'].map((cap,i)=>btn('photo',i,'<img src="./winter.webp" alt="'+cap+'">','pos'+i)).join('')+'</div>';
 if(p.media==='models')return '<div class="models">'+['DeepSeek','Qwen','GLM','Kimi'].map(s=>'<span><img alt="" src="../assets/model-'+s.toLowerCase()+'.svg">'+s+'</span>').join('')+'</div>';
 return p.image?btn('photo',p.id,'<img loading="lazy" src="'+txt(p.image)+'" alt="帖子图片">',p.media?'myPic examplePic':'myPic'):''
}
function comments(p){
 return '<div class="comments" '+(openComments.has(p.id)?'':'hidden')+'><form data-parent="'+p.id+'"><textarea aria-label="评论内容" placeholder="分享你的看法…" rows="2" maxlength="500" required>'+txt(commentDrafts[p.id]||'')+'</textarea><button class="primary">发表评论</button></form>'+replies(p).map(([i,s])=>'<div class="reply">'+avatar(i)+'<span>'+author(i)+'<p>'+txt(s)+'</p></span></div>').join('')+'</div>'
}
function actions(p){
 let l=state.liked.includes(p.id),s=state.saved.includes(p.id);
 return btn('like',p.id,icon('thumbs-up')+'<span>'+(l?'已点赞':'点赞')+'</span>'+count(p),'like','aria-pressed="'+l+'"')+btn('comment',p.id,icon('message-circle')+'<span>评论</span>'+replies(p).length,'','aria-expanded="'+openComments.has(p.id)+'"')+btn('save',p.id,icon('bookmark')+(s?'已收藏':'收藏'),'save','aria-pressed="'+s+'"')+btn('share',p.id,icon('share-2')+'分享')+'<span class="views">'+icon('eye',17)+views(p)+' 看过</span>'
}
function article(p){
 const label=p.kind+'<span>·</span>'+p.time;
 return '<article id="'+p.id+'" class="paper post">'+userLine(p.user,label,mode===2&&(p.user===1||p.user===4))+'<div class="postBody">'+(p.title?'<h3>'+btn('detail',p.id,txt(p.title))+'</h3>':'')+'<p>'+txt(p.body)+'</p>'+photos(p)+(p.kind==='需求发布'&&(mode===2||mode===3)?demand(p):'')+'<div class="actions">'+actions(p)+'</div>'+comments(p)+'</div></article>'
}
const pageSize=24;
let limit=pageSize,listing=[];
function loadMore(){
 if(limit>=listing.length)return;
 const batch=listing.slice(limit,limit+pageSize);
 $('#feed').insertAdjacentHTML('beforeend',batch.map(article).join(''));
 limit+=batch.length;
 $('#load').hidden=limit>=listing.length;
}
function feed(){
 const forum=mode===2, scoped=term||topic||user!==null;
 if(forum)forumControls();
 $('#feedHeading').hidden=forum&&!scoped;
 const sources=forum?forumResults():mode===3?[...forumOnly,...posts()]:posts();
 listing=sources.filter(p=>(filter==='全部'||p.kind===filter)&&(!topic||p.topic===topic)&&(user===null||p.user===user)&&(!term||[p.title,p.body,p.topic,p.kind,p.clip?"视频":"",users[p.user][0],forum?users[p.user][1]:'',p.media==='models'?'Qwen DeepSeek Kimi GLM':''].join(' ').toLowerCase().includes(term.toLowerCase())));
 $('#listTitle').textContent=term?'搜索结果':topic?'# '+topic:user!==null?users[user][0]+'的帖子':mode===3?'需求广场':mode===2?'交流论坛':'热门讨论';
 $('#filters').innerHTML=(term||topic||user!==null||mode===3)?btn('clear','',icon('corner-up-left',15)+'返回全部','more'):types.map(k=>btn('filter',k,k,'chip','aria-pressed="'+(k===filter)+'"')).join('');
 const empty=forum&&!scoped?['还没有帖子。','关注感兴趣的作者后，就能在这里看到他们的帖子。','还没有新帖子。','还没有回复。','你还没有发布过帖子。','点击帖子下方的收藏，就能在这里找到它。'][forumTab]:'没有找到相关帖子，换个关键词试试。';
 const matches=term&&!forum?products.filter(p=>[p.name,p.title,p.desc].join(' ').toLowerCase().includes(term.toLowerCase())):[];
 $('#feed').innerHTML=matches.map(p=>'<a class="paper result" href="../index.html#'+p.link+'">'+p.name+' · '+p.title+icon('arrow-up-right')+'</a>').join('')+listing.slice(0,limit).map(article).join('')+(!listing.length&&!matches.length?'<div class="paper empty">'+empty+'</div>':'');
 $('#load').hidden=listing.length<=limit
}

function go(el){(typeof el==='string'?$(el):el)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function reset(){filter=mode===3?'需求发布':'全部';forumTab=0;user=null;term=topic=$('#query').value='';limit=pageSize}
function update(){sideNav();if(mode<3)feed();else $('#feed').replaceChildren();ranking()}
function jump(id){const p=post(id);if(!p)return;reset();limit=(Math.floor((mode===2?forumResults():posts()).indexOf(p)/pageSize)+1)*pageSize;if(!state.viewed.includes(id)){state.viewed.push(id);persist()}update();const el=document.getElementById(id);go(el);el.classList.add('focus');setTimeout(()=>el.classList.remove('focus'),2200)}
function toggle(arr,val){const a=state[arr];if(a.includes(val))a.splice(a.indexOf(val),1);else a.push(val);persist()}
function refresh(p){const el=document.getElementById(p.id);el.querySelector('.actions').innerHTML=actions(p);ranking()}
const editor=$('#editor'), field=editor.elements, query=$('#query');
field.title.value=state.draft.title||'';field.content.value=state.draft.body||'';field.kind.value=state.draft.kind||'经验分享';
field.budget.value=state.draft.budget||'';
function showBudget(){field.budget.hidden=field.kind.value!=='需求发布'}
function draft(){showBudget();state.draft={budget:field.budget.value,title:field.title.value,body:field.content.value,kind:field.kind.value};$('#counter').textContent=field.content.value.length+' / 2000';persist()}
editor.oninput=draft;draft();
const composer=$('#composer'),forumCompose=$('#forumHead [data-act="compose"]');
if(!editor.querySelector('.cancelPost'))$('#counter').insertAdjacentHTML('afterend',btn('closeEditor','','取消','cancelPost'));
function setComposer(open){
 if(!open)composer.querySelector('video')?.pause();
 composer.hidden=!open;
 forumCompose.hidden=open&&mode===2;
 forumCompose.setAttribute('aria-expanded',String(open&&mode===2))
}
function compose(kind){
 if(mode===3&&kind==='需求发布'){window.hub?.compose();return}
 if(mode===1||mode>=3){history.pushState(null,'',location.pathname+location.search+'#forum');fromHash()}
 setComposer(true);
 if(kind){field.kind.value=kind;draft()}
 const input=mode===2?field.content:field.title;
 input.focus({preventScroll:true});
 const box=composer.getBoundingClientRect();
 if(box.top<86||box.bottom>innerHeight)go(composer)
}
// Video files stay in IndexedDB. The feed only needs a thumbnail until play.
function videoFile(id,action='get',file){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('polawan-community-video',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('clips');
  open.onerror=()=>reject(open.error);
  open.onsuccess=()=>{
   const db=open.result;
   const tx=db.transaction('clips',action==='get'?'readonly':'readwrite');
   const store=tx.objectStore('clips');
   const request=action==='put'?store.put(file,id):store[action](id);
   tx.oncomplete=()=>resolve(request.result);
   tx.onabort=()=>reject(tx.error);
   db.close()
  }
 })
}
let attachmentVersion=0,selectedVideo=null;
const uploadButton=editor.querySelector('[type="submit"]');
function clearMedia(){
 attachmentVersion++;
 if(selectedVideo)URL.revokeObjectURL(selectedVideo.url);
 selectedVideo=null;attachment='';$('#attachments').replaceChildren();
 uploadButton.disabled=false
}
function addRemove(label){
 $('#attachments').insertAdjacentHTML('beforeend',btn('remove','',icon('x'),'','aria-label="移除'+label+'"'))
}
all('#editor label.addimg').forEach(label=>{
 const input=label.querySelector('input');
 label.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}};
 input.onchange=async()=>{
  const file=input.files[0];input.value='';if(!file)return;
  clearMedia();
  const version=attachmentVersion;
  uploadButton.disabled=true;
  if(input.accept.startsWith('video')){
   const v=document.createElement('video');
   const url=URL.createObjectURL(file);
   selectedVideo={file,url};
   v.controls=true;v.playsInline=true;v.preload='auto';v.setAttribute('aria-label','已选视频');
   const invalid=()=>{if(version===attachmentVersion){clearMedia();notice('无法读取视频，请选择浏览器支持的视频格式')}};
   v.onerror=invalid;
   v.onloadeddata=()=>{
    if(version!==attachmentVersion)return;
    if(!v.videoWidth||!Number.isFinite(v.duration))return invalid();
    const c=document.createElement('canvas'),seconds=Math.max(1,Math.round(v.duration));
    const scale=Math.min(1,560/Math.max(v.videoWidth,v.videoHeight));
    c.width=Math.round(v.videoWidth*scale);c.height=Math.round(v.videoHeight*scale);
    c.getContext('2d').drawImage(v,0,0,c.width,c.height);
    selectedVideo.poster=c.toDataURL('image/jpeg',.8);
    selectedVideo.duration=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    uploadButton.disabled=false;
   };
   v.src=url;$('#attachments').append(v);addRemove('视频');return
  }
  try{
   const bmp=await createImageBitmap(file);
   if(version!==attachmentVersion){bmp.close();return}
   const c=document.createElement('canvas'),ratio=Math.min(1,1280/Math.max(bmp.width,bmp.height));
   c.width=bmp.width*ratio;c.height=bmp.height*ratio;
   c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close();
   attachment=c.toDataURL('image/jpeg',.84);
   $('#attachments').innerHTML='<img alt="已选图片" src="'+attachment+'">';addRemove('图片')
  }catch(e){notice('请选择有效的图片文件')}
  finally{if(version===attachmentVersion)uploadButton.disabled=false}
 }
});

editor.onsubmit=async e=>{
 e.preventDefault();if(uploadButton.disabled)return;const title=field.title.value.trim(),body=field.content.value.trim();if(!body||(!title&&mode!==2))return notice(mode===2?'请填写正文':'请填写标题和正文');
 const p={id:'u'+Date.now(),user:7,title,body,budget:field.kind.value==='需求发布'?field.budget.value.trim():'',time:new Date().toLocaleDateString('zh-CN'),kind:field.kind.value,topic:topics.find(t=>(title+body).includes(t))||'',image:attachment,likes:0,views:0,replies:[]};
 if(selectedVideo){
  const {file,duration,poster}=selectedVideo;
  Object.assign(p,{clip:'upload',duration,poster});
  editor.inert=true;uploadButton.disabled=true;
  try{await videoFile(p.id,'put',file.slice(0,file.size,file.type))}
  catch(e){notice('视频未保存，请检查浏览器存储空间后重试');return}
  finally{editor.inert=false;uploadButton.disabled=false}
 }
 state.custom.unshift(p);
 if(!persist()){state.custom.shift();if(p.clip)videoFile(p.id,'delete').catch(()=>{});return}
 editor.reset();clearMedia();draft();setComposer(false);
 const stayInMine=mode===2&&forumTab===mineTab;reset();if(stayInMine)forumTab=mineTab;
 if(mode===3&&p.kind!=='需求发布')return navigate(2);
 if(mode===3)filter='需求发布';
 window.hub?.posted(p);update();
 if(mode===2){
  forumCompose.focus({preventScroll:true});
  if($('#forumHead').getBoundingClientRect().top<0)go('#forumHead')
 }else go('#discussions');
 notice('帖子已发布')
};
$('#feed').oninput=e=>{if(e.target.matches('.proposal textarea'))proposalDrafts[e.target.form.dataset.proposal]=e.target.value;else if(e.target.matches('.comments textarea'))commentDrafts[e.target.form.dataset.parent]=e.target.value};
$('#feed').onsubmit=e=>{
 e.preventDefault();const f=e.target;if(f.dataset.proposal)return sendProposal(f);const id=f.dataset.parent,s=f.querySelector('textarea').value.trim();if(!s)return notice('请填写评论');
 const prev=state.lastReply[id];state.lastReply[id]=Date.now();
 (state.replies[id]??=[]).push([7,s]);if(!persist()){state.replies[id].pop();state.lastReply[id]=prev;return}
 delete commentDrafts[id];const p=post(id);f.parentElement.outerHTML=comments(p);refresh(p)
};
let timer;
function search(){
 if(mode>=3){window.hub?.search(query.value.trim());return}
 if(mode===1){window.productRank?.search(query.value.trim());return}
 let raw=query.value;reset();query.value=raw;term=raw.trim();update();go(term?'#discussions':mode===2?'#forumHead':'#home')}
query.oninput=e=>{clearTimeout(timer);if(!e.isComposing)timer=setTimeout(search,320)};
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){clearTimeout(timer);search()}};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function rank(){navigate(1)}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act:a,id}=b.dataset,i=+id,p=post(id);
 if(dialog.open&&a!=='copy')dialog.close();
 switch(a){
 case 'menu':
   navigate(i);break;
 case 'tab':{
   clearTimeout(timer);reset();forumTab=i;feed();
   $('#forumTabs').children[i].focus({preventScroll:true});break}
 case 'cancelProposal':case 'respond':{
   const open=!proposalsOpen.has(id);
   if(open)proposalsOpen.add(id);else proposalsOpen.delete(id);
   const block=b.closest('.demand'),offer=block.querySelector('#offer-'+id);
   block.querySelector('.terms button').setAttribute('aria-expanded',open);offer.hidden=!open;
   if(open){offer.querySelector('textarea')?.focus({preventScroll:true});offer.scrollIntoView({block:'nearest'})}
   else block.querySelector('.terms button').focus({preventScroll:true});break}
 case 'points':if($('#mall'))location.hash='shop/points';else navigate(4);break;
 case 'top':window.scrollTo({top:0,behavior:'smooth'});break;
 case 'help':modal('社区助手','<div class="help">'+btn('compose','','分享作品或经验 '+icon('pen-line'))+btn('ask','','发布合作需求 '+icon('clipboard-list'))+btn('rank','reputation','了解产品口碑 '+icon('star'))+btn('find','','搜索社区内容 '+icon('search'))+'</div>');break;
 case 'find':query.focus();break;
 case 'compose':compose(mode===3?'需求发布':'');break;
 case 'ask':compose('需求发布');break;
 case 'remove':clearMedia();break;
 case 'closeEditor':
   setComposer(false);
   if(mode===2)forumCompose.focus({preventScroll:true});
   break;
 case 'rank':rank(id);break;
 case 'expandRank':expanded=!expanded;ranking();if(!expanded)go('#rankings');break;
 case 'open':if(mode===1||mode>=3){location.hash=id;break}jump(id);break;
 case 'detail':if(!state.viewed.includes(id)){state.viewed.push(id);persist();refresh(p)}go('#'+id);break;
 case 'person':if(mode===1||mode>=3){history.pushState(null,'',location.pathname+location.search);fromHash()}reset();user=i;update();go('#discussions');break;
 case 'topic':{let on=topic===id;reset();if(!on)topic=id;update();go('#discussions');break}
 case 'filter':filter=id;limit=pageSize;feed();break;
 case 'clear':reset();update();go('#discussions');break;
 case 'more':loadMore();break;
 case 'follow':toggle('following',i);if(mode===2&&forumTab===1)feed();all('[data-act="follow"][data-id="'+id+'"]').forEach(el=>el.outerHTML=follow(i));break;
 case 'like':case 'save':toggle(a==='like'?'liked':'saved',id);if(mode===2&&forumTab===savedTab&&a==='save'){feed();break}refresh(p);break;
 case 'comment':{
   let on=!openComments.has(id);if(on)openComments.add(id);else openComments.delete(id);
   let box=b.closest('article').querySelector('.comments');box.hidden=!on;b.setAttribute('aria-expanded',on);
   if(on){box.querySelector('textarea').focus({preventScroll:true});box.querySelector('form').scrollIntoView({block:'nearest'})}break}
 case 'share':{
   let url={href:location.href.split("#")[0]+(mode===2||forumOnly.includes(p)?"#forum/":"#")+id};
   const direct=location.protocol!=='file:'&&p.user!==7;
   const shareText=direct?url.href:p.title+'\n'+p.body,label=direct?'帖子链接':'帖子内容';
   try{await navigator.clipboard.writeText(shareText);notice(label+'已复制')}
   catch{modal('分享帖子','<textarea readonly rows="4" aria-label="分享帖子">'+txt(shareText)+'</textarea>'+btn('copy','','复制'+label,'primary'));$('#details textarea').select()}break}
 case 'copy':$('#details textarea').select();if(document.execCommand('copy')){dialog.close();notice('已复制')}break;
 case 'photo':modal(p?'查看图片':['镜片反光','雪道腾跃','雪镜特写'][i],p?'<img class="zoom" alt="帖子图片" src="'+txt(p.image)+'">':'<div class="zoom pos'+i+'"><img src="./winter.webp" alt="雪镜海报"></div>');break
 }
});
window.addEventListener('scroll',()=>{$('#topper').hidden=scrollY<640},{passive:true});
drawProducts();drawReviews();
// Only explicit page navigation changes the route. Filters and replies stay in place.
function navigate(id){
 
 const hash=id===2?'#forum':id===4?'#shop':id===3?'#requests':id===1?'#products':'';
 if((id===1||id>=3)&&!$('#market')){location.href='./index.html'+hash;return}
 if(location.hash===hash)fromHash();
 else location.hash=hash;
}
function fromHash(){
 clearTimeout(timer);
 const [section,anchor,product]=location.hash.slice(1).split('/');
 const forum=section==='forum';
 mode=forum?2:section==='shop'?4:section==='requests'?3:section==='products'?1:0;
 document.body.classList.toggle('forum',forum);
 const ranks=mode===1;
 if((ranks||mode>=3)&&!$('#market')){location.replace('./index.html'+location.hash);return}
 if($('#market')){$('#market').hidden=mode!==3;$('#mall').hidden=mode!==4}
 document.title=mode>=3?(mode===3?'需求广场':inPoints()?'我的积分中心':anchor==='records'?'兑换记录':'积分商城')+' · PolaWan 社区':ranks?'产品排行 · PolaWan 社区':forum?'交流论坛 · PolaWan 社区':'PolaWan 社区';
 if($('#productRanking'))$('#productRanking').hidden=!ranks;
 $('#discussions').hidden=ranks||mode>=3;
 $('#forumHead').hidden=$('#forumTabs').hidden=!forum;
 $('#home').hidden=$('#products').hidden=forum||ranks||mode>=3;
 setComposer(false);
 query.placeholder=mode===3?'搜索需求标题、关键词':mode===4?({ledger:'搜索积分明细',rules:'搜索积分规则',tasks:'搜索积分任务',points:'搜索积分任务',records:'搜索兑换记录'}[anchor]||'搜索商品'):ranks?'搜索产品、点评、用户':forum?'搜索帖子、用户':'搜索帖子、产品、用户';
 query.setAttribute('aria-label',query.placeholder);
 field.title.required=!forum;
 field.title.placeholder=forum?'标题（选填）':'输入帖子标题';
 field.content.placeholder=forum?'分享 AI 产品的使用心得、作品，或发布一个需求…':'有什么经验或需求想分享？';
 reset();if(mode===3)filter='需求发布';
 if(forum&&anchor==='mine')forumTab=mineTab;
 showBudget();
 const id=forum?anchor:section;
 if(id&&post(id)){jump(id);return}
 update();
 if(forum&&anchor==='new'){
   history.replaceState(history.state,'','#forum');
   window.scrollTo(0,0);compose();return
 }
 if(mode===1){
   window.scrollTo(0,0);
   window.productRank?.open(anchor,product)
 }
 else if(mode>=3){window.scrollTo(0,0);window.hub?.open(anchor,product)}
 else window.scrollTo(0,0);
}
window.addEventListener('hashchange',fromHash);fromHash();
const dock=matchMedia('(max-width:1449px)');
function positionHelp(){const el=$('.assistant');if(dock.matches)$('.userlinks').insertBefore(el,$('.userlinks a'));else $('.floating').append(el)}
positionHelp();dock.addEventListener('change',positionHelp);
