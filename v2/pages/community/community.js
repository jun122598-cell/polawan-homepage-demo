(() => {
'use strict';
const root=document.getElementById('community-root');
const {icon,products,drawProducts,modelMarks,applySkin,productLogo}=window.PWCommunity;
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
const campaignImages=['./assets/callwan-poster-studio.png','./assets/cw-publish.png','./assets/cw-leads.png','./assets/cw-consult.png','./assets/cw-retain.png'];
const campaign={id:'p50',user:1,kind:'作品展示',time:'5 小时前',title:'雪镜上新，一张海报发出去之后',
 body:'海报定稿后，我们把同一组素材发到三个平台。有人问防不防水，有人想团购。我把发布、找客、接待和后续跟进的画面放在一起。',
 topic:'海报设计',likes:62,views:807,replies:[[2,'把团购咨询单独交给销售，这一步我们也在试。']],album:campaignImages.length,albumKey:'winter-campaign'};
// p50 是上面的雪镜图集。新增帖子单独编号，保留已经分享和收藏的链接。
const archive=[
 ['p51',2,'经验分享','30 天前','补发的那封邮件，把订单附件换掉了','同一张订单的补发邮件里只有修改过的附件，正文只有“以这份为准”。现在我先把同一会话里的附件按时间排好，再让同事确认采用哪一份。原文件也保留着，方便回头查。','流程自动化'],
 ['p52',5,'需求发布','31 天前','想给骑行路线做一张折起来也能看的补给图','图折好后，游客应该能在当前这一面看到下一个补给点和岔路口。沿途照片和路线草图已经备好，希望能拿着纸样实地走一遍，再确定折线的位置。','海报设计'],
 ['p53',3,'问题求助','31 天前','会议纪要里说的“下周一”，以哪天为准？','周五的会议录音到了周一才整理。我把会议日期一起交给模型，发现引用上次会议的那段话还是会算错。大家会把原话和推算日期分开存吗？','模型接入',[[2,'我给引用的段落单独标出来源时间，无法确认的就保留原话。']]],
 ['p54',1,'作品展示','32 天前','把一张唱片的曲目排在了海报的光圈里','用 CallWan 给黑胶唱片做了一张只有侧光的底图，曲目沿着最外圈排。印出来试着转动海报，最后一首歌正好接回第一首。','海报设计'],
 ['p55',6,'经验分享','33 天前','客户问“还有别的颜色吗”，我先发了一张窗边照','工作室的白灯下，杏色和米白几乎分不出来。这次把两块布并排放到窗边拍，再把色卡编号写到图下。客户回信直接圈出了想要的那块。','AI 获客'],
 ['p56',4,'需求发布','34 天前','希望从报修描述里整理出上门前要带的配件','同事出门前要翻以往工单找可能用上的配件。想按设备型号和故障现象列出历史处理记录，每个建议都能点开原工单，再由师傅确认带什么。','模型接入'],
 ['p57',3,'经验分享','35 天前','给资料问答加了一道检查，看看引用的段落还在不在','说明书重新排版后，旧链接还能打开，页码却全变了。我把引用的原句也存下来，资料更新时先在新版里找一遍。匹配不到的回答先收起来，等编辑核对。','模型接入'],
 ['p58',5,'问题求助','36 天前','行程里的自由活动，怎样写才不会让人误会？','有人读完介绍，以为自由活动期间也有讲解。想在路线图里标出领队离开和重新集合的位置，大家用不同颜色，还是分成两张图？','海报设计',[[1,'试试用实线表示跟团，虚线表示自行游览。打印成黑白也能看懂。']]],
 ['p59',2,'需求发布','37 天前','想把分批到货的签收单和采购单对应起来','同一张采购单可能分几次到货，有时中途还会退回一箱。希望导入签收单后按货号列出已收、退回和待收的数量，遇到单位不一致的行留给采购确认。','流程自动化'],
 ['p60',1,'经验分享','38 天前','做橱窗贴之前，我先拍了一张关灯的店面','白天店里的灯关着，玻璃上能照出整排树。把新海报放到这张照片上才发现，浅色标题正好落在树影最亮的地方。后来把标题移到门框旁边，隔着马路也看得清。','海报设计'],
 ['p61',6,'需求发布','39 天前','需要整理一份按使用场景查找的寄样清单','询盘里常写“放在露台上”或“要能装进行李箱”，样品册却只按材质分类。希望把这些问法对应到适合寄出的样品，无法判断时列出还要追问的尺寸或用途。','AI 获客'],
 ['p62',4,'问题求助','40 天前','客户撤回了试用申请，已经排好的回访还要保留吗？','目前申请和回访分在两张表，客户改了主意，值班同事却还看得到待办。想取消后续提醒，同时保留当初约定的记录，大家怎么处理？','流程自动化',[[2,'给待办加一个已取消状态，回访列表只展示仍然有效的预约。']]]
].map(([id,user,kind,time,title,body,topic,replies=[]])=>({id,user,kind,time,title,body,topic,replies,likes:0,views:0}));
const timeline=[...discussions,...archive].flatMap(p=>{
 const entry=p.id==='p7'?{...p,clip:'cut-travel',duration:'00:08'}:p;
 return [...videos.filter(v=>v.before===p.id),entry,...(p.id==='p3'?[campaign]:[])];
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
const forumTabs=['热门帖子','仅看关注','最新发布','近期回复'];
const profileTabs=['posts','reviews','saved','activity'];
const curated=['f1','f2','d1','v1','f3','d2','p1','f4','p4','f5','p3','p5','p7','f6','p6','p8','f7','p9','p10','v2','f8','p12','f9','v3'];
const catalog=new Map([...timeline,...forumOnly].map(p=>[p.id,p]));
const forumFeed=[...curated.map(id=>catalog.get(id)),...timeline.filter(p=>!curated.includes(p.id))];
let forumTab=0;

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
 default:return list.sort((a,b)=>heat(b)-heat(a));
 }
}
function heat(p){return count(p)+replies(p).length*3}
function forumControls(){
 $('.forum-portrait').innerHTML=signed()?avatar(7):icon('user-round',18);
 $('#forumTabs').innerHTML=forumTabs.map((s,i)=>btn('tab',i,s,'forumTab','aria-pressed="'+(i===forumTab)+'" aria-controls="feed"')).join('');
}
function demand(p){
 const href='#requests/detail/'+encodeURIComponent(p.id);
 return '<div class="demand"><div class="terms">'+(p.budget?'<span class="amount">预算 '+txt(p.budget)+'</span>':'')+'<a class="demand-jump" href="'+href+'">查看需求详情'+icon('arrow-right',16)+'</a></div></div>'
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
const newAccount=window.PWA.newAccount;
const key='polawan-community-20261216'+(newAccount?'-new':''),state={custom:[],liked:[],saved:[],following:[],replies:{},lastReply:{},proposals:{},viewed:[],points:10,gifts:[],draft:{}};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
const signed=()=>!!window.PWA?.logged();
const owner=i=>i===7&&signed();
function syncAuthor(){
 const info=window.PWA?.user();
 users[7]=[txt(info?.name||'极光'),txt(info?.bio||'社区成员'),'极'];
}
syncAuthor();
if(!newAccount&&!state.starterThread){
 state.starterThread=true;
 state.custom.push({id:'u1734567890012',user:7,title:'我把海报需求整理成了三个问题',kind:'经验分享',time:'昨天 16:20',
 body:'海报放在哪里？希望谁看到？看完后希望他做什么？\n这次做冬季新品海报，我把这三句写在需求的最前面。设计师先定了门店灯箱和朋友圈两种尺寸，再一起讨论文案，少改了好几轮。',topic:'海报设计',likes:12,views:236,replies:[[1,'先确认海报要放在哪里，这个问题很实用。']]});
}
// 只在首次打开新版主页时补齐记录，用户清空后不再写回。
if(!newAccount&&!state.profileRecordsV1){
 state.profileRecordsV1=true;
 const now=Date.now(),hour=3600000;
 if(!state.custom.some(p=>p.id==='u1734567890013')){
   state.custom.push({id:'u1734567890013',user:7,title:'把四个模型的回答放在一起，先看它们漏了什么',kind:'经验分享',time:'3 天前',
    body:'我用同一封客户邮件测试了四个模型。邮件只提了到货日期，没写发货日期。有的回答把两个日期填成了一天。后来我给每个字段加了一列原文摘录，核对起来快多了。',topic:'模型接入',
    media:'models',likes:18,views:327,replies:[[2,'我们也在核对交期，准备把日期和原句一起导出。']]});
 }
 if(!state.productReviews?.callwan&&!state.hubV1?.ledger?.some(e=>e.key==='review-callwan')){
   state.productReviews??={};
   state.productReviews.callwan={date:now-30*hour,scale:5,score:5,ratings:[5,5,5,4],
    text:'给咖啡店做冬季上新海报时，我用同一张杯子照片生成了灯箱和外卖店铺的横幅。两个尺寸的光线很接近，选好底图后只调整了一次标题位置。',
    strength:'换画幅时能保留原图的构图和色调。',gap:'希望可以把常用的品牌色存起来，下次直接选。'};
 }
 if(!state.saved.length)state.saved.push('p4','p1');
 if(!state.liked.length&&!Object.values(state.replies).some(list=>list.length)){
   state.liked.push('p4','p6');
   state.likeTimes={p4:now-17*hour,p6:now-8*hour};
   for(const [id,body,hours] of [
     ['p2','我也习惯先留出标题的位置。你做横版时，是把画面往两侧延展，还是重新构图？',1],
     ['p5','我们给测试和正式环境分别建了密钥，月底再按密钥导出用量。',12]
   ]){
     state.replies[id]=[[7,body,now-hours*hour]];
     state.lastReply[id]=now-hours*hour;
   }
 }
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
}
state.likeTimes??={};
function persist(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch(e){notice('存储空间不足，请减少图片后再试');return false}}
const posts=()=>[...state.custom,...timeline], post=id=>catalog.get(id)||state.custom.find(p=>p.id===id);
const count=p=>p.likes+Number(state.liked.includes(p.id));
const replies=p=>p.replies.concat(state.replies[p.id]||[]);
const views=p=>p.views+Number(state.viewed.includes(p.id));
const dialog=$('#dialog');
let expanded=false,mode=0,filter='全部',term='',topic='',user=null,openComments=new Set(),shownReplies=new Set(),commentDrafts={};
function postHint(message,error=false){
 const hint=$('#postHint');
 hint.classList.toggle('pw-field-error',error);
 hint.textContent=message;
}
function notice(s){
 if($('#composer')?.open)return postHint(s,true);
 window.PWState.toast(s)
}
function clearInvalid(el){
 const id=el.getAttribute('aria-describedby');
 if(!id?.startsWith('err-'))return;
 el.form.querySelector('#'+id)?.remove();
 el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')
}
function invalid(el,msg){
 clearInvalid(el);
 const warning=document.createElement('span');
 warning.id='err-'+(el.form.dataset.parent||el.form.id)+'-'+el.name;
 warning.className='pw-field-error';warning.setAttribute('role','alert');
 el.after(warning);warning.textContent=msg;
 el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',warning.id);
 el.focus()
}
root.addEventListener('input',e=>{if(e.target.matches('#editor [aria-invalid],.comments [aria-invalid],#m-bid [aria-invalid]'))clearInvalid(e.target)});
const stateBlock=(kind,options)=>window.PWState.block(kind,options);
function modal(title,html){$('#dialog h3').textContent=title;$('#details').innerHTML=html;if(!dialog.open)dialog.showModal()}
function btn(a,id,content,cls='',attr=''){return '<button type="button" class="'+cls+'" data-act="'+a+'" data-id="'+txt(id)+'" '+attr+'>'+content+'</button>'}
function avatar(i){
 if(i===7&&window.PWA?.user()?.avatar)return '<span class="avatar"><img class="memberPic" alt="" src="'+txt(window.PWA.user().avatar)+'"></span>';
 const photo=users[i][2];
 if(typeof photo==='number')return '<span class="avatar pic pos'+photo+'"><img src="./assets/community/faces.webp" alt=""></span>';
 return '<span class="avatar av'+i+'">'+(photo==='star'?icon('polar',26):i===7?icon('user-round',22):photo)+'</span>'
}
function author(i,badge=false){return '<span class="author">'+users[i][0]+(i===0?icon('badge-check',17):'')+(badge?'<span class="devBadge">'+icon('medal',14)+'金牌开发者</span>':'')+'</span>'}
function follow(i){const on=signed()&&state.following.includes(i);return i===7?'':btn('follow',i,(on?icon('check',14):icon('plus',14))+(on?'已关注':mode===2&&friends.includes(i)?'关注 TA':'关注'),'follow','aria-pressed="'+on+'" aria-label="'+(on?'取消关注':'关注')+users[i][0]+'"')}
function sideNav(){
 $('#sections').innerHTML=sections.map(({mode:i,glyph:g,label})=>
   btn('menu',i,icon(g,21)+label,'sectionBtn',mode===i?'aria-current="page"':'')
 ).join('');
 $('#topics').innerHTML=topics.map(s=>btn('topic',s,icon('hash',16)+s,'topic','aria-pressed="'+(topic===s)+'"')).join('');
}
function drawReviews(){
 const top=[...products].sort((a,b)=>Number(b.score)-Number(a.score));
 $('#reviews').innerHTML=top.map((p,i)=>'<a class="review" href="#'+p.link+'"><span class="rankno">0'+(i+1)+'</span>'+productLogo(p)+'<span class="reviewName"><strong>'+p.name+'</strong><small>'+p.reviews+' 条评价</small></span><span class="reviewScore">'+icon('star',15)+p.score+'</span></a>').join('')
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
 const rankPosts=posts().filter(p=>p.user===7||!p.time.endsWith('天前')||parseInt(p.time,10)<=7).sort((a,b)=>heat(b)-heat(a));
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
 v.parentElement.querySelector('.pw-state')?.remove();
 v.removeAttribute('src');v.load()
}
function clipStatus(v,kind){
 const wrap=v.parentElement,failed=kind==='failed';
 if(failed)resetClip(v);
 v.nextElementSibling.hidden=true;
 wrap.insertAdjacentHTML('beforeend',stateBlock(kind,{size:'mini',description:'',
   title:failed?'视频播放失败':'正在加载视频',
   action:failed?'<button type="button" data-replay>重新播放</button>':null
 }));
}
postFeed.addEventListener('click',async e=>{
 const button=e.target.closest('.clipCover,[data-replay]');if(!button)return;
 const v=button.closest('.postClip').querySelector('video');
 v.parentElement.querySelector('.pw-state')?.remove();
 clipStatus(v,'loading');
 try{
  if(v.dataset.src)v.src=v.dataset.src;
  else{
   const id=v.closest('article').id,file=await videoFile(post(id)?.fileKey||id);
   if(!v.isConnected)return;
   if(!file)return clipStatus(v,'failed');
   v.src=URL.createObjectURL(file);
  }
  v.controls=true;
  if(e.detail===0)v.focus({preventScroll:true});
  await v.play();
  v.parentElement.querySelector('[data-pw-state="loading"]')?.remove()
 }catch(error){
  if(!v.isConnected||!v.parentElement.querySelector('[data-pw-state="loading"]'))return;
  if(error.name==='AbortError')resetClip(v);
  else clipStatus(v,'failed')
 }
});
postFeed.addEventListener('error',e=>{
 if(e.target.matches('video[src]'))clipStatus(e.target,'failed')
},true);
postFeed.addEventListener('play',e=>{
 if(e.target.tagName!=='VIDEO')return;
 postFeed.querySelectorAll('video').forEach(v=>{if(v!==e.target&&!v.paused)v.pause()})
},true);
postFeed.addEventListener('ended',e=>{
 if(e.target.tagName==='VIDEO')resetClip(e.target)
},true);
function albumGrid(p,items){
 return '<div class="album a'+items.length+'">'+items.map((src,i)=>btn('gallery',p.id,'<img alt="图片 '+(i+1)+'" src="'+txt(src)+'">','','data-image="'+i+'"')).join('')+'</div>';
}
function photos(p){
 // 返回长列表时先排好已缓存的图集，再恢复滚动位置。
 if(p.album){
   const items=galleryStore.get(p.albumKey);
   return '<div class="postAlbum">'+(items?albumGrid(p,items):'')+'</div>';
 }
 if(p.clip)return clipPlayer(p);
 if(p.media==='winter')return '<div class="triptych">'+['镜片反光','雪道腾跃','雪镜特写'].map((cap,i)=>btn('photo',i,'<img src="./assets/community/winter.webp" alt="'+cap+'">','pos'+i)).join('')+'</div>';
 if(p.media==='models')return '<div class="models">'+['DeepSeek','Qwen','GLM','Kimi'].map(s=>'<span><img alt="" src="'+modelMarks[s]+'">'+s+'</span>').join('')+'</div>';
 return p.image?btn('photo',p.id,'<img loading="lazy" src="'+txt(p.image)+'" alt="帖子图片">',p.media?'myPic examplePic':'myPic'):''
}
function comments(p){
 const editing=openComments.has(p.id);
 const list=[...(state.replies[p.id]||[]).map((r,index)=>[...r.slice(0,2),index]).reverse(),...p.replies];
 const visible=editing||threadId===p.id||shownReplies.has(p.id)&&list.length;
 const rows=list.map(([i,s,index])=>{
   const remove=owner(i)&&Number.isInteger(index)?btn('deleteReply',p.id,'删除评论','replyRemove','data-ix="'+index+'"'):'';
   return '<div class="reply">'+btn('person',i,avatar(i),'','aria-label="查看'+users[i][0]+'的主页"')+
     '<div class="replyBody"><div class="row">'+author(i)+remove+'</div><p>'+txt(s)+'</p></div></div>';
 }).join('');
 return '<div class="comments" '+(visible?'':'hidden')+'><form novalidate data-parent="'+p.id+'" '+(editing?'':'hidden')+'><div class="commentField"><textarea name="reply" aria-label="评论内容" placeholder="分享你的看法…" rows="2" maxlength="500" required>'+txt(commentDrafts[p.id]||'')+'</textarea></div><button class="primary">发表评论</button></form>'+rows+'</div>'
}
function removeReply(p,index){
 const list=state.replies[p?.id];
 if(!list||!owner(list[index]?.[0]))return;
 const prev=state.lastReply[p.id],removed=list.splice(index,1)[0];
 if(list.length)state.lastReply[p.id]=list.at(-1)[2]||prev;
 else delete state.lastReply[p.id];
 if(!persist()){list.splice(index,0,removed);state.lastReply[p.id]=prev;return}
 if(!list.length)delete state.replies[p.id];
 update();notice('评论已删除')
}
function inProfile(tab){return owner(profileId)&&profileTab===tab}
function actions(p){
 let l=signed()&&state.liked.includes(p.id),s=signed()&&state.saved.includes(p.id);
 return btn('like',p.id,icon('thumbs-up')+'<span>'+(l?'已点赞':'点赞')+'</span>'+count(p),'like','aria-pressed="'+l+'"')+btn('comment',p.id,icon('message-circle')+'<span>评论</span>'+replies(p).length,'','aria-expanded="'+openComments.has(p.id)+'"')+btn('save',p.id,icon('bookmark')+(s?(inProfile('saved')?'取消收藏':'已收藏'):'收藏'),'save','aria-pressed="'+s+'"')+btn('share',p.id,icon('share-2')+'分享')+'<span class="views">'+icon('eye',17)+views(p)+' 看过</span>'
}
function article(p){
 const label=txt(p.kind)+'<span>·</span>'+txt(p.time);
 const manage=inProfile('posts')?'<div class="postManage">'+btn('editPost',p.id,icon('pen-line',15)+'编辑')+btn('deletePost',p.id,'删除','', 'aria-label="删除帖子"')+'</div>':
 '<div class="postOps"><span>我</span><details><summary aria-label="更多操作" title="更多操作">•••</summary><div>'+btn('editPost',p.id,icon('pencil-line',16)+'编辑帖子')+btn('deletePost',p.id,'删除帖子')+'</div></details></div>';
 const byline=owner(p.user)?'<div class="person">'+btn('person',7,avatar(7)+'<span>'+author(7)+'<small>'+label+'</small></span>','personName')+
 manage+'</div>':userLine(p.user,label,mode===2&&(p.user===1||p.user===4));
 const copy=finder.mark(p.body,term);
 const content=threadId?copy:'<span id="post-copy-'+txt(p.id)+'">'+copy+'</span>';
 const title=threadId?'<h1>'+txt(p.title)+'</h1>':'<h3>'+btn('detail',p.id,finder.mark(p.title,term))+'</h3>';
 return '<article id="'+p.id+'" class="paper post">'+byline+'<div class="postBody">'+(p.title?title:'')+'<p class="postCopy">'+content+'</p>'+photos(p)+(p.kind==='需求发布'?demand(p):'')+'<div class="actions">'+actions(p)+'</div>'+comments(p)+'</div></article>';
}
const allPosts=()=>[...state.custom,...forumFeed];
let threadId='',profileId=null,profileTab='posts';
const authorPreview=$('#authorPreview');
let hoverTimer;
function hideAuthor(){
 clearTimeout(hoverTimer);
 authorPreview.hidden=true;
}
function hoverUser(b){
 clearTimeout(hoverTimer);
 hoverTimer=setTimeout(()=>{
  if(!b.isConnected||!active)return;
  const i=+b.dataset.id;
  if(!users[i])return;
  const box=b.getBoundingClientRect();
  authorPreview.innerHTML=userLine(i)+
   '<div class="pv-foot"><span>'+allPosts().filter(p=>p.user===i).length+' 篇帖子</span>'+btn('person',i,'查看主页'+icon('chevron-right',15))+'</div>';
  authorPreview.hidden=false;
  authorPreview.style.left=Math.max(8,Math.min(innerWidth-authorPreview.offsetWidth-10,box.left-10))+'px';
  authorPreview.style.top=(box.bottom+authorPreview.offsetHeight+12>innerHeight?box.top-authorPreview.offsetHeight-6:box.bottom+6)+'px';
 },300);
}
root.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||authorPreview.contains(e.target))return;
 const b=e.target.closest('[data-act=person]');
 if(b&&!b.contains(e.relatedTarget))hoverUser(b);
});
root.addEventListener('pointerout',e=>{
 const b=e.target.closest('[data-act=person]');
 if(b&&!b.contains(e.relatedTarget)&&!authorPreview.contains(e.target)){
   clearTimeout(hoverTimer);hoverTimer=setTimeout(hideAuthor,160);
 }
});
authorPreview.onpointerenter=()=>clearTimeout(hoverTimer);
authorPreview.onpointerleave=hideAuthor;
document.addEventListener('click',e=>{
 all('.postOps details[open]').forEach(m=>{if(!m.contains(e.target)||e.target.closest('button'))m.open=false});
 if(!authorPreview.contains(e.target)||e.target.closest('[data-act=person]'))hideAuthor();
});
function returnStrip(){
 return '<div class="returnStrip">'+btn('backFeed','#forum',icon('arrow-left')+'返回','threadBack')+'</div>';
}
function profileEmpty(tab,mine=true){
 const forumLink={label:'去逛论坛',href:'#forum'};
 if(!mine)return stateBlock('posts',{title:tab==='reviews'?'暂无公开点评':'暂无公开帖子',description:'可以先去论坛看看其他创作者的分享。',action:forumLink});
 const [kind,title,description,action]={
  posts:['posts','还没有发布帖子','分享一次产品体验，或是刚完成的作品。',btn('compose','','发个帖子')],
  reviews:['posts','还没有产品点评','选一款用过的产品，写下你的使用感受。',{label:'去产品排行',href:'#products'}],
  saved:['saved','还没有收藏帖子','在帖子下方点击「收藏」，以后就能在这里找到。',forumLink],
  activity:['messages','还没有互动记录','给帖子点赞或留言后，记录会显示在这里。',forumLink]
 }[tab];
 return stateBlock(kind,{title,description,action})
}
function activities(){
 const result=[];
 for(const p of allPosts()){
   if(state.liked.includes(p.id))result.push({p,date:state.likeTimes[p.id]||0});
   (state.replies[p.id]||[]).forEach(([id,body,date],index)=>{
     if(owner(id))result.push({p,date:date||state.lastReply[p.id]||0,body,index});
   });
 }
 return result.sort((a,b)=>b.date-a.date)
}
function activityItem({p,date,body,index}){
 const comment=Number.isInteger(index);
 const control=comment?btn('deleteReply',p.id,'删除评论','activityAction','data-ix="'+index+'"'):
   btn('like',p.id,'取消点赞','activityAction','aria-pressed="true"');
 const elapsed=Math.max(0,Date.now()-date);
 const when=!date?'':elapsed<60000?'刚刚':elapsed<3600000?Math.floor(elapsed/60000)+' 分钟前':elapsed<86400000?Math.floor(elapsed/3600000)+' 小时前':new Date(date).toLocaleDateString('zh-CN');
 return '<article class="paper activityItem"><div class="activityLine"><span class="activitySymbol">'+icon(comment?'message-circle':'thumbs-up',17)+'</span>'+
   '<strong>'+(comment?'我评论了':'我赞了')+'</strong><small>'+when+'</small>'+control+'</div>'+
   (comment?'<p>'+txt(body)+'</p>':'')+
   btn('detail',p.id,avatar(p.user)+'<span>'+author(p.user)+'<b>'+txt(p.title||p.body)+'</b></span>'+icon('chevron-right',17),'activitySource')+'</article>'
}
function profileView(){
 const i=profileId,mine=owner(i);
 const tabs=mine?['我的帖子','我的点评','我的收藏','我的互动']:['帖子','点评'];
 if(!tabs[profileTabs.indexOf(profileTab)])profileTab='posts';
 const records=allPosts().filter(p=>p.user===i);
 const edit=mine?'<div class="profileEdit"><a href="#account/edit">'+icon('pen-line',15)+'编辑资料</a></div>':follow(i);
 const links=mine?'<div class="profileLinks"><a href="#requests/mine">'+icon('clipboard-list')+'我发布的需求'+icon('chevron-right',15)+'</a><a href="#requests/answered">'+icon('messages-square')+'我的应答'+icon('chevron-right',15)+'</a></div>':'';
 $('#threadTop').innerHTML=returnStrip()+'<section class="paper profileCard"><div class="memberBand"><div class="row">'+avatar(i)+'<div class="profileBio"><h1>'+author(i)+'</h1><p>'+users[i][1]+'</p></div>'+edit+'</div><div class="profileStats"><span>'+records.length+' 篇帖子</span><span>'+records.reduce((sum,p)=>sum+count(p),0)+' 获赞</span></div></div>'+links+
 '<div class="profileTabs">'+tabs.map((name,j)=>btn('profileTab',profileTabs[j],name,'forumTab','aria-pressed="'+(profileTab===profileTabs[j])+'"')).join('')+'</div></section>';
 if(profileTab==='reviews'){
   $('#feed').innerHTML=mine?'<div class="pr-mine">'+productRank.myReviews()+'</div>':productRank.byUser(i);
   return;
 }
 const listing=profileTab==='saved'?state.saved.slice().reverse().map(post).filter(Boolean):profileTab==='activity'?activities():records;
 if(listing.length)showRows(feedList,listing,profileTab==='activity'?activityItem:article);
 else feedList.innerHTML=profileEmpty(profileTab,mine);
}
function threadView(){
 const p=post(threadId);
 $('#threadTop').innerHTML=returnStrip();
 $('#feed').innerHTML=p?article(p):stateBlock('missing',{title:'暂时无法查看这篇帖子',description:'帖子可能已删除，或作者更改了可见范围。',action:{label:'去逛论坛',href:'#forum'}});
}
const pageSize=24,feedList=$('#feed'),feedStatus=$('#feed-status');
// 仅列表正文参与测量，详情、图片和评论始终保持完整。
const expandedPosts=new Set();
const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
// 记录上次排版结果。点赞、评论等只改卡片高度时不反复测量正文。
const postSizes=new WeakMap();
function sizeOf(copy){
 return copy.clientWidth+':'+copy.clientHeight+':'+getComputedStyle(copy).lineHeight;
}
function fitPost(copy){
 if(!copy.clientWidth)return;
 layoutPost(copy);
 postSizes.set(copy,sizeOf(copy));
}
function layoutPost(copy){
 const id=copy.closest('article').id;
 const text=copy.firstElementChild;
 let button=copy.querySelector('.postToggle');
 const body=post(id)?.body;
 if(!body)return;
 const setText=value=>{if(term)text.innerHTML=finder.mark(value,term);else text.textContent=value};
 if(button){
   button.classList.add('measuring');
   setText(body);
 }
 const limit=parseFloat(getComputedStyle(copy).lineHeight)*4+1;
 if(copy.clientHeight<=limit){button?.remove();return}
 if(!button){
   button=document.createElement('button');
   button.type='button';
   button.className='postToggle';
   button.setAttribute('aria-controls',text.id);
   copy.append(button);
 }
 const open=expandedPosts.has(id);
 button.classList.remove('measuring');
 button.setAttribute('aria-expanded',String(open));
 button.innerHTML=(open?'收起':'<span aria-hidden="true">…</span>展开')+icon('chevron-down',15);
 if(open)return;
 // 将按钮一起排进第四行。按字素切分，避免截断表情、中文标点或搜索高亮标签。
 const glyphs=graphemes?Array.from(graphemes.segment(body),s=>s.segment):Array.from(body);
 const prefix=n=>glyphs.slice(0,n).join('');
 let lo=0,hi=glyphs.length-1;
 while(lo<hi){
   const mid=Math.ceil((lo+hi)/2);
   setText(prefix(mid));
   if(copy.clientHeight<=limit)lo=mid;
   else hi=mid-1;
 }
 setText(prefix(lo));
}
function fitFeed(force=false){
 if(!active||threadId||!feedList.clientWidth)return;
 feedList.querySelectorAll('.postCopy').forEach(copy=>{
   if(force||postSizes.get(copy)!==sizeOf(copy))fitPost(copy);
 });
}
if(window.ResizeObserver){
 const observer=new ResizeObserver(()=>requestAnimationFrame(()=>fitFeed()));
 observer.observe(feedList);
}else window.addEventListener('resize',()=>fitFeed());
document.fonts?.addEventListener('loadingdone',()=>fitFeed(true));


let limit=pageSize,paging=null;
function stopPaging(){
 if(!paging)return;
 clearTimeout(paging.timer);
 paging.list.removeAttribute('aria-busy');
 paging.tail.remove();
 paging=null;
}
function showRows(list,rows,render,prefix=''){
 list.innerHTML=prefix+rows.slice(0,limit).map(render).join('');
 if(render===article)fitFeed();
 if(!rows.length)return;
 const tail=document.createElement('div');
 tail.className='listTail';
 list.after(tail);
 paging={list,rows,render,tail,timer:null};
 syncTail();
}
function syncTail(){
 const {tail,rows}=paging;
 if(limit>=rows.length){
   tail.innerHTML='<span role="status">已显示全部</span>';
   return;
 }
 tail.replaceChildren();
 requestAnimationFrame(loadMore);
}
// 列表尾部进入视口再加载。窄屏的榜单位于列表下方，快速滑过尾部也需要补齐。
function loadMore(){
 const task=paging;
 if(!active||!task||task.timer!==null||limit>=task.rows.length)return;
 const {list,rows,render,tail}=task;
 const bounds=tail.getBoundingClientRect();
 if(!bounds.height||bounds.top>innerHeight-48)return;
 list.setAttribute('aria-busy','true');
 tail.innerHTML=stateBlock('loading',{size:'mini',title:'正在加载',description:''});
 // 离线数据只在续页时模拟异步读取，首批及历史记录恢复均直接渲染。
 task.timer=setTimeout(()=>{
   if(task!==paging||!active||!tail.isConnected)return;
   const batch=rows.slice(limit,limit+pageSize);
   list.insertAdjacentHTML('beforeend',batch.map(render).join(''));
   if(render===article){
     let el=list.lastElementChild;
     for(let n=batch.length;n>0&&el;n--,el=el.previousElementSibling)fitPost(el.querySelector('.postCopy'));
   }
   limit+=batch.length;
   list.removeAttribute('aria-busy');
   if(list===feedList)feedStatus.textContent='新增 '+batch.length+' 条，已显示 '+limit+' 条。';
   task.timer=null;
   syncTail();
 },850);
}
function feed(){
 stopPaging();
 feedStatus.textContent='';
 $('#threadTop').hidden=!threadId&&profileId===null;
 if(threadId||profileId!==null){
   $('#feedHeading').hidden=true;
   if(threadId)threadView();else profileView();
   return;
 }

 if(term)return finder.render();
 const forum=mode===2, scoped=topic||user!==null;
 if(forum)forumControls();
 $('#feedHeading').hidden=forum&&!scoped;
 const sources=forum?forumResults():mode===3?[...forumOnly,...posts()]:posts();
 const listing=sources.filter(p=>(filter==='全部'||p.kind===filter)&&(!topic||p.topic===topic)&&(user===null||p.user===user));
 $('#listTitle').textContent=topic?'# '+topic:user!==null?users[user][0]+'的帖子':mode===3?'需求广场':mode===2?'交流论坛':'热门讨论';
 $('#filters').innerHTML=(topic||user!==null||mode===3)?btn('clear','',icon('arrow-left',16)+'返回','more'):types.map(k=>btn('filter',k,k,'chip','aria-pressed="'+(k===filter)+'"')).join('');
 if(listing.length)return showRows(feedList,listing,article);
 const following=forum&&!scoped&&forumTab===1;
 const filtered=scoped||filter!=='全部';
 const [title,description,action]=filtered?
  ['没有符合条件的帖子','清空筛选，看看其他话题和作品。',btn('clear','','清空筛选')]:
  following?['暂无关注动态','关注感兴趣的创作者后，新帖子会显示在这里。',btn('tab',0,'看热门帖子')]:
  forum&&forumTab===3?['暂无近期回复','给感兴趣的帖子留言，参与讨论。',btn('tab',0,'看热门帖子')]:
  ['暂无帖子','来分享一次产品体验或创作心得。',btn('compose','','发个帖子')];
 $('#feed').innerHTML=stateBlock(filtered?'search':'posts',{title,description,action});
}

function go(el){(typeof el==='string'?$(el):el)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function reset(){filter=mode===3?'需求发布':'全部';forumTab=0;user=null;term=topic=query.value='';limit=pageSize}
function update(){
 sideNav();
 if(!$('#community-fallback').hidden){ranking();return}
 if(mode===0||mode===2)feed();
 else {feedStatus.textContent='';feedList.replaceChildren()}
 ranking();
}
function toggle(arr,val){
 const old=state[arr],previous=state.likeTimes[val],remove=old.includes(val);
 state[arr]=remove?old.filter(v=>v!==val):[...old,val];
 if(arr==='liked'){if(remove)delete state.likeTimes[val];else state.likeTimes[val]=Date.now()}
 if(persist())return true;
 state[arr]=old;
 if(arr==='liked')state.likeTimes[val]=previous;
 return false;
}
function refresh(p){const el=$('#'+p.id);el.querySelector('.actions').innerHTML=actions(p);ranking()}
const editor=$('#editor'), field=editor.elements;
const composer=$('#composer'),forumCompose=$('#forumHead [data-act="compose"]');
let editing=null,retainedClip=false,images=[];
function draft(){
 $('#counter').textContent=field.content.value.length+' / 2000';
 if(editing)return;
 state.draft={title:field.title.value,body:field.content.value,kind:field.kind.value};
 persist();
}
editor.oninput=draft;
function setComposer(open){
 if(open){if(!composer.open)composer.showModal()}
 else if(composer.open){composer.close();composer.querySelector('video')?.pause()}
 forumCompose.setAttribute('aria-expanded',String(open&&mode===2))
}
composer.addEventListener('cancel',e=>{e.preventDefault();setComposer(false)});
composer.addEventListener('click',e=>{if(e.target===composer)setComposer(false)});
async function compose(kind='',target=null){
 if(!signed())return window.PWA.auth(()=>compose(kind,target));
 if(kind==='需求发布'){location.hash='requests/new';return}
 if(target&&!owner(target.user))return;
 const item=target||state.draft;
 editor.querySelectorAll('[aria-invalid=true]').forEach(clearInvalid);
 if(target||editing)clearMedia();
 editing=target;
 field.title.value=item.title||'';
 field.content.value=item.body||'';
 field.kind.value=['作品展示','问题求助'].includes(item.kind)?item.kind:'经验分享';
 $('#composer-title').textContent=target?'编辑帖子':'发布帖子';
 uploadButton.textContent=target?'保存修改':'发布';
 postHint('最多 9 张图片或 1 个视频');
 draft();setComposer(true);field.title.focus({preventScroll:true});
 if(!target)return;
 if(target.clip){
   retainedClip=true;
   $('#attachments').innerHTML='<img src="'+txt(item.poster)+'" alt="已发布视频">';
   addRemove('视频');
 }else if(target.album){
   uploadButton.disabled=true;
   const version=attachmentVersion;
   const album=await getAlbum(target);
   if(version!==attachmentVersion)return;
   if(!album.length){uploadButton.disabled=false;return notice('原图暂时无法读取。保存文字会保留原图，也可重新选择附件。')}
   images=album.slice();renderImages();uploadButton.disabled=false;
 }else if(target.image){images=[target.image];renderImages()}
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
 selectedVideo=null;images=[];retainedClip=false;$('#attachments').replaceChildren();
 uploadButton.disabled=false
}
function addRemove(label){
 $('#attachments').insertAdjacentHTML('beforeend',btn('remove','',icon('x'),'','aria-label="移除'+label+'"'))
}
const galleryStore=new Map([[campaign.albumKey,campaignImages]]);
async function getAlbum(p){
 if(!p?.album)return [];
 if(galleryStore.has(p.albumKey))return galleryStore.get(p.albumKey);
 const items=await videoFile(p.albumKey).catch(()=>null);
 if(!Array.isArray(items)||items.length!==p.album||!items.every(src=>typeof src==='string'&&src))return [];
 galleryStore.set(p.albumKey,items);
 return items;
}
async function mountAlbum(box,p){
 if(!box.isConnected||!p?.album)return;
 if(!galleryStore.has(p.albumKey))box.innerHTML=stateBlock('loading',{size:'mini',title:'正在读取图片',description:''});
 const items=await getAlbum(p);
 if(!box.isConnected)return;
 if(!items.length){
   box.innerHTML=stateBlock('failed',{size:'mini',title:'图片读取失败',description:'请检查浏览器是否允许访问本地存储。',action:btn('retryAlbum',p.id,'重新读取')});
   return
 }
 box.innerHTML=albumGrid(p,items);
}
new MutationObserver(mutations=>{
 for(const event of mutations)for(const node of event.addedNodes){
   if(!node.matches?.('article'))continue;
   const box=node.querySelector('.postAlbum');
   if(box&&!box.childElementCount)mountAlbum(box,post(node.id));
 }
}).observe(postFeed,{childList:true});
// Keep the rest of a gallery usable when a single image fails.
function thumbnailError(img,retry){
 const button=img.parentElement;
 if(!button||button.classList.contains('imgRetry'))return;
 const label=button.getAttribute('aria-label');
 button.classList.add('imgRetry');button.disabled=false;img.hidden=true;
 button.setAttribute('aria-label','图片加载失败，点击重试');
 button.insertAdjacentHTML('beforeend',window.PWState.feedback('重试','warning'));
 button.addEventListener('click',e=>{
   e.stopPropagation();
   button.classList.remove('imgRetry');button.querySelector('.pw-feedback').remove();
   if(label)button.setAttribute('aria-label',label);else button.removeAttribute('aria-label');
   img.hidden=false;retry()
 },{once:true})
}
postFeed.addEventListener('error',e=>{
 const img=e.target;
 if(img.matches('[data-act="gallery"]>img,[data-act="photo"]>img'))thumbnailError(img,()=>img.src=img.src)
},true);
function resetZoom(){
 const failed=dialog.querySelector('.zoom[hidden]');
 if(failed){failed.hidden=false;dialog.querySelector('.zoom + .pw-state')?.remove()}
}
dialog.addEventListener('error',e=>{
 const img=e.target,zoom=img.closest('.zoom');
 if(!zoom||zoom.hidden)return;
 zoom.hidden=true;
 zoom.insertAdjacentHTML('afterend',stateBlock('failed',{size:'inline',title:'图片加载失败',description:'',action:'<button type="button">重新加载</button>'}));
 zoom.nextElementSibling.querySelector('button').onclick=()=>{resetZoom();img.src=img.src}
},true);
async function gallery(id,i){
 const items=await getAlbum(post(id));
 if(!items.length)return notice('图片暂时无法读取');
 const j=(i+items.length)%items.length;
 const title='查看图片　'+(j+1)+' / '+items.length;
 const nav=dialog.querySelector('.albumNav');
 if(dialog.open&&nav){
   resetZoom();
   $('#dialog-title').textContent=title;
   $('.albumLarge').src=items[j];
   nav.firstElementChild.dataset.image=j-1;
   nav.lastElementChild.dataset.image=j+1;
   return;
 }
 modal(title,'<img class="zoom albumLarge" src="'+txt(items[j])+'" alt="帖子图片">'+(items.length>1?'<div class="row albumNav">'+btn('gallery',id,icon('chevron-left')+'上一张','','data-image="'+(j-1)+'"')+btn('gallery',id,'下一张'+icon('chevron-right'),'','data-image="'+(j+1)+'"')+'</div>':''));
}
dialog.addEventListener('keydown',event=>{
 if(!dialog.querySelector('.albumNav'))return;
 const key={ArrowLeft:'prev',ArrowRight:'next'}[event.key];
 if(!key)return;
 event.preventDefault();
 dialog.querySelector(key==='prev'?'.albumNav button:first-child':'.albumNav button:last-child')?.click();
});
function renderImages(){
 postHint(images.length?'已选 '+images.length+' / 9 张图片，可调整顺序':'最多 9 张图片或 1 个视频');
 $('#attachments').innerHTML=images.map((src,i)=>'<div class="uploadPic"><img alt="已选图片 '+(i+1)+'" src="'+txt(src)+'">'+btn('removeImage',i,icon('x',15),'delPic','aria-label="移除图片 '+(i+1)+'"')+'<div>'+(i?btn('prevImage',i,icon('chevron-left',14),'','aria-label="前移"'):'')+(i<images.length-1?btn('nextImage',i,icon('chevron-right',14),'','aria-label="后移"'):'')+'</div></div>').join('');
}
all('#editor label.addimg').forEach(label=>{
 const input=label.querySelector('input');
 label.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}};
 input.onchange=async()=>{
  const files=Array.from(input.files),file=files[0];input.value='';if(!file||uploadButton.disabled)return;
  if(input.accept.startsWith('video')){
    if(files.length!==1||images.length||selectedVideo||retainedClip)return notice('仅支持一个视频，请先移除已选附件');
    clearMedia();
  }else if(selectedVideo||retainedClip)return notice('图片和视频不能混发，请先移除视频');
  else if(images.length+files.length>9)return notice('最多 9 张图片，请减少选择数量');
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
    postHint('已选 1 个视频');
    uploadButton.disabled=false;
   };
   v.src=url;$('#attachments').append(v);addRemove('视频');return
  }
  try{
   for(const file of files){
     const bmp=await createImageBitmap(file);
     if(version!==attachmentVersion){bmp.close();return}
     const c=document.createElement('canvas'),ratio=Math.min(1,1600/Math.max(bmp.width,bmp.height));
     c.width=Math.max(1,bmp.width*ratio);c.height=Math.max(1,bmp.height*ratio);
     const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
     ctx.drawImage(bmp,0,0,c.width,c.height);bmp.close();
     images.push(c.toDataURL('image/jpeg',.9));renderImages();
   }
  }catch{notice('请选择有效的图片文件')}
  finally{if(version===attachmentVersion)uploadButton.disabled=false}
 }
});
function discardMedia(p){
 if(p?.albumKey){galleryStore.delete(p.albumKey);videoFile(p.albumKey,'delete').catch(()=>{})}
 if(p?.clip==='upload')videoFile(p.fileKey||p.id,'delete').catch(()=>{});
}
function deleteMine(p){
 if(!owner(p?.user))return;
 const previous={custom:state.custom,liked:state.liked,saved:state.saved,replies:state.replies,lastReply:state.lastReply,likeTimes:state.likeTimes,viewed:state.viewed};
 state.custom=state.custom.filter(it=>it.id!==p.id);
 state.liked=state.liked.filter(id=>id!==p.id);state.saved=state.saved.filter(id=>id!==p.id);
 state.viewed=state.viewed.filter(id=>id!==p.id);
 for(const field of ['replies','lastReply','likeTimes']){
   state[field]={...state[field]};delete state[field][p.id];
 }
 if(!persist()){Object.assign(state,previous);return}
 discardMedia(p);openComments.delete(p.id);shownReplies.delete(p.id);delete commentDrafts[p.id];
 if(threadId){if(history.state?.pwFrom?.split('/').slice(0,3).join('/')==='#community/user/7')history.back();else location.replace('#community/user/7')}else update();
 notice('帖子已删除');
}
editor.onsubmit=async e=>{
 e.preventDefault();if(uploadButton.disabled||!signed())return;
 const title=field.title.value.trim(),body=field.content.value.trim();
 if(!title)return invalid(field.title,'请输入帖子标题');
 if(!body)return invalid(field.content,'请输入帖子内容');
 const previous=editing;
 // An unavailable album is not a request to delete the original attachments.
 const keepMedia=retainedClip||(previous?.album&&!images.length&&!selectedVideo&&!galleryStore.has(previous.albumKey));
 const p={id:'u'+Date.now(),user:7,time:new Date().toLocaleDateString('zh-CN'),likes:0,views:0,replies:[],...previous,title,body,kind:field.kind.value,topic:topics.find(t=>(title+body).includes(t))||''};
 if(!keepMedia)for(const k of ['image','album','albumKey','clip','fileKey','poster','duration'])delete p[k];
 if(selectedVideo||images.length||p.media!=='models')delete p.media;
 editor.inert=true;uploadButton.disabled=true;
 try{
   if(selectedVideo){
    const {file,duration,poster}=selectedVideo;
    Object.assign(p,{clip:'upload',duration,poster,fileKey:'movie-'+Date.now()});
    await videoFile(p.fileKey,'put',file.slice(0,file.size,file.type));
   }else if(images.length){
    p.albumKey='gallery-'+Date.now();p.album=images.length;
    await videoFile(p.albumKey,'put',images);
    galleryStore.set(p.albumKey,images.slice());
   }
 }catch{notice('附件未保存，请检查浏览器存储空间后重试');return}
 finally{editor.inert=false;uploadButton.disabled=false}
 const before=state.custom;
 state.custom=previous?before.map(it=>it.id===p.id?p:it):[p,...before];
 if(!persist()){state.custom=before;if(!keepMedia)discardMedia(p);return}
 if(previous&&!keepMedia)discardMedia(previous);
 editor.reset();clearMedia();draft();setComposer(false);editing=null;
 if(!previous)hub?.posted(p);
 if(threadId===p.id)update();else openThread(p.id);
 notice(previous?'修改已保存':'帖子已发布')
};
$('#feed').oninput=e=>{if(e.target.matches('.comments textarea'))commentDrafts[e.target.form.dataset.parent]=e.target.value};
$('#feed').onsubmit=e=>{
 e.preventDefault();const f=e.target;if(!f.dataset.parent)return;if(!signed())return window.PWA.auth(()=>{if(f.isConnected)f.requestSubmit();else if(post(f.dataset.parent)){openComments.add(f.dataset.parent);feed();$('#'+f.dataset.parent+' .comments form')?.requestSubmit()}});
 const id=f.dataset.parent,s=f.elements.reply.value.trim();
 if(!s)return invalid(f.elements.reply,'请输入评论内容');
 const prev=state.lastReply[id];state.lastReply[id]=Date.now();
 (state.replies[id]??=[]).push([7,s,state.lastReply[id]]);if(!persist()){state.replies[id].pop();state.lastReply[id]=prev;return}
 delete commentDrafts[id];openComments.delete(id);shownReplies.add(id);
 const p=post(id);f.parentElement.outerHTML=comments(p);refresh(p);
 $('#'+id+' .reply')?.scrollIntoView({block:'nearest'});
};
// 输入时展示候选，确认后跨栏目搜索。最近搜索按账号和栏目分开。
function matcher(word){
 const parts=word.toLowerCase().trim().split(/\s+/);
 return (...fields)=>{const content=fields.join(' ').toLowerCase();return parts.every(part=>content.includes(part))};
}
const finder=(()=>{
 const host=query.closest('.search'),menu=document.getElementById('pw-suggestions');
 const popular=[['CallWan','MaaSWan','海报设计','模型接入','AI 获客'],['CallWan','MaaSWan','雪镜','工单'],['海报','模型','视频','自动化'],['飞书','园区','门店','数据分析'],['每日签到','新人礼包','CallWan','MaaSWan']];
 const isFeed=()=>mode===0||mode===2;
 const base=()=>mode===2?'#forum':'#community';
 const keyName=()=>'pw-recent-'+(signed()?(newAccount?'new':'partner'):'guest')+'-'+mode;
 let choices=[],selected=-1,applied='',facet='all';
 function recent(){
  try{return JSON.parse(sessionStorage.getItem(keyName())||'[]').filter(t=>typeof t==='string').slice(0,5)}catch{return []}
 }
 function save(word){
  try{
   if(!word)sessionStorage.removeItem(keyName());
   else sessionStorage.setItem(keyName(),JSON.stringify([word,...recent().filter(t=>t.toLowerCase()!==word.toLowerCase())].slice(0,5)));
  }catch{}
 }
 const personName=i=>i===7?window.PWA.user().name:users[i][0];
 function find(word){
  const test=matcher(word);
  const people=users.map((_,i)=>i).filter(i=>(i!==7||signed())&&test(personName(i),users[i][1]));
  const items=products.filter(p=>test(p.name,p.title,p.desc));
  const records=allPosts().filter(p=>p.kind!=='需求发布'&&test(p.title,p.body,p.topic,p.kind,personName(p.user),users[p.user][1],p.clip?'视频':'',p.media==='models'?'Qwen DeepSeek Kimi GLM':''));
  records.sort((a,b)=>Number(test(b.title))-Number(test(a.title))||heat(b)-heat(a));
  return {people,items,records,...hub.matches(test)};
 }
 function mark(label,word){
  const safe=String(label||'');
  if(!word)return txt(safe);
  const parts=word.split(/\s+/).map(t=>t.replace(/[.*+?^{}$()|[\]\\]/g,'\\$&'));
  return safe.split(new RegExp('('+parts.join('|')+')','gi')).map((t,i)=>i%2?'<mark>'+txt(t)+'</mark>':txt(t)).join('');
 }
 function option(label,action,kind='',symbol='',chip=false){
  const id=choices.push(action)-1;
  return '<button type="button" role="option" aria-selected="false" tabindex="-1" id="qs-'+id+'" data-qs="'+id+'" class="'+(chip?'qs-tag':'qs-row')+'">'+symbol+'<span>'+label+'</span>'+(kind?'<small>'+txt(kind)+'</small>':'')+'</button>';
 }
 function close(){
  menu.hidden=true;
  query.setAttribute('aria-expanded','false');query.removeAttribute('aria-activedescendant');
  choices=[];selected=-1;
 }
 function direct(word,run){
  save(word);close();query.value=applied;query.blur();run();
 }
 function hintRows(word){
  const {people,items,records,needs,goods}=find(word);
  let rows='';
  if(!isFeed()){
   const hits=mode===1?productRank.suggest(word):hub.suggest(word);
   for(const [title,kind,value] of hits.slice(0,2)){
    rows+=option(mark(title,word),()=>local(value),kind,icon('search',16));
   }
  }
  for(const p of items)rows+=option(mark(p.name,word)+' · '+mark(p.title,word),()=>direct(word,()=>visit('#'+p.link)),'产品',productLogo(p));
  for(const i of people.slice(0,2))rows+=option(mark(personName(i),word),()=>direct(word,()=>visit('#community/user/'+i)),'用户',avatar(i));
  if(mode!==3)for(const n of needs.slice(0,1))rows+=option(mark(n.title,word),()=>direct(word,()=>hub.openRequest(n.id)),'需求',icon('clipboard-list',16));
  if(mode!==4)for(const g of goods.slice(0,1))rows+=option(mark(g.title,word),()=>direct(word,()=>openGood(g.href)),'商品',g.product?productLogo(g.product):icon('shopping-bag',16));
  for(const p of records.slice(0,Math.max(1,6-choices.length)))rows+=option(mark(p.title||p.body,word),()=>direct(word,()=>openThread(p.id)),'帖子',icon('message-circle',16));
  return rows;
 }
 function openGood(hash){
  visit(hash);
 }
 function show(){
  if(!active||host.hidden)return;
  choices=[];selected=-1;
  query.removeAttribute('aria-activedescendant');
  const word=query.value.trim();
  let html='';
  if(word){
   const rows=hintRows(word);
   html=rows||'<p class="qs-miss">没找到匹配内容，试试更短的关键词</p>';
   if(!isFeed())html+=option('在'+['','产品点评','','需求广场','积分商城'][mode]+'内搜索',()=>local(word),'',icon('search',17));
   html+=option('搜索全社区「'+txt(word)+'」',()=>commit(word),'',icon('search',17));
  }else{
   const tags=items=>'<div class="qs-group">'+items.map(t=>option(txt(t),()=>isFeed()?commit(t):local(t),'','',true)).join('')+'</div>';
   const previous=recent();
   if(previous.length)html='<div class="qs-title">最近搜索'+option('清空',()=>{save('');query.focus();show()},'','',true)+'</div>'+tags(previous);
   html+='<div class="qs-title">大家都在搜</div>'+tags(popular[mode]);
  }
  menu.innerHTML=html;
  menu.hidden=false;menu.scrollTop=0;query.setAttribute('aria-expanded','true');
 }
 function commit(raw){
  const word=raw.trim();
  if(!word){if(applied)clearAll();else{query.focus();show()}return}
  save(word);close();query.blur();
  const target=base()+'/search/'+encodeURIComponent(word);
  if(location.hash===target){facet='all';limit=pageSize;feed();go('#discussions')}
  else visit(target);
 }
 function local(word){
  save(word);close();query.blur();
  if(!$('#community-fallback').hidden)visit(sections.find(s=>s.mode===mode).route);
  if(mode===3&&!$('#m-list'))visit('#requests');
  query.value=applied=word;
  if(mode===1)productRank.search(word);
  else hub.search(word);
 }
 function clearAll(){
  query.value='';close();
  if(isFeed()&&term){applied='';if(history.state?.pwFrom&&history.length>1)history.back();else visit(base());return}
  if(!isFeed()&&applied){
   if(mode===1)productRank.search('');else hub.search('');
  }
  applied='';
  query.focus();show();
 }
 function route(anchor,encoded,tab){
  close();facet=['posts','people','products','needs','goods'].includes(tab)?tab:'all';applied='';
  if(isFeed()&&anchor==='search'&&encoded){
   try{applied=decodeURIComponent(encoded).trim().slice(0,50)}catch{}
  }
  term=query.value=applied;
  root.classList.toggle('has-results',!!term);
  if(term){
   $('#community-home').hidden=$('#community-products').hidden=$('#forumHead').hidden=true;
   document.title=term+' · 社区搜索 · PolaWan';
  }
 }
 function render(){
  const {people,items,records,needs,goods}=find(term);
  const total=records.length+people.length+items.length+needs.length+goods.length;
  const groups={all:['全部',total],posts:['帖子',records.length],people:['用户',people.length],products:['产品',items.length],needs:['需求',needs.length],goods:['商品',goods.length]};
  if(!Object.hasOwn(groups,facet))facet='all';
  const include=k=>facet==='all'||k===facet;
  const listing=include('posts')?records:[];
  $('#feedHeading').hidden=false;
  $('#listTitle').textContent='“'+term+'” 的搜索结果';
  $('#filters').innerHTML=btn('backFeed',base(),icon('arrow-left',16)+'返回','more');
  const tabs='<div class="paper qs-tabs" role="group" aria-label="搜索结果分类">'+Object.entries(groups).map(([k,[label,n]])=>btn('facet',k,label+'<span>'+n+'</span>','forumTab','aria-pressed="'+(facet===k)+'"')).join('')+'</div>';
  const productCards=include('products')?items.map(p=>'<a class="qs-card" href="#'+p.link+'">'+productLogo(p)+'<span><b>'+mark(p.name,term)+'</b><small>'+mark(p.title+' · '+p.desc,term)+'</small></span>'+icon('arrow-up-right',18)+'</a>').join(''):'';
  const personCards=include('people')?people.map(i=>btn('person',i,avatar(i)+'<span><b>'+mark(personName(i),term)+'</b><small>'+users[i][1]+'</small></span>'+icon('chevron-right',18),'qs-card')).join(''):'';
  const moreCards=(k,label,glyph,rows)=>!include(k)?'':rows.map(r=>btn('searchHit',r.href,
   (r.product?productLogo(r.product):'<span class="qs-symbol">'+icon(glyph,21)+'</span>')+'<span><b>'+mark(r.title,term)+'</b><small>'+label+' · '+mark(r.note,term)+'</small></span><em>'+txt(r.price)+'</em>'+icon('chevron-right',18),'qs-card qs-entry')).join('');
  const cards=productCards+personCards+moreCards('needs','需求','clipboard-list',needs)+moreCards('goods','商品','shopping-bag',goods);
  const empty=groups[facet][1]?'':stateBlock('search',{
   title:'没有找到相关'+(facet==='all'?'内容':groups[facet][0]),
   description:total?'其他分类中有匹配结果，也可以换个关键词。':'换个关键词，或试试大家都在搜的内容。',
   slot:'<div class="qs-group">'+popular[mode].slice(0,3).map(t=>btn('keyword',t,txt(t),'qs-tag')).join('')+'</div>',
   action:total?btn('facet','all','查看全部结果'):btn('find','','重新搜索')
  });
  showRows(feedList,listing,article,tabs+(cards?'<div class="paper qs-hits">'+cards+'</div>':'')+empty);
  feedStatus.textContent='共找到 '+groups[facet][1]+' 条结果';
 }
 query.addEventListener('focus',show);
 query.addEventListener('click',show);
 query.addEventListener('input',e=>{if(!e.isComposing){if(!query.value&&applied)clearAll();else show()}});
 query.addEventListener('compositionend',show);
 query.addEventListener('keydown',e=>{
  if(!active||e.isComposing||e.keyCode===229)return;
  if(e.key==='Escape'){
   e.preventDefault();e.stopPropagation();query.value=applied;close();query.blur();return
  }
  if(e.key==='Enter'){
   e.preventDefault();
   if(selected>=0)choices[selected]();else commit(query.value);
   return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();if(menu.hidden)show();
  const step=e.key==='ArrowDown'?1:-1;
  selected=selected<0?(step>0?0:choices.length-1):(selected+step+choices.length)%choices.length;
  const item=menu.querySelector('[data-qs="'+selected+'"]');
  menu.querySelectorAll('[aria-selected="true"]').forEach(b=>b.setAttribute('aria-selected','false'));
  item.setAttribute('aria-selected','true');item.scrollIntoView({block:'nearest'});query.setAttribute('aria-activedescendant',item.id);
 });
 menu.addEventListener('mousedown',e=>e.preventDefault());
 menu.addEventListener('click',e=>{
  const b=e.target.closest('[data-qs]');if(b)choices[Number(b.dataset.qs)]?.();
 });
 host.querySelector('.qs-submit').onclick=()=>commit(query.value);
 host.querySelector('.qs-clear').onclick=clearAll;
 host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget))close()});
 document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))close()});
 window.addEventListener('pw:authchange',close);
 return {close,route,render,mark,commit,openGood,setFacet(k){
  facet=k;limit=pageSize;
  history.replaceState({...history.state,pwFeed:null},'',base()+'/search/'+encodeURIComponent(term)+(k==='all'?'':'/'+k));
  feed();$('#feed .qs-tabs [aria-pressed="true"]')?.focus({preventScroll:true});
 },sync(){applied=query.value.trim()}};
})();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function rank(){navigate(1)}
function remember(){
 if(!active)return;
 if(mode===3)hub.rememberMarket();
 history.replaceState({...history.state,pwFeed:{hash:location.hash,forumTab,limit,filter,topic,profileTab,y:scrollY}},'');
}
function visit(hash){
 if(location.hash===hash)return;
 remember();
 history.pushState({pwFrom:location.hash},'',hash);window.PWA.route(hash.slice(1));fromHash();
}
function openThread(id){
 if(post(id)?.kind==='需求发布')return hub.openRequest(id);
 visit('#forum/post/'+id)
}
root.addEventListener('click',e=>{
 const copy=e.target.closest('.postCopy');
 if(threadId||!copy)return;
 const card=copy.closest('article');
 const button=e.target.closest('.postToggle');
 if(!button){
   if(!window.getSelection()?.toString())openThread(card.id);
   return;
 }
 const closing=expandedPosts.has(card.id);
 if(closing)expandedPosts.delete(card.id);
 else expandedPosts.add(card.id);
 fitPost(copy);
 if(e.detail===0)button.focus({preventScroll:true});
 if(closing){
   // 读到长帖底部后收起，保留原帖上下文，避免掉到下一条。
   const top=Math.max(0,document.querySelector('.nav')?.getBoundingClientRect().bottom||0,
     $('#forumHead').getBoundingClientRect().bottom)+12;
   const delta=card.getBoundingClientRect().top-top;
   if(delta<0)window.scrollBy({top:delta,behavior:'instant'});
   loadMore();
 }
});
async function onCommunityAction(e){
 if(!active)return;
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act:a,id}=b.dataset,i=+id,p=post(id);
 if(dialog.open&&a!=='copy'&&a!=='gallery')dialog.close();
 if(!signed()&&(['like','save','follow','comment'].includes(a)||a==='tab'&&i===1)){
   return window.PWA.auth(()=>{const el=all('[data-act="'+a+'"]').find(v=>v.dataset.id===id);(el||b).click()});
 }

 switch(a){
 case 'menu':
   navigate(i);break;
 case 'tab':{
   const bar=$('#forumTabs'),stuck=$('#forumHead').getBoundingClientRect().top<=document.querySelector('.nav').getBoundingClientRect().bottom+1;
   finder.close();reset();forumTab=i;feed();
   const item=bar.children[i];
   item.focus({preventScroll:true});
   if(stuck)$('#discussions').scrollIntoView({behavior:'instant',block:'start'});
   if(bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:item.offsetLeft-(bar.clientWidth-item.offsetWidth)/2,behavior:'smooth'});
   break}
 case 'editPost':compose('',p);break;
 case 'deletePost':
   if(owner(p?.user))modal('删除帖子','<p>确定删除「'+txt(p.title)+'」吗？评论、点赞和收藏会一起移除，删除后无法恢复。</p><div class="m-actions">'+btn('close','','取消','hub-secondary')+btn('confirmDelete',id,'确认删除','primary')+'</div>');break;
 case 'confirmDelete':deleteMine(p);break;
 case 'deleteReply':{
   const index=Number(b.dataset.ix);
   if(owner(state.replies[id]?.[index]?.[0]))modal('删除评论','<p>确定删除这条评论吗？删除后无法恢复。</p><div class="m-actions">'+btn('close','','取消','hub-secondary')+btn('confirmReply',id,'确认删除','primary','data-ix="'+index+'"')+'</div>');
   break;
 }
 case 'confirmReply':removeReply(p,Number(b.dataset.ix));break;
 case 'profileTab':{
   if(id===profileTab)break;
   profileTab=id;limit=pageSize;
   const hash='#community/user/'+profileId+(id==='posts'?'':'/'+id);
   history.replaceState({...history.state,pwFeed:null},'',hash);
   feed();break
 }
 case 'backFeed':{
   const from=history.state?.pwFrom;
   if(from&&history.length>1&&!(owner(profileId)&&from.startsWith('#requests')))history.back();
   else location.hash=id;
   break;
 }
 case 'removeImage':images.splice(i,1);renderImages();break;
 case 'prevImage':case 'nextImage':{
   const j=i+(a==='prevImage'?-1:1);
   [images[i],images[j]]=[images[j],images[i]];renderImages();break;
 }
 case 'gallery':gallery(id,Number(b.dataset.image));break;
 case 'retryAlbum':mountAlbum(b.closest('.postAlbum'),p);break;
 case 'top':window.scrollTo({top:0,behavior:'smooth'});break;
 case 'find':query.focus();query.select();break;
 case 'signInToView':window.PWA.auth(fromHash);break;
 case 'keyword':finder.commit(id);break;
 case 'resetSearch':
   query.value='';finder.sync();
   if(mode===1)productRank.search('');else hub.search('');
   break;
 case 'facet':finder.setFacet(id);break;
 case 'searchHit':if(id.startsWith('#shop/buy/')||id.startsWith('#products/detail/'))finder.openGood(id);else if(id.startsWith('#requests/detail/'))hub.openRequest(decodeURIComponent(id.split('/')[2]));break;
 case 'compose':compose(mode===3?'需求发布':'');break;
 case 'ask':compose('需求发布');break;
 case 'remove':clearMedia();renderImages();break;
 case 'closeEditor':
   setComposer(false);
   if(mode===2)forumCompose.focus({preventScroll:true});
   break;
 case 'rank':rank(id);break;
 case 'expandRank':expanded=!expanded;ranking();if(!expanded&&$('#rankings').getBoundingClientRect().top<0)go('#rankings');break;
 case 'open':case 'detail':if(threadId!==id)openThread(id);break;
 case 'person':visit('#community/user/'+i);break;
 case 'topic':{let on=topic===id;reset();if(!on)topic=id;update();go('#discussions');break}
 case 'filter':filter=id;limit=pageSize;feed();break;
 case 'clear':reset();update();go('#discussions');break;
 case 'follow':if(!toggle('following',i))break;if(mode===2&&forumTab===1)feed();all('[data-act="follow"][data-id="'+id+'"]').forEach(el=>el.outerHTML=follow(i));break;
 case 'like':case 'save':{
   const field=a==='like'?'liked':'saved';
   if(!p||!toggle(field,id))break;
   if(profileId!==null){feed();ranking()}else refresh(p);
   if(!state[field].includes(id))notice(a==='like'?'已取消点赞':'已取消收藏');
   break;
 }
 case 'comment':{
   let on=!openComments.has(id);if(on)openComments.add(id);else openComments.delete(id);
   let box=b.closest('article').querySelector('.comments');
   if(!on)shownReplies.delete(id);
   box.hidden=!on&&threadId!==id;box.querySelector('form').hidden=!on;b.setAttribute('aria-expanded',on);
   if(on){box.querySelector('textarea').focus({preventScroll:true});box.querySelector('form').scrollIntoView({block:'nearest'})}break}
 case 'share':{
   let url={href:location.href.split("#")[0]+"#forum/post/"+id};
   const direct=location.protocol!=='file:'&&(p.user!==7||p.id==='u1734567890012');
   const shareText=direct?url.href:p.title+'\n'+p.body,label=direct?'帖子链接':'帖子内容';
   try{await navigator.clipboard.writeText(shareText);notice(label+'已复制')}
   catch{modal('分享帖子','<textarea readonly rows="4" aria-label="分享帖子">'+txt(shareText)+'</textarea>'+btn('copy','','复制'+label,'primary'));$('#details textarea').select()}break}
 case 'copy':{
   const field=$('#details textarea');
   field.focus();field.select();
   let copied=false;
   try{copied=document.execCommand('copy')}catch{}
   if(copied){dialog.close();notice('已复制')}
   else window.PWState.toast('未能自动复制，请手动复制已选内容','warning');
   break
 }
 case 'photo':modal(p?'查看图片':['镜片反光','雪道腾跃','雪镜特写'][i],p?'<img class="zoom" alt="帖子图片" src="'+txt(p.image)+'">':'<div class="zoom pos'+i+'"><img src="./assets/community/winter.webp" alt="雪镜海报"></div>');break
 }
}
root.addEventListener('click',onCommunityAction);
root.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#products/detail/"]');
 if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(link.hash!==location.hash)visit(link.hash);
 else window.scrollTo({top:0,behavior:'instant'});
});
// Only explicit page navigation changes the route. Filters and replies stay in place.
function navigate(id){
 const hash=sections.find(item=>item.mode===Number(id)).route;
 if(location.hash===hash)fromHash();
 else {remember();location.hash=hash}
}
const oldPosts={route:'#forum/mine'};
// Keep the original link intact when a shared detail is unavailable.
function routeIssue(section,anchor,id,sub){
 const forum={label:'去逛论坛',href:'#forum'};
 if(section==='community'&&anchor==='user'){
   if(profileId===null)return ['missing','找不到这位创作者','个人主页链接可能已失效。',forum];
   if(profileId===7&&!signed())return ['login','登录后查看我的主页','登录后即可管理帖子、点评和收藏。',btn('signInToView','','立即登录')];
   if(profileId!==7&&['saved','activity'].includes(sub))return ['forbidden','仅本人可见','你可以查看这位创作者公开的帖子和点评。',{label:'查看公开主页',href:'#community/user/'+profileId}];
   if(!sub||profileTabs.includes(sub))return null;
 }
 if(section==='products'&&['detail','comments'].includes(anchor)&&!products.some(p=>p.name.toLowerCase()===id)){
   return ['missing','找不到这款产品','链接可能已失效，或产品已下架。',{label:'去产品排行',href:'#products'}];
 }
 if(section==='shop'&&anchor==='buy'&&id&&!products.some(p=>p.name.toLowerCase()===id)){
   return ['missing','商品暂不可用','商品可能已下架，请前往积分商城查看可兑换的商品。',{label:'去积分商城',href:'#shop'}];
 }
 const anchors={
  community:['search'],forum:['new','post','search'],products:['detail','comments','reviews'],
  requests:['mine','answered','saved','new','view','detail'],shop:['points','tasks','rules','ledger','records','buy']
 };
 if(!Object.hasOwn(anchors,section))return post(section)?null:['missing','找不到这篇帖子','链接可能已失效，或帖子已删除。',forum];
 if(!anchor||anchors[section].includes(anchor)||(section==='forum'&&post(anchor)))return null;
 return ['missing','找不到这个页面','请检查链接，或从社区首页继续浏览。',{label:'去社区首页',href:'#community'}]
}
function fromHash(){
 stopPaging();
 finder.close();
 if(location.hash===oldPosts.route){
   history.replaceState(null,'','#community/user/7');
   if(!signed())return window.PWA.auth(fromHash);
 }
 if(dialog.open)dialog.close();
 all('.xp-scene').forEach(node=>node.dispatchEvent(new Event('pw:stop')));
 const [section,anchor,product,sub]=location.hash.slice(1).split('/');
 syncAuthor();hideAuthor();
 threadId=section==='forum'&&anchor==='post'?product||'missing':'';
 profileId=section==='community'&&anchor==='user'&&/^\d+$/.test(product)&&users[+product]?+product:null;
 profileTab=profileId!==null&&profileTabs.includes(sub)?sub:'posts';
 root.classList.toggle('reading',!!threadId);
 root.classList.toggle('memberView',profileId!==null);
 const forum=(section==='community'&&anchor==='user')||section==='forum'||forumOnly.some(p=>p.id===section);
 mode=forum?2:section==='shop'?4:section==='requests'?3:section==='products'?1:0;
 const shop=mode===4;
 root.classList.toggle('forum',forum);
 const ranks=mode===1;
 if($('#market')){$('#market').hidden=mode!==3;$('#mall').hidden=mode!==4}
 document.title=shop?'积分商城 · PolaWan 社区':mode===3?'需求广场 · PolaWan 社区':ranks?'产品排行 · PolaWan 社区':forum?'交流论坛 · PolaWan 社区':'PolaWan 社区';
 if($('#productRanking'))$('#productRanking').hidden=!ranks;
 $('#discussions').hidden=ranks||mode>=3;
 $('#forumHead').hidden=!forum||!!threadId||profileId!==null;
 $('#community-home').hidden=$('#community-products').hidden=forum||ranks||mode>=3||profileId!==null;
 setComposer(false);
 query.placeholder=mode===3?'搜索社区或筛选需求':mode===4?'搜索社区、商品与任务':ranks?'搜索社区或筛选点评':'搜索帖子、用户、产品、需求、商品';
 query.setAttribute('aria-label',query.placeholder);
 field.title.required=true;
 field.title.placeholder='输入帖子标题';
 field.content.placeholder='分享作品、经验或遇到的问题…';
 reset();
 finder.route(anchor,product,sub);
 const fallback=$('#community-fallback'),issue=routeIssue(section,anchor,product,sub);
 fallback.hidden=!issue;fallback.replaceChildren();
 if(issue){
   const [kind,title,description,action]=issue;
   document.title=title+' · PolaWan 社区';
   for(const el of all('#community-home,#community-products,#productRanking,#market,#mall,#discussions'))el.hidden=true;
   feedList.replaceChildren();feedStatus.textContent='';
   fallback.innerHTML=stateBlock(kind,{title,description,action});
   update();window.scrollTo({top:0,behavior:'instant'});return
 }
 const snapshot=history.state?.pwFeed;
 const restore=snapshot&&snapshot.hash===location.hash;
 if(restore){
  forumTab=forumTabs[snapshot.forumTab]&&(signed()||snapshot.forumTab!==1)?snapshot.forumTab:0;
  limit=snapshot.limit;filter=snapshot.filter;topic=snapshot.topic;
 }
 if(threadId||profileId!==null){
   const p=post(threadId);
   if(p){
     document.title=p.title+' · PolaWan 社区';
     if(!state.viewed.includes(threadId)){state.viewed.push(threadId);persist()}
     if(!shownReplies.has(threadId))openComments.add(threadId);
   }else if(threadId)document.title='帖子不可用 · PolaWan 社区';
   else if(profileId!==null)document.title=(owner(profileId)?'我的主页':users[profileId][0]+'的主页')+' · PolaWan 社区';
   update();
   scrollTo({top:restore?snapshot.y:0,behavior:'instant'});
   if(sub==='comments'&&!restore)requestAnimationFrame(()=>$('#feed .comments')?.scrollIntoView({block:'center'}));
   return;
 }
 const id=section==='forum'?anchor:section;
 if(id&&post(id)){history.replaceState(history.state,'','#forum/post/'+id);fromHash();return}
 update();
 if(forum&&anchor==='new'){
   history.replaceState(history.state,'','#forum');
   window.scrollTo(0,0);compose();return
 }
 if(mode===1){
   window.scrollTo(0,0);
   productRank?.open(anchor,product);
   if(restore)window.scrollTo({top:snapshot.y,behavior:'instant'})
 }
 else if(mode>=3){window.scrollTo(0,0);hub?.open(anchor,product);if(shop&&restore)window.scrollTo({top:snapshot.y,behavior:'instant'})}
 else window.scrollTo({top:restore?snapshot.y:0,behavior:'instant'});
}


// Cards shown in ranking and the mall always use the compact product covers.
const templates=document.createElement('div');
drawProducts(templates,'native');
const covers=Array.from(templates.querySelectorAll('a'));

// 产品排行和筛选
const productRank=(() => {
 const area=$('#productRanking'), board=$('#pr-list');
 const seed=[[1,0,5,"2 小时前","同一副雪镜要出竖版海报和店铺横幅。我固定了产品图和标题，只改画面比例，两版的雪道背景还能接得上。"],[2,1,4,"4 小时前","把同一批工单分别交给 DeepSeek 和 Qwen 做分类，换模型只改了一处参数。希望以后能把两次调用的用量放在一起看。"],[3,1,5,"昨天","之前每接一个模型都要重新写请求。现在用同一套接口跑摘要和校对，调试时能直接查到哪次调用出了问题。"],[6,0,4,"昨天","我用同一份产品资料做了中英文两版图文，型号和规格都保留了。英文标题有点长，发布前又删了几个词。"],[5,0,5,"2 天前","拍完一条半日游线路，把沿途照片和时间表交给 CallWan，就能先排好视频顺序。换个开头还能再剪一版。"],[4,1,5,"3 天前","给客服和销售分别建了密钥，月底核对模型用量方便了很多。按项目筛选以后，测试时的调用也能单独看。"]];
 const labels=products.map(p=>p.name.toLowerCase());
 const canInvite=i=>labels[i]==='callwan';
 let detail=-1;
 const stars=(value,size=16)=>'<span class="pc-stars" aria-label="'+value+' 星">'+
  [1,2,3,4,5].map(n=>{
   const glyph=icon('star',size);
   if(n>value&&n-1<value){
     const percent=Math.round(100*(value-n+1));
     return '<span class="pc-fraction">'+glyph+'<span class="lit" style="--filled:'+percent+'%">'+glyph+'</span></span>'
   }
   return '<span class="'+(n<=value?'lit':'')+'">'+glyph+'</span>'
  }).join('')+'</span>';
 const scoreText=value=>value.toFixed(2).replace(/(\.\d)0$/,'$1');
 const myReviewsPage={route:'#products/reviews'};
 const mine=state.productReviews||={};
 // Preserve text and original reward history when upgrading ten-point reviews.
 const asStars=n=>n?Math.min(5,Math.max(1,Math.round(n/2))):0;
 for(const entry of Object.values(mine)){
   if(entry&&entry.scale!==5){
     entry.score=asStars(entry.score);
     entry.ratings=(entry.ratings||[entry.score*2]).map(asStars);
     entry.scale=5;
   }
 }
 function distribution(i){
   const bins=products[i].stars.slice(),vote=mine[labels[i]];
   if(vote?.score)bins[vote.score-1]++;
   return bins;
 }

 const branch='<path d="M15 36C6 31 3 19 10 8 M13 32Q10 23 4 24Q6 31 13 32Z M9 26Q8 18 1 16Q2 24 9 26Z M7 19Q10 11 5 8Q2 14 7 19Z M8 12Q15 7 13 2Q7 5 8 12Z M8 21Q15 18 15 13Q9 14 8 21Z M11 28Q18 25 17 20Q12 22 11 28Z"/>';
 const laurel='<svg width="19" height="38" viewBox="0 0 19 38" fill="currentColor" stroke="currentColor" stroke-width=".65" stroke-linejoin="round">'+branch+'</svg>';
 const star=icon('star',18);
 let scoped=-1, needle='';

 function sync(){
   products.forEach((p,i)=>{
    const bins=distribution(i),total=bins.reduce((n,v)=>n+v,0);
    p.score=scoreText(bins.reduce((n,v,k)=>n+(k+1)*v,0)/total);p.reviews=total;
    const card=covers[i];
    const tile=$('#pair')?.querySelectorAll('a')[i];
    if(tile?.querySelector('.rating strong')){tile.querySelector('.rating strong').textContent=p.score;tile.querySelector('.rating span').textContent=total+' 条评价';tile.setAttribute('aria-label',p.name+'，'+p.title+'，评分 '+p.score+'，'+total+' 条评价')}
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
    item.insertAdjacentHTML('beforeend','<div class="pr-bottom"><a class="pr-score" href="#'+p.link+'" aria-label="查看 '+p.name+' 详情">'+star+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></a>'+actions(i)+'</div>');
    board.append(item)
  });
 }
 const dims=['总体','功能表现','易用性','服务支持'];
 const impressions=['很糟糕','较差','一般','满意','超预期'];
 const current=i=>mine[labels[i]];
 const signedIn=()=>window.PWA?.logged()??false;
 const prompts=['用 CallWan 做了哪些营销内容？说说出图效果或制作体验…','用 MaaSWan 接入了哪些模型？说说调试和调用体验…'];
 function invite(){
   window.PWA.auth(()=>window.PWCommunity.inviteCallWan({
     modal,dialog,icon,account:newAccount?'new':'partner',ledger:state.hubV1?.ledger||[]
   }))
 }
 function actions(i){
   return (canInvite(i)?'<button type="button" class="pr-invite" data-pr="invite" data-index="0">'+icon('share-2',16)+'邀请注册</button>':'')+
    '<button data-pr="write" data-index="'+i+'" type="button" class="primary">'+icon('pen-line',16)+(current(i)&&signedIn()?'修改点评':'写点评')+'</button>'
 }
 function renderDetail(i){
   const p=products[i],holder=$('#pr-detail');
   const intro=i?'用统一接口接入 DeepSeek、Qwen 等模型，比较输出效果，跟踪每个项目的调用与用量。':
     '从一份产品资料出发，制作海报和营销视频，发现有购买意向的客户。';
   const bins=distribution(i);
   const distributionHTML=bins.slice().reverse().map((count,k)=>
     '<div><span>'+(5-k)+' 星</span><progress max="'+p.reviews+'" value="'+count+'" aria-label="'+(5-k)+' 星，'+count+' 条"></progress><span>'+count+'</span></div>'
   ).join('');
   const code=new URLSearchParams(location.search).get('invite');
   const joining=canInvite(i)&&!signedIn()&&/^PW[A-Z2-9]{6}$/.test(code||'');
   document.title=p.name+' · 产品详情 · PolaWan 社区';
   holder.innerHTML='<div class="returnStrip">'+btn('backFeed','#products',icon('arrow-left',16)+'返回','threadBack')+'</div>'+
    (joining?'<div class="pd-join paper">'+icon('gift',21)+'<span>好友邀请你体验 CallWan<small>邀请码 '+code+'</small></span><button type="button" class="primary" data-pr="join" data-index="0">登录 / 注册</button></div>':'')+
    '<article class="paper pd-card"><div class="pd-hero '+(i?'pd-models':'pd-marketing')+'">'+
     '<div class="pd-copy"><div class="pd-title"><span class="pd-symbol"></span><h1>'+p.name+'</h1></div>'+
      '<h2>'+p.title+'</h2><p>'+intro+'</p><div class="pd-actions">'+actions(i)+'</div></div>'+
     '<div class="pd-sample '+(i?'np-maas':'np-call')+'" aria-hidden="true"></div></div>'+
     '<div class="pd-feedback"><div class="pd-avg"><h3>综合评分</h3><div><strong>'+p.score+'</strong>'+stars(Number(p.score),19)+'</div><small>共 '+p.reviews+' 条评价</small></div>'+
     '<div class="pd-distribution">'+distributionHTML+'</div></div></article>';
   const cover=covers[i].cloneNode(true);
   cover.querySelectorAll('[id]').forEach(el=>{
     const id=el.id;el.id='pd-'+id;
     cover.querySelectorAll('[fill="url(#'+id+')"]').forEach(a=>a.setAttribute('fill','url(#pd-'+id+')'));
   });
   holder.querySelector('.pd-symbol').append(cover.querySelector('.np-mark svg'));
   holder.querySelector('.pd-sample').append(cover.querySelector('.np-field'),cover.querySelector('.np-view'));
 }
 function editorFor(i){
   const data=current(i),p=products[i];
   const rate=(label,k)=>{
     const selected=data?.ratings?.[k]??(k===0?data?.score:0);
     return '<div class="pr-rate '+(k?'pr-subrate':'pr-overall')+'" role="radiogroup" aria-label="'+label+'评分">'+
       (k?'<span>'+label+'</span>':'')+
       impressions.map((desc,n)=>'<label class="'+(n<selected?'is-lit':'')+'">'+
         '<input type="radio" name="rating'+k+'" value="'+(n+1)+'" aria-label="'+label+' '+(n+1)+' 星，'+desc+'" '+(!k?'required ':'')+(n+1===selected?'checked':'')+'>'+
         '<span>'+icon('star',k?21:26)+'</span>'+(k?'':'<em>'+desc+'</em>')+'</label>').join('')+'</div>'
   };
   const hint=data||hub.reviewed(labels[i])?'':'<span>'+icon('gift',15)+'首次点评 +20 积分</span>';
   const text=[data?.text,data?.strength&&'优点：'+data.strength,data?.gap&&'不足：'+data.gap].filter(Boolean).join('\n');
   const limit=Math.max(1000,text.length);
   modal(data?'修改点评':'写点评',
    '<form id="pw-review" data-index="'+i+'" novalidate><div class="pr-target">'+productLogo(p)+'<div><b>'+p.name+'</b><small>'+p.title+'</small></div>'+hint+'</div>'+
    rate('总体',0)+
    '<div class="pr-break"><span>分项评分</span><small>选填</small><button type="button" class="pr-reset">清空</button></div>'+
    '<div class="pr-dimensions">'+dims.slice(1).map((label,k)=>rate(label,k+1)).join('')+'</div>'+
    '<div class="pr-body"><textarea required rows="3" aria-label="使用体验" name="experience" maxlength="'+limit+'" placeholder="'+prompts[i]+'">'+txt(text)+'</textarea><small></small></div>'+
    '<div class="pr-foot"><span class="pw-field-error" role="alert"></span><button type="button" data-act="close" class="hub-secondary">取消</button><button class="primary" type="submit">'+(data?'保存修改':'发布点评')+'</button></div></form>');
   dialog.scrollTop=0;
   const form=$('#pw-review'),body=form.elements.experience;
   const updateCount=()=>{form.querySelector('.pr-body small').textContent=body.value.length+' / '+limit};
   const resetButton=form.querySelector('.pr-reset');
   const syncReset=()=>{resetButton.hidden=!form.querySelector('.pr-subrate input:checked')};
   const clearError=()=>{form.querySelector('[role=alert]').textContent='';body.removeAttribute('aria-invalid')};
   updateCount();syncReset();
   body.oninput=()=>{updateCount();clearError()};
   form.querySelectorAll('.pr-rate').forEach(row=>{
     const labels=Array.from(row.querySelectorAll('label'));
     const paint=n=>labels.forEach((el,k)=>{
       el.classList.toggle('is-lit',k<n);
       el.classList.toggle('is-choice',k+1===n);
     });
     const restore=()=>paint(Number(row.querySelector('input:checked')?.value||0));
     restore();
     labels.forEach((el,k)=>{el.onpointerenter=e=>{if(e.pointerType==='mouse')paint(k+1)}});
     row.onpointerleave=restore;
     row.onchange=()=>{restore();syncReset();clearError()};
   });
   resetButton.onclick=()=>{
     form.querySelectorAll('.pr-subrate input:checked').forEach(input=>{
       input.checked=false;input.dispatchEvent(new Event('change',{bubbles:true}))
     });
     form.querySelector('.pr-subrate input').focus({preventScroll:true});
   }
 }
 function remove(i){
    modal('删除点评','<section class="pr-delete"><p>确定删除对 '+products[i].name+' 的点评吗？删除后，产品评分和评价数会同步更新。</p>'+
      '<div class="m-actions"><button type="button" data-act="close" class="hub-secondary">取消</button><button type="button" data-pr="confirm" data-index="'+i+'" class="primary">确认删除</button></div></section>')
 }
 function save(i,entry){
   const prev=current(i),key=labels[i];
   if(entry)mine[key]=entry;
   else delete mine[key];
   const reward=entry&&!prev&&!hub.reviewed(key);
   if(!(reward?hub.rewardReview(key,products[i].name):persist())){
     if(prev)mine[key]=prev;else delete mine[key];
     return
   }
   dialog.close();
   sync();renderRanking();
   if(entry&&mode===1&&detail===-1&&scoped!==-2){
     finder.close();query.value=needle='';finder.sync();scoped=-1;
     if(location.hash.startsWith('#products/'))history.replaceState(history.state,'','#products')
   }
   if(mode===1&&detail>=0){needle=query.value='';finder.sync();renderDetail(detail)}
   comments();
   const container=$('.pr-mine');if(container)container.innerHTML=myReviews();
   document.dispatchEvent(new Event('pw:reviews'));
   notice(!entry?'点评已删除':prev?'点评已更新':reward?'点评已发布，获得 20 积分':'点评已发布')
 }
 dialog.addEventListener('submit',e=>{
   const f=e.target;if(f.id!=='pw-review')return;
   e.preventDefault();
   const i=Number(f.dataset.index),values=new FormData(f),text=values.get('experience').trim();
   const error=f.querySelector('[role=alert]');
   if(!values.has('rating0')){
     error.textContent='请选择总体星级';f.elements.rating0[0].focus();return
   }
   if(!text){
     error.textContent='请填写使用体验';
     f.elements.experience.setAttribute('aria-invalid','true');f.elements.experience.focus();return
   }
   const ratings=dims.map((_,k)=>Number(values.get('rating'+k)));
   if(!ratings[0]||!ratings.every(s=>Number.isInteger(s)&&s>=0&&s<=5))return;
   save(i,{scale:5,score:ratings[0],ratings,text,date:Date.now()})
 });
 root.addEventListener('click',e=>{
   const b=e.target.closest('[data-pr]');if(!b)return;
   const i=Number(b.dataset.index);
   if(!products[i])return;
   if(b.dataset.pr==='invite'){if(canInvite(i))invite();return}
   if(b.dataset.pr==='join'){window.PWA.auth();return}
   window.PWA.auth(()=>{
     if(b.dataset.pr==='write')editorFor(i);
     else if(b.dataset.pr==='remove'&&current(i))remove(i);
     else if(b.dataset.pr==='confirm'&&current(i))save(i,null)
   })
 });
 function allRows(){
   const own=signedIn()?Object.entries(mine).filter(([key])=>labels.includes(key)).sort((a,b)=>b[1].date-a[1].date).map(([key,v])=>[7,labels.indexOf(key),v.score,Date.now()-v.date<60000?'刚刚':new Date(v.date).toLocaleDateString('zh-CN'),v.text,v]):[];
   return [...own,...seed]
 }
 function review([u,i,s,t,body,data]){
   const lines=[['优点',data?.strength],['不足',data?.gap]].filter(x=>x[1]).map(([key,val])=>'<p class="pr-extra"><b>'+key+'</b>'+txt(val)+'</p>').join('');
   const manage=u===7?'<div class="pr-manage"><button type="button" data-pr="write" data-index="'+i+'">'+icon('pen-line',15)+'修改点评</button><button type="button" data-pr="remove" data-index="'+i+'">删除</button></div>':'';
   return '<article class="paper pr-comment"><div class="row">'+btn('person',u,avatar(u)+'<span>'+author(u)+'<small>'+txt(t)+'</small></span>','personName')+
    '<div class="pr-value">'+(detail===i&&mode===1?'':'<a href="#'+products[i].link+'">'+products[i].name+'</a>')+stars(s)+'</div></div><p>'+txt(body)+'</p>'+lines+manage+'</article>'
 }
 function noReviews(own){return profileEmpty('reviews',own)}
 function byUser(i){
   const userIndex=Number(i);
   return allRows().filter(([u])=>u===userIndex).map(review).join('')||noReviews(owner(userIndex))
 }
 function myReviews(){return byUser(7)}
 function matchingReviews(value){
   const match=matcher(value);
   return allRows().filter(([u,i,s,t,body,v])=>(scoped===-1||scoped===i||scoped===-2&&u===7)&&match(products[i].name,products[i].title,products[i].desc,users[u][0],body,v?.strength,v?.gap))
 }
 function suggest(word){
   return matchingReviews(word).map(([u,i,s,t,body])=>[products[i].name+' · '+body,'点评',body.slice(0,36)]);
 }
 function comments(){
   const filters=[['全部',-1],...products.map((p,i)=>[p.name,i]),['我的点评',-2]];
   $('#pr-filters').hidden=detail>=0;
   $('#pr-filters').innerHTML=filters.map(([t,k])=>'<button data-rank="filter" data-product="'+k+'" class="chip" aria-pressed="'+(scoped===k)+'">'+t+'</button>').join('');
   const rows=matchingReviews(needle);
   $('#pr-comments').innerHTML=rows.map(review).join('')||(needle?
    stateBlock('search',{title:'没有符合条件的点评',description:'试试其他关键词，或清空搜索查看全部点评。',action:btn('resetSearch','','清空搜索')}):
    scoped===-2?noReviews(true):stateBlock('posts',{title:'暂无用户点评',description:'用过这款产品？写下你的使用感受。'}));
 }
 area.addEventListener('click',e=>{
   const k=e.target.closest('[data-rank=filter]');if(!k)return;
   const index=Number(k.dataset.product);
   const show=()=>{
     scoped=index;
     const target=scoped===-2?myReviewsPage.route:scoped===-1?'#products':'#products/comments/'+labels[scoped];
     history.replaceState(history.state,'',target);comments()
   };
   if(index===-2)window.PWA.auth(show);else show()
 });
 function open(anchor,slug){
   detail=anchor==='detail'?labels.indexOf(slug):-1;
   board.hidden=detail>=0;
   $('#pr-detail').hidden=detail===-1;
   $('#pr-detail').replaceChildren();
   $('#pr-heading h2').textContent=detail>=0?'用户点评':'最新点评';
   if(detail>=0){
     needle='';scoped=detail;renderDetail(detail);comments();return
   }
   needle='';scoped=anchor==='comments'?labels.indexOf(slug):anchor==='reviews'?-2:-1;
   if(scoped===-2&&!signedIn()){
     scoped=-1;comments();
     window.PWA.auth(()=>{scoped=-2;comments();go('#pr-heading')});
     return
   }
   renderRanking();comments();
   if(anchor==='comments'||anchor==='reviews')go('#pr-heading');
   else if(anchor)history.replaceState(history.state,'','#products')
 }
 sync();renderRanking();
 window.addEventListener('pw:authchange',()=>{
   if(!signedIn()&&dialog.querySelector('#pw-review,.cw-invite,.pr-delete')){
     dialog.close();$('#details').replaceChildren();
   }
   if(active&&mode===1){
     if(detail>=0)renderDetail(detail);else renderRanking();
     comments();
   }
 });
 return {open,invite,myReviews,byUser,suggest,search(value){needle=value.toLowerCase();comments();if(needle)go('#pr-heading');else go('#productRanking')}};
})();

// 需求、积分与兑换
const hub=(() => {
const market=$('#market'), mall=$('#mall');
const cats=['企业连接器','数字员工','AI 生成','数据分析','定制开发','AI 培训服务'];
const statuses=['招募中','已关闭','审核中','未通过'];
const symbols={
 screen:'<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v3m-5 0h10"/>',
 pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 hybrid:'<path d="M12 5H3v12h11M2 20h15m4-13q0 3-4 7-4-4-4-7a4 4 0 0 1 8 0ZM17 7h.01"/>',
 clip:'<path d="m21 11-9 9a6 6 0 0 1-8-9l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l9-9"/>',
 file:'<path d="M14 2H5v20h14V7zM14 2v6h5M9 13h6M9 17h4"/>',
 download:'<path d="M12 3v13M7 11l5 5 5-5M4 17v4h16v-4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h3m3 0h2"/>',
 wallet:'<path d="M19 8V5a1 1 0 0 0-1.3-1L5 6a3 3 0 0 0-2 3v9a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H4"/><path d="M21 12h-5a2 2 0 0 0 0 4h5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>',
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
const select=(id,long,items)=>'<label class="hub-select"><select id="'+id+'" aria-label="'+long+'">'+items.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>'+ic('chevron-down',16)+'</label>';
const db=state.hubV1??={stamp:Date.now(),requests:[],bids:{},ledger:[],stock:999,skipExample:newAccount};
function storeChange(fn){
 const old=JSON.stringify(db),pts=state.points;
 fn();
 if(!persist()){Object.assign(db,JSON.parse(old));state.points=pts;return false}
 if(pts!==state.points)changedPoints();
 return true
}
function award(key,title,delta,detail=''){
 if(db.ledger.some(t=>t.key===key))return;
 db.ledger.unshift({key,title,detail,delta,time:Date.now()});
 state.points+=delta
}
function posted(p){storeChange(()=>award('post-'+p.id,'发布帖子',10,p.title||p.body.slice(0,28)))}
const seed=[
 ["d1", "好生意销售数据每日同步到飞书多维表", 0, 3000, 8000, 8, "某连锁餐饮", "每天凌晨同步 12 家门店的销售和库存数据，遇到重复订单或同步失败时自动提醒。", ["对接好生意开放接口", "提供 1 个月运维"], 10, 2],
 ["d2", "园区访客智能前台，识别预约并自动通知", 1, 10000, 20000, 24, "科创园 A 区", "访客扫码后匹配预约，企业微信通知被访人。前台可以查看并导出当天的到访记录。", ["支持企业微信", "私有化部署"], 28, 1],
 ["n3", "门店节日海报批量生成工作流", 2, 1000, 3000, 14, "我", "为 30 家门店批量生成多尺寸节日海报，采用统一的品牌视觉，自动替换店名和地址。", ["使用 CallWan 生成图片"], 4, 2],
 ["n4", "采购合同风险初审接入 OA", 3, 20000, 40000, -16, "某制造企业", "在采购审批流程中检查合同条款，标记缺失信息，附上风险摘要和原文页码。", ["对接泛微 OA"], 240, 1],
 ["n5", "企业 AI 能力培训讲师招募", 5, 18000, 25000, 25, "企业培训中心", "面向企业管理层，在北京线下讲解 AI 在企业经营、部门协作中的实际应用。", ["北京线下授课"], 72, 1],
 ["n6", "智慧校园数据整合与学生成长画像", 4, 20000, 80000, -42, "教育科技集团", "整合校内教学、考勤和活动数据，按学期整理学生成长记录，供老师和家长查看。", [], 1440, 0],
 ["n7", "企业绩效核验系统本地化部署", 4, 0, 0, 9, "人力资源中心", "对接考勤和绩效数据，核验每月指标的计算结果，保留复核记录。", ["本地部署"], 56, 1],
 ["n8", "集团风控体系与信息化建设方案", 3, 3000, 10000, -58, "集团风控部", "梳理集团风险管理流程，交付汇报材料、指标看板样稿与系统架构方案。", [], 1848, 0],
 ["n9", "集团人力资源管理系统开发", 4, 80000, 180000, -66, "人力资源中心", "统一分公司的入职流程和人员档案，接入已有的人事与薪资系统。", [], 2112, 1],
 ["n10", "职业教育全栈课程开发与教学培训", 5, 9000, 9000, -80, "职业教育中心", "为职业院校开发全栈技术课程，提供教学课件、实训项目和教师培训。", [], 2544, 1],
 ["n11", "打通工坊预约日历与材料领用单", 0, 0, 0, 19, "手作工坊", "根据已确认的课程和报名人数生成备料清单，遇到改期或取消时标出需要调整的物料，交给老师复核。", ["保留手动调整记录"], 96, 0],
 ["n12", "把产品安装说明整理成分步图卡", 2, 0, 0, 23, "家居设计工作室", "现有安装手册和零件照片，希望按装配顺序做成手机上能逐步翻看的图卡。外观相近的螺丝需要单独标注。", ["交付可编辑文件"], 132, 0],
 ["n13", "门店常见咨询的分类与交接培训", 5, 0, 0, 20, "零售培训组", "用已去除个人信息的咨询文本，带店员练习区分选款、到货和售后问题。希望每组都能现场完成一份交接记录。", ["提供课后练习"], 168, 0],
 ["n14", "按借阅记录整理图书馆的补书建议", 3, 0, 0, 16, "社区图书馆", "从按书名汇总的借阅、预约和在架记录里找出读者经常排队的书。希望区分同名书的不同版本，并能回看每本书的推荐依据。", ["支持导出书单"], 192, 0],
 ["n15", "展览讲解助手需要按展区回答问题", 1, 0, 0, 28, "策展工作室", "观众从展品旁的二维码进入后，先看到当前展区的介绍。提问涉及其他展区时，希望回答里能带上位置和展签原文。", ["展览更换后可以更新资料"], 264, 0]
].map(([id,title,cat,min,max,days,owner,description,requirements,hours,publicCount])=>({
 id,title,cat,min,max,deadline:inDays(days,db.stamp),owner,description,requirements,status:days>0?0:3,created:db.stamp-hours*3600000,publicCount,
 bids:id==='n3'?[
   {name:'阿青设计',price:2200,duration:5,note:'用 CallWan 建立门店海报模板。先定稿两种版式，再批量替换文案、门店名和地址。',files:[{name:'门店海报交付计划.txt',content:'第 1 天　确认门店清单及品牌素材。\n第 2 至 3 天　完成双尺寸模板和校对。\n第 4 至 5 天　批量生成并交付 30 家门店海报。'}]},
   {name:'林一',price:1500,duration:7,note:'支持表格导入门店信息，交付可重复使用的生成脚本和使用说明。'}]:[]
}));
if(newAccount)seed.find(n=>n.id==='n3').owner='极光';
// 论坛中带「需求发布」标记的示例与广场共用详情，未填写的预算和截止日期保持未设置。
const requestCategories={'流程自动化':4,'模型接入':4,'AI 获客':3,'海报设计':2};
for(const p of timeline.filter(p=>p.kind==='需求发布')){
 seed.push({id:p.id,title:p.title,description:p.body,owner:users[p.user][0],created:db.stamp-age(p)*3600000,
    cat:requestCategories[p.topic]??4,requirements:[],min:0,max:0,deadline:'',status:0,bids:[]});
}
const poster=seed.find(n=>n.id==='n3');
const firstOffers=poster.bids;
delete poster.publicCount;
poster.bids=[];
const demoIds=['n3','pn-service','pn-film'];
seed.push(...[
 ['pn-service','AI 智能客服系统开发',1,6000,12000,'将帮助文档接入网站客服，优先回答售前咨询，不能确认的问题转给人工。',['支持转人工','保留回答出处']],
 ['pn-film','企业品牌宣传视频制作',2,3000,8000,'制作一支 60 秒的品牌短片，展示企业的产品能力和客户场景，适配官网首屏及线下展会。',['16:9 横版','提供字幕文件']],
].map(([id,title,cat,min,max,description,requirements],i)=>({id,title,cat,min,max,description,requirements,
    deadline:inDays(12+i,db.stamp),owner:newAccount?'极光':'我',status:0,created:db.stamp-(5+i)*3600000,bids:[]})));
// 审核样例仅供常用演示账号在「我发布的」中查看。
if(!newAccount)seed.push(
 {id:'rq-pending',owner:'我',review:'pending',ticket:'review-sample',title:'门店客流与销售周报自动生成',description:'每周一汇总 6 家门店的销售、客流与库存，生成带图表的周报并发送到企业微信。',cat:3,delivery:'线上远程',min:3000,max:6000,created:db.stamp-1200000,deadline:inDays(24,db.stamp),status:0,bids:[]},
 {id:'rq-rejected',owner:'我',review:'rejected',reason:'请补充需要处理的图片数量、输出尺寸和文件格式，方便开发者准确报价。',title:'新品上架主图批量制作',description:'希望根据上传的商品白底图，为多个电商平台生成符合上架标准的主图。',cat:2,delivery:'线上远程',min:0,max:0,created:db.stamp-3600000,deadline:inDays(21,db.stamp),status:0,bids:[]}
);
const extraOffers=[
 {name:'一页视觉',price:2600,duration:4,note:'先交付一套横竖版样张，核对字号与留白后，为 30 家门店批量输出海报。'},
 {name:'知行智能',price:9600,duration:14,note:'整理常见问题和产品手册，提供带出处的回答，低置信度问题转交给客服。'},
 {name:'陈工',price:7800,duration:12,note:'先在帮助中心试运行，记录未命中的问题，再接入现有客服工单。'},
 {name:'南风影像',price:5800,duration:10,note:'按客户场景、产品演示、品牌片尾三个段落拍摄，同时交付有声版和首屏静音版。'}
];
function firstBatch(){
 const requests=demoIds.map(id=>seed.find(n=>n.id===id));
 const offers=[[...firstOffers,extraOffers[0]],extraOffers.slice(1,3),extraOffers.slice(3)];
 return offers.flatMap((group,i)=>group.map((b,k)=>({need:requests[i].id,title:requests[i].title,
   bid:{...b,id:'offer-'+i+'-'+k}})))
}
const logged=()=>window.PWA.logged();
function seedReplies(){
 if(!newAccount&&logged()){
   window.PWA.receive(firstBatch().filter(r=>!db.removedNeeds?.includes(r.need)),true);
 }
}
window.addEventListener('pw:authchange',()=>{
 if(logged()){seedReplies();return}
 // 离开账号时同时清除后台挂载的私密应答、留言草稿和表单。
 market.replaceChildren();staged=[];active='';
 if(dialog.querySelector('#m-bid,#m-form,.rq-photo,.m-confirm')){
   if(dialog.open)dialog.close();
   $('#details').replaceChildren();
 }
});
seedReplies();
const own=n=>logged()&&n.owner==='我';
// 旧记录默认已通过。只有初审退回的需求可修改，已发布的需求走人工处理。
const published=n=>!n.review;
const isOpen=n=>published(n)&&n.status===0&&(!n.deadline||n.deadline>=day());
const editable=n=>own(n)&&n.review==='rejected';
const canRequestChange=n=>own(n)&&isOpen(n);
const removable=n=>own(n)&&isOpen(n)&&bidCount(n)===0;
const statusOf=n=>n.review==='pending'?2:n.review==='rejected'?3:Number(!isOpen(n));
const budget=n=>!n.min?'面议':money(n.min)+(n.min===n.max?'':' – '+units(n.max));
const ownerLabel=n=>n.owner!=='我'?n.owner:own(n)?'我':'社区用户';
const allNeeds=()=>[...db.requests,...seed.filter(n=>!db.requests.some(m=>m.id===n.id))]
 .filter(n=>!db.removedNeeds?.includes(n.id)&&(published(n)||own(n)))
 .map(normalizeNeed).map(n=>{
   if(n.owner!=='我')return n;
   if(!logged()){
     const {bids,...publicNeed}=n;
     return {...publicNeed,publicCount:n.publicCount??bids.length,bids:[]};
   }
   const answers=window.PWA.answerEvents().filter(m=>m.need===n.id).map(m=>m.bid);
   if(demoIds.includes(n.id)){
     const bids=answers.length?answers:firstBatch().filter(r=>r.need===n.id).map(r=>r.bid);
     return {...n,publicCount:bids.length,bids}
   }
   const additional=answers.filter(a=>!n.bids.some(b=>b.id===a.id));
   if(!additional.length)return n;
   const bids=[...additional,...n.bids];
   return {...n,publicCount:bids.length,bids}
 });
const myBid=n=>db.bids[n.id]||(state.proposals?.[n.id]?{name:'我',note:state.proposals[n.id]}:n.id==='d2'&&!db.skipExample?{name:'我',price:15600,duration:18,note:'按园区现有预约数据做匹配，先在一栋楼试运行，保留异常访客人工登记入口。'}:null);
const bidCount=n=>(n.publicCount??n.bids.length)+Number(!!myBid(n));
const visibleBids=n=>own(n)?n.bids:logged()&&myBid(n)?[myBid(n)]:[];
const answered=n=>logged()&&!!myBid(n);
const needHash=id=>'#requests/detail/'+encodeURIComponent(id);
const deliveryModes=['线上远程','线下到场','线上线下结合','都可以'];
const modeIcon=['screen','pin','hybrid','globe'];
const deliveryById={d1:0,d2:2,n3:0,n4:2,n5:1,n6:2,n7:1,n8:3,n9:0,n10:2,n11:0,n12:0,n13:1,n14:0,n15:2,'pn-service':0,'pn-film':2};
function normalizeNeed(n){
 return {delivery:deliveryModes[deliveryById[n.id]??3],refs:n.id==='n3'?[{name:'海报生成界面示例',src:'./assets/callwan-poster-studio.png'}]:[],...n};
}
db.savedRequests??=[];
db.threads??={};
const saved=n=>logged()&&db.savedRequests.includes(n.id);
const bookmark=n=>cta('bookmark',ic('bookmark',18)+'<span>'+(saved(n)?'已收藏':'收藏')+'</span>','rq-save','aria-pressed="'+saved(n)+'" aria-label="'+(saved(n)?'取消收藏':'收藏需求')+'"');
function toggleSave(n){
 if(!published(n))return;
 if(!logged())return window.PWA.auth(()=>{
   const current=allNeeds().find(item=>item.id===n.id);
   if(!current||mode!==3)return;
   if($('.pn-detail-page'))renderDetail(current);
   if(!saved(current))toggleSave(current);else if($('#m-list'))listNeeds(limit);
 });
 const before=saved(n);
 if(!storeChange(()=>{db.savedRequests=before?db.savedRequests.filter(id=>id!==n.id):[n.id,...db.savedRequests]}))return;
 if($('#m-list'))listNeeds(limit);
 else if(n.id===active&&$('.pn-brief .rq-save'))$('.pn-brief .rq-save').outerHTML=bookmark(n);
 notice(before?'已取消收藏':'已加入「我的收藏」')
}
const tabHashes=['#requests','#requests/mine','#requests/answered','#requests/saved'];
let tab=0,needle='',active='';
function stats(){
 const list=allNeeds().filter(published);
 return '<div class="rq-hero"><div><h1>需求广场</h1><p><b>'+list.filter(isOpen).length+'</b> 条需求招募中<i></i>累计 <b>'+list.reduce((v,n)=>v+bidCount(n),0)+'</b> 人次应答</p></div>'+
 cta('new',ic('plus',18)+'发布需求','primary','id="m-open"')+'</div>'
}
function status(n){
 const value=statusOf(n);
 return '<span class="hub-status stage'+[0,3,1,2][value]+'">'+statuses[value]+'</span>'
}
function reviewNote(n,compact=false){
 if(!own(n)||!n.review)return '';
 const failed=n.review==='rejected';
 if(compact&&!failed)return '';
 const reason=failed?txt(n.reason||'请检查需求说明，修改后重新提交。'):'通过后会公开展示，届时开发者可以应答。';
 return '<div class="rq-audit'+(failed?' returned':'')+(compact?' brief':'')+'" role="status">'+ic(failed?'info':'history',18)+
   '<div><b>'+(failed?'退回原因':'审核中')+'</b><span>'+reason+'</span></div></div>'
}
function syncStatuses(){
 const menu=$('#m-status'),pos=menu.selectedIndex;
 const items=tab===1?statuses:statuses.slice(0,2);
 if(menu.options.length===items.length+1)return;
 menu.replaceChildren(...['全部状态',...items].map((label,i)=>new Option(label,String(i))));
 menu.selectedIndex=pos>0&&pos<=items.length?pos:0;
}
function matchingNeeds(word){
 const match=matcher(word);
 const a=$('#m-type')?.selectedIndex||0,b=$('#m-status')?.selectedIndex||0,k=$('#m-sort')?.selectedIndex||0,d=$('#m-delivery')?.selectedIndex||0;
 const scope=[published,own,answered,saved][tab];
 const found=allNeeds().filter(n=>scope(n)&&(!a||n.cat===a-1)&&(!b||statusOf(n)===b-1)&&(!d||n.delivery===deliveryModes[d-1])&&match(n.title,n.description,ownerLabel(n),cats[n.cat],n.delivery));
 found.sort((x,y)=>[y.created-x.created,y.max-x.max,statusOf(x)-statusOf(y)||(x.deadline||'9999').localeCompare(y.deadline||'9999'),bidCount(y)-bidCount(x)][k]);
 return found;
}
const deliveryIcon=n=>ic(modeIcon[deliveryModes.indexOf(n.delivery)]||'globe',16);
function portrait(name){
 if(name==='我'&&signed())return avatar(7);
 const i=users.findIndex((u,index)=>index!==7&&u[0]===name);
 return i>=0?avatar(i):'';
}
function requestCard(n){
 const name=ownerLabel(n),privateItem=!published(n);
 const label=privateItem?(n.review==='rejected'?'去修改':'查看进度'):own(n)?'管理需求':answered(n)?'我的应答':'查看详情';
 return '<article class="paper m-item" data-key="'+txt(n.id)+'">'+
  '<div class="m-heading">'+status(n)+'<h3>'+cta('detail',txt(n.title))+'</h3><strong>'+budget(n)+'</strong></div>'+
  '<p>'+txt(n.description)+'</p>'+
  '<div class="rq-conditions"><span>'+deliveryIcon(n)+txt(n.delivery)+'</span><span>'+cats[n.cat]+'</span></div>'+
  (tab===1?reviewNote(n,true):'')+
  '<div class="m-foot"><div class="m-meta"><span class="rq-publisher">'+(portrait(name)||ic('company',16))+txt(own(n)?'我发布的':name)+'</span>'+
  '<span>'+time(n.created)+(privateItem?'提交':own(n)?'':'发布')+'</span>'+
  '<span>'+ic('calendar',15)+(n.deadline?n.deadline.replaceAll('-','.')+' 截止':'未设截止日期')+'</span>'+
  (privateItem?'<span>仅自己可见</span>':'<span>'+ic('messages-square',16)+bidCount(n)+' 人应答</span>')+'</div>'+
  '<div class="m-ops">'+(privateItem?'':bookmark(n))+cta(n.review==='rejected'?'editNeed':'detail',label+ic('chevron-right',15),'rq-link')+'</div></div></article>'
}
function listNeeds(shown=pageSize){
 if(mode!==3||root.hidden||!$('#m-list'))return;
 stopPaging();
 limit=shown;
 syncStatuses();
 const found=matchingNeeds(needle),filtered=!!needle||all('.m-selects select').some(el=>el.id!=='m-sort'&&el.selectedIndex);
 const list=allNeeds(),counts=[list.filter(published).length,list.filter(own).length,list.filter(answered).length,list.filter(saved).length];
 all('#m-tabs button').forEach((el,i)=>{
   el.setAttribute('aria-pressed',i===tab);
   el.querySelector('small').textContent=i&&logged()?counts[i]:''
 });
 $('#rq-total').textContent='共 '+found.length+' 条';
 $('#rq-clear').hidden=!filtered&&!$('#m-sort').selectedIndex;
 const [kind,title,description,action]=filtered?
  ['search','没有符合条件的需求','请调整关键词或筛选条件。',cta('clearFilters','清空筛选')]:
  [
   ['empty','暂无需求','有项目想找人合作？发布需求，让开发者联系你。',cta('new','发布需求')],
   ['posts','还没有发布需求','描述项目目标和交付要求，寻找合适的开发者。',cta('new','发布需求')],
   ['messages','还没有提交应答','找到合适的需求并提交方案后，可在这里跟进。',cta('reset','浏览全部需求')],
   ['saved','还没有收藏需求','收藏感兴趣的需求，方便回来查看和应答。',cta('reset','浏览全部需求')]
  ][tab];
 if(found.length)showRows($('#m-list'),found,requestCard);
 else $('#m-list').innerHTML=stateBlock(kind,{title,description,action});
}
function showMarket(){
 market.innerHTML='<div id="m-overview">'+stats()+'</div><div class="paper m-tools">'+
  '<div id="m-tabs">'+['全部需求','我发布的','我应答的','我的收藏'].map((v,i)=>cta('tab',v+'<small></small>','forumTab','data-i="'+i+'"')).join('')+'</div>'+
  '<div class="m-selects">'+select('m-type','需求类型',['全部类型',...cats])+select('m-status','需求状态',['全部状态',...statuses.slice(0,2)])+select('m-delivery','期望交付方式',['全部交付方式',...deliveryModes])+
  '<div class="rq-filter-result"><span id="rq-total"></span>'+cta('clearFilters','清空筛选','','id="rq-clear" hidden')+'</div>'+
  select('m-sort','排序',['最新发布','预算最高','截止最近','应答最多'])+'</div></div>'+
  '<div id="m-list" aria-live="polite"></div>';
 listNeeds()
}
// 入口共用一个站内详情页。详情 URL 可直接分享，应答定位与返回上下文只随本条历史记录保存。
function rememberMarket(){
 if(root.hidden||mode!==3||!$('#m-list')||!tabHashes.includes(location.hash))return;
 const back={tab,limit,query:query.value,y:scrollY,filters:all('.m-selects select').map(x=>x.selectedIndex)};
 history.replaceState({...history.state,requestsBack:back},'');
}
function openRequest(id,targetId=''){
 if(!id)return;
 const hash=needHash(id);
 const source=term&&!root.hidden?'搜索结果':location.hash===hash?history.state?.pwRequestOrigin:'';
 if(dialog.open)dialog.close();
 window.PWA.suppressCards();
 window.PWRouter.openDetail(hash);
 // 社区视图在共享样式就绪后渲染。
 history.replaceState({...history.state,pwBid:targetId||'',pwRequestOrigin:source},'');
}
function backFromRequest(){
 if(history.state?.pwFrom&&history.length>1)history.back();
 else location.replace('#requests');
}
function enterMarket(anchor,id){
 if(anchor==='view'||anchor==='detail'){
   try{id=decodeURIComponent(id)}catch{}
   const n=allNeeds().find(k=>k.id===id);
   if(n)return renderDetail(n);
   document.title='需求不可用 · PolaWan 社区';
   market.innerHTML=stateBlock('missing',{title:'暂时无法查看这条需求',description:'需求可能已删除，或尚未公开。',action:cta('backRequest','返回'),secondary:history.state?.pwFrom&&history.state.pwFrom!=='#requests'?{label:'去需求广场',href:'#requests'}:null});
   return;
 }
 const back=history.state?.requestsBack;
 const desired=anchor==='mine'?1:anchor==='answered'?2:anchor==='saved'?3:0;
 tab=desired;
 if(tab&&!logged()){
   tab=0;showMarket();
   window.PWA.auth(()=>{if(mode===3){tab=desired;showMarket()}});
   return;
 }
 showMarket();
 if(back&&back.tab===tab){
   query.value=back.query||'';finder.sync();needle=query.value.trim().toLowerCase();
   all('.m-selects select').forEach((el,i)=>el.selectedIndex=back.filters[i]||0);
   listNeeds(back.limit);
   window.scrollTo({top:back.y,behavior:'instant'});
 }
 if(anchor==='new'){history.replaceState(history.state,'','#requests');compose()}
}
function compose(n){
 if(mode!==3){location.hash='requests/new';return}
 if(!window.PWA.verified())return window.PWA.verify(()=>compose(n));
 if(n&&!editable(n))return;
 active=n?.id||'';
 window.PWRequestEditor.open(n,{modal,dialog,ic,txt,cats,deliveryModes,day,inDays,readImage,save:fields=>saveRequest(n,fields)})
}
function updateNeed(n){
 const i=db.requests.findIndex(x=>x.id===n.id);
 if(i>=0)db.requests[i]=n;else db.requests.unshift(n);
}
function readImage(ref){
 return dbFiles('readonly',store=>store.get(ref.key))
}
async function saveRequest(old,fields){
 const id=old?.id||'need'+Date.now(),added=[];
 const refs=fields.refs.map((file,i)=>{
   if(!(file instanceof File))return file;
   const key=id+'-ref-'+Date.now()+'-'+i;
   added.push({key,file});return {key,name:file.name};
 });
 try{
   if(added.length)await dbFiles('readwrite',store=>added.forEach(({key,file})=>store.put(file,key)));
   const current=old&&allNeeds().find(n=>n.id===old.id);
   if(!logged()||!dialog.open||active!==(old?.id||'')||(old&&(!current||!editable(current))))throw Error('需求状态已变更，请刷新后重试。');
   const stamp=Date.now(),ticket=id+'-'+stamp;
   const draft={...fields,refs,review:'pending',reason:'',ticket,submittedAt:stamp};
   const n={...current,...draft,id,owner:'我',created:stamp,bids:[],status:0};
   if(!storeChange(()=>updateNeed(n)))throw Error('浏览器存储空间不足，请减少图片后重试。');
   removeFiles(current?.refs.filter(item=>!refs.some(ref=>ref.key===item.key)));
   refreshMarket();detail(n,'已提交审核，可在「我发布的」查看进度');
   return true;
 }catch(e){removeFiles(added);throw Error(e instanceof DOMException?'参考图保存失败，请检查浏览器存储权限和可用空间。':e.message)}
}
// 静态演示的结果回执。发布人没有审批入口。真正上线时权限、公开范围、积分均需服务端校验。
document.addEventListener('pw:request-reviewed',e=>{
 const {id,ticket,decision,reason}=e.detail||{};
 if(!logged()||!ticket||!['approved','rejected'].includes(decision))return;
 const current=allNeeds().find(n=>n.id===id&&own(n));
 if(!current)return;
 if(current.review!=='pending'||current.ticket!==ticket)return;
 const {review,ticket:serial,reason:oldReason,submittedAt,...fields}=current;
 const approved=decision==='approved';
 const next=approved?{...fields,created:Date.now()}:
   {...fields,review:'rejected',reason:typeof reason==='string'?reason.trim():''};
 if(!storeChange(()=>{
   updateNeed(next);
   if(approved)award(id,'发布需求',10,next.title)
 }))return;
 if(!root.hidden&&mode===3){
   if(location.hash===needHash(id)&&$('.pn-detail-page'))renderDetail(next);
   else refreshMarket();
 }
});
function detail(n,message=''){
 if(dialog.open)dialog.close();
 if(location.hash!==needHash(n.id))openRequest(n.id);
 else{
   history.replaceState({...history.state,pwBid:''},'');
   renderDetail(n);
 }
 if(message)notice(message);
}
// 同一需求下的应答按应答 ID 隔离；只有当前身份可读的线程才进入视图。
function conversations(n,bids){
 const history={};
 for(const b of bids){
   const key=b.id||'self';
   let examples=[];
   if(n.id==='n3'&&key==='offer-0-0')examples=[
    {side:'owner',text:'门店大屏是横版，朋友圈用竖版，可以先看一组样张吗？',at:db.stamp-48*60000},
    {side:'bidder',text:'可以。先用一家门店做两个尺寸，确认后再批量生成。',at:db.stamp-32*60000}];
   if(n.id==='d2'&&key==='self'&&!db.skipExample)examples=[
    {side:'owner',text:'试点楼栋有两个入口，可以共用一份预约名单吗？',at:db.stamp-80*60000}];
   history[key]=[...examples,...(db.threads[n.id+'|'+key]||[])];
 }
 return history;
}
function sendPrivate(id,key,text){
 const n=allNeeds().find(v=>v.id===id);
 text=text.trim();
 if(!logged()||!n||active!==id||!isOpen(n)||!text||Array.from(text).length>500||!visibleBids(n).some(b=>(b.id||'self')===key))return false;
 return storeChange(()=>{(db.threads[id+'|'+key]??=[]).push({side:own(n)?'owner':'bidder',text,at:Date.now()})})
}
function referenceStrip(n){
 if(!n.refs.length)return '';
 return '<div class="rq-refs"><h3>参考图片</h3><div>'+n.refs.map((f,i)=>cta('previewRef','<img alt="'+txt(f.name)+'">','','aria-label="放大参考图 '+(i+1)+'" data-i="'+i+'" disabled')).join('')+'</div></div>';
}
function showRefs(n){
 all('.rq-refs img').forEach(async function load(img,i){
   const ref=n.refs[i],button=img.parentNode;
   const failed=()=>thumbnailError(img,()=>{button.disabled=true;load(img,i)});
   try{
     if(ref.src){img.onload=()=>button.disabled=false;img.onerror=failed;img.src=ref.src;return}
     const blob=await readImage(ref);
     if(!img.isConnected||!blob)return failed();
     const reader=new FileReader();
     reader.onerror=failed;
     reader.onload=()=>{
       img.onload=()=>button.disabled=false;
       img.onerror=failed;img.src=reader.result;
     };
     reader.readAsDataURL(blob);
   }catch{failed()}
 });
}
// 直接定位到官网现有联系入口。链接不携带需求内容或用户信息。
const teamContact='https://www.polawan.com/#partners:~:text=%E8%81%94%E7%B3%BB%E5%B9%B3%E5%8F%B0%E5%9B%A2%E9%98%9F';
function renderDetail(n){
 const {pwFrom:from='',pwBid:targetId='',pwRequestOrigin:origin=''}=history.state||{};
 const labels={'#messages':'消息中心','#forum':'交流论坛','#community':'社区','#requests':'需求广场',
  '#requests/mine':'我发布的需求','#requests/answered':'我应答的需求','#requests/saved':'我的收藏','#workbench':'工作台',
  '#account':'个人中心','#shop':'积分商城','#products':'产品排行','#top':'首页','#ecosystem':'开发者生态'};
 const backLabel=origin||labels[from]||labels[from.split('/')[0]]||(from?'上一页':'需求广场');
 active=n.id;
 document.title=n.title+' · 需求详情 · PolaWan';
 const bids=visibleBids(n),can=isOpen(n),mine=own(n),has=answered(n);
 const commands=mine?
   (editable(n)?cta('editNeed',ic('pen-line',17)+'修改后重新提交','primary'):'')+
   (canRequestChange(n)?'<a href="'+teamContact+'" class="primary rq-support" aria-describedby="rq-guidance" rel="noreferrer">'+ic('messages-square',17)+'联系客服</a>'+
     '<small id="rq-guidance">修改需求请在官网选择「联系平台团队」。</small>'+cta('closeNeed','关闭需求','hub-secondary'):'')+
   (removable(n)?cta('removeNeed','删除需求','m-quiet'):''):
   can?cta('offer',ic('send',17)+(has?'修改应答':'我来应答'),'primary')+(has?cta('withdraw','撤回应答','m-quiet'):''):'';
 const live=published(n);
 const nav=live?bookmark(n):'';
 const sign=!live?'仅自己可见':mine?'我发布的':has?'已应答':'';
 const stamp=live?n.created:(n.submittedAt||n.created);
 const count=live?'<div>'+ic('messages-square',17)+'已有应答<b>'+bidCount(n)+' 人</b></div>':'';
 market.innerHTML='<div class="pn-detail-page">'+
  '<section class="paper pn-brief">'+
  '<nav class="pn-back" aria-label="详情导航">'+cta('backRequest',ic('arrow-left',17)+'返回'+txt(backLabel))+'<span>/</span>需求详情'+nav+'</nav>'+
  '<div class="m-tags">'+status(n)+'<span>'+cats[n.cat]+'</span>'+(sign?'<span>'+sign+'</span>':'')+'</div>'+
  '<h1 tabindex="-1">'+txt(n.title)+'</h1>'+
  '<div class="pn-byline">'+(portrait(ownerLabel(n))||ic('company',16))+txt(ownerLabel(n))+'<i></i>'+day(stamp).replaceAll('-','.')+(live?' 发布':' 提交')+'</div>'+
  reviewNote(n)+
  '<h2>需求说明</h2><p>'+txt(n.description)+'</p>'+
  referenceStrip(n)+'</section>'+
  '<aside class="paper pn-summary" aria-label="需求信息"><div class="pn-price"><span>项目预算</span><strong>'+budget(n)+'</strong></div>'+
  '<div class="pn-facts"><div>'+deliveryIcon(n)+'期望交付方式<b>'+txt(n.delivery)+'</b></div><div>'+ic('calendar',17)+'应答截止<b>'+(n.deadline?n.deadline.replaceAll('-','.'):'未设置')+'</b></div>'+count+'</div>'+
  (commands?'<div class="pn-actions">'+commands+'</div>':'')+'</aside>'+
  (live?window.PWRequestThreads.render(n,bids,{ic,txt,money,portrait,mine,has,can,bidCount:bidCount(n),history:conversations(n,bids),targetId,logged:logged(),open:can}):'')+'</div>';
 if(live)window.PWRequestThreads.mount(market,{send:(key,text)=>sendPrivate(n.id,key,text)});
 showRefs(n);
 const target=market.querySelector('.pn-target-bid');
 market.querySelector('h1').focus({preventScroll:true});
 if(target&&target.getBoundingClientRect().bottom>innerHeight-12)target.scrollIntoView({block:'center',behavior:'instant'});
 if(live)document.dispatchEvent(new CustomEvent('pw:request-detail',{detail:{id:n.id,root:market,targetId}}));
}
function confirmNeed(n,op){
 const withdraw=op==='withdraw',remove=op==='removeNeed';
 if(!logged()||(withdraw?!answered(n):!own(n))||(remove&&!removable(n))||(!remove&&!isOpen(n)))return;
 active=n.id;
 const label=withdraw?'撤回应答':remove?'删除需求':'关闭需求';
 const note=withdraw?'撤回后，这份应答、附件和双方留言将移除，招募期间可重新应答。':remove?'删除后，原链接和附件将无法访问，操作无法撤销。':'关闭后将停止接收应答和留言，原有记录仍可查看。';
 modal('确认'+label+'？','<div class="m-confirm"><h3>'+txt(n.title)+'</h3><p>'+note+'</p><div class="m-actions">'+cta('cancel','取消','hub-secondary')+cta('confirmNeed','确认'+label,'primary','data-job="'+op+'"')+'</div></div>');
}
function commitChange(n,op){
 if(!logged()||!n)return;
 if(op==='withdraw'&&answered(n)&&isOpen(n)){
   const prev=myBid(n);
   if(!storeChange(()=>{delete db.bids[n.id];delete db.threads[n.id+'|self'];if(n.id==='d2')db.skipExample=true;if(state.proposals)delete state.proposals[n.id]}))return;
   removeFiles(prev.files);refreshMarket();detail(n,'应答已撤回');
 }else if(op==='closeNeed'&&own(n)&&isOpen(n)){
   const closed={...n,status:3};
   if(storeChange(()=>updateNeed(closed))){refreshMarket();detail(closed,'需求已关闭')}
 }else if(op==='removeNeed'&&removable(n)){
   if(!storeChange(()=>{db.requests=db.requests.filter(k=>k.id!==n.id);
     db.savedRequests=db.savedRequests.filter(id=>id!==n.id);
     for(const id of Object.keys(db.threads))if(id.startsWith(n.id+'|'))delete db.threads[id];
     (db.removedNeeds??=[]).push(n.id)}))return;
   removeFiles(n.refs);
   dialog.close();
   if(market.querySelector('.pn-detail-page'))backFromRequest();else refreshMarket();
   notice('需求已删除')
 }
}
function refreshMarket(){ if(!$('#m-overview'))return;$('#m-overview').innerHTML=stats();listNeeds(limit) }
// 附件仅保存在当前设备。下载前按当前登录身份重新查找可读应答。
const dbFiles=(mode,run)=>new Promise((resolve,reject)=>{
 const r=indexedDB.open('pw-requests-files',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('files');
 r.onerror=()=>reject(r.error);
 r.onsuccess=()=>{
   const db=r.result,tx=db.transaction('files',mode);
   const req=run(tx.objectStore('files'));
   tx.oncomplete=()=>{db.close();resolve(req?.result)};
   tx.onabort=()=>{db.close();reject(tx.error)};
 }
});
function removeFiles(files=[]){
 const keys=files.map(f=>f.key).filter(Boolean);
 if(keys.length)dbFiles('readwrite',store=>keys.forEach(k=>store.delete(k))).catch(()=>{});
}
async function downloadFile(n,i,j){
 const f=n&&visibleBids(n)[i]?.files?.[j];
 if(!f)return;
 try{
   const blob=f.content?new Blob([f.content],{type:'text/plain;charset=utf-8'}):await dbFiles('readonly',store=>store.get(f.key));
   if(!blob)throw Error();
   if(!logged()||root.hidden||market.hidden||!market.querySelector('.pn-detail-page')||n.id!==active)return;
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }catch{
   if(logged()&&!root.hidden&&!market.hidden&&active===n.id)window.PWState.toast('附件暂时无法读取，请稍后重试','error')
 }
}
let staged=[];
function showFiles(){
 const el=$('#m-files');
 el.innerHTML=staged.map((f,i)=>'<div class="m-file">'+ic('file',16)+'<span>'+txt(f.name)+'</span><small>'+Math.max(1,Math.ceil(f.size/1024)).toLocaleString('zh-CN')+' KB</small>'+cta('detach',ic('x',16),'','data-i="'+i+'" aria-label="移除附件"')+'</div>').join('');
 $('#m-attach').disabled=staged.length>=3
}
function offer(n){
 if(!logged())return window.PWA.auth(()=>{
   const current=allNeeds().find(item=>item.id===n.id);
   if(current&&mode===3){renderDetail(current);if(!own(current)&&!answered(current))offer(current)}
 });
 if(!isOpen(n)||own(n))return;
 active=n.id;
 const mine=myBid(n);
 staged=[...(mine?.files||[])];
 modal(mine?'修改应答':'我来应答','<form id="m-bid" class="hub-form" novalidate><h3>'+txt(n.title)+'</h3><p class="m-muted">你的方案、报价和附件仅你与发布者可见。应答后可与对方单独留言。</p>'+
 '<div class="m-fields"><label class="m-wide">方案说明<textarea required name="note" rows="5" minlength="10" maxlength="1000" placeholder="介绍相关经验、实施思路和交付内容，至少 10 个字"></textarea></label>'+
 '<label>报价（元，选填）<input name="price" type="number" min="1" max="999999999" placeholder="可后续沟通"></label><label>工期（天，选填）<input name="days" type="number" min="1" max="3650" placeholder="预计用时"></label></div>'+
 '<div class="m-upload">'+cta('attach',ic('clip',16)+'添加附件','hub-secondary','id="m-attach"')+'<small>图片、PDF、Office、TXT 或 ZIP，最多 3 个，单个 10 MB</small><input type="file" multiple hidden accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip"></div>'+
 '<div id="m-files"></div><div class="m-warning pw-field-error" role="status"></div><div class="m-actions">'+cta('cancel','取消','hub-secondary')+'<button type="submit" class="primary">'+(mine?'保存应答':'提交应答')+'</button></div></form>');
 const f=$('#m-bid');
 if(mine){
   f.elements.price.value=mine.price||'';f.elements.days.value=mine.duration||'';f.elements.note.value=mine.note;
 }
 f.querySelector('[type=file]').onchange=e=>{
   const warning=f.querySelector('.m-warning');warning.textContent='';
   for(const file of e.target.files){
     if(staged.length>=3){warning.textContent='最多添加 3 个附件';break}
     if(file.size>10485760||!file.size||!/[.](?:jpe?g|png|webp|pdf|docx?|xlsx?|pptx?|txt|zip)$/i.test(file.name)){
       warning.textContent='请选用支持的文件格式，文件不能为空或超过 10 MB。';continue;
     }
     staged.push({name:file.name,size:file.size,key:n.id+'-'+Date.now()+'-'+Math.random(),file});
   }
   e.target.value='';showFiles();
 };
 showFiles();dialog.scrollTop=0;f.elements.note.focus()
}
dialog.addEventListener('close',()=>{if(!dialog.open)staged=[]});
async function bid(n,f){
 if(!logged()||!n||!isOpen(n)||own(n)||f.matches('[aria-busy="true"]'))return;
 const prev=myBid(n),v=Object.fromEntries(new FormData(f)),added=staged.filter(f=>f.file);
 if(Array.from(v.note.trim()).length<10)return invalid(f.elements.note,'方案说明至少 10 个字');
 if(!f.elements.price.validity.valid)return invalid(f.elements.price,'请输入 1 至 999999999 元的整数报价');
 if(!f.elements.days.validity.valid)return invalid(f.elements.days,'工期应为 1 至 3650 天的整数');
 const b={name:'我',price:+v.price,duration:+v.days,note:v.note.trim(),files:staged.map(({key,name,size})=>({key,name,size}))};
 const warning=f.querySelector('.m-warning');
 f.setAttribute('aria-busy','true');
 try{
   if(added.length){
     warning.classList.remove('pw-field-error');warning.textContent='正在保存附件…';
     await dbFiles('readwrite',store=>added.forEach(rec=>store.put(rec.file,rec.key)));
   }
   if(!logged()||!f.isConnected||!dialog.open||active!==n.id){removeFiles(added);return}
   if(!storeChange(()=>{db.bids[n.id]=b}))throw Error();
 }catch{
   removeFiles(added);warning.classList.add('pw-field-error');warning.textContent='保存失败，请检查可用空间后重试。';return;
 }finally{f.removeAttribute('aria-busy')}
 removeFiles(prev?.files?.filter(item=>!b.files.some(x=>x.key===item.key)));
 staged=[];refreshMarket();
 const label=prev?'应答已更新':'应答已提交';
 detail(n,label);
}
let flow='all',moreTasks=false;
const panels={
 ledger:{route:'#shop/ledger',title:'积分明细',render:ledger},
 rules:{route:'#shop/rules',title:'积分规则',render:rules},
 records:{route:'#shop/records',title:'兑换记录',render:mallLog}
};
function panelButton(name,variant='more'){
 const symbol=variant==='more'?'':ic('circle-help',17);
 return cta(name,symbol+panels[name].title+(variant==='more'?ic('chevron-right',16):''),variant,'aria-haspopup="dialog" aria-controls="dialog"')
}
function account(){
 if(!logged())return '<section class="hub-balance shop-account shop-guest" id="shop/points" tabindex="-1" aria-label="我的积分">'+
   '<div class="shop-wallet"><h2 class="hub-account-label">'+ic('coins',24)+'我的积分</h2>'+
   '<p>签到、发帖、写点评，赚积分兑换 AI 服务</p>'+
   '<div class="shop-guest-actions">'+cta('loginShop','登录查看积分','primary','aria-haspopup="dialog"')+panelButton('rules','rules-link')+'</div></div>'+
   '<img src="./assets/community/points-art.svg" alt=""></section>';
 const total=db.ledger.reduce((s,e)=>{s[e.delta>0?0:1]+=Math.abs(e.delta);return s},[0,0]);
 return '<section class="hub-balance shop-account" id="shop/points" tabindex="-1" aria-label="我的积分">'+
 '<div class="shop-wallet"><div class="wallet-head"><h2 class="hub-account-label">'+ic('coins',21)+'我的积分</h2>'+panelButton('rules','rules-link')+'</div>'+
 '<div class="shop-amount"><strong class="pc-balance" aria-label="可用积分 '+state.points+'">'+units(state.points)+'</strong>'+panelButton('ledger')+'</div>'+
 '</div><div class="shop-totals"><span>积分收入<b>'+units(total[0])+'</b></span><span>积分支出<b>'+units(total[1])+'</b></span></div>'+
 '<img src="./assets/community/points-art.svg" alt=""></section>'
}
// 共享商城弹窗，兼容原有直达链接，并保留底页的筛选和滚动位置。
let pointsDialog=null;
// 登录后继续原操作。切换或注册账号会刷新页面，先保留目标，取消时还原浏览位置。
function accessShop(hash,next){
 if(logged())return next();
 const back=location.hash===hash?'#shop':location.hash;
 const restore=()=>{if(location.hash===hash)history.replaceState(history.state,'',back)};
 history.replaceState(history.state,'',hash);
 window.PWA.auth(()=>{
   if(location.hash!==hash)return;
   restore();next()
 });
 document.querySelector('.pa-login[open]')?.addEventListener('close',()=>{
   if(!logged())restore()
 },{once:true})
}
function openPointsDialog(name){
 const hash=panels[name].route;
 if(name!=='rules'&&!logged())return accessShop(hash,()=>openPointsDialog(name));
 const previous=location.hash===hash||location.hash.startsWith('#shop/buy')?'#shop':location.hash;
 pointsDialog={hash,previous,name};
 if(location.hash!==hash)history.replaceState(history.state,'',hash);
 flow='all';
 const panel=panels[name];
 modal(panel.title,'<div class="pc-modal" id="shop-'+name+'">'+panel.render()+'</div>');
 dialog.querySelector('[data-act="close"]')?.focus({preventScroll:true});
 $('#details').scrollTop=0
}
dialog.addEventListener('close',()=>{
 if(dialog.open||!pointsDialog)return;
 const {hash,previous,name}=pointsDialog;
 pointsDialog=null;
 dialog.querySelector('.pc-modal')?.remove();
 if(location.hash!==hash)return;
 history.replaceState(history.state,'',previous);
 mall.querySelector('[data-hub="'+name+'"]')?.focus({preventScroll:true})
});

const checkinReward=20,giftReward=1000;
const taskList=()=>[
 ['calendar','每日签到','每天可领取一次',checkinReward,'sign-'+day(),'签到'],
 ['gift','新人礼包','每位新用户可领取一次',giftReward,'gift','领取礼包'],
 ['messages-square','发布帖子','在交流论坛分享经验或作品',10,'forum','去发帖'],
 ['clipboard-list','发布需求','首次审核通过并公开后获得积分',10,'request','去发布'],
 ['star','产品点评','首次点评每款产品可获 20 积分',20,'review','去点评'],
 ['calendar','报名活动','同一场活动仅奖励一次',30,'event','暂无活动'],
 ['users','邀请注册','邀请好友注册 CallWan，每满 3 人额外获得 100 积分',50,'invite','去邀请']
];
function tasks(){
 const items=matchingTasks(needle).slice(0,moreTasks||needle?undefined:4);
 if(!items.length)return '';
 const expand=needle?'':cta('tasks',(moreTasks?'收起任务':'全部任务')+ic('chevron-down',16),'more shop-toggle','aria-expanded="'+moreTasks+'" aria-controls="task-list"');
 return '<section id="earn-tasks"><div class="row hd"><h2>赚积分</h2>'+expand+'</div><div id="task-list" class="paper task-list">'+items.map(([mark,title,note,v,a,verb])=>{
   const done=logged()&&(a==='review'?goods.every(g=>reviewed(g.slug)):db.ledger.some(e=>e.key===a)),locked=a==='event';
   return '<div class="task-line"><span class="hub-symbol">'+ic(mark,23)+'</span><div class="task-desc"><b>'+title+'</b><small>'+(done?(a==='gift'?'礼包已到账':a==='review'?'两款产品的首次点评奖励均已领取':'今天已签到，明天再来'):note)+'</small></div><span class="task-points">+'+units(v)+' 积分</span>'+(locked?'<span class="pc-later">'+verb+'</span>':cta('task',done?(a==='gift'?'已领取':a==='review'?'已完成':'已签到'):verb,'hub-secondary','data-key="'+a+'" '+(done?'disabled':'')))+'</div>'
 }).join('')+'</div></section>'
}
const stampOf=t=>t?day(t)+' '+new Date(t).toTimeString().slice(0,5):'';
function ledger(){
 let after=state.points;
 const entries=db.ledger.map(t=>{const e={...t,after};after-=t.delta;return e});
 if(after)entries.push({title:'历史余额结转',detail:'不计入积分收入',after,delta:0});
 const rows=entries.filter(e=>flow==='all'||(flow==='in'?e.delta>0:e.delta<0));
 const filters=['全部','收入','支出'].map((text,i)=>{
  const k=['all','in','out'][i];
  return cta('flow',text,'chip','data-key="'+k+'" aria-pressed="'+(flow===k)+'"')
 }).join('');
 const blank=stateBlock('gift',{size:'inline',title:'暂无'+(flow==='in'?'收入':flow==='out'?'支出':'积分')+'记录',
  description:flow==='out'?'兑换商品后，这里会显示扣除的积分。':'签到或发帖后，这里会显示获得的积分。',
  action:flow==='out'?cta('browseGoods','去兑换'):cta('earn','去赚积分')});
 return '<section class="pc-ledger"><div class="row pc-filter"><div class="inline" role="group" aria-label="收支筛选">'+filters+'</div><small role="status">共 '+rows.length+' 条</small></div>'+
 (rows.map(e=>{
  const stamp=stampOf(e.time);
  return '<div class="l-row pc-entry"><span class="hub-symbol">'+ic(e.delta>0?'coins':e.delta<0?'shopping-bag':'history',22)+'</span><div><b>'+txt(e.title)+'</b><small>'+txt([stamp,e.detail].filter(Boolean).join(' · '))+'</small></div><section class="pc-delta"><strong class="'+(e.delta>0?'':'pc-deduct')+'">'+(e.delta?(e.delta>0?'+':'')+units(e.delta):'—')+'</strong><small>余额 '+units(e.after)+'</small></section></div>'
 }).join('')||blank)+'</section>'
}
function rules(){
 const groups=[
 ['coins','如何获得积分','每日签到可得 '+checkinReward+' 积分，新人礼包可领取 1,000 积分，每人限领一次。','每发布一篇帖子可得 10 积分，需求首次审核通过并公开后可得 10 积分。'],
 ['users','点评、活动与邀请','每个产品首次点评可得 20 积分，修改或删除后再点评不重复奖励。报名活动可得 30 积分，同一场活动限一次。','每邀请一位好友注册 CallWan 可得 50 积分，每满 3 人额外获得 100 积分。'],
 ['wallet','积分收支与兑换','收入和支出从启用积分明细时开始统计，历史余额结转不计入收入。','1 积分兑换 1 次 CallWan 营销内容生成服务，10 积分兑换 1 元 MaaSWan 模型调用体验额度。']
 ];
 return '<section class="pc-rules">'+groups.map(([sym,title,a,b])=>'<div class="pc-rule"><span class="hub-symbol">'+ic(sym,22)+'</span><div><h3>'+title+'</h3><p>'+a+'</p><p>'+b+'</p></div></div>').join('')+'</section>'
}
const goods=[
 {label:'营销与获客',title:'CallWan 营销内容生成服务',desc:'输入产品信息，生成营销文案、海报和短视频。',tags:'ai 营销大师',cost:1,unit:'次服务额度',stock:'stock',slug:'callwan',usage:'在 CallWan 生成营销内容时使用'},
 {label:'模型服务',title:'MaaSWan 模型调用体验额度',desc:'用于 DeepSeek、Qwen 等模型的 API 调用。',tags:'大模型 推理 用量',cost:10,unit:'元调用额度',stock:'modelStock',slug:'maaswan',usage:'在 MaaSWan 调用模型时自动抵扣'}
];
db.modelStock??=999;
let chosen=0;
const matchingTasks=word=>taskList().filter(t=>matcher(word)(...t.slice(1,4)));
const matchesGood=(item,word=needle)=>matcher(word)(item.label,item.title,item.desc,item.tags);
const productDetail=item=>'#products/detail/'+item.slug;
function mallProduct(){
 const cards=goods.map((item,i)=>{
   if(needle&&!matchesGood(item))return '';
   const stock=db[item.stock];
   return '<article class="paper mall-product"><div class="mall-cover" data-product="'+i+'"></div><div class="mall-info"><div class="mall-rating"><span>'+item.label+'</span><span>'+ic('star',16)+products[i].score+'</span></div><h3><a href="'+productDetail(item)+'">'+item.title+'</a></h3><p>'+item.desc+'</p><div class="row mall-price"><div><div><strong>'+item.cost+'</strong> 积分 <span>/ 份</span></div><small>每份含 1 '+item.unit+(stock<=100?' · 剩余 '+stock+' 份':'')+'</small></div>'+cta('buy',stock?'立即兑换':'补货中','primary','data-index="'+i+'" id="mall-buy'+(i?'-maas':'')+'" '+(stock?'':'disabled'))+'</div></div></article>'
 }).join('');
 return cards?'<section><div class="row hd"><h2>积分兑换</h2>'+panelButton('records')+'</div><div class="mall-goods">'+cards+'</div></section>':''
}
function mallLog(){
 const logs=db.ledger.filter(l=>l.delta<0&&(!needle||[l.title,l.detail].join('').toLowerCase().includes(needle)||goods.some(item=>item.title===l.title&&matchesGood(item))));
 const rows=logs.map(l=>'<div class="l-row pc-entry"><span class="hub-symbol">'+ic('shopping-bag',22)+'</span><div><b>'+txt(l.title)+'</b><small>'+txt([stampOf(l.time),l.detail].filter(Boolean).join(' · '))+'</small></div><section class="pc-delta"><strong class="pc-deduct">'+units(l.delta)+' 积分</strong></section></div>').join('');
 const legacy=state.gifts.map(i=>'<div class="l-row pc-entry"><span class="hub-symbol">'+ic('image',22)+'</span><div><b>'+(i?'北极星桌面壁纸':'雪季海报素材包')+'</b></div><a download class="more" href="'+(i?'./assets/northstar-poster.jpg':'./assets/community/winter.webp')+'">下载</a></div>').join('');
 if(rows||legacy)return rows+legacy;
 return stateBlock(needle?'search':'gift',{size:'inline',title:needle?'没有匹配的兑换记录':'暂无兑换记录',
  description:needle?'试试其他关键词，或清空搜索查看全部记录。':'兑换商品后，可在这里查看到账情况和消耗的积分。',
  action:needle?cta('clearRecords','清空搜索'):cta('browseGoods','去兑换')})
}
function showMall(){
 const productsView=mallProduct(),taskView=tasks();
 mall.innerHTML=account()+productsView+taskView+(!productsView&&!taskView?stateBlock('search',{title:'没有匹配的商品或任务',description:'请更换关键词，或清空搜索查看全部商品和任务。',action:btn('resetSearch','','清空搜索')}):'');

 mall.querySelectorAll('.mall-cover').forEach(wrap=>{
   const i=Number(wrap.dataset.product),template=covers[i].cloneNode(true);
   template.querySelectorAll('[id]').forEach(n=>{const old=n.id;n.id='mall-'+old;template.querySelectorAll('[fill="url(#'+old+')"]').forEach(el=>el.setAttribute('fill','url(#mall-'+old+')'))});
   template.querySelector('.rating').remove();
   template.setAttribute('href',productDetail(goods[i]));
   template.setAttribute('aria-label','查看 '+products[i].name+' 产品详情');
   wrap.append(template)
 })
}
window.addEventListener('pw:authchange',()=>{
 if(!logged()){
   if(dialog.querySelector('#shop-ledger,#shop-records,.hub-buy,.pw-state[data-pw-state="gift"]')){
     dialog.close();$('#details').replaceChildren()
   }
   mall.replaceChildren()
 }
 if(mode===4&&!root.hidden)showMall()
});
function buy(i=0){
 if(!logged())return accessShop('#shop/buy/'+goods[i].slug,()=>buy(i));
 if(location.hash.startsWith('#shop/buy/'))history.replaceState(history.state,'','#shop');
 chosen=i;
 const item=goods[i];
 if(state.points<item.cost){
   modal('积分不足',stateBlock('gift',{size:'inline',title:item.title,
    description:'当前可用 '+state.points+' 积分，还差 '+(item.cost-state.points)+' 积分即可兑换 1 份。',
    action:cta('earn','去赚积分'),secondary:cta('dismiss','取消')}));
   return
 }
 if(!db[item.stock]){
   modal('商品补货中',stateBlock('gift',{size:'inline',title:item.title,description:'暂时没有库存，请稍后再试。',action:cta('dismiss','知道了')}));
   return
 }
 modal('确认兑换','<section class="hub-buy"><b>'+item.title+'</b><p>每份消耗 '+item.cost+' 积分，含 1 '+item.unit+'。</p><label>兑换份数<input type="number" id="mall-qty" min="1" step="1" required max="'+Math.min(db[item.stock],Math.floor(state.points/item.cost))+'" value="1"></label><p class="mall-credit">将发放至当前账号，'+item.usage+'。</p><p id="mall-quote" role="status"></p><div class="m-actions">'+cta('dismiss','取消','hub-secondary')+cta('redeem','确认兑换','primary','id="mall-confirm"')+'</div></section>');
 $('#mall-qty').oninput=quote;quote()
}
function quote(){
 const item=goods[chosen],n=Number($('#mall-qty').value),cost=n*item.cost;
 const err=!Number.isSafeInteger(n)||n<1?'请输入大于 0 的整数':n>db[item.stock]?'剩余库存不足':cost>state.points?'积分不足，请先赚取积分':'';
 $('#mall-quote').classList.toggle('pw-field-error',!!err);
 $('#mall-qty').setAttribute('aria-invalid',String(!!err));
 $('#mall-quote').textContent=err||'获得 '+n+' '+item.unit+'，消耗 '+cost+' 积分，兑换后剩余 '+(state.points-cost)+' 积分';
 $('#mall-confirm').disabled=!!err;return err?0:n
}
function points(today=day()){
 return {balance:state.points,
   signed:db.ledger.some(e=>e.key==='sign-'+today),reward:checkinReward,
   giftClaimed:db.ledger.some(e=>e.key==='gift'),giftReward}
}
function changedPoints(){
 document.dispatchEvent(new Event('pw:points'))
}
function claim(key,quiet=false){
 const item=taskList().find(t=>t[4]===key);
 if(!item||db.ledger.some(e=>e.key===key))return false;
 if(!storeChange(()=>award(key,item[1],item[3],item[2])))return false;
 if(key==='gift')window.PWA.notify('积分','新人礼包已到账','你已获得 '+units(item[3])+' 积分，可在积分明细中查看。','#shop/ledger','gift');
 if(mode===4)showMall();
 if(!quiet&&!root.hidden)notice(item[1]+'成功，获得 '+item[3]+' 积分');
 return true
}
// 以原积分账本为准，未签时从昨天倒推。按本地自然日计算，跨月和夏令时不受影响。
function checkinInfo(){
 const cursor=new Date(),today=day(cursor);
 const {signed,balance,reward,giftClaimed}=points(today);
 const registeredToday=!!window.PWA.registeredAt&&day(window.PWA.registeredAt)===today;
 const keys=new Set(db.ledger.map(t=>t.key));
 cursor.setHours(12,0,0,0);
 if(!signed)cursor.setDate(cursor.getDate()-1);
 let streak=0;
 while(keys.has('sign-'+day(cursor))){
   streak++;
   cursor.setDate(cursor.getDate()-1);
 }
 return {loggedIn:logged(),account:newAccount?'new':'partner',today,signed,streak,balance,reward,
   registeredToday,giftClaimed,giftReward}
}
function refreshRewards(){
 changedPoints();
 if(mode===4&&!root.hidden&&logged())showMall()
}
// 另一标签页可能已完成签到，同步现有账本，避免重复提示和重复入账。
function syncLedger(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(key))}catch{return}
 const entries=saved?.hubV1?.ledger;
 if(!Array.isArray(entries)||entries.length<=db.ledger.length)return;
 db.ledger=entries;
 state.points=saved.points;
 refreshRewards()
}
window.addEventListener('storage',e=>{if(e.key===key)syncLedger()});
let currentDay=day(),dayTimer;
function watchDay(){
 clearTimeout(dayTimer);
 const today=day();
 if(currentDay!==today){currentDay=today;refreshRewards()}
 const midnight=new Date();
 midnight.setHours(24,0,0,0);
 dayTimer=setTimeout(watchDay,midnight.getTime()-Date.now()+100)
}
watchDay();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)watchDay()});
function sign(quiet=false){
 if(!logged()){window.PWA.auth(()=>sign(quiet));return false}
 syncLedger();
 return claim('sign-'+day(),quiet)
}
window.PWCheckin={read:checkinInfo,claim:()=>logged()&&sign(true),claimGift(){
 if(!logged())return false;
 syncLedger();
 return claim('gift',true)
}};
function reviewed(key){return db.ledger.some(e=>e.key==='review-'+key)}
function rewardReview(key,name){
 if(!storeChange(()=>award('review-'+key,'产品点评',20,'首次点评 '+name)))return false;
 return true
}
function redeem(){
 if(!logged())return;
 const count=quote();if(!count)return;
 const item=goods[chosen],amount=count+' '+item.unit,cost=item.cost*count;
 if(!storeChange(()=>{db[item.stock]-=count;award('redeem-'+Date.now(),item.title,-cost,amount+' · 已到账')}))return;
 showMall();
 window.PWA.notify('积分',products[chosen].name+' 兑换成功',amount+'已到账，消耗 '+cost+' 积分。',panels.records.route);
 modal('兑换成功','<section class="hub-buy"><b>'+products[chosen].name+' '+amount+'已到账</b><p>'+item.usage+'。剩余 '+units(state.points)+' 积分。</p><div class="m-actions">'+cta('dismiss','完成','hub-secondary')+cta('viewRecords','查看兑换记录','primary')+'</div></section>')
}
function open(anchor,product){
 if(dialog.open)dialog.close();
 needle='';active='';
 if(mode===3)enterMarket(anchor,product);
 if(mode===4){
   flow='all';moreTasks=anchor==='tasks';
   showMall();
   if(anchor==='points')mall.querySelector('.shop-account').focus({preventScroll:true});
   if(Object.hasOwn(panels,anchor))openPointsDialog(anchor);
   if(anchor==='buy')buy(product==='maaswan'?1:0);
   if(moreTasks)mall.querySelector('#earn-tasks').scrollIntoView({block:'start'})
 }
}
function suggest(word){
 if(mode===3)return matchingNeeds(word).map(n=>[n.title,'需求',n.title.slice(0,50)]);
 return [...goods.filter(item=>matchesGood(item,word)).map(item=>[item.title,'商品',item.title]),
  ...matchingTasks(word).map(t=>[t[1],'任务',t[1]])]
}
function search(value){
 needle=value.toLowerCase();
 if(mode===3){listNeeds();go(needle?'.m-tools':'#market')}
 if(mode===4){showMall();go('#mall')}
}
function revealList(){
 const tools=$('.m-tools'),top=parseFloat(getComputedStyle(tools).top)||0;
 if($('#m-overview').getBoundingClientRect().bottom<top)window.scrollBy({top:$('#m-list').getBoundingClientRect().top-tools.offsetHeight-top-16,behavior:'instant'});
}
market.addEventListener('change',e=>{if(e.target.closest('.m-selects')){listNeeds();revealList()}});
root.addEventListener('submit',e=>{
 if(e.target.id==='m-bid'){e.preventDefault();bid(allNeeds().find(k=>k.id===active),e.target)}
});
root.addEventListener('click',e=>{
 const btn=e.target.closest('[data-hub]');
 if(!btn||btn.disabled)return;
 const op=btn.dataset.hub,key=btn.dataset.key,n=allNeeds().find(k=>k.id===(btn.closest('.m-item')?.dataset.key||active));
 switch(op){
  case 'reset':tab=0;needle=query.value='';finder.sync();history.replaceState({},'',tabHashes[0]);showMarket();break;
  case 'tab':{
   const set=()=>{tab=+btn.dataset.i;if($('#m-status').selectedIndex>2)$('#m-status').selectedIndex=0;history.replaceState({},'',tabHashes[tab]);listNeeds();revealList()};
   if(+btn.dataset.i&&!logged())window.PWA.auth(set);else set();
   break
  }
  case 'bookmark':if(n)toggleSave(n);break;
  case 'clearFilters':
   needle=query.value='';finder.sync();
   all('.m-selects select').forEach(el=>el.selectedIndex=0);
   listNeeds();revealList();break;
  case 'previewRef':{
   const img=btn.querySelector('img');
   if(img?.src)modal('参考图片','<img class="rq-photo" src="'+txt(img.src)+'" alt="'+txt(img.alt)+'">');
   break
  }
  case 'new':compose();break;
  case 'cancel':dialog.close();break;
  case 'backRequest':backFromRequest();break;
  case 'detail':if(n)openRequest(n.id);break;
  case 'offer':if(n)offer(n);break;
  case 'editNeed':if(n)compose(n);break;
  case 'download':downloadFile(n,+btn.dataset.ix,+btn.dataset.file);break;
  case 'attach':$('#m-bid [type=file]')?.click();break;
  case 'detach':staged.splice(+btn.dataset.i,1);showFiles();break;
  case 'withdraw':case 'removeNeed':case 'closeNeed':if(n)confirmNeed(n,op);break;
  case 'confirmNeed':commitChange(n,btn.dataset.job);break;
  case 'flow':
   flow=key;
   $('#shop-ledger').innerHTML=ledger();
   $('#details').scrollTop=0;
   dialog.querySelector('[data-hub=flow][aria-pressed=true]').focus({preventScroll:true});
   break;
  case 'task':{
   if(key==='invite'){productRank.invite();return}
   if(key==='forum'||key==='request'||key==='review'){
     const route={forum:'#forum/new',request:'#requests/new',review:'#products'}[key];
     window.PWA.auth(()=>{location.hash=route});return
   }
   if(key==='gift')window.PWA.auth(()=>window.PWCheckinUI?window.PWCheckinUI.openGift():claim(key));
   if(key.startsWith('sign-'))window.PWA.auth(()=>window.PWCheckinUI?window.PWCheckinUI.open():sign());
   break
  }
  case 'tasks':{
   moreTasks=!moreTasks;
   const section=mall.querySelector('#earn-tasks');
   section.outerHTML=tasks();mall.querySelector('.shop-toggle').focus({preventScroll:true});break
  }
  case 'rules':case 'ledger':case 'records':openPointsDialog(op);break;
  case 'viewRecords':openPointsDialog('records');break;
  case 'loginShop':
   window.PWA.auth(()=>requestAnimationFrame(()=>mall.querySelector('.shop-account')?.focus({preventScroll:true})));
   break;
  case 'buy':buy(Number(btn.dataset.index));break;
  case 'clearRecords':
   needle=query.value='';finder.sync();showMall();
   $('#shop-records').innerHTML=mallLog();break;
  case 'browseGoods':
   dialog.close();needle=query.value='';finder.sync();showMall();go('.mall-goods');break;
  case 'earn':{
    dialog.close();needle=query.value='';finder.sync();
    if(location.hash==='#shop/tasks')open('tasks');else location.hash='shop/tasks';
    break
  }
  case 'redeem':redeem();break;
  case 'dismiss':dialog.close();break;
 }
});
// 全局搜索只返回公开的需求和兑换信息，不检索应答或个人账本。
function matches(test){
 const needs=allNeeds().filter(published).filter(n=>test(n.title,n.description,ownerLabel(n),cats[n.cat],n.delivery))
  .map(n=>({id:n.id,title:n.title,note:cats[n.cat]+' · '+ownerLabel(n),price:budget(n),href:needHash(n.id)}));
 const available=goods.filter(g=>test(g.title,g.label,g.desc,g.tags))
  .map(g=>({title:g.title,note:g.label,price:g.cost+' 积分',href:productDetail(g),product:products.find(p=>'#'+p.link===productDetail(g))}));
 return {needs,goods:available};
}
return {open,openRequest,rememberMarket,seedReplies,search,suggest,matches,posted,compose,points,sign,reviewed,rewardReview};

})();

Object.assign(window.PWCommunity,{points:hub.points,sign:hub.sign,openRequest:hub.openRequest});
root.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#requests/detail/"],a[href^="#requests/view/"]');
 if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 hub.openRequest(decodeURIComponent(link.hash.split('/')[2]));
});
// 账号组件早于积分账本加载，首次绘制后同步已保存的余额与签到状态。
document.dispatchEvent(new Event('pw:points'));

function onScroll(){loadMore();hideAuthor();$('#topper').hidden=scrollY<640}
function route(){
 if(!active){
   active=true;
   window.addEventListener('scroll',onScroll,{passive:true});
   window.addEventListener('resize',loadMore);
 }
 applySkin();
 fromHash();
 onScroll();
 if(location.hash==='#community'&&new URLSearchParams(location.search).get('write')==='1')compose()
}
function leave(){
 if(!active)return;
 stopPaging();
 hideAuthor();setComposer(false);
 active=false;
 finder.close();
 if(dialog.open)dialog.close();
 all('video').forEach(v=>v.pause());
 all('.xp-scene').forEach(node=>node.dispatchEvent(new Event('pw:stop')));
 window.removeEventListener('scroll',onScroll);
 window.removeEventListener('resize',loadMore);
}
function repaint(){
 hub.seedReplies();
 syncAuthor();
 if(!active)return;
 if(!signed()){
   if(forumTab===1)forumTab=0;
   profileTab='posts';openComments.clear();shownReplies.clear();commentDrafts={};setComposer(false);hideAuthor();
 }
 update();
}
Object.assign(window.PWCommunity,{route,leave,repaint,remember});

})();
