(() => {
'use strict';
const root=document.getElementById('community-root');
const {icon,products,drawProducts,modelMarks,applySkin}=window.PWCommunity;
const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const query=document.getElementById('query');
const examples={leads:'./assets/cw-leads.png',consult:'./assets/cw-consult.png',retain:'./assets/cw-retain.png'};
const clips={
 'cut-create':['./assets/cut-create.mp4','./assets/community/video-cut-create.jpg'],
 'cut-travel':['./assets/cut-travel.mp4','./assets/community/video-cut-travel.jpg'],
 'cut-abroad':['./assets/cut-abroad.mp4','./assets/community/video-cut-abroad.jpg'],
 maas:['./assets/maas.mp4','./assets/community/video-maas.jpg']
};
let active=false;
const txt=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const users=[
 ['PolaWan 官方','产品动态与使用指南','star'],['阿青设计','视觉设计师 · 广告创意',0],['陈工','全栈开发者 · 自动化',1],['林一','独立开发者 · AI 应用',2],['知行智能','企业数字化服务','知'],['远山旅行','旅行策划师','山'],['许舟','海外营销','舟'],['我','社区成员','我']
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
].map(([user,kind,time,title,body,likes,views,media,topic,replies],i)=>({id:'p'+(i+1),user,kind,time,title,body,likes,views,media,topic,replies,image:examples[media]||''}));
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
 if(forumTab===mineTab&&location.hash!=='#forum/mine')history.pushState(history.state,'','#forum/mine');
 else if(forumTab!==mineTab&&location.hash==='#forum/mine')history.pushState(history.state,'','#forum');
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
const sections=[
 {mode:0,route:'#community',glyph:'house',label:'社区首页'},
 {mode:2,route:'#forum',glyph:'messages-square',label:'交流论坛'},
 {mode:1,route:'#products',glyph:'chart-no-axes-column',label:'产品排行'},
 {mode:3,route:'#requests',glyph:'clipboard-list',label:'需求广场'},
 {mode:4,route:'#shop',glyph:'shopping-bag',label:'积分商城'}
];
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
 if(typeof photo==='number')return '<span class="avatar pic pos'+photo+'"><img src="./assets/community/faces.webp" alt=""></span>';
 return '<span class="avatar av'+i+'">'+(photo==='star'?icon('polar',26):i===7?icon('user-round',22):photo)+'</span>'
}
function author(i,badge=false){return '<span class="author">'+users[i][0]+(i===0?icon('badge-check',17):'')+(badge?'<span class="devBadge">'+icon('medal',14)+'金牌开发者</span>':'')+'</span>'}
function follow(i){const on=state.following.includes(i);return i===7?'':btn('follow',i,(on?icon('check',14):icon('plus',14))+(on?'已关注':mode===2&&friends.includes(i)?'关注 TA':'关注'),'follow','aria-pressed="'+on+'" aria-label="'+(on?'取消关注':'关注')+users[i][0]+'"')}
function sideNav(){
 $('#sections').innerHTML=sections.map(({mode:i,glyph:g,label})=>btn('menu',i,icon(g,21)+label,'sectionBtn',mode===i?'aria-current="page"':'')).join('');
 $('#topics').innerHTML=topics.map(s=>btn('topic',s,icon('hash',16)+s,'topic','aria-pressed="'+(topic===s)+'"')).join('');
 $('.score b').textContent=state.points;$('.score .level').textContent='Lv.'+(1+Math.floor(Math.sqrt((state.earned??state.points)/20)))
}
function drawReviews(){
 const top=[...products].sort((a,b)=>Number(b.score)-Number(a.score));
 $('#reviews').innerHTML=top.map((p,i)=>'<a class="review" href="#'+p.link+'"><span class="rankno">0'+(i+1)+'</span><img src="'+p.icon+'" alt=""><span class="reviewName"><strong>'+p.name+'</strong><small>'+p.reviews+' 条评价</small></span><span class="reviewScore">'+icon('star',15)+p.score+'</span></a>').join('')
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
 const [src,poster]=local?['',txt(p.poster)]:clips[p.clip];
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
 if(p.media==='winter')return '<div class="triptych">'+['镜片反光','雪道腾跃','雪镜特写'].map((cap,i)=>btn('photo',i,'<img src="./assets/community/winter.webp" alt="'+cap+'">','pos'+i)).join('')+'</div>';
 if(p.media==='models')return '<div class="models">'+['DeepSeek','Qwen','GLM','Kimi'].map(s=>'<span><img alt="" src="'+modelMarks[s]+'">'+s+'</span>').join('')+'</div>';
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
 $('#feed').innerHTML=matches.map(p=>'<a class="paper result" href="#'+p.link+'">'+p.name+' · '+p.title+icon('arrow-up-right')+'</a>').join('')+listing.slice(0,limit).map(article).join('')+(!listing.length&&!matches.length?'<div class="paper empty">'+empty+'</div>':'');
 $('#load').hidden=listing.length<=limit
}

function go(el){(typeof el==='string'?$(el):el)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function reset(){filter=mode===3?'需求发布':'全部';forumTab=0;user=null;term=topic=query.value='';limit=pageSize}
function update(){sideNav();if(mode<3)feed();else $('#feed').replaceChildren();ranking()}
function jump(id){const p=post(id);if(!p)return;reset();limit=(Math.floor((mode===2?forumResults():posts()).indexOf(p)/pageSize)+1)*pageSize;if(!state.viewed.includes(id)){state.viewed.push(id);persist()}update();const el=$('#'+id);if(!el)return;go(el);el.classList.add('focus');setTimeout(()=>el.classList.remove('focus'),2200)}
function toggle(arr,val){const a=state[arr];if(a.includes(val))a.splice(a.indexOf(val),1);else a.push(val);persist()}
function refresh(p){const el=$('#'+p.id);el.querySelector('.actions').innerHTML=actions(p);ranking()}
const editor=$('#editor'), field=editor.elements;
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
 if(mode===3&&kind==='需求发布'){hub?.compose();return}
 if(mode===1||mode>=3){history.pushState(null,'','#forum');fromHash()}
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
 hub?.posted(p);update();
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
 if(mode>=3){hub?.search(query.value.trim());return}
 if(mode===1){productRank?.search(query.value.trim());return}
 let raw=query.value;reset();query.value=raw;term=raw.trim();update();go(term?'#discussions':mode===2?'#forumHead':'#community-home')}
query.oninput=e=>{if(!active)return;clearTimeout(timer);if(!e.isComposing)timer=setTimeout(search,320)};
query.onkeydown=e=>{if(active&&e.key==='Enter'&&!e.isComposing){clearTimeout(timer);search()}};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function rank(){navigate(1)}
async function onCommunityAction(e){
 if(!active)return;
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
 case 'points':navigate(4);break;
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
 case 'person':if(mode===1||mode>=3){history.pushState(null,'','#community');fromHash()}reset();user=i;update();go('#discussions');break;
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
 case 'photo':modal(p?'查看图片':['镜片反光','雪道腾跃','雪镜特写'][i],p?'<img class="zoom" alt="帖子图片" src="'+txt(p.image)+'">':'<div class="zoom pos'+i+'"><img src="./assets/community/winter.webp" alt="雪镜海报"></div>');break
 }
}
root.addEventListener('click',onCommunityAction);
// Only explicit page navigation changes the route. Filters and replies stay in place.
function navigate(id){

 const hash=sections.find(item=>item.mode===Number(id)).route;
 if(location.hash===hash)fromHash();
 else location.hash=hash;
}
function fromHash(){
 clearTimeout(timer);
 if(dialog.open)dialog.close();
 all('.xp-scene').forEach(node=>node.dispatchEvent(new Event('pw:stop')));
 const [section,anchor,product]=location.hash.slice(1).split('/');
 const forum=section==='forum'||forumOnly.some(p=>p.id===section);
 mode=forum?2:section==='shop'?4:section==='requests'?3:section==='products'?1:0;
 root.classList.toggle('forum',forum);
 const ranks=mode===1;
 if($('#market')){$('#market').hidden=mode!==3;$('#mall').hidden=mode!==4}
 document.title=mode>=3?(mode===3?'需求广场':'积分商城')+' · PolaWan 社区':ranks?'产品排行 · PolaWan 社区':forum?'交流论坛 · PolaWan 社区':'PolaWan 社区';
 if($('#productRanking'))$('#productRanking').hidden=!ranks;
 $('#discussions').hidden=ranks||mode>=3;
 $('#forumHead').hidden=$('#forumTabs').hidden=!forum;
 $('#community-home').hidden=$('#community-products').hidden=forum||ranks||mode>=3;
 setComposer(false);
 query.placeholder=mode===3?'搜索需求标题、关键词':mode===4?'搜索商品、任务':ranks?'搜索产品、点评、用户':forum?'搜索帖子、用户':'搜索帖子、产品、用户';
 query.setAttribute('aria-label',query.placeholder);
 field.title.required=!forum;
 field.title.placeholder=forum?'标题（选填）':'输入帖子标题';
 field.content.placeholder=forum?'分享 AI 产品的使用心得、作品，或发布一个需求…':'有什么经验或需求想分享？';
 reset();if(mode===3)filter='需求发布';
 if(forum&&anchor==='mine')forumTab=mineTab;
 showBudget();
 const id=section==='forum'?anchor:section;
 if(id&&post(id)){jump(id);return}
 update();
 if(forum&&anchor==='new'){
   history.replaceState(history.state,'','#forum');
   window.scrollTo(0,0);compose();return
 }
 if(mode===1){
   window.scrollTo(0,0);
   productRank?.open(anchor,product)
 }
 else if(mode>=3){window.scrollTo(0,0);hub?.open(anchor,product)}
 else window.scrollTo(0,0);
}

// Cards shown in ranking and the mall always use the compact product covers.
const templates=document.createElement('div');
drawProducts(templates,'native');
const covers=Array.from(templates.querySelectorAll('a'));

// 产品排行和筛选
const productRank=(() => {
 const area=$('#productRanking'), board=$('#pr-list');
 const seed=[[1,0,10,"2 小时前","同一副雪镜要出竖版海报和店铺横幅。我固定了产品图和标题，只改画面比例，两版的雪道背景还能接得上。"],[2,1,9,"4 小时前","把同一批工单分别交给 DeepSeek 和 Qwen 做分类，换模型只改了一处参数。希望以后能把两次调用的用量放在一起看。"],[3,1,10,"昨天","之前每接一个模型都要重新写请求。现在用同一套接口跑摘要和校对，调试时能直接查到哪次调用出了问题。"],[6,0,9,"昨天","我用同一份产品资料做了中英文两版图文，型号和规格都保留了。英文标题有点长，发布前又删了几个词。"],[5,0,9,"2 天前","拍完一条半日游线路，把沿途照片和时间表交给 CallWan，就能先排好视频顺序。换个开头还能再剪一版。"],[4,1,9,"3 天前","给客服和销售分别建了密钥，月底核对模型用量方便了很多。按项目筛选以后，测试时的调用也能单独看。"]];
 const labels=products.map(p=>p.name.toLowerCase());
 const canInvite=i=>labels[i]==='callwan';
 const base=products.map(p=>({sum:Number(p.score)*p.reviews,count:p.reviews}));
 const mine=state.productReviews||={};

 const branch='<path d="M15 36C6 31 3 19 10 8 M13 32Q10 23 4 24Q6 31 13 32Z M9 26Q8 18 1 16Q2 24 9 26Z M7 19Q10 11 5 8Q2 14 7 19Z M8 12Q15 7 13 2Q7 5 8 12Z M8 21Q15 18 15 13Q9 14 8 21Z M11 28Q18 25 17 20Q12 22 11 28Z"/>';
 const laurel='<svg width="19" height="38" viewBox="0 0 19 38" fill="currentColor" stroke="currentColor" stroke-width=".65" stroke-linejoin="round">'+branch+'</svg>';
 const star=icon('star',18);
 let scoped=-1, needle='';

 function sync(){
   products.forEach((p,i)=>{
    const vote=mine[labels[i]], total=base[i].count+Number(!!vote);
    p.score=((base[i].sum+(vote?.score||0))/total).toFixed(1);p.reviews=total;
    const card=covers[i];
    card.querySelector('.rating strong').textContent=p.score;
    card.querySelector('.rating span').textContent=total+' 条评价';
    card.setAttribute('aria-label',p.name+'，'+p.title+'，评分 '+p.score+'，'+total+' 条评价')
   });
   drawReviews()
 }
 function renderRanking(){
  board.replaceChildren();
  const sorted=products.map((p,i)=>({p,i})).sort((a,b)=>b.p.score-a.p.score||b.p.reviews-a.p.reviews);
  sorted.forEach(({p,i},idx)=>{
    const item=document.createElement('article');
    item.className='pr-card paper';item.dataset.index=i;
    item.setAttribute('aria-label','第 '+(idx+1)+' 名，'+p.name);
    const scene=covers[i].cloneNode(true);
    scene.querySelector('.rating').remove();
    const mark=scene.querySelector('.np-mark');
    mark.className='pr-place';mark.innerHTML=laurel+'<b>0'+(idx+1)+'</b>'+laurel;
    scene.querySelectorAll('[id]').forEach(node=>{const id=node.id;node.id='pr-'+id;scene.querySelectorAll('[fill="url(#'+id+')"]').forEach(z=>z.setAttribute('fill','url(#pr-'+id+')'))});
    item.append(scene);
    item.insertAdjacentHTML('beforeend','<div class="pr-bottom"><div class="pr-score">'+star+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></div>'+
     (canInvite(i)?'<button disabled type="button" class="pr-invite">'+icon('share-2',16)+'邀请注册</button>':'')+
     '<button disabled type="button" class="primary">'+icon('pen-line',16)+'写点评'+'</button></div>');
    board.append(item)
  });
 }
 function comments(){
   $('#pr-filters').innerHTML=['全部',...products.map(p=>p.name)].map((t,k)=>'<button data-rank="filter" data-product="'+(k-1)+'" class="chip" aria-pressed="'+(scoped===k-1)+'">'+t+'</button>').join('');
   const own=Object.entries(mine).filter(([key])=>labels.includes(key)).sort((a,b)=>b[1].date-a[1].date).map(([key,v])=>[7,labels.indexOf(key),v.score,Date.now()-v.date<60000?'刚刚':new Date(v.date).toLocaleDateString('zh-CN'),v.text]);
   const rows=[...own,...seed].filter(([u,i,s,t,body])=>(scoped===-1||scoped===i)&&(!needle||[products[i].name,products[i].title,products[i].desc,users[u][0],body].join(' ').toLowerCase().includes(needle)));
   $('#pr-comments').innerHTML=rows.map(([u,i,s,t,body])=>'<article class="paper pr-comment"><div class="row"><div class="personName">'+avatar(u)+'<span>'+author(u)+'<small>'+txt(t)+'</small></span></div>'+
   '<div class="pr-value"><span>'+products[i].name+'</span>'+star+'<b>'+s+' 分</b></div></div><p>'+txt(body)+'</p></article>').join('')||'<div class="paper empty">没有符合条件的点评</div>';
 }

 area.addEventListener('click',e=>{
   const k=e.target.closest('[data-rank=filter]');if(!k)return;
   scoped=+k.dataset.product;comments()
 });
 function open(anchor,slug){
   needle='';scoped=anchor==='comments'?labels.indexOf(slug):-1;comments();
   if(anchor==='comments')go('#pr-heading');
   else if(anchor)history.replaceState(null,'','#products')
 }
 sync();renderRanking();
 return {open,search(value){needle=value.toLowerCase();scoped=-1;comments();if(needle)go('#pr-heading');else go('#productRanking')}};
})();


// 需求、积分与兑换
const hub=(() => {
const market=$('#market'), mall=$('#mall');
const cats=['企业连接器','数字员工','AI 生成','数据分析','定制开发','AI 培训服务'];
const statuses=['招募中','洽谈中','已成交','已关闭'];
const symbols={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h3m3 0h2"/>',
 wallet:'<path d="M19 8V5a1 1 0 0 0-1.3-1L5 6a3 3 0 0 0-2 3v9a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H4"/><path d="M21 12h-5a2 2 0 0 0 0 4h5"/>',
 history:'<path d="M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2"/>',
 done:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 company:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1M2 21h20"/>'
};
const ic=(n,size=18)=>symbols[n]?'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[n]+'</svg>':icon(n,size);
const cta=(id,text,cl='',attrs='')=>'<button type="button" data-hub="'+id+'" class="'+cl+'" '+attrs+'>'+text+'</button>';
const money=v=>'¥'+Number(v).toLocaleString('zh-CN');
const units=v=>Number(v).toLocaleString('zh-CN');
const day=(t=Date.now())=>{const d=new Date(t);return [d.getFullYear(),String(1+d.getMonth()).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const inDays=(n,t=Date.now())=>day(t+86400000*n);
const time=t=>{const delta=(Date.now()-t)/3600000;return delta<1?'刚刚':delta<24?Math.floor(delta)+' 小时前':delta<168?Math.floor(delta/24)+' 天前':day(t).replaceAll('-','.')};
const head=(id,title,note,mark,action)=>'<div class="row hub-header"><div class="forumTitle"><span class="forumSymbol">'+ic(mark,30)+'</span><div><h1 id="'+id+'">'+title+'</h1><p>'+note+'</p></div></div>'+action+'</div>';
const empty=(msg,extra='')=>'<div class="paper hub-empty">'+txt(msg)+extra+'</div>';
const select=(id,long,items)=>'<label class="hub-select"><select id="'+id+'" aria-label="'+long+'">'+items.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>'+ic('chevron-down',16)+'</label>';
const db=state.hubV1??={stamp:Date.now(),requests:[],bids:{},ledger:[],stock:999};
state.earned??=Math.max(10,state.points);
function storeChange(fn){
 const old=JSON.stringify(db),pts=state.points,earned=state.earned;
 fn();
 if(!persist()){Object.assign(db,JSON.parse(old));state.points=pts;state.earned=earned;return false}
 sideNav();return true
}
function award(key,title,delta,detail=''){
 if(db.ledger.some(t=>t.key===key))return;
 db.ledger.unshift({key,title,detail,delta,time:Date.now()});
 state.points+=delta;state.earned+=Math.max(delta,0)
}
function posted(p){storeChange(()=>award('post-'+p.id,'发布帖子',10,p.title||p.body.slice(0,28)))}
const seed=[
 ['d1','好生意销售数据每日同步到飞书多维表',0,3000,8000,8,'某连锁餐饮','每天凌晨同步 12 家门店的销售和库存数据，遇到重复订单或同步失败时自动提醒。',['对接好生意开放接口','提供 1 个月运维'],0,10,[['知行智能',6500,10,'可复用已有的门店连接器，先核对订单字段。'],['数据小马',4800,14,'建议先选两家门店试运行。']]],
 ['d2','园区访客智能前台，识别预约并自动通知',1,10000,20000,24,'科创园 A 区','访客扫码后匹配预约，企业微信通知被访人。前台可以查看并导出当天的到访记录。',['支持企业微信','私有化部署'],0,28,[['知行智能',16800,20,'接入现有的预约系统，保留前台人工登记。']]],
 ['n3','门店节日海报批量生成工作流',2,1000,3000,-2,'连锁烘焙小王','为 30 家门店批量生成多尺寸节日海报，采用统一的品牌视觉，自动替换店名和地址。',['使用 CallWan 生成图片'],1,50,[['阿青设计',2200,5,'交付海报模板和批量生成脚本。'],['林一',1500,7,'支持表格导入门店信息。']]],
 ['n4','采购合同风险初审接入 OA',3,20000,40000,-16,'某制造企业','在采购审批流程中检查合同条款，标记缺失信息，附上风险摘要和原文页码。',['对接泛微 OA'],2,240,[['法务精灵',32000,30,'在现有审批节点增加风险提示。']]],
 ['n5','企业 AI 能力培训讲师招募',5,18000,25000,-35,'企业培训中心','面向企业管理层，在北京线下讲解 AI 在企业经营、部门协作中的实际应用。',['北京线下授课'],1,960,[['许舟',18000,20,'提供案例和课堂练习。']]],
 ['n6','智慧校园数据整合与学生成长画像',4,20000,80000,-42,'教育科技集团','整合校内教学、考勤和活动数据，按学期整理学生成长记录，供老师和家长查看。',[],3,1440,[]],
 ['n7','企业绩效核验系统本地化部署',4,0,0,-48,'人力资源中心','对接考勤和绩效数据，核验每月指标的计算结果，保留复核记录。',['本地部署'],1,1584,[['陈工',15000,20,'分两期对接数据与考核规则。']]],
 ['n8','集团风控体系与信息化建设方案',3,3000,10000,-58,'集团风控部','梳理集团风险管理流程，交付汇报材料、指标看板样稿与系统架构方案。',[],3,1848,[]],
 ['n9','集团人力资源管理系统开发',4,80000,180000,-66,'人力资源中心','统一分公司的入职流程和人员档案，接入已有的人事与薪资系统。',[],1,2112,[['知行智能',125000,90,'提供分阶段交付计划。']]],
 ['n10','职业教育全栈课程开发与教学培训',5,9000,9000,-80,'职业教育中心','为职业院校开发全栈技术课程，提供教学课件、实训项目和教师培训。',[],1,2544,[['林一',9000,20,'提供实操课程和课后练习。']]]
].map(([id,title,cat,min,max,days,owner,description,requirements,status,hours,bids])=>({id,title,cat,min,max,deadline:inDays(days,db.stamp),owner,description,requirements,status,created:db.stamp-hours*3600000,bids:bids.map(([name,price,duration,note])=>({name,price,duration,note})),selected:status===1||status===2?0:null}));
const isOpen=n=>n.status===0&&n.deadline>=day(),statusOf=n=>!n.status&&!isOpen(n)?3:n.status;
const responses=n=>[...n.bids,...(db.bids[n.id]?[db.bids[n.id]]:state.proposals[n.id]?[{name:'我',note:state.proposals[n.id]}]:[])];
const budget=n=>!n.min?'面议':money(n.min)+(n.min===n.max?'':' – '+units(n.max));
const allNeeds=()=>[...db.requests,...seed];
const own=n=>n.owner==='我';
let tab=0,needle='',active='',mallPage='';
function stats(){
 const list=allNeeds(),done=list.filter(n=>n.status===2),total=done.reduce((v,n)=>v+(n.bids[n.selected]?.price||0),0);
 return '<div class="paper hub-stats">'+[
 ['clipboard-list','招募中',list.filter(isOpen).length],['messages-square','累计应答',list.reduce((v,n)=>v+responses(n).length,0)],['done','已成交',done.length],['wallet','成交金额',money(total)]
 ].map(([i,k,v])=>'<div class="hub-stat"><span class="hub-symbol">'+ic(i,23)+'</span><div><small>'+k+'</small><strong>'+v+'</strong></div></div>').join('')+'</div>'
}
function status(n){return '<span class="hub-status stage'+statusOf(n)+'">'+statuses[statusOf(n)]+'</span>'}
function listNeeds(){
 const a=$('#m-type').selectedIndex,b=$('#m-status').selectedIndex,k=$('#m-sort').selectedIndex;
 const found=allNeeds().filter(n=>(!tab||(tab===1?own(n):responses(n).some(x=>x.name==='我')))&&(!a||n.cat===a-1)&&(!b||statusOf(n)===b-1)&&[n.title,n.description,n.owner,cats[n.cat],...n.requirements].join(' ').toLowerCase().includes(needle));
 found.sort((x,y)=>[y.created-x.created,y.max-x.max,x.deadline.localeCompare(y.deadline),responses(y).length-responses(x).length][k]);
 all('#m-tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===tab));
 $('#m-list').innerHTML=found.map(n=>'<article class="paper m-item" data-key="'+n.id+'"><div class="m-heading"><h3>'+cta('detail',txt(n.title))+'</h3><strong>'+budget(n)+'</strong></div><div class="m-tags">'+status(n)+'<span>'+cats[n.cat]+'</span>'+(own(n)?'<span>我发布的</span>':'')+'</div><p>'+txt(n.description)+'</p><div class="m-foot"><div class="m-meta"><span>'+ic('company',16)+txt(n.owner)+'</span><span>'+time(n.created)+'发布</span><span>'+ic('calendar',16)+n.deadline.slice(5).replace('-','.')+' 截止</span><span>'+ic('messages-square',16)+responses(n).length+' 人应答</span></div>'+
 (isOpen(n)&&!own(n)&&!responses(n).some(b=>b.name==='我')?cta('offer','我来应答','primary'):cta('detail',own(n)?'管理需求':responses(n).some(b=>b.name==='我')?'我的应答':'查看详情','hub-secondary'))+'</div></article>').join('')||empty(needle||a||b?'没有符合条件的需求':tab===1?'你还没有发布需求':'你还没有应答的需求',cta('reset','查看全部需求','more'));
}
function showMarket(){
 market.innerHTML=head('m-title','需求广场','发布项目需求，找到合适的开发者','clipboard-list',cta('new',ic('plus',18)+'发布需求','primary','id="m-open"'))+
 '<div id="m-edit"></div><div id="m-overview">'+stats()+'</div><div class="paper m-tools"><div id="m-tabs">'+['全部需求','我发布的','我应答的'].map((v,i)=>cta('tab',v,'forumTab','data-i="'+i+'"')).join('')+'</div><div class="m-selects">'+select('m-type','需求类型',['全部类型',...cats])+select('m-status','需求状态',['全部状态',...statuses])+select('m-sort','排序',['最新发布','预算最高','截止最近','应答最多'])+'</div></div><div id="m-list" aria-live="polite"></div>';
 listNeeds()
}
function compose(){
 if(mode!==3){location.hash='requests/new';return}
 if($('#m-form')){$('#m-form input').focus();return}
 $('#m-edit').innerHTML='<form id="m-form" class="paper hub-form"><div class="row"><h3>发布需求</h3>'+cta('cancel',ic('x'),'','aria-label="收起"')+'</div><div class="m-fields">'+
 '<label class="m-wide">需求标题<input name="title" required minlength="5" maxlength="70" placeholder="描述你希望解决的问题"></label>'+
 '<label class="m-wide">详细描述<textarea name="description" required rows="3" minlength="10" maxlength="2000" placeholder="说明业务背景、现有系统和预期交付内容"></textarea></label>'+
 '<label>需求类型<select name="category">'+cats.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label>'+
 '<label>应答截止日期<input name="deadline" type="date" required min="'+day()+'" value="'+inDays(14)+'"></label>'+
 '<label>预算下限（元）<input name="min" type="number" min="1" max="999999999" required placeholder="3,000"></label><label>预算上限（元）<input name="max" type="number" min="1" max="999999999" required placeholder="8,000"></label>'+
 '<label class="m-wide">硬性要求（选填）<input name="requirements" maxlength="200" placeholder="多项要求用逗号分隔"></label></div><div class="m-actions">'+cta('cancel','取消','hub-secondary')+'<button type="submit" class="primary">发布需求</button></div></form>';
 $('#m-form input').focus()
}
function submitNeed(form){
 const v=Object.fromEntries(new FormData(form));
 if(v.title.trim().length<5||v.description.trim().length<10)return notice('标题至少 5 个字，描述至少 10 个字');
 if(+v.max<+v.min)return notice('预算上限不能低于下限');
 if(v.deadline<day())return notice('截止日期不能早于今天');
 const n={id:'need'+Date.now(),owner:'我',title:v.title.trim(),description:v.description.trim(),cat:+v.category,min:+v.min,max:+v.max,deadline:v.deadline,requirements:v.requirements.split(/[,，]/).map(a=>a.trim()).filter(Boolean),created:Date.now(),bids:[],status:0};
 if(!storeChange(()=>{db.requests.unshift(n);award(n.id,'发布需求',10,n.title)}))return;
 tab=1;query.value=needle='';showMarket();window.scrollTo(0,0);notice('需求已发布，获得 10 积分')
}
function detail(n,focus=false){
 active=n.id;
 const bids=responses(n),has=bids.some(x=>x.name==='我'),can=isOpen(n);
 const steps=['发布需求','开发者应答','选定洽谈','签约托管'];
 const step=n.status===2?3:n.status===1?2:bids.length?1:0;
 modal('需求详情','<section class="m-detail"><div class="m-tags">'+status(n)+'<span>'+cats[n.cat]+'</span></div><h2>'+txt(n.title)+'</h2><div class="m-summary"><b>'+budget(n)+'</b><small>'+txt(n.owner)+' · '+n.deadline+' 截止</small></div><p>'+txt(n.description)+'</p>'+
 (n.requirements.length?'<div class="m-tags">'+n.requirements.map(v=>'<span>'+txt(v)+'</span>').join('')+'</div>':'')+
 (statusOf(n)!==3?'<div class="m-flow">'+steps.map((v,i)=>'<span class="'+(i<=step?'current':'')+'">'+v+'</span>').join('')+'</div>':'')+
 '<h3>开发者应答（'+bids.length+'）</h3>'+ (bids.map((b,i)=>'<div class="m-response"><div class="row"><b>'+txt(b.name)+(n.selected===i?' · 已选定':'')+'</b><span>'+(b.price?money(b.price)+' · '+b.duration+' 天':'')+'</span></div><p>'+txt(b.note)+'</p>'+
 (own(n)&&can?cta('pick','选定洽谈','more','data-index="'+i+'"'):b.name==='我'&&can?cta('withdraw','撤回应答','more'):'')+'</div>').join('')||'<p>还没有开发者应答</p>')+
 (own(n)&&[0,1].includes(statusOf(n))?'<div class="m-actions">'+cta('closeNeed','关闭需求','hub-secondary')+(n.status===1?cta('deal','确认成交','primary'):'')+'</div>':'')+
 (!own(n)&&can&&!has?'<form id="m-bid" class="hub-form"><h3>我来应答</h3><div class="m-fields"><label>报价（元）<input name="price" type="number" required min="1" max="999999999" placeholder="输入报价"></label><label>工期（天）<input name="days" type="number" required min="1" max="3650" placeholder="预计用时"></label><label class="m-wide">方案说明<textarea name="note" rows="3" maxlength="1000" placeholder="介绍实施方案和交付内容"></textarea></label></div><div class="m-actions"><button type="submit" class="primary">提交应答</button></div></form>':'')+'</section>');
 dialog.scrollTop=0;
 if(focus)$('#m-bid input')?.focus()
}
function refreshMarket(){ $('#m-overview').innerHTML=stats();listNeeds() }
function bid(n,f){
 if(!n||!isOpen(n)||own(n)||responses(n).some(b=>b.name==='我'))return;
 const v=Object.fromEntries(new FormData(f));
 const b={name:'我',price:+v.price,duration:+v.days,note:v.note.trim()};
 if(!storeChange(()=>{db.bids[n.id]=b}))return;
 dialog.close();refreshMarket();notice('应答已提交')
}
const myPoints=()=>1+Math.floor(Math.sqrt(state.earned/20));
let flow='all',moreTasks=false;
const panels={ledger:'积分明细',rules:'积分规则',records:'兑换记录'};
function panelButton(name,variant='more'){
 const opened=mallPage===name;
 const symbol=variant==='more'?'':ic('circle-help',17);
 return cta(name,symbol+panels[name]+(variant==='more'?ic(opened?'chevron-down':'chevron-right',16):''),variant,'aria-expanded="'+opened+'" aria-controls="shop-'+name+'"')
}
function account(){
 const lv=myPoints(),start=20*(lv-1)**2,next=20*lv**2;
 const total=db.ledger.reduce((s,e)=>{s[e.delta>0?0:1]+=Math.abs(e.delta);return s},[0,0]);
 return '<section class="hub-balance shop-account" aria-label="我的积分">'+
 '<div class="shop-wallet"><h2 class="hub-account-label">'+ic('coins',21)+'我的积分</h2>'+
 '<div class="shop-amount"><strong class="pc-balance" aria-label="可用积分 '+state.points+'">'+units(state.points)+'</strong>'+panelButton('ledger')+'</div>'+
 '<div class="shop-totals"><span>积分收入 '+units(total[0])+'</span><span>积分支出 '+units(total[1])+'</span></div></div>'+
 '<div class="pc-progress"><div class="row pc-growth-head"><h3 class="pc-level">成长等级 <strong>Lv.'+lv+'</strong></h3><span>距 Lv.'+(lv+1)+' 还差 '+units(next-state.earned)+' 积分</span></div>'+
 '<div class="pc-track" role="progressbar" aria-label="成长积分" aria-valuenow="'+state.earned+'" aria-valuemin="'+start+'" aria-valuemax="'+next+'"><div></div></div>'+
 '<div class="row pc-marks"><span>累计成长积分 '+units(state.earned)+'</span><span>下一级 '+units(next)+'</span></div></div>'+
 '<img src="./assets/community/points-art.svg" alt=""></section>'
}
function shopPanel(){
 if(!Object.hasOwn(panels,mallPage))return '';
 const body=mallPage==='ledger'?ledger():mallPage==='rules'?rules():mallLog();
 return '<section class="shop-panel" id="shop-'+mallPage+'" aria-label="'+panels[mallPage]+'"><div class="row hd"><h2>'+panels[mallPage]+'</h2>'+cta('back','收起'+ic('chevron-down',16),'more shop-close')+'</div>'+body+'</section>'
}

const taskList=()=>[
 ['calendar','每日签到','每天可领取一次',20,'sign-'+day(),'签到'],
 ['gift','新人礼包','每位新用户可领取一次',1000,'gift','领取礼包'],
 ['messages-square','发布帖子','在交流论坛分享经验或作品',10,'forum','去发帖'],
 ['clipboard-list','发布需求','在需求广场发布合作项目',10,'request','去发布'],
 ['star','产品点评','分享使用产品的真实感受',20,'review','暂未开放'],
 ['calendar','报名活动','同一场活动仅奖励一次',30,'event','暂无活动'],
 ['users','邀请注册','邀请好友注册 CallWan，每满 3 人额外获得 100 积分',50,'invite','暂未开放']
];
function tasks(){
 const items=taskList().filter(t=>t.slice(1,4).join(' ').toLowerCase().includes(needle)).slice(0,moreTasks||needle?undefined:4);
 if(!items.length)return '';
 const expand=needle?'':cta('tasks',(moreTasks?'收起任务':'全部任务')+ic('chevron-down',16),'more shop-toggle','aria-expanded="'+moreTasks+'" aria-controls="task-list"');
 return '<section id="earn-tasks"><div class="row hd"><h2>赚积分</h2>'+expand+'</div><div id="task-list" class="paper task-list">'+items.map(([mark,title,note,v,a,verb])=>{
   const done=db.ledger.some(e=>e.key===a),locked=['event','review','invite'].includes(a);
   return '<div class="task-line"><span class="hub-symbol">'+ic(mark,23)+'</span><div class="task-desc"><b>'+title+'</b><small>'+(done?(a==='gift'?'礼包已到账':'今天已签到，明天再来'):note)+'</small></div><span class="task-points">+'+units(v)+' 积分</span>'+(locked?'<span class="pc-later">'+verb+'</span>':cta('task',done?(a==='gift'?'已领取':'已签到'):verb,'hub-secondary','data-key="'+a+'" '+(done?'disabled':'')))+'</div>'
 }).join('')+'</div></section>'
}
function ledger(){
 let after=state.points;
 const entries=db.ledger.map(t=>{const e={...t,after};after-=t.delta;return e});
 if(after)entries.push({title:'历史余额结转',detail:'不计入积分收入',after,delta:0});
 const rows=entries.filter(e=>(flow==='all'||(flow==='in'?e.delta>0:e.delta<0))&&[e.title,e.detail].join(' ').toLowerCase().includes(needle));
 const filters=['全部','收入','支出'].map((text,i)=>{
  const k=['all','in','out'][i];
  return cta('flow',text,'chip','data-key="'+k+'" aria-pressed="'+(flow===k)+'"')
 }).join('');
 return '<section class="paper pc-ledger"><div class="row pc-filter"><div class="inline">'+filters+'</div><small>共 '+rows.length+' 条</small></div>'+
 (rows.map(e=>{
  const stamp=e.time?day(e.time)+' '+new Date(e.time).toTimeString().slice(0,5):'';
  return '<div class="l-row pc-entry"><span class="hub-symbol">'+ic(e.delta>0?'coins':e.delta<0?'shopping-bag':'history',22)+'</span><div><b>'+txt(e.title)+'</b><small>'+txt([stamp,e.detail].filter(Boolean).join(' · '))+'</small></div><section class="pc-delta"><strong class="'+(e.delta>0?'':'pc-deduct')+'">'+(e.delta?(e.delta>0?'+':'')+units(e.delta):'—')+'</strong><small>余额 '+units(e.after)+'</small></section></div>'
 }).join('')||empty(needle?'没有匹配的积分记录':'暂无'+(flow==='in'?'收入':flow==='out'?'支出':'积分')+'记录'))+'</section>'
}
function rules(){
 const groups=[
 ['coins','如何获得积分','每日签到可得 20 积分，新人礼包可领取 1,000 积分，每人限领一次。','每发布一篇帖子或一条需求可得 10 积分。'],
 ['users','点评、活动与邀请','产品点评可得 20 积分。报名活动可得 30 积分，同一场活动限一次。','每邀请一位好友注册 CallWan 可得 50 积分，每满 3 人额外获得 100 积分。'],
 ['chart-no-axes-column','成长等级','成长积分按获得的积分累计。达到 20、80、180 积分时，分别升至 Lv.2、Lv.3、Lv.4。','兑换只扣可用积分，累计成长积分和等级保持不变。'],
 ['wallet','积分收支与兑换','收入和支出从启用积分明细时开始统计，历史余额结转不计入收入。','1 积分可兑换 1 次 CallWan 营销内容生成服务，兑换后可在商城查看兑换记录。']
 ].filter(t=>t.slice(1).join(' ').toLowerCase().includes(needle));
 return '<section class="paper pc-rules">'+(groups.map(([sym,title,a,b])=>'<div class="pc-rule"><span class="hub-symbol">'+ic(sym,22)+'</span><div><h3>'+title+'</h3><p>'+a+'</p><p>'+b+'</p></div></div>').join('')||empty('没有匹配的积分规则'))+'</section>'
}
function mallProduct(){
 if(needle&&!'callwan ai 营销大师 营销内容生成服务 海报 文案 视频 服务额度'.includes(needle))return '';
 return '<section><div class="row hd"><h2>积分兑换</h2>'+panelButton('records')+'</div><article class="paper mall-product"><div class="mall-cover"></div><div class="mall-info"><div class="mall-rating"><span>营销与获客</span><span>'+ic('star',16)+products[0].score+'</span></div><h3>CallWan 营销内容生成服务</h3><p>输入产品信息，生成营销文案、海报和短视频。</p><div class="row mall-price"><div><div><strong>1</strong> 积分 <span>/ 次</span></div><small>每份含 1 次服务额度 · '+(db.stock>900?'库存充足':'剩余 '+db.stock+' 份')+'</small></div>'+cta('buy',db.stock?'立即兑换':'补货中','primary','id="mall-buy" '+(db.stock?'':'disabled'))+'</div></div></article></section>'
}
function mallLog(){
 const logs=db.ledger.filter(l=>l.delta<0&&[l.title,l.detail].join('').toLowerCase().includes(needle));
 const legacy=state.gifts.map(i=>'<div class="l-row"><b>'+(i?'北极星桌面壁纸':'雪季海报素材包')+'</b><a download class="more" href="'+(i?'./assets/northstar-poster.jpg':'./assets/community/winter.webp')+'">下载</a></div>').join('');
 return '<section class="paper hub-log">'+(logs.map(l=>'<div class="l-row"><div><b>'+txt(l.title)+'</b><small>'+txt(l.detail)+' · '+day(l.time)+'</small></div><strong>'+units(l.delta)+' 积分</strong></div>').join('')+legacy||empty(needle?'没有匹配的兑换记录':'暂无兑换记录'))+'</section>'
}
function showMall(){
 const header=head('mall-title','积分商城','用社区积分兑换产品服务','shopping-bag',panelButton('rules','hub-secondary'));
 const productsView=mallProduct(),taskView=tasks();
 mall.innerHTML=header+account()+shopPanel()+productsView+taskView+(!productsView&&!taskView&&!mallPage?empty('没有匹配的商品或任务'):'');

 const track=mall.querySelector('.pc-track');
 if(track){
   const low=Number(track.getAttribute('aria-valuemin')), high=Number(track.getAttribute('aria-valuemax'));
   track.style.setProperty('--progress',(100*(state.earned-low)/(high-low))+'%')
 }
 const wrap=mall.querySelector('.mall-cover');
 if(wrap){
   const template=covers[0].cloneNode(true);
   template.querySelectorAll('[id]').forEach(n=>{const old=n.id;n.id='mall-'+old;template.querySelectorAll('[fill="url(#'+old+')"]').forEach(el=>el.setAttribute('fill','url(#mall-'+old+')'))});
   template.querySelector('.rating').remove();template.setAttribute('aria-label','查看 CallWan AI 营销大师');wrap.append(template)
 }
}
function buy(){
 modal('确认兑换','<section class="hub-buy"><b>CallWan 营销内容生成服务</b><p>1 积分兑换 1 次服务额度</p><label>兑换份数<input type="number" id="mall-qty" min="1" step="1" required max="'+Math.min(db.stock,state.points)+'" value="1"></label><p id="mall-quote" role="status"></p><div class="m-actions">'+cta('dismiss','取消','hub-secondary')+cta('redeem','确认兑换','primary','id="mall-confirm"')+'</div></section>');
 $('#mall-qty').oninput=quote;quote()
}
function quote(){
 const n=Number($('#mall-qty').value),err=!Number.isSafeInteger(n)||n<1?'请输入大于 0 的整数':n>db.stock?'剩余库存不足':n>state.points?'积分不足，请先赚取积分':'';
 $('#mall-quote').textContent=err||'获得 '+n+' 次额度，消耗 '+n+' 积分，兑换后剩余 '+(state.points-n)+' 积分';
 $('#mall-confirm').disabled=!!err;return err?0:n
}
function redeem(){
 const count=quote();if(!count)return;
 if(!storeChange(()=>{db.stock-=count;award('redeem-'+Date.now(),'CallWan 营销内容生成服务',-count,count+' 次服务额度')}))return;
 dialog.close();showMall();notice('兑换成功，可在兑换记录中查看')
}
function open(anchor,product){
 if(dialog.open)dialog.close();
 needle='';active='';
 if(mode===3){tab=anchor==='mine'?1:anchor==='answered'?2:0;showMarket();if(anchor==='new')compose();if(anchor==='view'){const n=allNeeds().find(k=>k.id===product);if(n)detail(n)}}
 if(mode===4){
   flow='all';moreTasks=anchor==='tasks';
   mallPage=Object.hasOwn(panels,anchor)?anchor:'';
   if(['tasks','ledger','points','records','rules'].includes(anchor))history.replaceState(history.state,'','#shop');
   showMall();
   if(anchor==='buy')buy();
   if(moreTasks)mall.querySelector('#earn-tasks').scrollIntoView({block:'start'})
 }
}
function search(value){
 needle=value.toLowerCase();
 if(mode===3)listNeeds();
 if(mode===4)showMall()
}
market.addEventListener('change',e=>{if(e.target.closest('.m-selects'))listNeeds()});
root.addEventListener('submit',e=>{
 if(e.target.id==='m-form'){e.preventDefault();submitNeed(e.target)}
 if(e.target.id==='m-bid'){e.preventDefault();bid(allNeeds().find(k=>k.id===active),e.target)}
});
root.addEventListener('click',e=>{
 const btn=e.target.closest('[data-hub]');
 if(!btn||btn.disabled)return;
 const op=btn.dataset.hub,key=btn.dataset.key,n=allNeeds().find(k=>k.id===(btn.closest('.m-item')?.dataset.key||active));
 switch(op){
  case 'reset':tab=0;needle=query.value='';showMarket();break;
  case 'tab':tab=+btn.dataset.i;listNeeds();break;
  case 'new':compose();break;
  case 'cancel':$('#m-edit').replaceChildren();$('#m-open').focus({preventScroll:true});break;
  case 'detail':case 'offer':if(n)detail(n,op==='offer');break;
  case 'withdraw':if(isOpen(n)&&storeChange(()=>{delete db.bids[n.id];delete state.proposals[n.id]})){dialog.close();refreshMarket();notice('已撤回应答')}break;
  case 'pick':case 'deal':case 'closeNeed':{
   if(!own(n))return;
   if(op==='closeNeed'&&!confirm('关闭此需求后，将不再接受应答。确认关闭？'))return;
   if(storeChange(()=>{n.status=op==='pick'?1:op==='deal'?2:3;if(op==='pick')n.selected=Number(btn.dataset.index)})){dialog.close();refreshMarket()}break
  }
  case 'flow':flow=key;mall.querySelector('.pc-ledger').outerHTML=ledger();mall.querySelector('[data-hub=flow][data-key="'+key+'"]').focus({preventScroll:true});break;
  case 'task':{
   if(key==='forum'){location.hash='forum/new';return}
   if(key==='request'){location.hash='requests/new';return}
   const item=taskList().find(x=>x[4]===key);
   if(item&&(key==='gift'||key==='sign-'+day())&&!db.ledger.some(e=>e.key===key)&&storeChange(()=>award(key,item[1],item[3],item[2]))){showMall();notice('已领取 '+item[3]+' 积分')}break
  }
  case 'tasks':{
   moreTasks=!moreTasks;
   const section=mall.querySelector('#earn-tasks');
   section.outerHTML=tasks();mall.querySelector('.shop-toggle').focus({preventScroll:true});break
  }
  case 'back':case 'rules':case 'records':case 'ledger':{
   const prev=mallPage;
   mallPage=op==='back'||prev===op?'':op;
   flow='all';showMall();
   const button=mall.querySelector('[data-hub="'+(mallPage||prev)+'"]');
   button?.focus({preventScroll:true});
   const target=mallPage?mall.querySelector('.shop-panel'):button;
   if(target&&(target.getBoundingClientRect().top<75||target.getBoundingClientRect().top>innerHeight-156))target.scrollIntoView({block:'start'});
   break
  }
  case 'buy':buy();break;
  case 'redeem':redeem();break;
  case 'dismiss':dialog.close();break;
 }
});
return {open,search,posted,compose};

})();

const dock=matchMedia('(max-width:1449px)');
const helper=$('.assistant'),floating=$('.floating'),links=document.querySelector('.navin .userlinks');
function positionHelp(){
 if(active&&dock.matches&&links){
   links.insertBefore(helper,links.querySelector('a'));
 }else{
   floating.append(helper)
 }
}
function onScroll(){$('#topper').hidden=scrollY<640}
function onHelper(e){if(!root.contains(helper))return onCommunityAction(e)}
function route(){
 if(!active){
   active=true;
   positionHelp();
   dock.addEventListener('change',positionHelp);
   window.addEventListener('scroll',onScroll,{passive:true});
   helper.addEventListener('click',onHelper);
 }
 applySkin();
 fromHash();
 onScroll();
 if(location.hash==='#community'&&new URLSearchParams(location.search).get('write')==='1')compose()
}
function leave(){
 if(!active)return;
 active=false;
 clearTimeout(timer);clearTimeout(timeId);
 $('#toast').hidden=true;
 if(dialog.open)dialog.close();
 all('video').forEach(v=>v.pause());
 all('.xp-scene').forEach(node=>node.dispatchEvent(new Event('pw:stop')));
 dock.removeEventListener('change',positionHelp);
 window.removeEventListener('scroll',onScroll);
 helper.removeEventListener('click',onHelper);
 positionHelp()
}
Object.assign(window.PWCommunity,{route,leave});

})();
