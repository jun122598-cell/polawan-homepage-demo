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
    like:'<path d="M7 10l4-7c2 0 2 2 2 3l-.5 3H19c1.2 0 2 .9 1.8 2.1l-1.4 7.5c-.2 1.1-1 1.8-2.2 1.8H7zM3 10h4v10H3z"/>',
    share:'<path d="M13 4l7 6-7 6v-4c-4.3 0-7.1 1.8-9 5 .3-6.3 3.2-9.2 9-9.5z"/>',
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
  const feed = $("#community-feed");
  const query = $("#community-query");
  const boardOptions = $("#board-options");
  const pageSize = 40;
  let posts = communityOfflinePosts;
  let board = "all";
  let page = 1;

  for (const [key,label] of Object.entries({all:"全部",...boards})) {
    const button = node("button",null,label);
    button.type = "button";
    button.dataset.board = key;
    boardOptions.append(button);
  }
  function topicLabels(post) {
    return (post.topics || []).map(topic => typeof topic === "string" ? topic : topic.name).filter(Boolean);
  }
  function action(label,iconKey,count,href) {
    const control = href ? link("",href) : node("button");
    if (!href) control.type = "button";
    const icon = node("i");
    icon.dataset.icon = iconKey;
    drawIcon(icon,iconKey);
    control.append(icon,document.createTextNode(count == null ? label : label+" "+count));
    return control;
  }
  async function copyPost(url,button) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      const input = node("textarea","copy-field");
      input.value = url;
      document.body.append(input);
      input.select();
      try { copied = document.execCommand("copy"); } catch {}
      input.remove();
      button.focus({preventScroll:true});
    }
    if (copied) {
      button.lastChild.textContent = "已复制";
      $("#feed-status").textContent = "帖子链接已复制";
      setTimeout(()=>{button.lastChild.textContent = "分享";},1800);
    } else {
      const field = document.createElement("input");
      field.value = url;
      field.readOnly = true;
      field.setAttribute("aria-label","复制帖子链接");
      button.replaceWith(field);
      field.select();
    }
  }
  function card(post) {
    const href = platform+"/community/post/"+encodeURIComponent(post.id);
    const titleText = post.title || post.summary || post.body;
    const author = post.authorName || "社区成员";
    const article = node("article","feed-card");
    const avatar = node("span","writer-symbol",Array.from(author)[0]);
    avatar.setAttribute("aria-hidden","true");
    const body = node("div","feed-body");
    const by = node("div","feed-byline",author);
    const date = node("time");
    date.dateTime = String(post.createdAt || "").slice(0,10);
    if (date.dateTime) {
      date.textContent = date.dateTime.replace(/^(\d{4})-(\d{2})-(\d{2})$/,(_,y,m,d)=>y+"年"+Number(m)+"月"+Number(d)+"日");
      by.append(date);
    }
    const title = node("h3");
    title.append(link(titleText,href));
    body.append(by,title);
    if (post.title && post.summary && post.summary !== post.title) body.append(node("p",null,post.summary));
    const tags = node("div","card-topics");
    if (boards[post.board]) tags.append(node("span",null,boards[post.board]));
    for (const topic of topicLabels(post)) tags.append(node("span","topic","# "+topic));
    const actions = node("div","post-metrics");
    const share = action("分享","share");
    share.addEventListener("click",()=>copyPost(href,share));
    const views = action("查看","eye",post.views ?? 0,href);
    views.className = "post-views";
    views.lastChild.textContent = (post.views ?? 0)+" 看过";
    views.setAttribute("aria-label","查看帖子，"+(post.views ?? 0)+" 次浏览");
    actions.append(action("点赞","like",post.likes ?? 0,href+"#:~:text=点赞"),action("评论","chat",post.comments ?? 0,href+"#comments"),action("收藏","star",post.stars ?? 0,href+"#:~:text=收藏"),share,views);
    body.append(tags,actions);
    article.append(avatar,body);
    return article;
  }
  function render() {
    const term = query.value.trim().toLocaleLowerCase();
    const filtered = posts.filter(post => {
      const text = [post.title,post.summary || post.body,post.authorName,boards[post.board],...topicLabels(post)].filter(Boolean).join(" ");
      return post.id && (post.title || post.summary || post.body) && !/demo|演示/i.test(text) && (board === "all" || post.board === board) && text.toLocaleLowerCase().includes(term);
    });
    const count = Math.ceil(filtered.length/pageSize);
    page = Math.min(Math.max(1,count),page);
    feed.replaceChildren(...filtered.slice((page-1)*pageSize,page*pageSize).map(card));
    if (!count) feed.append(node("p","feed-empty","没有符合条件的帖子"));
    for (const button of boardOptions.children) button.setAttribute("aria-pressed",String(button.dataset.board === board));
    $("#feed-pager").hidden = count <= 1;
    $("#feed-prev").disabled = page <= 1;
    $("#feed-next").disabled = page >= count;
    $("#feed-page").textContent = page+" / "+count;
    $("#feed-status").textContent = "共 "+filtered.length+" 条帖子";
  }
  boardOptions.addEventListener("click",event=>{
    const button = event.target.closest("button[data-board]");
    if (button) {board = button.dataset.board;page = 1;render();}
  });
  query.addEventListener("input",()=>{page=1;render();});
  for (const [id,step] of [["#feed-prev",-1],["#feed-next",1]]) {
    $(id).addEventListener("click",()=>{
      page += step;
      render();
      $("#community-stream").scrollIntoView({block:"start"});
      feed.querySelector("h3 a")?.focus({preventScroll:true});
    });
  }
  async function refresh() {
    const retry = $("#more-posts");
    retry.hidden = true;
    const all = new Map();
    try {
      let received = 0;
      for (let next=1;;next++) {
        const url = new URL("/pola/posts",platform);
        url.searchParams.set("page",next);
        url.searchParams.set("pageSize",String(pageSize));
        const response = await fetch(url,{credentials:"omit",signal:AbortSignal.timeout(8000)});
        if (!response.ok) throw new Error();
        const {data,code} = await response.json();
        if (code !== 0 || !Array.isArray(data?.items)) throw new Error();
        const previousSize = all.size;
        for (const post of data.items) all.set(post.id,post);
        received += data.items.length;
        if (!data.items.length || received >= data.total || previousSize === all.size) break;
      }
      posts = [...all.values()];
      render();
    } catch {retry.hidden = false;}
  }
  $("#more-posts").addEventListener("click",refresh);
  render();
  if (location.protocol !== "file:") refresh();
})();
