/* Measured CSS values from the website. Width order: 1440, 390, 1056, 1920.
 * Each specimen stores its role, example, font index and [size, leading, weight, tracking].
 * Identical measurements at all four widths are stored only once. */
(() => {
 'use strict';
 const families = ["\"PingFang SC\", \"Helvetica Neue\", Arial, \"Microsoft YaHei\", sans-serif","\"PingFang SC\", \"Helvetica Neue\", \"Microsoft YaHei\", Arial, sans-serif","\"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif","Arial, sans-serif","\"Helvetica Neue\", \"PingFang SC\", sans-serif","\"Helvetica Neue\", Arial, sans-serif"];
 const groups = [
  ["官网首页", [
   ["首屏产品名","CallWan",0,[72,75.6,500,-4.176],[50,51,500,-2.9],[72,75.6,500,-4.176],[72,75.6,500,-4.176]],
   ["首屏副标题","一站式 AI 营销工作台，从内容创作到获客转化与复购",0,[22,30.8,400,0.264],[15,21,400,0.18],[22,30.8,400,0.264],[22,30.8,400,0.264]],
   ["产品模块标题","CallWan AI 营销大师",0,[64,64,500,0],[31.98,36.457,500,0],[64,71.68,500,-1.6],[64,64,500,0]],
   ["行业模块标题","各行业的 AI 营销获客方案",0,[64,64,500,-1.536],[26.91,33.638,500,-0.646],[64,64,500,-1.536],[64,64,500,-1.536]],
   ["产品副标题","让产品有流量，让生意有增量",0,[18,30,400,0],[16,30,400,0],[18,30,400,0],[18,30,400,0]],
   ["行业卡片标题","把大理的秋色写进周末攻略",0,[32.955,41.523,600,-0.593],[29.893,37.665,600,-0.538],[22.98,28.954,600,-0.414],[45.424,57.234,600,-0.818]],
   ["模型卡片标题","统一 Token 平台",0,[20,28,600,-0.4],[20.67,29.971,600,-0.413],[20,28,600,-0.4],[26,36.4,600,-0.52]],
   ["模型名称","DeepSeek",0,[19,25.65,600,-0.475],[18,26,600,-0.54],[19,25.65,600,-0.475],[23,31.05,600,-0.575]],
   ["功能标题","多平台内容生产与分发",0,[16,26,600,0],[16,24,600,0],[16,26,600,0],[18,28,600,0]],
   ["功能说明","用产品资料生成图文、海报和短视频脚本，统一排期并发布到已接入的平台",0,[13,21,500,0],[14,22,500,0],[13,21,500,0],[14,24,500,0]],
   ["功能标签","智能选题 · 内容创作 · 多账号排期",0,[12,20,500,0],[11,20,500,0],[12,20,500,0],[12,20,500,0]],
   ["首屏按钮","探索 CallWan",0,[14,17.5,550,0],[13,16.25,550,0],[14,17.5,550,0],[14,17.5,550,0]],
   ["下载按钮","下载客户端",0,[14,24,700,0]],
   ["导航链接","首页",0,[14,"normal",400,0],[12,"normal",400,0],[14,"normal",400,0],[14,"normal",400,0]],
   ["收尾标题","加速每一家企业的 AI 进化",0,[64,76.8,500,0],[29.64,35.568,500,0],[64,76.8,500,0],[64,76.8,500,0]],
   ["页脚分组","常见问题",0,[15,19.5,400,-0.375]],
   ["页脚问题","如何购买标准产品？",0,[14,20,400,0]],
   ["页脚回答","可前往 CallWan 了解试用、购买与下载方式。",0,[13,22.1,400,0]],
  ]],
  ["开发者生态", [
   ["首屏主标题","开发者生态",0,[43.92,56.934,700,0],[28.08,36.4,700,0],[38.016,49.28,700,0],[54,70,700,0]],
   ["首屏说明","开发者提交 AI 插件，按调用获得分成。",0,[15,25.833,400,0],[14,23.1,400,0],[14,24,400,0],[18,31,400,0]],
   ["主操作按钮","查看合作方式",0,[14,22,500,0],[14,22,500,0],[14,22,500,0],[15,22,500,0]],
   ["优势标题","2000+ 区域销售网络",0,[16,28,700,0],[14.82,23,700,0],[15,28,700,0],[18,28,700,0]],
   ["模块标题","合作伙伴模式",0,[34,51,700,0],[24,36,700,0],[34,51,700,0],[34,51,700,0]],
   ["角色卡标题","开发者伙伴",0,[22,38,700,0],[21,30,700,0],[22,38,700,0],[26,38,700,0]],
   ["伙伴切换","开发者伙伴",0,[15.12,28,500,0],[14,28,500,0],[15,28,500,0],[17,28,500,0]],
   ["分成方式","按量分成",0,[19,30,500,0],[19,30,500,0],[19,30,500,0],[21,30,500,0]],
   ["规则说明","计算方式",0,[13,20,400,0],[13,20,400,0],[13,20,400,0],[14,20,400,0]],
   ["查询标题","伙伴查询",0,[27,36.45,600,0],[26,35.1,600,0],[26,35.1,600,0],[36,48.6,600,0]],
   ["输入提示","输入伙伴名称或服务内容",0,[14,"normal",400,0]],
   ["常见问题","哪些插件可以售卖？",0,[16,24,500,0],[16,24,500,0],[16,24,500,0],[19.968,29.952,500,0]],
   ["问题解答","Skill、Agent、API 服务、连接器和应用都可以独立上架。",0,[14,25.2,400,0],[14,25.2,400,0],[14,25.2,400,0],[15.936,28.685,400,0]],
  ]],
  ["开发者中心", [
   ["首屏主标题","开发者中心",0,[44.64,54.907,500,0.446],[38,46.74,500,0.38],[44,54.12,500,0.44],[59.52,73.21,500,0.595]],
   ["首屏说明","在 CallWan 发布插件，跟踪调用与收益",0,[17,25.5,400,0],[15,22.5,400,0],[17,25.5,400,0],[20,30,400,0]],
   ["入口按钮","进入",0,[16,24,500,0],[15,22.5,500,0],[16,24,500,0],[16,24,500,0]],
   ["分区标题","实践中心",0,[30.24,40.824,500,0],[26,35.1,500,0],[30,40.5,500,0],[38,51.3,500,0]],
   ["入口卡标题","调用分析",0,[20,28,500,0],[18,25.2,500,0],[20,28,500,0],[24,33.6,500,0]],
   ["入口卡说明","查看成功调用次数、调用来源和收益趋势",0,[15,24,400,0],[14,22.4,400,0],[15,24,400,0],[17,27.2,400,0]],
  ]],
  ["社区", [
   ["社区主标题","PolaWan 社区",1,[41.25,51.563,500,-2.063],[27,33.75,500,-1.35],[32.78,40.975,500,-1.639],[46,57.5,500,-2.3]],
   ["社区副标题","发现 AI 产品，交流实战经验，分享你的作品",1,[15,23.25,400,0.225],[13.067,20.254,400,0],[13,20.15,400,0.195],[17,26.35,400,0.255]],
   ["模块标题","热门产品",1,[24,34,600,0],[20,34,600,0],[22,34,600,0],[24,34,600,0]],
   ["帖子标题","我把海报需求整理成了三个问题",1,[20,30,600,0],[18,27,600,0],[19,28.5,600,0],[21,31.5,600,0]],
   ["帖子正文","海报放在哪里？希望谁看到？看完后希望他做什么？",1,[16,28.8,400,0],[14,25.2,400,0],[16,28.8,400,0],[16,28.8,400,0]],
   ["作者名称","极光",1,[16,23,500,0],[15,23,500,0],[15,23,500,0],[16,23,500,0]],
   ["发布时间","经验分享 · 昨天 16:20",1,[13,20,400,0],[12,20,400,0],[13,20,400,0],[13,20,400,0]],
   ["浏览量","236 看过",1,[14,24,400,0],[11,24,400,0],[14,24,400,0],[14,24,400,0]],
   ["关注按钮","关注",1,[14,21.7,400,0],[13,20.15,400,0],[14,21.7,400,0],[14,21.7,400,0]],
   ["产品名称","CallWan",2,[20,24.6,500,-0.6],[19,23.37,500,-0.57],[18,22.14,500,-0.54],[26,31.98,500,-0.78]],
   ["侧栏导航","社区首页",1,[16,24.8,500,0],[12,18.6,500,-0.24],[14,21.7,500,0],[16,24.8,500,0]],
   ["发布按钮","发布帖子",1,[14,21.7,500,0],[13,20.15,500,0],[14,21.7,500,0],[15,23.25,500,0]],
   ["搜索提示","搜索帖子、用户、产品、需求、商品",0,[14,"normal",400,0],[11,"normal",400,0],[14,"normal",400,0],[14,"normal",400,0]],
   ["分类筛选","全部",1,[14,21.7,500,0],[13,20.15,500,0],[13,20.15,500,0],[14,21.7,500,0]],
   ["榜单标题","热议榜",1,[19,26,600,0],[18,26,600,0],[19,26,600,0],[19,26,600,0]],
   ["榜单周期","近 7 天",1,[13,20.15,400,0]],
   ["榜单条目","CallWan 海报技能更新",1,[14,23,500,0],[14,23,500,0],[14,23,500,0],[15,23,500,0]],
   ["互动数据","156 赞　3 评论",1,[13,18,400,0]],
   ["排名数字","04",3,[19,23,600,-0.5]],
   ["评分数字","4.8",1,[17,24,600,0]],
  ]],
  ["需求广场", [
   ["广场标题","需求广场",1,[24,31.2,600,0.48],[21,27.3,600,0.42],[24,31.2,600,0.48],[30,39,600,0.6]],
   ["招募概况","需求招募中",1,[14,21.7,400,0],[12,18.6,400,0],[14,21.7,400,0],[14,21.7,400,0]],
   ["统计数字","23",1,[14,21.7,600,0],[12,18.6,600,0],[14,21.7,600,0],[14,21.7,600,0]],
   ["发布按钮","发布需求",1,[15,23.25,500,0],[13,20.15,500,0],[15,23.25,500,0],[15,23.25,500,0]],
   ["需求标签页","全部需求",1,[16,24.8,500,0],[14,21.7,500,0],[14,21.7,500,0],[16,24.8,500,0]],
   ["状态标签","招募中",1,[13,24,400,0],[12,22,400,0],[12,22,400,0],[13,24,400,0]],
   ["需求标题","门店节日海报批量生成工作流",1,[18.375,30,600,0],[18,26,600,0],[17,26,600,0],[21,30,600,0]],
   ["预算金额","¥1,000 – 3,000",4,[19.5,30,600,-0.4],[17,26,600,-0.4],[17,26,600,-0.4],[22,30,600,-0.4]],
   ["需求说明","为 30 家门店批量生成多尺寸节日海报，采用统一的品牌视觉。",1,[15,25.5,400,0],[14,23.8,400,0],[15,25.5,400,0],[16,27.2,400,0]],
   ["交付方式","线上远程",1,[13,24,400,0],[12,22,400,0],[13,24,400,0],[13,24,400,0]],
   ["发布时间","4 小时前发布",1,[13,20.15,400,0],[12,18.6,400,0],[12,18.6,400,0],[13,20.15,400,0]],
   ["详情入口","查看详情",1,[14,20,500,0],[13,20,500,0],[14,20,500,0],[14,20,500,0]],
  ]],
  ["积分商城", [
   ["账户标题","我的积分",1,[21,28.35,600,0],[20,27,600,0],[21,28.35,600,0],[25,33.75,600,0]],
   ["积分说明","签到、发帖、写点评，赚积分兑换 AI 服务",1,[15,23.25,400,0],[13,20.15,400,0],[15,23.25,400,0],[15,23.25,400,0]],
   ["登录按钮","登录查看积分",1,[14,21.7,500,0],[13,20.15,500,0],[14,21.7,500,0],[14,21.7,500,0]],
   ["模块标题","积分兑换",1,[24,34,600,0],[20,34,600,0],[22,34,600,0],[24,34,600,0]],
   ["商品名称","CallWan 营销内容生成服务",1,[18,26.1,600,0],[18,26.1,600,0],[18,26.1,600,0],[20,29,600,0]],
   ["商品说明","输入产品信息，生成营销文案、海报和短视频。",1,[14,22,400,0],[14,22,400,0],[14,22,400,0],[15,25,400,0]],
   ["积分数值","1,000",5,[28,32,600,0]],
   ["计价单位","/ 份",1,[14,30,400,0]],
   ["兑换提示","每份含 1 次服务额度",1,[13,20.15,400,0],[13,20.15,400,0],[13,20.15,400,0],[14,21.7,400,0]],
   ["兑换按钮","立即兑换",1,[14,21.7,500,0],[14,21.7,500,0],[14,21.7,500,0],[15,23.25,500,0]],
  ]],
  ["登录与账户", [
   ["未登录标题","登录后查看个人设置",0,[28,40,600,0],[24,34,600,0],[28,40,600,0],[28,40,600,0]],
   ["未登录说明","管理个人资料和身份认证",0,[16,26,400,0],[15,24,400,0],[16,26,400,0],[16,26,400,0]],
   ["登录标题","登录 PolaWan",0,[24,34,600,-0.4],[22,34,600,-0.4],[24,34,600,-0.4],[24,34,600,-0.4]],
   ["账号名称","极光",0,[16,24,550,0]],
   ["账号说明","万大圣账号 · 常用账号",0,[13,20,400,0]],
   ["登录按钮","使用万大圣登录",0,[16,24,500,0]],
   ["协议文字","我已阅读并同意",0,[13,20,400,0],[12,20,400,0],[13,20,400,0],[13,20,400,0]],
  ]],
  ['AI 助手', [
   ['欢迎标题','今天想了解什么？',0,[26,38,600,-.6]],
   ['欢迎说明','我可以帮你挑选产品，找到办事入口。',0,[14,21,400,0]],
   ['推荐问题','帮我比较 CallWan 和 MaaSWan',0,[14,21,500,0]],
   ['用户提问','企业认证在哪里办理？',0,[15,26.7,400,0]],
   ['回答重点','CallWan 和 MaaSWan 的区别',0,[15,26.7,500,0]],
   ['回答正文','这里可以查看实名认证和伙伴身份进度。',0,[15,26.7,400,0]],
   ['回答链接','查看身份认证',0,[13,23.14,400,0]],
   ['处理记录','处理记录',0,[13,20.8,400,0]],
   ['输入文字','推荐营销工具',0,[15,23,400,0],[16,23,400,0],[15,23,400,0],[15,23,400,0]],
   ['输入提示','问问 PolaWan…',0,[15,23,400,0]],
   ['对话提示','每次对话最多 10 轮',0,[12,18,400,0]]
  ]],
  ['状态与反馈', [
   ['整页标题','页面暂时无法访问',0,[28,40,600,0],[24,34,600,0],[28,40,600,0],[28,40,600,0]],
   ['整页说明','请检查网络连接后重试',0,[16,26,400,0],[15,24,400,0],[16,26,400,0],[16,26,400,0]],
   ['卡片标题','还没有发布帖子',0,[18,26,600,0]],
   ['紧凑标题','暂无兑换记录',0,[16,24,600,0]],
   ['小型标题','暂无消息',0,[14,22,600,0]],
   ['说明文字','你兑换的商品将显示在这里',0,[14,22,400,0]],
   ['辅助文字','每个账号可领取一次',0,[13,20,400,0]],
   ['操作反馈','修改已保存',0,[14,22,400,0]],
   ['表单校验','请填写帖子标题',0,[13,20,400,0]]
  ]]
 ];
 const widths=[1440,390,1056,1920];
 const initialWidth=()=>matchMedia('(max-width:680px)').matches?390:1440;
 const weights=[[400,'正文与说明'],[500,'产品名与操作'],[550,'首屏按钮'],[600,'卡片与状态标题'],[700,'开发者生态主标题']];
 const esc=PWState.escape;
 const hasRank=item=>item.family===3;
 const samples=groups.flatMap(([page,rows],g)=>rows.map(([role,example,family,...styles],n)=>
  ({id:g+'-'+n,page,g,role,example,family,styles})));
 const metrics=(item,width)=>item.styles[widths.indexOf(width)]||item.styles[0];
 const css=(item,width)=>{
  const [size,line,weight,spacing]=metrics(item,width);
  return `font-family: ${families[item.family]};
font-size: ${size}px;
line-height: ${line==='normal'?'normal':line+'px'};
font-weight: ${weight};
letter-spacing: ${spacing?spacing+'px':'normal'};${hasRank(item)?'\nfont-style: italic;':''}`
 };
 const glyph=path=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
 const copy=glyph('M9 9h11v12H9zM15 6V3H4v12h2');
 const reset=glyph('M4 10a8 8 0 1 1 1 7M4 4v6h6');
 const search=glyph('M17 17l4 4M18 10a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0');
 const arrow=glyph('m9 6 6 6-6 6');
 const root=document.getElementById('pw-gallery');
 const q=selector=>root.querySelector('.ft-guide '+selector);
 const sampleFor=id=>samples.find(x=>x.id===id);
 const copyBtn=(value,label,cls='fd-action',text='复制 CSS')=>`<button type="button" class="${cls}" data-fd-css="${esc(value)}" aria-label="复制${label} CSS" title="复制${label} CSS">${copy}${text}</button>`;
 const count=samples.length;
 const stacks=['官网、账户与助手','社区、需求与商城','社区产品名','热议榜名次','需求预算','商城积分'];
 let selected,width,group,term;
 function inspector(){
  const [size,line,weight,spacing]=metrics(selected,width);
  const stats=[['字号',size,'px'],['行高',line==='normal'?'自动':line,line==='normal'?'':'px'],['字重',weight,''],['字距',spacing,'px']];
  return `<div class="ft-stats">${stats.map(([name,val,unit])=>`<div><span>${name}</span><strong>${val}</strong> ${unit}</div>`).join('')}</div>
   <div class="ft-copy"><button type="button" data-ft-code aria-controls="ft-css" aria-expanded="false">查看 CSS ${arrow}</button>${copyBtn(css(selected,width),selected.role)}</div>`
 }
 function specimen(){
  return `<div class="ft-board"><div class="ft-figure"><div class="ft-glyph" style="${esc(css(selected,width))}">${esc(selected.example)}</div></div>
   <label class="ft-edit">${glyph('m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4')}<input aria-label="输入试排文字" maxlength="56" placeholder="输入文字，试试排版效果"></label></div>
   <div class="ft-info" aria-live="polite">${inspector()}</div>`
 }
 function matches(){
  const words=term.toLowerCase().split(/\s+/);
  return samples.filter(item=>term?
    words.every(w=>[item.page,item.role,item.example,...metrics(item,width),families[item.family]].join(' ').toLowerCase().includes(w)):
    item.g===group)
 }
 function rows(){
  const filtered=matches();
  if(!filtered.length)return `<div class="ft-empty">没有匹配的字样<button type="button" data-ft-clear>清空搜索</button></div>`;
  return `<div class="ft-row ft-head"><span>使用场景</span><span>实际字样 · ${width} px 视口</span><span>字号 / 行高</span><span>字重</span><span>字距</span><span>操作</span></div>`+
   filtered.map(item=>{
    const [size,line,weight,spacing]=metrics(item,width);
    const style=css(item,width);
    return `<div class="ft-row"><span class="ft-name">${term?`<small>${item.page}</small>`:''}${item.role}</span>
      <span class="ft-sample" style="${esc(style)}">${esc(item.example)}</span>
      <span class="ft-val" data-label="字号 / 行高">${size} / ${line==='normal'?'自动':line}</span>
      <span class="ft-val" data-label="字重">${weight}</span><span class="ft-val" data-label="字距">${spacing}</span>
      <span class="ft-tools"><button type="button" data-ft-try="${item.id}" aria-label="试排${item.role}">试排</button>${copyBtn(style,item.role,'ft-icon','')}</span></div>`
   }).join('')
 }
 function render(){
  width=initialWidth();group=0;term='';selected=samples[0];
  return `<div class="ft-guide">
   <div class="fd-section"><h2>文字试排</h2><div class="ft-widths" role="group" aria-label="样本视口宽度">${[390,1056,1440,1920].map(w=>`<button type="button" data-ft-width="${w}" aria-pressed="${width===w}">${w} px</button>`).join('')}</div></div>
   <div class="fd-paper ft-tester">
    <div class="ft-bar"><label>文字样式<select aria-label="选择试排样式">${groups.map(([page],g)=>`<optgroup label="${page}">${samples.filter(i=>i.g===g).map(i=>`<option value="${i.id}">${page} · ${i.role}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <button type="button" data-ft-reset>${reset} 重置</button></div>
    <div class="ft-demo">${specimen()}</div>
    <pre id="ft-css" hidden><code>${esc(css(selected,width))}</code></pre>
   </div>
   <div class="fd-section"><h2>场景字样 <small>${count} 项</small></h2><label class="ft-search">${search}<input type="search" placeholder="搜索全部场景、字样或字号" aria-label="搜索全部场景、字样或字号"></label></div>
   <div class="ft-filter" role="group" aria-label="按场景浏览">${groups.map(([label],g)=>`<button type="button" data-ft-group="${g}" aria-pressed="${!g}">${label}</button>`).join('')}</div>
   <div class="fd-paper ft-list">${rows()}</div>
   <p class="fd-note">数值取自所选视口下的官网样式，字号、行高和字距以 px 为单位。自动行高由字体和浏览器决定。复制的 CSS 对应当前宽度。</p>
   <div class="fd-section"><h2>字重对照</h2><span>同一字样 · 20 px · 点击复制</span></div>
   <div class="fd-paper ft-weights">${weights.map(([w,use])=>`<button type="button" data-fd-css="font-weight: ${w};"><span style="font-weight:${w}">极光 Aa 09</span><b>${w}</b><small>${use}</small></button>`).join('')}</div>
   <p class="fd-note">部分字体只提供固定字重。缺少 550 时，浏览器会匹配可用字重，实际显示可能与 600 相同。</p>
   <div class="fd-section"><h2>字体与回退顺序</h2><button class="fd-action" data-token="face">${copy} 复制主字体引用</button></div>
   <div class="fd-paper ft-stacks">${families.map((f,i)=>`<div><strong>${stacks[i]}</strong><code>${esc(f)}</code>${copyBtn('font-family: '+f+';',stacks[i],'ft-icon','')}</div>`).join('')}</div>
   <div class="fd-section"><h2>排版用法</h2></div>
   <div class="fd-paper ft-tips">
    <div><b>首页标题</b><p>宽度达到 1001 px 时，首屏产品名用 72 px，产品与行业模块标题用 64 px。产品标题在 1001 至 1399 px 之间将行高增至字号的 1.12 倍。</p></div>
    <div><b>社区正文</b><p>帖子正文行高为字号的 1.8 倍。手机端 14 px 的正文配 25.2 px 行高，1440 px 下用 16 px 正文和 28.8 px 行高。</p></div>
    <div><b>数字与中英文</b><p>预算和积分优先使用 Helvetica Neue，榜单名次使用 Arial 斜体。中英文混排保留产品名的大小写，金额和单位尽量同一行显示。</p></div>
   </div>
  </div>`
 }
 function updatePreview(clear=false){
  const edit=q('.ft-edit input'),sample=q('.ft-glyph'),code=q('#ft-css');
  if(clear)edit.value='';
  q('.ft-bar select').value=selected.id;
  sample.style.cssText=css(selected,width);
  sample.textContent=edit.value||selected.example;
  q('.ft-info').innerHTML=inspector();
  code.querySelector('code').textContent=css(selected,width);
  q('[data-ft-code]').setAttribute('aria-expanded',String(!code.hidden));
 }
 function updateList(){
  root.querySelectorAll('[data-ft-group]').forEach(b=>b.setAttribute('aria-pressed',String(!term&&Number(b.dataset.ftGroup)===group)));
  q('.ft-list').innerHTML=rows()
 }
 root.addEventListener('input',({target})=>{
  if(target.matches('.ft-edit input'))q('.ft-glyph').textContent=target.value||selected.example;
  if(target.matches('.ft-search input')){term=target.value.trim();updateList()}
 });
 root.addEventListener('change',({target})=>{
  if(target.matches('.ft-bar select')){selected=sampleFor(target.value);updatePreview()}
 });
 root.addEventListener('click',({target})=>{
  const button=target.closest('.ft-guide button');
  if(!button)return;
  const d=button.dataset;
  if(d.ftWidth||'ftReset' in d){
   const resetting='ftReset' in d;
   width=resetting?initialWidth():Number(d.ftWidth);
   if(resetting){selected=samples[0];group=0;term='';q('.ft-search input').value='';q('#ft-css').hidden=true}
   root.querySelectorAll('[data-ft-width]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ftWidth===width)));
   updatePreview(resetting);updateList()
  }else if('ftGroup' in d||'ftClear' in d){
   if('ftGroup' in d)group=Number(d.ftGroup);
   q('.ft-search input').value='';term='';updateList()
  }else if(d.ftTry){
   selected=sampleFor(d.ftTry);updatePreview(true);
   q('.ft-edit input').focus({preventScroll:true});
   q('.ft-widths').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }else if('ftCode' in d){
   const code=q('#ft-css');code.hidden=!code.hidden;
   button.setAttribute('aria-expanded',String(!code.hidden))
  }
 });
 window.PWTypeGuide={render};
})();
