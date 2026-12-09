(() => {
  const platform = "https://dev.polawan.com";
  const boards = {demand:"需求帖", launch:"新品发布", review:"交付复盘", policy:"政策解读", field:"现场日志"};
  const icons = {
    imageFilled:'<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3.5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4.5 18l5.2-5.2 2.5 2.3 4.2-5L20 14.3V18z"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m4 17 5-5 3 3 4-6 5 7"/>',
    video:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4z"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M8.5 9h.1m6.8 0h.1"/>',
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
  const composer = $("#post-composer");
  const postText = $("#post-text");
  const postBoard = $("#post-board");
  const publish = composer.querySelector('[type="submit"]');
  const composeStatus = $("#compose-status");
  const mediaUrls = new Map();
  const reactionPrefix = "polawan.community.reaction.";
  const sessionReactions = new Map();
  let localPosts = [];
  let attachments = [];
  let saving = false;

  const entry = $("#composer-entry");
  const prompt = entry.querySelector(".composer-prompt");
  function showEditor(open) {
    entry.hidden = open;
    composer.hidden = !open;
    for (const button of entry.querySelectorAll("button")) button.setAttribute("aria-expanded",String(open));
    if (open) composeStatus.textContent = "";
    (open ? postText : prompt).focus({preventScroll:true});
  }
  entry.addEventListener("click",event => {
    const button = event.target.closest("button");
    if (!button) return;
    showEditor(true);
    if (button.classList.contains("entry-image")) $("#post-image").click();
  });
  composer.addEventListener("keydown",event => {
    if (event.key === "Escape" && !event.isComposing && !saving && !postText.value && !attachments.length && emojiList.hidden) {
      showEditor(false);
    }
  });

  function readReaction(key) {
    if (sessionReactions.has(key)) return sessionReactions.get(key);
    try { return localStorage.getItem(key) === "1"; }
    catch { return sessionReactions.get(key) || false; }
  }
  function reactionKey(id, kind) { return reactionPrefix + id + "." + kind; }
  function reaction(post, kind, label, field) {
    const key = reactionKey(post.id, kind);
    const button = action(label, kind);
    function paint(selected) {
      button.setAttribute("aria-pressed", String(selected));
      button.lastChild.textContent = (selected ? "已" : "") + label + " " + ((Number(post[field]) || 0) + Number(selected));
    }
    paint(readReaction(key));
    button.addEventListener("click", () => {
      const selected = button.getAttribute("aria-pressed") !== "true";
      try { if (selected) localStorage.setItem(key,"1"); else localStorage.removeItem(key); }
      catch { $("#feed-status").textContent = "未能保存此操作"; }
      sessionReactions.set(key, selected);
      paint(selected);
    });
    return button;
  }
  function openLocalStore() {
    return new Promise((resolve,reject) => {
      const request = indexedDB.open("polawan-community-posts",1);
      request.onupgradeneeded = () => request.result.createObjectStore("posts",{keyPath:"id"});
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function storedPosts(post) {
    const db = await openLocalStore();
    try {
      return await new Promise((resolve,reject) => {
        const tx = db.transaction("posts", post ? "readwrite" : "readonly");
        const store = tx.objectStore("posts");
        const request = post ? store.add(post) : store.getAll();
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error);
      });
    } finally { db.close(); }
  }
  function updateComposer() {
    $("#post-count").textContent = postText.value.length + " / 2000";
    publish.disabled = saving || !postText.value.trim();
  }
  for (const [key,label] of Object.entries(boards)) postBoard.add(new Option(label,key));
  postText.addEventListener("input",updateComposer);
  function showAttachments() {
    const list = $("#post-attachments");
    list.hidden = !attachments.length;
    list.replaceChildren(...attachments.map((file,index) => {
      const remove = node("button",null,file.name+" ×");
      remove.type = "button";
      remove.setAttribute("aria-label","移除"+file.name);
      remove.onclick = () => { attachments.splice(index,1); showAttachments(); };
      return remove;
    }));
  }
  for (const button of composer.querySelectorAll("[data-pick]")) {
    const type = button.dataset.pick;
    const input = $("#post-"+type);
    button.onclick = () => input.click();
    input.onchange = () => {
      attachments.push(...Array.from(input.files).filter(file => file.type.startsWith(type+"/")));
      input.value = "";
      showAttachments();
    };
  }
  const emojiList = $("#emoji-list");
  const emojiToggle = $("#emoji-toggle");
  function toggleEmoji(open) {
    emojiList.hidden = !open;
    emojiToggle.setAttribute("aria-expanded",String(open));
  }
  emojiToggle.onclick = () => toggleEmoji(emojiList.hidden);
  for (const emoji of ["🙂","👍","🎉","💡","❤️","🚀"]) {
    const button = node("button",null,emoji);
    button.type = "button";
    button.onclick = () => {
      const {selectionStart:start,selectionEnd:end} = postText;
      if (postText.value.length - end + start + emoji.length <= postText.maxLength) postText.setRangeText(emoji,start,end,"end");
      toggleEmoji(false);
      postText.focus();
      updateComposer();
    };
    emojiList.append(button);
  }
  composer.addEventListener("submit",async event => {
    event.preventDefault();
    const body = postText.value.trim();
    if (!body || saving) return;
    saving = true;
    updateComposer();
    const controls = [...composer.elements].filter(control => control !== publish);
    controls.forEach(control => { control.disabled = true; });
    const time = new Date();
    const post = {id:"local-"+time.getTime()+"-"+Math.random().toString(36).slice(2),isLocal:true,
      body,board:postBoard.value,createdAt:time.toISOString(),authorName:"我",media:attachments.slice()};
    try {
      await storedPosts(post);
      localPosts.unshift(post);
      board = "all"; page = 1; query.value = "";
      postText.value = ""; attachments = []; showAttachments(); toggleEmoji(false);
      render();
      showEditor(false);
      $("#feed-status").textContent = "帖子已保存";
    } catch {
      composeStatus.textContent = "未能保存，请重试。";
    } finally {
      controls.forEach(control => { control.disabled = false; });
      saving = false;
      updateComposer();
    }
  });
  storedPosts().then(items => {
    const merged = new Map([...items,...localPosts].map(post=>[post.id,post]));
    localPosts = [...merged.values()].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
    render();
  }).catch(()=>{});
  window.addEventListener("storage",event=>{
    if (event.key === null) { sessionReactions.clear(); render(); }
    else if (event.key.startsWith(reactionPrefix)) { sessionReactions.delete(event.key); render(); }
  });
  const followPrefix = "polawan.community.follow.";
  const followChanges = new Map();
  const savedCreators = new Map(communityOfflineCreators.map(creator => [creator.id,creator]));
  let creators = communityOfflineCreators;

  function follows(id) {
    if (followChanges.has(id)) return followChanges.get(id);
    try {
      const saved = localStorage.getItem(followPrefix+id);
      if (saved !== null) return saved === "1";
    } catch {}
    return savedCreators.has(id);
  }
  function paintFollow(button,creator) {
    const following = follows(creator.id);
    button.textContent = following ? "已关注 ✓" : "关注";
    button.setAttribute("aria-label",(following ? "已关注 " : "关注 ")+creator.name);
    button.setAttribute("aria-pressed",String(following));
  }
  function showCreators() {
    const list = $("#rail-creators");
    const rows = creators.slice(0,3).map(creator => {
      const row = node("li","rail-creator");
      const avatar = node("span","rail-avatar",Array.from(creator.name)[0]);
      avatar.setAttribute("aria-hidden","true");
      if (creator.asset || creator.avatarPath) {
        const img = document.createElement("img");
        img.alt = "";
        img.onerror = () => { avatar.textContent = Array.from(creator.name)[0]; };
        const address = new URL(creator.avatarPath || "/",platform);
        if (creator.asset || ["https:","http:"].includes(address.protocol)) {
          img.src = creator.asset || address.href;
          avatar.replaceChildren(img);
        }
      }
      const info = node("div");
      info.append(node("strong",null,creator.name),node("small",null,creator.count+" 个工具作品"));
      const button = node("button","rail-follow");
      button.type = "button";
      paintFollow(button,creator);
      button.onclick = () => {
        const selected = !follows(creator.id);
        followChanges.set(creator.id,selected);
        try { localStorage.setItem(followPrefix+creator.id,selected ? "1" : "0"); } catch {}
        paintFollow(button,creator);
      };
      row.append(avatar,info,button);
      return row;
    });
    list.replaceChildren(...rows);
    if (!rows.length) list.append(node("li","rail-empty","暂无推荐创作者"));
    $("#rail-creator-count").textContent = String(creators.length);
  }
  function showTopics(topics) {
    const container = $("#rail-topics");
    container.replaceChildren(...topics.slice(0,3).map(topic => {
      const button = node("button","rail-topic");
      button.type = "button";
      button.append(node("span",null,"# "+topic.name),node("small",null,(topic.postCount ?? 0)+" 条帖子"));
      button.onclick = () => {
        query.value = topic.name; board = "all"; page = 1;
        render();
        feed.scrollIntoView({block:"start"});
      };
      return button;
    }));
    if (!topics.length) container.append(node("p","rail-empty","暂无热门话题"));
    $("#rail-topic-count").textContent = String(topics.length);
  }
  async function railData(path) {
    const response = await fetch(new URL(path,platform),{credentials:"omit",signal:AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error();
    const result = await response.json();
    if (result.code !== 0) throw new Error();
    return result.data;
  }
  async function refreshCreators() {
    const works = new Map();
    for (let next=1;;next++) {
      const data = await railData("/pola/market/works?category=tool&pageSize=100&page="+next);
      if (!Array.isArray(data?.items)) return;
      const previous = works.size;
      for (const work of data.items) works.set(work.id,work);
      if (!data.items.length || works.size === previous || works.size >= data.total) break;
    }
    const byAuthor = new Map();
    for (const work of works.values()) {
      if (work.category !== "tool") continue;
      const name = work.author || work.providerName;
      if (!name) continue;
      const id = String(work.providerUserId ?? name);
      if (byAuthor.has(id)) { byAuthor.get(id).count++; continue; }
      const cached = savedCreators.get(id);
      byAuthor.set(id,{id,name,count:1,avatarPath:work.providerAvatar,
        asset:cached && cached.avatarPath === work.providerAvatar ? cached.asset : null});
    }
    creators = [...byAuthor.values()].sort((a,b) => b.count-a.count);
    showCreators();
  }
  window.addEventListener("storage",event=>{
    if (event.key === null) { followChanges.clear(); showCreators(); }
    else if (event.key.startsWith(followPrefix)) {
      followChanges.delete(event.key.slice(followPrefix.length));
      showCreators();
    }
  });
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
  const replyPrefix = "polawan.community.reply.";
  const threads = new Map();
  const drafts = new Map();
  const openThreads = new Set();
  const ownReplies = new Map();
  const offlineReplies = new Map(communityOfflinePosts.map(post => [post.id,post.commentList || []]));

  function rememberReply(reply) {
    if (!reply || typeof reply.body !== "string" || !reply.id || !reply.postId) return;
    if (!ownReplies.has(reply.postId)) ownReplies.set(reply.postId,new Map());
    ownReplies.get(reply.postId).set(reply.id,reply);
  }
  try {
    for (let i=0;i<localStorage.length;i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(replyPrefix)) {
        try { rememberReply(JSON.parse(localStorage.getItem(key))); } catch {}
      }
    }
  } catch {}
  function replyCount(post) {
    return (Number(post.comments) || 0) + (ownReplies.get(post.id)?.size || 0);
  }
  function paintThread(post, panel, button) {
    button.lastChild.textContent = "评论 " + replyCount(post);
    if (panel.hidden) return;
    const state = threads.get(post.id);
    const existing = state?.items ?? offlineReplies.get(post.id) ?? [];
    const own = [...(ownReplies.get(post.id)?.values() || [])];
    const list = panel.querySelector(".thread-list");
    list.replaceChildren(...[...existing,...own].map(reply => {
      const li = node("li");
      li.append(node("strong",null,reply.authorName || "社区成员"),node("p",null,
        (reply.replyToName ? "回复 "+reply.replyToName+"：" : "")+reply.body));
      return li;
    }));
    panel.querySelector(".thread-load").textContent = !existing.length && Number(post.comments) > 0
      ? (state?.pending ? "正在加载评论…" : state?.failed ? "已有评论暂时无法加载" : "") : "";
  }
  function redrawThread(post) {
    const button = document.getElementById("reply-toggle-"+post.id);
    const panel = document.getElementById("replies-"+post.id);
    if (button && panel) paintThread(post,panel,button);
  }
  async function loadThread(post) {
    if (post.isLocal || location.protocol === "file:" || !Number(post.comments)) return;
    const state = threads.get(post.id) || {};
    if (state.pending || state.items) return;
    state.pending = true;
    state.failed = false;
    threads.set(post.id,state);
    redrawThread(post);
    try {
      const response = await fetch(platform+"/pola/posts/"+encodeURIComponent(post.id),{credentials:"omit",signal:AbortSignal.timeout(8000)});
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (result.code !== 0 || !Array.isArray(result.data?.commentList)) throw new Error();
      state.items = result.data.commentList.filter(reply => !reply.hidden && typeof reply.body === "string");
    } catch { state.failed = true; }
    finally { state.pending = false; redrawThread(post); }
  }
  function makeThread(post) {
    const button = action("评论","chat",replyCount(post));
    button.id = "reply-toggle-"+post.id;
    const panel = node("section","post-thread");
    panel.id = "replies-"+post.id;
    panel.setAttribute("aria-label","帖子评论");
    panel.hidden = !openThreads.has(post.id);
    button.setAttribute("aria-controls",panel.id);
    button.setAttribute("aria-expanded",String(!panel.hidden));
    const list = node("ul","thread-list");
    const loadMessage = node("p","thread-load");
    const form = node("form","thread-form");
    const field = node("textarea");
    field.id = "reply-input-"+post.id;
    field.setAttribute("aria-label","写评论");
    field.placeholder = "写下你的评论…";
    field.maxLength = 2000;
    field.rows = 2;
    field.value = drafts.get(post.id) || "";
    const send = node("button","thread-send solid small","发表评论");
    send.type = "submit";
    send.disabled = !field.value.trim();
    const notice = node("small","thread-notice");
    notice.setAttribute("role","status");
    field.oninput = () => {
      drafts.set(post.id,field.value);
      send.disabled = !field.value.trim();
      notice.textContent = "";
    };
    form.onsubmit = event => {
      event.preventDefault();
      const text = field.value.trim();
      if (!text) return;
      const id = Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
      const reply = {id,postId:post.id,authorName:"我",body:text};
      try { localStorage.setItem(replyPrefix+id,JSON.stringify(reply)); }
      catch { notice.textContent = "未能保存，请重试。"; return; }
      rememberReply(reply);
      drafts.delete(post.id);
      field.value = "";
      send.disabled = true;
      notice.textContent = "评论已保存";
      paintThread(post,panel,button);
      field.focus({preventScroll:true});
    };
    form.append(field,notice,send);
    panel.append(list,loadMessage,form);
    button.onclick = () => {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded",String(!panel.hidden));
      if (panel.hidden) { openThreads.delete(post.id); return; }
      openThreads.add(post.id);
      paintThread(post,panel,button);
      field.focus({preventScroll:true});
      loadThread(post);
    };
    paintThread(post,panel,button);
    return {button,panel};
  }
  window.addEventListener("storage",event=>{
    if (!event.key?.startsWith(replyPrefix) || !event.newValue) return;
    try {
      const reply = JSON.parse(event.newValue);
      rememberReply(reply);
      const post = [...posts,...localPosts].find(p=>p.id===reply.postId);
      if (post) redrawThread(post);
    } catch {}
  });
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
    if (post.isLocal) {
      title.className = "local-post-text";
      title.textContent = titleText;
    } else title.append(link(titleText,href));
    body.append(by,title);
    if (post.title && post.summary && post.summary !== post.title) body.append(node("p",null,post.summary));
    if (post.isLocal && post.media?.length) {
      const gallery = node("div","post-gallery");
      post.media.forEach((file,index) => {
        const key = post.id + "/" + index;
        if (!mediaUrls.has(key)) mediaUrls.set(key,URL.createObjectURL(file));
        const isVideo = file.type.startsWith("video/");
        const item = node(isVideo ? "video" : "img");
        if (isVideo) { item.controls = true; item.preload = "metadata"; }
        else { item.alt = file.name; item.loading = "lazy"; }
        item.src = mediaUrls.get(key);
        gallery.append(item);
      });
      body.append(gallery);
    }
    const tags = node("div","card-topics");
    if (boards[post.board]) tags.append(node("span",null,boards[post.board]));
    for (const topic of topicLabels(post)) tags.append(node("span","topic","# "+topic));
    const actions = node("div","post-metrics");
    const views = node("span","post-views");
    const eye = node("i");
    eye.dataset.icon = "eye";
    drawIcon(eye,"eye");
    views.append(eye,document.createTextNode((post.views ?? 0)+" 看过"));
    actions.append(reaction(post,"like","点赞","likes"));
    const thread = makeThread(post);
    actions.append(thread.button);
    actions.append(reaction(post,"star","收藏","stars"));
    if (!post.isLocal) {
      const share = action("分享","share");
      share.addEventListener("click",()=>copyPost(href,share));
      actions.append(share);
    }
    actions.append(views);
    body.append(tags,actions,thread.panel);
    article.append(avatar,body);
    return article;
  }
  function render() {
    $("#rail-post-count").textContent = String(posts.length+localPosts.length);
    const term = query.value.trim().toLocaleLowerCase();
    const filtered = [...localPosts,...posts].filter(post => {
      const text = [post.title,post.summary || post.body,post.authorName,boards[post.board],...topicLabels(post)].filter(Boolean).join(" ");
      return post.id && (post.title || post.summary || post.body) && (post.isLocal || !/demo|演示/i.test(text)) && (board === "all" || post.board === board) && text.toLocaleLowerCase().includes(term);
    });
    const count = Math.ceil(filtered.length/pageSize);
    page = Math.min(Math.max(1,count),page);
    const editor = document.activeElement;
    const caret = editor?.matches(".thread-form textarea") ? [editor.id,editor.selectionStart,editor.selectionEnd] : null;
    feed.replaceChildren(...filtered.slice((page-1)*pageSize,page*pageSize).map(card));
    if (caret) {
      const field = document.getElementById(caret[0]);
      if (field) { field.focus({preventScroll:true}); field.setSelectionRange(caret[1],caret[2]); }
    }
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
  showCreators();
  showTopics([]);
  if (location.protocol !== "file:") {
    refresh();
    refreshCreators().catch(()=>{});
    railData("/pola/community/topics?limit=8").then(topics=>{
      if (Array.isArray(topics)) showTopics(topics.filter(topic=>topic?.name));
    }).catch(()=>{});
  }
})();
