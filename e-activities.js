(() => {
  const platform = "https://dev.polawan.com";
  const api = platform + "/pola/portal_activities/public/activities";
  const groups = ["open","pending","past"], pageSize = 20;
  const pages = {open:1,pending:1,past:1};
  const knownImages = new Set(activitySnapshot.map(event => event.eventId));
  const $ = selector => document.querySelector(selector);
  const el = (tag,cls,text) => { const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n };
  const join = values => values.filter(Boolean).join(" · ");
  const day = () => new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  let today=day(), events=[], activeEvent="", slides=[], currentSlide=0, timer=0, onScreen=true;
  const still=matchMedia("(prefers-reduced-motion: reduce)");
  const hero=$("#activities-stage"), dialog=$(".event-dialog");
  function section(e) {
    if (e.progress==="ended" || (e.endDate && e.endDate<today)) return "past";
    if (!e.startDate || e.progress==="date_tbd") return "pending";
    return "open";
  }
  function status(e) {
    const group=section(e);
    if(group==="pending")return "日期待定";
    if(group==="past")return "已结束";
    if(e.signupDeadline && e.signupDeadline.slice(0,10)<today)return e.startDate<=today?"进行中":"报名已截止";
    return e.startDate>today?"即将开始":"进行中";
  }
  function name(e) {
    if(e.eventId==="c9a16b2a-b419-4d39-acc9-046507e8c79e")return "市民技能课堂 · 身边的 AI 课";
    return e.title.replace("第si讲","第四讲");
  }
  function dateText(e) {return e.startDate ? e.startDate+(e.endDate&&e.endDate!==e.startDate?" 至 "+e.endDate:""):"日期待定"}
  function prepare(items) {
    const seen=new Set();
    return items.filter(e=>{
      if(!e || !/^[a-zA-Z0-9_-]+$/.test(e.eventId)||!e.title||/demo|演示|验收样例/i.test(e.title)||seen.has(e.eventId))return false;
      seen.add(e.eventId);return true;
    });
  }
  function image(e) {
    const wrap=el("span","event-img"), img=el("img");img.alt="";img.loading="lazy";
    if(knownImages.has(e.eventId))img.src="assets/activities/"+e.eventId+".jpg";
    else if(e.coverUrl && location.protocol!=="file:")img.src=api+"/"+encodeURIComponent(e.eventId)+"/cover";
    else return wrap;
    img.addEventListener("error",()=>img.remove(),{once:true});wrap.append(img);return wrap;
  }
  function detail(e) {
    activeEvent=e.eventId;const body=$("#event-detail"), title=el("h2",null,name(e));title.id="event-detail-title";
    body.replaceChildren(el("span","event-status "+section(e),status(e)),title);
    if(e.summary)body.append(el("p",null,e.summary));
    const dl=el("dl");for(const [key,value] of [["活动日期",dateText(e)],["时间",join([e.startTime,e.endTime])],["地点",join([e.city,e.venue])],["活动形式",e.format],["活动类型",e.category],["主办方",e.organizers?.join("、")],["报名截止",e.signupDeadline]]) {
      if(value)dl.append(el("dt",null,key),el("dd",null,value));
    }
    const a=el("a","solid","前往平台活动详情");a.href=platform+"/activities/"+encodeURIComponent(e.eventId);
    body.append(dl,a);if(!dialog.open)dialog.showModal();
  }
  $(".event-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{activeEvent="";schedule()});
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  function card(e,main) {
    const b=el("button","event-card");b.type="button";b.dataset.eventId=e.eventId;
    const info=el("span","event-info");
    info.append(el("span","event-status "+section(e),status(e)),el("strong","event-title",name(e)));
    if(main && e.summary)info.append(el("span","event-summary",e.summary));
    info.append(el("span","event-meta",join([e.city,e.format,e.category])),el("span","event-meta",dateText(e)));
    b.append(image(e),info);b.addEventListener("click",()=>detail(e));return b;
  }
  function pastCard(e) {
    const b=el("button","past-card");b.type="button";b.dataset.eventId=e.eventId;
    const info=el("span","past-main");info.append(el("span","event-title",name(e)),el("span","event-meta",join([e.format,e.city,e.venue,e.category])));
    b.append(el("span","past-time",e.startTime||"时间待定"),info,image(e));b.addEventListener("click",()=>detail(e));return b;
  }
  function renderSection(group) {
    let pool=events.filter(e=>section(e)===group);
    if(group==="past") {
      pool=pool.filter(e=>(!$("#archive-city").value||e.city===$("#archive-city").value)&&(!$("#archive-format").value||e.format===$("#archive-format").value));
      pool.sort((a,b)=>(b.startDate||"").localeCompare(a.startDate||"")||(a.startTime||"").localeCompare(b.startTime||""));
    } else if(group==="open")pool.sort((a,b)=>(a.startDate||"").localeCompare(b.startDate||""));
    const count=Math.ceil(pool.length/pageSize);pages[group]=Math.max(1,Math.min(pages[group],count));
    const visible=pool.slice((pages[group]-1)*pageSize,pages[group]*pageSize),list=$("#"+group+"-list");list.replaceChildren();
    list.classList.toggle("only-open",group==="open"&&pool.length===1);
    if(!visible.length)list.append(el("p","act-empty",group==="past"?"没有符合条件的往期活动":"当前没有"+(group==="open"?"可参加":"待定")+"的活动"));
    let date="",block;
    for(const e of visible){
      if(group!=="past"){list.append(card(e,group==="open"&&pool.length===1));continue}
      if(!block||date!==e.startDate){date=e.startDate;block=el("div","timeline-day");block.append(el("h3","date-heading",date?date.replace(/^(\d{4})-(\d{2})-(\d{2})$/,(_,y,m,d)=>y+" 年 "+Number(m)+" 月 "+Number(d)+" 日"):"日期待定"));list.append(block)}
      block.append(pastCard(e));
    }
    const pager=$("#"+group+"-pager");pager.hidden=count<=1;pager.replaceChildren();
    if(count<2)return;
    const prev=el("button",null,"上一页"),next=el("button",null,"下一页");
    for(const [b,delta] of [[prev,-1],[next,1]]){b.type="button";b.disabled=pages[group]+delta<1||pages[group]+delta>count;b.addEventListener("click",()=>{pages[group]+=delta;renderSection(group);const sec=list.closest("section");sec.scrollIntoView({block:"start"});list.querySelector("button")?.focus({preventScroll:true})})}
    pager.append(prev,el("span",null,pages[group]+" / "+count),next);
  }
  function filterOptions(id,key,label){
    const select=$(id),value=select.value;
    const options=[...new Set(events.filter(e=>section(e)==="past").map(e=>e[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"zh"));
    select.replaceChildren(new Option(label,""),...options.map(x=>new Option(x,x)));select.value=options.includes(value)?value:"";
  }
  for(const id of ["#archive-city","#archive-format"])$(id).addEventListener("change",()=>{pages.past=1;renderSection("past")});
  const copy = $("#event-slide-copy");
  const film = $("#event-film");
  const dots = $("#slide-dots");
  let requestedSlide = 0, transition = 0;

  function schedule() {
    clearTimeout(timer);
    if (still.matches || !onScreen || document.hidden || dialog.open) return;
    if (slides.length > 1 && !hero.querySelector(":focus-visible")) {
      timer = setTimeout(() => showSlide(requestedSlide + 1, true), 7300);
    }
  }
  function playback() {
    if (still.matches || !onScreen || document.hidden) film.pause();
    else film.play().catch(() => {});
    schedule();
  }
  function paintSlide(e) {
    const titles = {
      "c9a16b2a-b419-4d39-acc9-046507e8c79e":["市民技能课堂，","身边的 AI 课。"],
      "9cea7d5f-c97a-474a-90f1-7ca13e14139d":["一人公司，","OPC 的道与术。"],
      "294a6fc9-57d3-4b76-b44d-a96d06ebaa24":["1024 北京，","FDE 生态合作沙龙。"]
    };
    const [accent, title] = titles[e.eventId] || [e.category || "市场活动", name(e)];
    $("#event-hero-title").replaceChildren(el("em", null, accent), el("br"), document.createTextNode(title));
    $("#event-lead").textContent = e.eventId.startsWith("c9a16b2a") ? "走进海淀 AI 原点社区，了解 AI 工具与漫剧创作。" : join([e.city, status(e), ...(e.tags || []).slice(0,2)]);
    const action = $("#hero-event-link");
    action.href = platform + "/activities/" + encodeURIComponent(e.eventId);
    action.textContent = section(e) === "past" ? "回顾活动" : "查看活动";
  }
  async function showSlide(index, animate) {
    if (!slides.length) return;
    const next = (index + slides.length) % slides.length;
    const revision = ++transition;
    clearTimeout(timer);
    requestedSlide = next;
    delete copy.dataset.slideMotion;
    if (animate && !still.matches && next !== currentSlide) {
      copy.dataset.slideMotion = "out";
      const leaving = copy.getAnimations().find(a => a.animationName === "plaza-copy-leave");
      if (leaving) await leaving.finished.catch(() => {});
      if (revision !== transition) return;
      copy.dataset.slideMotion = "in";
    }
    currentSlide = next;
    paintSlide(slides[next]);
    if (dots.children.length !== slides.length) {
      dots.replaceChildren(...slides.map((_, i) => {
        const dot = el("button"); dot.type = "button";
        dot.addEventListener("click", () => showSlide(i, true));
        return dot;
      }));
    }
    slides.forEach((s, i) => {
      dots.children[i].setAttribute("aria-label", "展示" + name(s));
      dots.children[i].setAttribute("aria-pressed", String(i === next));
    });
    schedule();
  }
  dots.addEventListener("keydown", event => {
    if (!["ArrowRight","ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const i=(requestedSlide+(event.key==="ArrowRight"?1:-1)+slides.length)%slides.length;
    dots.children[i].focus();
    showSlide(i,true);
  });
  $("#hero-event-link").addEventListener("click",e=>{if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!slides.length)return;e.preventDefault();detail(slides[currentSlide])});
  hero.addEventListener("focusin",schedule);hero.addEventListener("focusout",()=>setTimeout(schedule,0));
  let touch=null;hero.addEventListener("touchstart",e=>{touch=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});hero.addEventListener("touchend",e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)showSlide(requestedSlide+(dx<0?1:-1),true);touch=null},{passive:true});
  new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;playback()}).observe(hero);
  still.addEventListener("change",playback);document.addEventListener("visibilitychange",()=>{const now=day();if(now!==today){today=now;update(events)}playback()});
  function update(data){
    events=prepare(data);filterOptions("#archive-city","city","全部城市");filterOptions("#archive-format","format","全部形式");
    for(const group of groups)renderSection(group);
    const previous=slides[currentSlide]?.eventId;
    slides=[events.find(e=>section(e)==="open"),events.find(e=>e.eventId.startsWith("9cea7d5f")&&section(e)==="pending")||events.find(e=>section(e)==="pending"),events.find(e=>e.eventId.startsWith("294a6fc9")&&section(e)==="past")||events.find(e=>section(e)==="past")].filter(Boolean);
    if(slides.length)showSlide(Math.max(0,slides.findIndex(e=>e.eventId===previous)),false);
    else{$("#event-hero-title").textContent="市场活动";$("#event-lead").textContent="浏览课程、沙龙与企业交流活动。";$("#hero-event-link").href="#open-events"}
    $(".hero-switch").hidden=slides.length<2;
    if(activeEvent){const selected=events.find(e=>e.eventId===activeEvent);if(selected)detail(selected)}
  }
  update(activitySnapshot);
  if(location.protocol!=="file:")fetch(api,{credentials:"omit",signal:AbortSignal.timeout(8500)}).then(r=>r.ok?r.json():null).then(j=>{if(j?.code===0&&Array.isArray(j.data?.items))update(j.data.items)}).catch(()=>{});
})();
