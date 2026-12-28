/* 官网的伙伴目录和影片章节属于独立示例，复制或下载后不依赖站点运行时。 */
window.PWKitEco = function (sample, id) {
  if (!['dev-film','dev-lookup','dev-results','dev-faq','dev-community-link'].includes(id)) return sample;
  const clean = text => text.replace(/ data-part="\d+"/g, '');
  const script = fn => '(' + fn.toString() + ')();';
  const base = `
.stage { --pw-brand:#2450ff; font-family:"PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif; color:#191c21; min-width:0 }
@media (prefers-reduced-motion:reduce) {
  *,*::before,*::after { transition:none!important; animation:none!important }
}`;
  const actions = `
.ep-primary,.ep-secondary {
  position:relative; display:inline-flex; align-items:center; justify-content:center;
  gap:12px; height:44px; padding:0 14px; border-radius:999px; font-weight:500;
  overflow:hidden; white-space:nowrap; transition:box-shadow .25s;
}
.ep-primary { color:white; background:linear-gradient(24.254deg,#7250ff 30.6%,#2865ff 73.88%,#0c95f8 105.22%) }
.ep-primary::after {
  content:""; position:absolute; inset:0; opacity:0; pointer-events:none;
  background:radial-gradient(ellipse at var(--mx,50%) var(--my,60%),#ffffff50,transparent 80%);
  transition:opacity .3s;
}
.ep-primary:is(:hover,:focus-visible)::after { opacity:1 }
.ep-secondary { color:var(--pw-brand); border:1px solid currentColor }
:is(.ep-primary,.ep-secondary):is(:hover,:focus-visible) { box-shadow:0 12px 30px #3566eb36 }`;
  const help = `
.ep-help { background:white; padding:5px }
.ep-help h2 { font-size:27px; line-height:1.35; font-weight:600 }
.ep-help p { margin-top:14px; font-size:14px; line-height:1.8; color:#575d68; text-wrap:pretty }
.ep-help a { color:var(--pw-brand); font-weight:500 }
.ep-help a:is(:hover,:focus-visible) { text-decoration:underline; text-underline-offset:4px }
@media(max-width:480px) { .ep-help h2 { font-size:24px } }`;
  const out = { ...sample, flow:true, css:base, html:clean(sample.html), js:'' };
  if (id === 'dev-community-link') {
    out.html = '<section class="ep-help">\n' + out.html + '\n</section>';
    out.css += help + `
.ep-help-community { border-top:1px solid #e3e6eb; padding-top:32px }
.ep-help-community a { display:inline-flex; align-items:center; gap:6px; margin-top:18px; font-size:16px; line-height:28px }
.ep-help-community svg { transition:transform .25s ease }
.ep-help-community a:is(:hover,:focus-visible) svg { transform:translateX(3px) }
@media(max-width:480px) { .ep-help-community { padding-top:26px } }`;
    out.hint = '悬停或用 Tab 键聚焦「前往社区」，查看下划线和箭头动效。点击进入社区首页。';
    return out;
  }
  if (id === 'dev-faq') {
    // Use the original questions and preserve the dashboard and plugin destinations.
    const panel = document.createElement('template');
    panel.innerHTML = out.html;
    const questions = panel.content.querySelectorAll('details');
    questions.forEach((item,i) => { item.open = i===1; });
    const links = panel.content.querySelectorAll('a');
    links.forEach((link,i) => {
      link.setAttribute('href',i===0?'https://dev-developer.callwan.cn/dashboard':'https://dev-developer.callwan.cn/my/plugins');
      link.target = '_blank';
      link.rel = 'noopener';
    });
    out.html = '<section class="ep-help">\n'+panel.innerHTML+'\n</section>';
    out.height = 509;
    out.css += help + `
.ep-help-faq h2 { margin-bottom:12px }
.ep-help-faq details { border-bottom:1px solid #e3e6eb }
.ep-help-faq summary {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  padding:17px 0; font-size:16px; font-weight:500; line-height:1.5;
  list-style:none; cursor:pointer; transition:color .2s;
}
.ep-help-faq summary::-webkit-details-marker { display:none }
.ep-help-faq summary::after {
  content:""; flex:none; width:16px; height:16px; margin-right:4px;
  background:linear-gradient(currentColor 0 0) center/100% 1.5px no-repeat,
    linear-gradient(currentColor 0 0) center/1.5px 100% no-repeat;
  transition:background-size .24s ease;
}
.ep-help-faq details[open] summary::after { background-size:100% 1.5px,1.5px 0 }
.ep-help-faq summary:is(:hover,:focus-visible),.ep-help-faq details[open] summary { color:var(--pw-brand) }
.ep-help-faq details p { margin:0; padding:0 30px 22px 0 }
@media(max-width:480px) { .ep-help-faq details p { padding-right:14px } }`;
    out.js = script(function faq() {
      // Older browsers do not implement the native exclusive details group.
      const questions = document.querySelectorAll('details[name="ep-help-faq"]');
      questions.forEach(item => item.addEventListener('toggle', () => {
        if (item.open) questions.forEach(other => { if (other !== item) other.open = false; });
      }));
    });
    out.hint = '点击问题或聚焦后按回车键切换答案。再次点击当前问题可全部收起。';
    return out;
  }
  if (id === 'dev-lookup' || id === 'dev-results') {
    const results = id==='dev-results';
    const form = clean(window.PWParts['dev-lookup'][2]).replace('aria-labelledby="ep-help-lookup"','aria-label="伙伴查询"');
    out.html = '<section class="ep-help">\n'+form+`
    <div class="ep-help-quick" role="group" aria-label="快速查询伙伴">
      <button type="button" data-ep-q="知行智能">知行智能</button>
      <button type="button" data-ep-q="声智">声智</button>
      <button type="button" data-ep-q="法务精灵">法务精灵</button>
      <button type="button" data-ep-q="林一">林一</button>
    </div>
    <div id="epQOut" class="ep-help-results" role="status" aria-live="polite" aria-atomic="true"></div>
    <template id="empty-partners">
      <div class="pw-state pw-state--inline">
        <img src="./assets/states/search.svg" width="88" height="88" alt="">
        <strong>没有找到相关伙伴</strong>
        <p>换个名称或服务关键词试试。</p>
        <button type="button" data-reset-query>重新搜索</button>
      </div>
    </template>
</section>`;
    if (results) out.html = out.html.replace('id="epQ"', 'id="epQ" value="知行智能"');
    out.height = results ? 228 : 100;
    out.css += actions + help + `
.ep-help form { display:flex; gap:12px }
.ep-help-field {
  display:flex; align-items:center; gap:10px; flex:1; min-width:0; padding-inline:16px;
  border:1px solid #cfd4de; border-radius:8px; color:#767e8e; transition:border-color .2s,box-shadow .2s;
}
.ep-help-field:focus-within { border-color:var(--pw-brand); box-shadow:0 0 0 3px #2865ff1a; color:var(--pw-brand) }
.ep-help-field:has([aria-invalid=true]) { border-color:#ef4033; box-shadow:0 0 0 3px #ef403310 }
.ep-help-field svg { flex:none }
.ep-help-field input { font-size:16px; height:46px; width:100%; min-width:0; outline:none; color:#17191d }
.ep-help-field input::placeholder { font-size:14px; color:#798090 }
#epQBtn { background:#091221; width:106px; height:48px; font-size:16px }
.ep-help-quick { display:flex; align-items:center; gap:4px 20px; flex-wrap:wrap; margin-top:12px }
.ep-help-quick button { font-size:14px; color:#555d6a; line-height:30px; transition:color .2s }
.ep-help-quick button:is(:hover,:focus-visible) { color:var(--pw-brand) }
.ep-help-results:not(:empty) { margin-top:18px; color:#4d5663; font-size:14px; line-height:1.65 }
.ep-help-results ul { list-style:none; margin:8px 0 }
.ep-help-results li { display:flex; flex-wrap:wrap; gap:3px 14px; padding:12px 0; border-bottom:1px solid #e5e8ef }
.ep-help-results strong { font-weight:600; color:#17191d }
.ep-help-results small { display:block; margin-top:6px; font-size:13px; color:#646c79 }
.pw-field-error { color:#c83128 }
.pw-state { text-align:center; padding:10px 0 14px }
.pw-state img { display:block; margin:0 auto 8px }
.pw-state strong { font-size:16px }
.pw-state p { margin-top:4px }
[data-reset-query] { margin-top:14px; padding:7px 16px; border-radius:8px; color:white; background:var(--pw-brand) }
[data-reset-query]:hover { background:#1942e0 }
@media(max-width:480px) {
  .ep-help form { gap:8px }
  .ep-help-field { padding-inline:10px; gap:6px }
  #epQBtn { width:78px }
  .ep-help-quick { gap:4px 16px }
}`;
    out.js = script(function partnerLookup() {
      const root = document.querySelector('.ep-help');
      const field = root.querySelector('#epQ');
      const output = root.querySelector('#epQOut');
      const directory = [
        ['@知行智能', '开发者伙伴', '智能客服', '私有化部署 AI 接待 Agent AI 互动游戏工坊 园区企业服务台'],
        ['@声智', '开发者伙伴', '语音转写 · 会议纪要', '方言 AI 漫剧工场 门店营销工作台'],
        ['@法务精灵', '开发者伙伴', '合同审查', '合同风险审查 园区企业服务台 AI 漫剧工场'],
        ['林一', '开发者伙伴', '独立开发者 · 文案生成', '卖点提炼 海报文案 门店营销工作台'],
        ['周衡', '开发者伙伴', '软件服务商 · 门店接待', '门店预约接待 AI 接待 Agent'],
        ['阿哲', '开发者伙伴', 'AI 产品团队 · 票据识别', '发票识别 报销录入 企业直连 API 调用'],
        ['林蔚', '开发者伙伴', '行业顾问 · 资质初审', '企业资质初审 园区企业服务台'],
        ['某产业园区运营方', '分销伙伴', '园区服务商', '园区服务台 CallWan 服务入口 推荐企业客户'],
        ['李雯', '分销伙伴', '营销顾问', 'CallWan AI 营销需求 企业'],
        ['某企业服务渠道商', '分销伙伴', '渠道商', '企业客户 CallWan 新购 续费']
      ];
      const normalize = str => str.normalize('NFKC').toLowerCase().replace(/[@\s·]/g, '');
      function clear() {
        field.removeAttribute('aria-invalid');
        output.replaceChildren();
      }
      function lookup() {
        clear();
        const query = normalize(field.value);
        if (!query) {
          const error = document.createElement('span');
          error.className = 'pw-field-error';
          error.textContent = '请输入伙伴名称或服务内容。';
          output.append(error);
          field.setAttribute('aria-invalid','true');
          field.focus();
          return;
        }
        const matches = directory.filter(row => row.some(value => normalize(value).includes(query)));
        if (!matches.length) {
          output.append(document.querySelector('#empty-partners').content.cloneNode(true));
          output.querySelector('[data-reset-query]').onclick = () => { field.value=''; clear(); field.focus(); };
          return;
        }
        output.textContent = '找到 '+matches.length+' 位合作伙伴';
        const list = document.createElement('ul');
        for (const [name,type,service] of matches) {
          const item = document.createElement('li');
          const title = document.createElement('strong');
          title.textContent = name;
          item.append(title, type+' · '+service);
          list.append(item);
        }
        const note = document.createElement('small');
        note.textContent = '伙伴信息及在售服务以平台正式发布为准';
        output.append(list,note);
      }
      // The preview sandbox blocks native form submissions. Handle both paths locally.
      function search(event) {
        event.preventDefault();
        lookup();
      }
      root.querySelector('form').addEventListener('submit',search);
      root.querySelector('#epQBtn').addEventListener('click',search);
      field.addEventListener('keydown',event => {
        if (event.key==='Enter' && !event.isComposing && event.keyCode!==229) search(event);
      });
      field.addEventListener('input',clear);
      root.querySelectorAll('[data-ep-q]').forEach(button => {
        button.onclick = () => { field.value = button.dataset.epQ; lookup(); };
      });
      if (field.value) lookup();
    });
    out.hint = results ? '切换示例伙伴，或输入「AI」按回车查看多个结果。未匹配时可重新搜索。' : '输入伙伴名称或服务内容，按回车查询。也可以直接选择下方的伙伴。';
    return out;
  }

  out.html = `
<header class="ep-hero framed">
  <div class="ep-hero-inner">
    <div class="ep-film" aria-hidden="true">
      <canvas width="72" height="30"></canvas>
      <div class="ep-scene">
        <img src="./assets/callwan-intro.jpg" width="1280" height="532" alt="">
        <video muted playsinline loop preload="none" data-movie="./assets/callwan-workbench-1216.mp4" poster="./assets/callwan-intro.jpg"></video>
      </div>
    </div>
    <div class="ep-wrap ep-intro">
      <h1><strong>CallWan</strong> 开发者生态</h1>
      <p>开发者提交 AI 插件，按调用获得分成。分销伙伴推荐客户，成交后获得佣金。<br class="ep-wide">平台负责审核、产品封装、售前和交付，个人与企业均可加入</p>
      <div class="ep-actions">
        <a class="ep-primary" href="https://dev-developer.callwan.cn/login" target="_blank" rel="noopener">查看合作方式<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg></a>
        <a class="ep-secondary" href="https://dev-developer.callwan.cn/my/plugins" target="_blank" rel="noopener">提交插件</a>
      </div>
    </div>
    <div class="ep-controls">
      <div class="ep-chapters" role="group" aria-label="切换影片片段">
        <button type="button" aria-label="片段一，短剧创作" data-start="0" aria-current="true"></button>
        <button type="button" aria-label="片段二，拍卖现场" data-start="26.36"></button>
        <button type="button" aria-label="片段三，赛道" data-start="61.52"></button>
        <button type="button" aria-label="片段四，尾声" data-start="78.48"></button>
      </div>
      <button type="button" class="ep-play" aria-label="播放影片">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path class="play" d="M4 2l10 6-10 6z"/><path class="pause" d="M3 2h3v12H3zm7 0h3v12h-3z"/></svg>
      </button>
    </div>
  </div>
</header>`;
  out.css += actions + `
.ep-hero { --stage:380px; --side:80px; --surface:#faf9f7; position:relative; isolation:isolate; overflow:hidden; background:var(--surface) }
.ep-hero-inner { min-height:var(--stage); display:flex; align-items:center }
.ep-film { position:absolute; inset:0; z-index:-1; overflow:hidden; pointer-events:none }
.ep-film::after {
  content:""; position:absolute; inset:0;
  background:linear-gradient(90deg,var(--surface) 0% 30%,#faf9f7fc 37%,#faf9f7e3 41.5%,#faf9f794 48.5%,#faf9f721 55.6%,transparent 61.5%);
}
.ep-film canvas { display:none }
.ep-scene { position:absolute; right:0; top:0; width:75%; height:100% }
.ep-scene :is(img,video) { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:cover }
.ep-scene video { opacity:0; transition:opacity .42s }
.ep-scene .ep-playing { opacity:1 }
.ep-intro { margin-inline:auto; width:calc(100% - 2 * var(--side)); padding:48px 0 54px }
.ep-intro h1 { font-size:clamp(40px,3.05vw,54px); line-height:1.2963; font-weight:700; color:#16181b }
.ep-intro h1 strong { color:#4215bc; font:inherit }
.ep-intro p { margin:12px 0 26px; max-width:49%; font-size:15px; line-height:1.72; color:#2a2d32; text-wrap:pretty }
.ep-actions { display:flex; gap:16px; align-items:center; font-size:14px }
.ep-actions a { width:148px }
.ep-primary svg { width:16px; height:16px; flex:none; fill:none; stroke:currentColor; stroke-width:1.4; transition:transform .3s ease }
.ep-primary:is(:hover,:focus-visible) svg { transform:translate(2px,-2px) }
.ep-controls { position:absolute; bottom:9px; left:50%; transform:translateX(-50%); display:flex; align-items:center; gap:5px; color:#16181b }
.ep-controls button { height:32px; display:grid; place-items:center; border-radius:30px; transition:width .28s }
.ep-chapters { display:flex; align-items:center }
.ep-chapters button { width:22px }
.ep-chapters button::after { content:""; width:8px; height:8px; background:currentColor; opacity:.3; border-radius:40px; transition:opacity .25s,width .3s }
.ep-chapters button[aria-current=true] { width:35px }
.ep-chapters button[aria-current=true]::after { width:21px; opacity:1 }
.ep-chapters button:is(:hover,:focus-visible)::after { opacity:.95 }
.ep-play { width:32px }
.ep-play:hover { background:#2450ff18 }
.ep-play .pause,.ep-play.playing .play { display:none }
.ep-play.playing .pause { display:block }
@media(min-width:731px) {
  .framed .ep-film canvas {
    display:block; position:absolute; inset:-12% -5% -10% auto; width:74%; height:122%;
    filter:blur(32px); opacity:.95; mask-image:linear-gradient(90deg,transparent,#000 37%);
  }
  .framed .ep-scene { width:54.5%; overflow:hidden; mask-image:linear-gradient(90deg,transparent,#000 10% 96%,transparent) }
  .framed .ep-scene :is(video,img) { object-fit:contain; top:50%; height:auto; transform:translateY(-50%); mask-image:linear-gradient(transparent,#000 15% 85%,transparent) }
  .framed .ep-film::after { background:linear-gradient(90deg,var(--surface) 44%,transparent 53%) }
}
@media(max-width:1350px) {
  .ep-hero { --stage:374px }
  .ep-wide { display:none }
  .ep-intro p { max-width:46%; text-wrap:balance }
}
@media(max-width:1100px) {
  .ep-hero { --stage:370px }
  .ep-intro h1 { font-size:clamp(29px,3.6vw,40px) }
  .ep-intro p { font-size:14px; line-height:24px }
  .ep-actions { gap:10px }
  .ep-actions a { width:140px }
}
@media(max-width:1055px) {
  .ep-hero { --side:16px; --stage:350px }
  .ep-intro p { max-width:43%; text-wrap:pretty }
}
@media(max-width:730px) {
  .ep-hero { --stage:clamp(215px,58vw,300px) }
  .ep-film { height:calc(var(--stage) + 44px) }
  .ep-film::after { background:linear-gradient(transparent 63%,var(--surface) 89%) }
  .ep-scene { width:100% }
  .framed .ep-scene { background:#060e1c }
  .framed .ep-scene :is(img,video) { object-fit:contain; object-position:center 34% }
  .ep-controls { top:calc(var(--stage) - 48px); bottom:auto; color:white; background:#09122170; border-radius:30px; padding:0 4px }
  .ep-chapters button { width:30px; height:38px }
  .ep-chapters button::after { opacity:.6 }
  .ep-hero-inner { padding-top:var(--stage); display:block }
  .ep-intro { padding:10px 0 26px; text-align:center }
  .ep-intro h1 { font-size:clamp(23px,7.2vw,33px) }
  .ep-intro p { max-width:505px; margin:12px auto 20px; line-height:1.65 }
  .ep-intro .ep-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); max-width:398px; margin-inline:auto; gap:10px }
  .ep-intro .ep-actions a { width:100%; padding:0 4px; gap:6px }
}`;
  out.js = script(function developerFilm() {
    const hero = document.querySelector('.ep-hero');
    const movie = hero.querySelector('video');
    const poster = hero.querySelector('img');
    const canvas = hero.querySelector('canvas');
    const context = canvas.getContext('2d');
    const chapters = [...hero.querySelectorAll('[data-start]')];
    const toggle = hero.querySelector('.ep-play');
    const reduce = matchMedia('(prefers-reduced-motion:reduce)');
    const primary = hero.querySelector('.ep-primary');
    primary.onpointermove = event => {
      const r = primary.getBoundingClientRect();
      primary.style.setProperty('--mx', (event.clientX-r.x)+'px');
      primary.style.setProperty('--my', (event.clientY-r.y)+'px');
    };
    function paint(source) {
      if (context && canvas.offsetWidth) context.drawImage(source,0,0,canvas.width,canvas.height);
    }
    function cover() {
      if (poster.naturalWidth && movie.readyState<2) paint(poster);
    }
    if (poster.complete) cover();
    else poster.addEventListener('load',cover,{once:true});
    // Overview thumbnails contain the cover only.
    if (!movie.dataset.movie) return;
    let visible = false, paused = reduce.matches, pending = null;
    movie.muted = true;
    function state() {
      toggle.classList.toggle('playing',!movie.paused);
      toggle.setAttribute('aria-label',movie.paused?'播放影片':'暂停影片');
    }
    function mark(index) {
      chapters.forEach((button,i) => {
        if (i===index) button.setAttribute('aria-current','true');
        else button.removeAttribute('aria-current');
      });
    }
    function frame() {
      if (pending!==null) return;
      const t = movie.currentTime;
      hero.classList.toggle('framed',t<20.04);
      if (movie.readyState>=2 && t<20.04) paint(movie);
      mark(chapters.reduce((prev,b,i)=>t+.03>=Number(b.dataset.start)?i:prev,0));
    }
    function seek() {
      if (pending!==null && movie.readyState>=1) {
        movie.currentTime = pending;
        pending = null;
      }
    }
    function sync() {
      if (paused || document.hidden || !visible) { movie.pause(); return; }
      if (!movie.hasAttribute('src')) movie.src = movie.dataset.movie;
      seek();
      movie.play().catch(state);
    }
    movie.addEventListener('loadedmetadata',seek);
    movie.addEventListener('play',state);
    movie.addEventListener('pause',state);
    movie.addEventListener('playing',()=>movie.classList.add('ep-playing'));
    movie.addEventListener('error',()=>{
      movie.classList.remove('ep-playing');
      hero.classList.add('framed');
      hero.querySelector('.ep-controls').hidden=true;
    });
    for (const event of ['loadeddata','timeupdate','seeked']) movie.addEventListener(event,frame);
    chapters.forEach((button,i)=>button.addEventListener('click',()=>{
      pending = Number(button.dataset.start);
      paused = false;
      mark(i);
      sync();
    }));
    toggle.addEventListener('click',()=>{ paused=!movie.paused; sync(); });
    reduce.addEventListener('change',()=>{ paused=reduce.matches; sync(); });
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('resize',()=>movie.readyState>=2?frame():cover());
    new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      sync();
    }).observe(hero);
  });
  out.hint = '点击四个定位点切换影片片段，右侧按钮可暂停或继续。影片离开视口时自动暂停。';
  return out;
};
