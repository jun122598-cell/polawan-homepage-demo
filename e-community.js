(() => {
  const platform = "https://dev.polawan.com";
  const boards = {demand:"需求帖", launch:"新品发布", review:"交付复盘", policy:"政策解读", field:"现场日志"};
  const icons = {
    home:'<path d="m3 10 9-7 9 7v10H5V10m5 10v-6h4v6"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    search:'<circle cx="10" cy="10" r="6.4"/><path d="m15 15 5 5"/>',
    edit:'<path d="m14 5 5 5M4 20l5-1L21 7l-4-4L5 15z"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-13-2 18"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    star:'<path d="m12 3 2.8 5.6L21 9.5l-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.5l6.2-.9z"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3c2.4.6 3 2 3 5"/>',
    book:'<path d="M12 6C8 3 4 4 2.5 4.5v14C6 17.5 9 18 12 20c3-2 6-2.5 9.5-1.5v-14C19 4 16 3 12 6zm0 0v14"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
    chat:'<path d="M4 4h16v12H9l-5 4z"/>', eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2"/>'
  };
  const $ = selector => document.querySelector(selector);
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  function drawIcon(el, key) {
    el.setAttribute("aria-hidden","true");
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
  }
  document.querySelectorAll("[data-icon]").forEach(el => drawIcon(el, el.dataset.icon));
  function link(label, href, cls) {
    const a = node("a",cls,label);
    a.href = href;
    return a;
  }
  function normalizePost(item) {
    const title = String(item.title || item.summary || item.body || "").trim();
    if (!/^[a-zA-Z0-9_-]+$/.test(item.id) || !title || /^\d+$/.test(title) || /demo|演示/i.test([title,item.summary,item.authorName].join(" "))) return null;
    return {id:item.id, title:title.slice(0,180), summary:item.title && item.summary !== item.title ? String(item.summary || "").slice(0,240) : "", author:String(item.authorName || "社区成员"), board:item.board, date:String(item.createdAt || "").slice(0,10), comments:Number(item.comments)||0, views:Number(item.views)||0, href:platform+"/community/post/"+encodeURIComponent(item.id), tags:[boards[item.board] || "社区话题"], post:true};
  }
  const guides = communityGuides.map(g => ({...g, destination:g.href, author:"PolaWan · 实践指南", href:"#guide="+g.id}));
  const featured = [guides[0],communityReading[0],guides[1],communityReading[1],guides[2],communityReading[2]];
  const state = {channel:"all", feed:"featured", tag:"", board:"all", query:""};
  let posts = communityOfflinePosts.map(normalizePost).filter(Boolean);
  const pageSize = 40;
  let displayPage = 1;
  let page = 0, hasMore = false, loading = false, loadError = false;
  const feed = $("#community-feed"), search = $("#community-query"), more = $("#more-posts");
  function choice(text, key, value) {
    const button = node("button",null,text);
    button.type = "button";
    button.dataset[key] = value;
    button.setAttribute("aria-pressed","false");
    return button;
  }
  for (const tag of ["企业需求","数字员工","交付复盘","智能体开发","任务规划"]) $("#topic-tags").append(choice("# "+tag,"tag",tag));
  for (const [value,name] of Object.entries({all:"全部",...boards})) $("#board-options").append(choice(name,"board",value));

  function cover(item) {
    const a = link("",item.href,"cover-link");
    a.tabIndex = -1;
    a.setAttribute("aria-hidden","true");
    if (item.cover === "brief") {
      a.innerHTML = '<div class="brief-cover"><div class="cover-type"><small>PolaWan 实践手册</small><strong>从业务问题<br><span>到第一份需求书</span></strong></div><div class="sheet-stack"><div class="sheet-back"></div><div class="brief-paper"><small>项目需求书</small><span>业务场景</span><span>交付成果</span><span>验收方式</span></div></div></div>';
    } else {
      const image = node("img");
      image.src = item.cover;
      image.alt = "PolaWan 社区：和数字员工一起工作！";
      image.width = 1935;
      image.height = 813;
      a.append(image);
    }
    return a;
  }
  function metric(key,value,href) {
    const el = href ? link("",href) : node("span");
    const i = node("i"); i.dataset.icon = key; drawIcon(i,key);
    el.append(i,document.createTextNode(value));return el;
  }
  function card(item) {
    const article = node("article","feed-card");
    if (item.id === "digital-employees") article.id = item.id;
    if (item.cover) article.append(cover(item));
    const body = node("div","feed-body"), by = node("div","feed-byline");
    const symbol = node("span","writer-symbol"+(item.sections ? " platform":""),item.sections ? "P" : item.author.slice(0,1));
    symbol.setAttribute("aria-hidden","true"); by.append(symbol,document.createTextNode(item.author));
    if(item.date) {const date=node("time",null,item.date);date.dateTime=item.date;by.append(date);}
    const title = node("h3");title.append(link(item.title,item.href));body.append(by,title);
    if (item.summary) body.append(node("p",null,item.summary));
    const foot = node("div","feed-foot"), tags = node("div","card-topics");
    for (const t of item.tags) tags.append(node("span",null,t));
    foot.append(tags);
    if (item.post) {const metrics=node("div","post-metrics");metrics.append(metric("chat",item.comments+" 评论",item.href+"#comments"),metric("eye",item.views+" 浏览"));foot.append(metrics);}
    body.append(foot);article.append(body);return article;
  }
  function render() {
    document.querySelectorAll("[data-channel],[data-feed],[data-tag],[data-board]").forEach(el => {
      const key = Object.keys(el.dataset)[0];
      el.setAttribute("aria-pressed",String(el.dataset[key] === state[key]));
    });
    const latest = state.feed === "latest", q = state.query.trim().toLocaleLowerCase();
    $("#board-options").hidden = !latest;
    const items = (latest ? posts : featured).filter(item => {
      if (state.channel !== "all" && item.channel !== state.channel) return false;
      if (state.board !== "all" && item.board !== state.board) return false;
      if (state.tag && !item.tags.includes(state.tag)) return false;
      return !q || [item.title,item.author,item.summary,...item.tags].join(" ").toLocaleLowerCase().includes(q);
    });
    const count=Math.ceil(items.length/pageSize);
    displayPage=Math.min(displayPage,Math.max(1,count));
    const shown=items.slice((displayPage-1)*pageSize,displayPage*pageSize);
    feed.replaceChildren(...shown.map(card));
    $("#feed-pager").hidden=count<=1;
    $("#feed-prev").disabled=displayPage<=1;
    $("#feed-next").disabled=displayPage>=count;
    $("#feed-page").textContent=latest&&hasMore ? "第 "+displayPage+" 页" : displayPage+" / "+count;
    if(latest && hasMore && !loading && !loadError && items.length<=displayPage*pageSize) queueMicrotask(()=>loadPage(page+1));
    if (!items.length) {
      const box=node("div","feed-empty");box.append(node("strong",null,"暂无符合条件的内容"));
      const reset=node("button",null,"清除筛选");reset.type="button";reset.addEventListener("click",()=>{Object.assign(state,{query:"",tag:"",board:"all",channel:"all"});search.value="";displayPage=1;render()});box.append(reset);feed.append(box);
    }
    search.placeholder = latest ? "搜索社区帖子或作者" : "搜索推荐文章或话题";
    search.setAttribute("aria-label",search.placeholder);
    more.hidden = !latest || !loadError;more.disabled = loading;
    $("#feed-status").textContent = "当前显示 "+shown.length+" 条内容";
    if(latest && loadError) {
      const note=node("p","connection-note",page ? "暂时无法加载更多帖子。 " : "当前显示最近保存的帖子。 ");
      note.append(link("前往平台查看最新话题",platform+"/community"));feed.append(note);
    }
  }
  $(".community-shell").addEventListener("click",event => {
    const b=event.target.closest("button[data-feed],button[data-channel],button[data-tag],button[data-board]");
    if(!b)return;
    displayPage=1;
    if(b.dataset.feed) Object.assign(state,{feed:b.dataset.feed,channel:"all",tag:"",board:"all"});
    if(b.dataset.channel) Object.assign(state,{feed:"featured",channel:b.dataset.channel,tag:"",board:"all"});
    if(b.dataset.tag) Object.assign(state,{feed:"featured",channel:"all",tag:state.tag===b.dataset.tag?"":b.dataset.tag,board:"all"});
    if(b.dataset.board) state.board=b.dataset.board;
    render();
  });
  search.addEventListener("input",()=>{state.query=search.value;displayPage=1;render()});
  async function loadPage(next) {
    if(loading || location.protocol==="file:") return;
    loading=true;loadError=false;
    if(state.feed==="latest") render();
    const controller = new AbortController(), timer=setTimeout(()=>controller.abort(),8000);
    try {
      const url = new URL("/pola/posts",platform);url.searchParams.set("page",next);url.searchParams.set("pageSize","20");
      const res=await fetch(url,{credentials:"omit",signal:controller.signal});
      if(!res.ok)throw new Error("posts");
      const {data,code}=await res.json();
      if(code!==0 || !Array.isArray(data?.items))throw new Error("posts");
      const fresh=data.items.map(normalizePost).filter(Boolean);
      posts=Array.from(new Map([...(next===1?[]:posts),...fresh].map(x=>[x.id,x])).values());
      page=next;hasMore=data.items.length>0&&next*20<data.total;
    } catch {
      loadError=true;
    } finally {
      clearTimeout(timer);loading=false;if(state.feed==="latest") render();
    }
  }
  more.addEventListener("click",()=>loadPage(page+1));
  for(const [id,step] of [["#feed-prev",-1],["#feed-next",1]]) $(id).addEventListener("click",()=>{
    displayPage+=step;render();$("#community-stream").scrollIntoView({block:"start"});feed.querySelector("h3 a")?.focus({preventScroll:true});
  });
  const dialog=$("#guide-dialog");
  let internalClose=false, guideOpener=null;
  function readGuide() {
    const guide=guides.find(g=>location.hash==="#guide="+g.id);
    if(!guide) {if(dialog.open){internalClose=true;dialog.close()}return;}
    const article=$("#guide-article"),heading=node("h2",null,guide.title);heading.id="guide-title";
    article.replaceChildren(node("small",null,guide.author),heading,node("p",null,guide.summary));
    for(const [h,p] of guide.sections)article.append(node("h3",null,h),node("p",null,p));
    article.append(link(guide.cta,guide.destination,"solid"));
    if(!dialog.open){guideOpener=document.activeElement;dialog.showModal()}
    dialog.scrollTop=0;
  }
  $(".guide-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener("close",()=>{if(!internalClose && location.hash.startsWith("#guide=")) history.replaceState(null,"",location.pathname+location.search);internalClose=false;if(guideOpener?.isConnected)guideOpener.focus({preventScroll:true})});
  addEventListener("hashchange",readGuide);render();readGuide();loadPage(1);
})();
