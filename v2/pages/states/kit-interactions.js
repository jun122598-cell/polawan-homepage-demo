/* Each initializer runs in its own isolated, local example. Keep it self-contained. */
(() => {
  function popular() {
    const list = document.querySelector('#leaders');
    const change = document.querySelector('[data-act="nextRank"]');
    const pages = [[["p3","门店要货单如何自动汇总？","58 赞　1 评论"],
      ["v1","红色收音机的 8 秒花絮，从布景到海报","48 赞　2 评论"],
      ["p8","海外评论里，哪些值得先回？","45 赞　1 评论"],
      ["p7","半日游路线的实地复盘","47 赞　0 评论"],
      ["p9","把评论里的采购线索整理成表","39 赞　0 评论"],
      ["v2","MaaSWan 的开场动画，哪一帧是起点？","29 赞　1 评论"]],
      [["p11","把一张春季上新海报拆成了三种尺寸","27 赞　1 评论"],
      ["p10","表格识别别漏掉空白行","29 赞　0 评论"],
      ["p12","需要把客户问过的规格带进打样单","25 赞　1 评论"],
      ["p15","给亲子游做海报，怎么让人一眼看出适合几岁？","24 赞　1 评论"],
      ["p13","给模型做了一套只有八道题的小测验","26 赞　0 评论"],
      ["p14","CallWan 客服技巧｜客户问能不能团购，先问什么？","23 赞　1 评论"]]];
    const original = [...list.children];
    const number = list.querySelector('.rankno');
    let page = 0;
    list.setAttribute('aria-live', 'polite');
    change.addEventListener('click', () => {
      page = (page + 1) % 3;
      if (page === 0) list.replaceChildren(...original);
      else list.replaceChildren(...pages[page - 1].map(([id,title,metric], index) => {
        const item = original[index].cloneNode(true);
        const rank = number.cloneNode(true);
        rank.textContent = String(page * 6 + index + 1).padStart(2, '0');
        item.firstElementChild.replaceWith(rank);
        item.dataset.id = id;
        item.querySelector('.headline').textContent = title;
        item.querySelector('small').textContent = metric;
        return item;
      }));
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        change.querySelector('svg')?.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}], 380);
        list.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],220);
      }
    });
  }

  function creators() {
    const list = document.querySelector('#people');
    const original = [...list.children];
    const profiles = [
      ['云栖','内容设计师'], ['青岚','数据可视化'], ['海盐','电商运营'],
      ['晚风','独立开发者'], ['半夏','摄影创作'], ['小满','产品策划']
    ];
    const alternate = profiles.map(([name,role], index) => {
      const row = original[index].cloneNode(true);
      const avatar = original[3 + index % 3].querySelector('.avatar').cloneNode(true);
      avatar.textContent = name[0];
      row.querySelector('.avatar').replaceWith(avatar);
      row.querySelector('.author').textContent = name;
      row.querySelector('small').textContent = role;
      row.querySelector('.follow').setAttribute('aria-label','关注' + name);
      row.querySelectorAll('[data-id]').forEach(e => e.dataset.id = String(index + 8));
      return row;
    });
    list.setAttribute('aria-live','polite');
    const change = document.querySelector('[data-act="nextCreators"]');
    change.addEventListener('click', () => {
      const next = list.firstElementChild === original[0] ? alternate : original;
      list.replaceChildren(...next);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        change.querySelector('svg')?.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}], 380);
        list.animate([{opacity:.35},{opacity:1}],220);
      }
    });
    list.addEventListener('click', event => {
      const button = event.target.closest('.follow');
      if (!button) return;
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      button.lastChild.textContent = on ? '已关注' : '关注';
      button.querySelector('svg').style.display = on ? 'none' : '';
      button.style.background = on ? '#f3f6fc' : '';
      button.style.color = on ? '#66758c' : '';
      button.style.width = 'auto';
      button.style.whiteSpace = 'nowrap';
    });
  }

  function discussion() {
    document.querySelectorAll('[data-act="follow"],[data-act="like"],[data-act="save"],[data-hub="bookmark"]').forEach(button => {
      const name = button.dataset.act || button.dataset.hub;
      const initial = Number(button.lastChild.textContent) || 0;
      button.addEventListener('click', () => {
        const on = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(on));
        const icon = button.querySelector('svg');
        if (name === 'follow') {
          button.lastChild.textContent = on ? '已关注' : '关注';
          if (icon) icon.style.display = on ? 'none' : '';
          button.style.background = on ? '#f3f6fc' : '';
          button.style.width = 'auto';
        } else {
          const color = name === 'like' ? '#ef604c' : '#2450ff';
          button.style.color = on ? color : '';
          if (icon) icon.querySelectorAll('path').forEach(path => {
            path.style.fill = on ? color : '';
            path.style.stroke = on ? color : '';
          });
          if (name === 'like') button.lastChild.textContent = String(initial + Number(on));
          else if (button.lastChild.nodeType === 3) {
            button.lastChild.textContent = on ? '已收藏' : '收藏';
            button.style.width = 'auto';
          }
        }
      });
    });
    const tabs = document.querySelectorAll('[data-act="profileTab"]');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(item => {
        item.setAttribute('aria-pressed',String(item === tab));
        item.style.color = item === tab ? '#2450ff' : '#66758c';
        item.style.borderBottom = item === tab ? '2px solid #2450ff' : '2px solid transparent';
      });
    }));
  }

  function options() {
    const tabs = document.querySelectorAll('button[aria-pressed],button.sectionBtn');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(item => {
        const selected = item === tab;
        if (item.classList.contains('sectionBtn')) {
          if (selected) item.setAttribute('aria-current','page');
          else item.removeAttribute('aria-current');
        } else item.setAttribute('aria-pressed',String(selected));
        item.style.color = selected ? '#2450ff' : '#536078';
        item.style.background = selected ? '#edf2ff' : 'transparent';
        item.querySelectorAll('svg,span,small').forEach(node => node.style.color = 'inherit');
      });
      if (tab.dataset.hub === 'flow') {
        const all = tab.dataset.key === 'all';
        document.querySelector('[role="status"]').textContent = all ? '共 1 条' : '共 0 条';
        document.querySelector('.l-row').style.display = all ? '' : 'none';
      }
    }));
    const reset = document.querySelector('#rq-clear');
    if (!reset) return;
    const selects = [...document.querySelectorAll('.m-selects select')];
    const total = document.querySelector('#rq-total');
    function update() {
      const active = selects.some(el => el.selectedIndex > 0);
      reset.disabled = !active;
      reset.style.opacity = active ? '1' : '.4';
      total.textContent = active ? '已筛选' : '共 24 条';
    }
    selects.forEach(el => el.addEventListener('change', update));
    reset.addEventListener('click', () => {
      selects.forEach(el => el.selectedIndex = 0);
      update();
    });
  }

  function review() {
    const form = document.querySelector('#pw-review');
    function show(group, score) {
      group.querySelectorAll('label').forEach(label => {
        const value = Number(label.querySelector('input').value);
        const color = value <= score ? '#ec8266' : '#c3cde0';
        label.classList.toggle('is-lit', value <= score);
        label.classList.toggle('is-choice', value === score);
        if (group.classList.contains('pr-overall')) {
          label.querySelector('span').style.background = value <= score ? '#fff0ea' : '#eff2f9';
        }
        label.querySelectorAll('svg,path,polygon').forEach(shape => {
          shape.style.fill = color;
          shape.style.color = color;
          shape.style.stroke = color;
        });
        const text = label.querySelector('em');
        if (text) {
          text.style.color = value === score ? '#ec8266' : '#74829a';
          text.style.fontWeight = value === score ? '600' : '400';
        }
      });
    }
    form.querySelectorAll('.pr-rate').forEach(group => {
      const restore = () => show(group, Number(group.querySelector(':checked')?.value || 0));
      group.addEventListener('change',restore);
      group.addEventListener('mouseleave',restore);
      group.querySelectorAll('label').forEach(label => label.addEventListener('mouseenter', () => {
        show(group, Number(label.querySelector('input').value));
      }));
    });
    form.querySelector('.pr-reset').addEventListener('click', () => {
      form.querySelectorAll('.pr-subrate').forEach(group => {
        group.querySelectorAll('input').forEach(input => input.checked = false);
        show(group, 0);
      });
    });
    const field = form.querySelector('textarea');
    field.addEventListener('input', () => {
      form.querySelector('.pr-body small').textContent = field.value.length + ' / ' + field.maxLength;
    });
    form.addEventListener('submit', event => { event.preventDefault(); form.reportValidity(); });
  }

  function search() {
    const input = document.querySelector('#query');
    const panel = document.querySelector('#pw-suggestions');
    const clear = document.querySelector('.qs-clear');
    if (input) {
      function reset() {
        input.value = '';
        input.focus();
        input.dispatchEvent(new Event('input'));
      }
      if (panel) panel.style.display = 'none';
      input.setAttribute('aria-expanded','false');
      input.addEventListener('input', () => {
        if (clear) clear.style.visibility = input.value ? 'visible' : 'hidden';
      });
      clear?.addEventListener('click', reset);
      input.addEventListener('keydown', e => { if (e.key === 'Escape') reset(); });
      return;
    }
    panel.querySelectorAll('[role="option"]').forEach(item => {
      item.tabIndex = 0;
      item.addEventListener('click', () => {
        if (item.closest('.qs-title')) {
          const head = item.closest('.qs-title');
          head.nextElementSibling.remove();
          head.remove();
          return;
        }
        panel.querySelectorAll('[role="option"]').forEach(el => {
          el.setAttribute('aria-selected', String(item === el));
          el.style.background = el === item ? '#e8efff' : '';
          el.style.color = el === item ? '#2450ff' : '';
        });
      });
    });
  }

  function forms() {
    const deal = document.querySelector('[name="negotiable"]');
    deal?.addEventListener('change', () => {
      document.querySelectorAll('.re-range input').forEach(el => {
        el.disabled = deal.checked;
        el.style.opacity = deal.checked ? '.55' : '1';
        el.style.background = deal.checked ? '#f5f7fb' : '#fff';
      });
    });
    const choices = document.querySelectorAll('[name="delivery"]');
    choices.forEach(el => el.addEventListener('change', () => {
      choices.forEach(item => {
        const label = item.closest('label');
        const color = item.checked ? '#2450ff' : '#536078';
        for (const node of [label, label.querySelector('span')]) {
          node.style.color = color;
          node.style.background = item.checked ? '#edf2ff' : '#fff';
          node.style.borderColor = item.checked ? color : '#e3e8f2';
        }
      });
    }));
    document.querySelectorAll('[maxlength]').forEach(el => {
      el.addEventListener('input', () => {
        const counter = document.getElementById('re-' + el.name + '-count') ||
          (el.name === 'content' && document.querySelector('#counter'));
        if (counter) counter.textContent = el.value.length + ' / ' + el.maxLength;
        if (el.name === 'reply') {
          const bad = !el.value.trim();
          el.setAttribute('aria-invalid',String(bad));
          const hint = document.getElementById(el.getAttribute('aria-describedby'));
          if (hint) hint.style.visibility = bad ? 'visible' : 'hidden';
          el.style.borderColor = bad ? '#d23c42' : '#2450ff';
        }
      });
    });
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', event => {
        event.preventDefault();
        form.reportValidity();
      });
    });
  }

  function thread() {
    const toggle = document.querySelector('.rt-toggle');
    const panel = document.querySelector('.rt-thread');
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded',String(open));
      panel.style.display = open ? '' : 'none';
    });
    const form = panel.querySelector('form');
    const text = form.querySelector('textarea');
    const send = form.querySelector('button');
    const log = panel.querySelector('.rt-log');
    text.addEventListener('input', () => {
      send.disabled = !text.value.trim();
      send.style.opacity = send.disabled ? '.5' : '1';
      send.style.background = send.disabled ? '' : '#2450ff';
    });
    // Handle the local example without submitting a form from the sandbox.
    send.type = 'button';
    send.addEventListener('click', () => {
      if (!text.value.trim()) return;
      const row = log.querySelector('.rt-self').cloneNode(true);
      row.querySelector('p').textContent = text.value.trim();
      const time = row.querySelector('time');
      time.textContent = '刚刚';
      time.dateTime = new Date().toISOString();
      log.style.overflowY = 'auto';
      log.append(row);
      log.scrollTop = log.scrollHeight;
      toggle.querySelector('.rt-count').textContent = String(log.children.length);
      text.value = '';
      text.dispatchEvent(new Event('input'));
    });
  }

  Object.assign(window.PWLiveActions ||= {}, {
    'co-popular': popular,
    'co-creators': creators,
    'co-review-editor': review,
    'co-actions': discussion,
    'co-author': discussion,
    'co-post': discussion,
    'co-profile': discussion,
    'co-request-card': discussion,
    'co-request-brief': discussion,
    'co-request-tools': options,
    'co-request-selects': options,
    'co-request-reset': options,
    'co-feed-chips': options,
    'co-forum-tabs': options,
    'co-results-tabs': options,
    'co-review-tabs': options,
    'co-ledger': options,
    'co-search-empty': search,
    'co-search-clear': search,
    'co-search-hot': search,
    'co-search-history': search,
    'co-suggest': search,
    'co-post-editor': forms,
    'co-request-editor': forms,
    'co-reply-error': forms,
    'co-responses': forms,
    'co-delivery': forms,
    'co-terms': forms,
    'co-offer': forms,
    'co-thread': thread
  });
})();

/* Assemble the feed from the same three controls used by the individual examples.
   Each source has its own data-part numbering, so namespace it before combining. */
window.PWKitLoading = function (ex) {
  const [cardWidth,,card,cardCSS] = window.PWParts['co-request-card'];
  const [,,end,endCSS] = window.PWParts['co-list-end'];
  const scope = (source, name) => source.replaceAll('data-part="', 'data-part="' + name + '-');
  const html = `<section class="request-stream" aria-label="需求列表，向下滚动加载更多" tabindex="0">
  <div class="request-items" aria-busy="false"></div>
  <div class="request-tail"></div>
  <span class="sr-only" role="status" aria-live="polite"></span>
</section>
<template id="request-card">${scope(card,'card')}</template>
<template id="request-loading">${scope(ex.html,'load')}</template>
<template id="request-end">${scope(end,'end')}</template>`;
  const css = `${scope(cardCSS,'card')}
${scope(ex.css,'load')}
${scope(endCSS,'end')}
.request-stream {
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:100%;
  padding:12px 0 0 12px;
  overflow:auto;
  overscroll-behavior:contain;
  overflow-anchor:none;
  scrollbar-width:thin;
  scrollbar-color:#b3c2dd transparent;
  border-radius:18px;
  background:#f4f7fc;
}
.request-items { display:grid; gap:16px; }
.request-tail { min-height:96px; }
.request-items .m-heading h3, .request-items .m-heading button, .request-items .m-heading strong,
.request-items .rq-conditions span, .request-items .m-meta, .request-items .m-meta > span { width:auto; }
.request-items .m-heading button, .request-items .rq-link { cursor:default; }
.request-items .rq-save[aria-pressed="true"] :is(svg,path) { color:#2450ff; fill:#2450ff; stroke:#2450ff; }
.sr-only { position:absolute; inset:0 auto auto 0; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }`;

  function infiniteFeed() {
    const viewport = document.querySelector('.request-stream');
    const list = viewport.querySelector('.request-items');
    const tail = viewport.querySelector('.request-tail');
    const status = viewport.querySelector('[role="status"]');
    const template = id => document.getElementById(id).content.firstElementChild.cloneNode(true);
    const examples = [
      ['好生意销售数据每日同步到飞书多维表','¥3,000 – 8,000','每天凌晨同步 12 家门店的销售和库存数据，遇到重复订单或同步失败时自动提醒。','企业连接器','某连锁餐饮','餐',2],
      ['门店经营数据周报自动生成','¥2,000 – 5,000','每周一汇总 6 家门店的客流和销售额，生成图表并发送到企业微信。','数据分析','某零售品牌','零',4],
      ['客服工单自动分类与派单','¥5,000 – 9,000','按物流、退款和售后问题分类，每天将约 400 条工单分派给对应团队。','数字员工','某电商团队','电',3],
      ['夏季新品海报批量制作','¥1,500 – 3,000','为 12 款新品生成统一风格的推广海报，适配店铺横幅和手机端商品页。','AI 生成','某服饰品牌','衣',5],
      ['跨境询盘自动整理到客户表','¥4,000 – 7,000','从中英文询盘中提取商品、采购量和交付日期，重复客户合并到已有记录。','企业连接器','某外贸公司','贸',1],
      ['多仓商品库存预警看板','¥6,000 – 10,000','按仓库追踪库存与近 30 天销量，标出预计一周内售罄的商品。','数据分析','某物流企业','仓',6],
      ['景区半日游路线生成助手','¥3,000 – 6,000','根据游客出发时间、同行人数和兴趣安排路线，排除当日闭馆的景点。','数字员工','某文旅团队','旅',2],
      ['产品使用手册多语言排版','¥2,000 – 4,000','把已有手册整理成中英双语版本，沿用原文插图和章节编号。','定制开发','某家电品牌','家',3]
    ];
    const batchSize = 2;
    let cursor = 0;
    let busy = false;

    function appendBatch() {
      const fragment = document.createDocumentFragment();
      for (const [title,budget,description,category,publisher,avatar,count] of examples.slice(cursor, cursor + batchSize)) {
        const card = template('request-card');
        card.dataset.key = 'd' + (cursor + 1);
        card.querySelector('h3 button').textContent = title;
        card.querySelector('strong').textContent = budget;
        card.querySelector('p').textContent = description;
        card.querySelector('.rq-conditions > span:last-child').textContent = category;
        const meta = card.querySelector('.m-meta');
        meta.querySelector('.avatar').textContent = avatar;
        meta.querySelector('.rq-publisher').lastChild.textContent = publisher;
        meta.children[1].textContent = (10 + cursor) + ' 小时前发布';
        meta.lastElementChild.lastChild.textContent = count + ' 人应答';
        card.querySelectorAll('[data-hub="detail"]').forEach(button => button.disabled = true);
        fragment.append(card);
        cursor++;
      }
      list.append(fragment);
    }

    function loadMore() {
      if (busy || cursor >= examples.length) return;
      const visible = viewport.getBoundingClientRect().bottom - tail.getBoundingClientRect().top;
      if (visible < 48) return;
      busy = true;
      list.setAttribute('aria-busy','true');
      status.textContent = '正在加载更多需求';
      tail.replaceChildren(template('request-loading'));
      setTimeout(() => {
        // Only append below the existing rows. Never reset scrollTop or shift focus.
        appendBatch();
        const done = cursor === examples.length;
        if (done) {
          tail.replaceChildren(template('request-end'));
          viewport.removeEventListener('scroll', loadMore);
        } else tail.replaceChildren();
        list.setAttribute('aria-busy','false');
        status.textContent = '已显示 ' + cursor + ' 条需求';
        busy = false;
      }, 850);
    }

    list.addEventListener('click', event => {
      const button = event.target.closest('[data-hub="bookmark"]');
      if (!button) return;
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', on ? '取消收藏需求' : '收藏需求');
    });
    appendBatch();
    viewport.addEventListener('scroll', loadMore, { passive:true });
  }

  return {
    ...ex,
    title:'滚动加载需求',
    hint:'在示例内向下滚动，每次自动追加 2 条，共 8 条。加载时原有内容保留，底部显示骨架屏。',
    width:cardWidth + 32, height:416, html, css,
    js:'(' + infiniteFeed.toString() + ')();'
  };
};

// Keep the captured layout and restore the home page's live scene and player states.
window.PWKitHero = (sample, id) => {
  const banner = id === 'banner-call' || id === 'banner-maas';
  const slides = banner || id === 'media-switch';
  const actions = id === 'action-hero';
  const movie = actions || banner || id === 'media-film';
  if (!slides && !movie && id !== 'banner-end') return sample;
  let { html, css } = sample;
  const scripts = [];
  const run = fn => scripts.push('(' + fn.toString() + ')();');

  if (actions) {
    sample={...sample,flow:true,width:720};
    html=html.replace(/ data-part="\d+"/g,'');
    css=`
.spot-actions { display:flex; justify-content:center; gap:10px; align-items:center; flex-wrap:wrap }
.spot-actions :is(a,button) {
  display:inline-flex; align-items:center; justify-content:center; gap:14px; white-space:nowrap;
  height:44px; padding:0 21px; border-radius:999px; border:1px solid #ffffffa3;
  font:550 14px/1.25 "PingFang SC","Microsoft YaHei",sans-serif;
  color:white; background:rgb(23 34 71 / 78%); backdrop-filter:blur(10px);
  transition:background .2s,transform .2s;
}
.spot-actions :is(a,button):hover,.spot-actions :focus-visible { background:#222e58; transform:translateY(-2px) }
.spot-actions span { font-size:16px; transition:transform .2s }
.spot-actions a:hover span { transform:translate(2px,-2px) }
.spot-actions button:hover span { transform:translateX(2px) }
.stage:has(#film[open]) {min-height:min(400px,55vw)}
@media(max-width:380px){ .spot-actions :is(a,button) { padding:0 10px; gap:6px; font-size:13px } }
@media(prefers-reduced-motion:reduce){ .spot-actions * {transition:none!important} }`;
    run(function explore(){
      const link=document.querySelector('.spot-actions a');
      link.addEventListener('click',event=>{
        if(window===parent)return;
        event.preventDefault();
        parent.postMessage({type:'pw-kit-studio'},'*');
      });
    });
  }
  if (id==='media-switch') css+='\n.scene-switch[data-part] { background:rgb(26 37 72 / 77%) }';
  if (movie) {
    html = html.replace('<video poster="./assets/channels.jpg"', '<video src="./assets/channels.mp4" poster="./assets/channels.jpg"');
    html += `
<dialog id="film" aria-label="CallWan 品牌影片">
  <button type="button" aria-label="关闭品牌片">×</button>
  <video src="./assets/callwan.mp4" poster="./assets/channels.jpg" controls playsinline preload="none" aria-label="CallWan 官方品牌片"></video>
</dialog>`;
    css += `
#film { position:fixed; inset:0; margin:auto; width:min(960px,92vw,158vh); background:#101114; padding:0; border:0; border-radius:20px; color:white }
#film::backdrop { background:#050a12db }
#film video { display:block; width:100%; aspect-ratio:16/9 }
#film button { position:absolute; top:10px; right:10px; z-index:1; border-radius:50%; width:36px; height:36px; background:#17191dcc; font-size:24px }
#film button:hover { background:#17191d }
.film-preview:is(:hover,:focus-visible) .film-watch { background:#10101be6; border-color:#ffffff99 }
.film-preview video:not(.playing), .hero video.sky:not(.playing) { opacity:0 }`;
  }
  if (banner) {
    const sources = ['./assets/northstar.mp4', './assets/maas.mp4'];
    html = html.replace(/data-pending-sources="1"/g, () => 'src="' + sources.shift() + '"');
    css += `
.hero .hero-scene { opacity:0; visibility:hidden; z-index:0; transition:opacity 0s .65s,visibility 0s .65s }
.hero .hero-scene.active { opacity:1; visibility:visible; z-index:1; transition:opacity .65s ease-in-out }
.hero-scene :is(.spot-title,.spot-media,.spot-actions) { opacity:0; transform:translateY(9px); transition:opacity .48s ease,transform .62s cubic-bezier(.22,1,.36,1) }
.hero-scene.active :is(.spot-title,.spot-media,.spot-actions) { opacity:1; transform:none }
.active .spot-media { transition-delay:.06s }
.active .spot-actions { transition-delay:.1s }
.spot-actions :is(a,button) { transition:background .2s ease,transform .2s ease }
.spot-actions :is(a,button):is(:hover,:focus-visible) { transform:translateY(-2px); background:#343457 }
.spot-actions > :first-child:is(:hover,:focus-visible) { background:rgb(7 21 50 / 55%) }
.routing .packet { animation:pass-signal 3.2s linear infinite paused }
.routing [data-phase="1"] .packet { animation-delay:-.8s }
.routing [data-phase="2"] .packet { animation-delay:-1.6s }
.routing [data-phase="3"] .packet { animation-delay:-2.4s }
.is-running .active .packet { animation-play-state:running }
@keyframes pass-signal { from { stroke-dashoffset:18 } to { stroke-dashoffset:-102 } }`;
  }
  if (slides) {
    css += `
.scene-switch .hero-tab { width:24px; transition:width .35s ease }
.scene-switch .hero-tab.active { width:45px }
.hero-tab i { width:6px; background:#ffffffab; transition:width .35s ease }
.hero-tab.active i { width:35px; background:#ffffff5e }
.hero-tab i::after { content:none }
.hero-tab.active i::after { content:""; position:absolute; inset:0; background:white; transform-origin:left; transform:scaleX(var(--fill,0)) }
.scene-switch button:is(:hover,:focus-visible) { filter:brightness(1.2); background-color:#ffffff20 }
.scene-switch button:focus-visible { outline:2px solid white; outline-offset:-2px }
@media (prefers-reduced-motion:reduce) { .hero .hero-scene, .hero-scene :is(.spot-title,.spot-media,.spot-actions), .scene-switch .hero-tab, .hero-tab i { transition:none } }`;
  }
  if (movie || slides) run(function hero() {
    const stage = document.querySelector('.stage');
    const scenes = [...stage.querySelectorAll('.hero-scene')];
    const tabs = [...stage.querySelectorAll('[data-slide]')];
    const pause = stage.querySelector('.pause');
    const film = stage.querySelector('#film');
    const media = [...stage.querySelectorAll('video[muted]')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const duration = 9000;
    let selected = tabs.findIndex(btn => btn.classList.contains('active'));
    let stopped = reduce.matches, visible = false, frame, deadline, left = duration;
    const play = video => video.play().catch(() => {});
    media.forEach(video => {
      video.muted = true;
      video.addEventListener('playing', () => video.classList.add('playing'));
      video.addEventListener('error', () => video.classList.remove('playing'));
    });
    function progress() {
      left = Math.max(0, deadline - performance.now());
      if (!left) return select(1 - selected);
      tabs[selected].querySelector('i').style.setProperty('--fill', 1 - left / duration);
      frame = requestAnimationFrame(progress);
    }
    function sync() {
      cancelAnimationFrame(frame);
      const running = visible && !stopped && !document.hidden && !film?.open;
      stage.classList.toggle('is-running', running);
      for (const video of media) {
        const scene = video.closest('.hero-scene');
        if (running && (!scene || scene === scenes[selected])) play(video);
        else video.pause();
      }
      if (!pause) return;
      pause.textContent = stopped ? '▶' : 'Ⅱ';
      pause.setAttribute('aria-label', stopped ? '继续轮播' : '暂停轮播');
      if (running) {
        deadline = performance.now() + left;
        progress();
      }
    }
    function select(index) {
      selected = index;
      left = duration;
      scenes.forEach((scene, i) => {
        scene.classList.toggle('active', i === index);
        scene.inert = i !== index;
        scene.setAttribute('aria-hidden', String(scene.inert));
      });
      tabs.forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
        tab.setAttribute('aria-pressed', String(i === index));
        tab.querySelector('i').style.setProperty('--fill', 0);
      });
      sync();
    }
    tabs.forEach((tab, i) => {
      tab.onclick = () => select(i);
      tab.onkeydown = event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        select(event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - i);
        tabs[selected].focus({preventScroll:true});
      };
    });
    if (pause) {
      pause.onclick = () => { stopped = !stopped; sync(); };
      let start;
      stage.addEventListener('touchstart', e => { start = e.touches[0]; }, {passive:true});
      stage.addEventListener('touchend', e => {
        if (!start || film?.open) return;
        const end = e.changedTouches[0];
        const dx = Math.abs(end.clientX - start.clientX);
        if (dx > 55 && dx > 1.4 * Math.abs(end.clientY - start.clientY)) select(1 - selected);
      }, {passive:true});
    }
    if (film) {
      const player = film.querySelector('video');
      stage.querySelectorAll('[data-film]').forEach(button => {
        button.onclick = () => { film.showModal(); sync(); play(player); };
      });
      film.querySelector('button').onclick = () => film.close();
      film.onclick = e => { if (e.target === film) film.close(); };
      film.onclose = () => { player.pause(); sync(); };
    }
    reduce.onchange = () => { stopped = reduce.matches; sync(); };
    document.addEventListener('visibilitychange', sync);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(stage);
    sync();
  });
  if (id === 'banner-end') {
    const [, , questions, styles] = PWParts['ac-prompts-side'];
    html += `
<dialog id="pw-copilot" aria-label="PolaWan AI 助手">
  <header>PolaWan AI 助手<button type="button" aria-label="关闭助手">×</button></header>
  ${questions.replaceAll('data-part=', 'data-question=')}
  <p role="status" hidden></p>
</dialog>`;
    css += '\n' + styles.replaceAll('data-part=', 'data-question=') + `
.cw-actions :is(a,button) { transition:transform .2s, box-shadow .2s }
.cw-actions :is(a,button):is(:hover,:focus-visible) { transform:translateY(-2px); box-shadow:0 4px 14px #2450ff19 }
.cw-actions button:hover { background:rgb(36 80 255 / 6%) }
.cw-actions a::after { background:radial-gradient(100px at var(--mx) var(--my), white, transparent 70%) }
.cw-actions a:hover::after { opacity:.5 }
#pw-copilot { margin:auto 22px auto auto; padding:22px; border:1px solid #e4e9f5; border-radius:20px; color:#18223b; box-shadow:0 16px 44px #10204d20 }
#pw-copilot::backdrop { background:#0b194629 }
#pw-copilot header { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; font-size:18px; font-weight:600 }
#pw-copilot header button { font-size:24px; width:32px; height:32px }
#pw-copilot button:is(:hover,[aria-pressed=true]) { background:#eef3ff; color:#2450ff }
#pw-copilot p { max-width:411px; margin-top:14px; font:15px/1.6 sans-serif }`;
    run(function closing() {
      const link = document.querySelector('.cw-actions a');
      link.onpointermove = e => {
        const box = link.getBoundingClientRect();
        link.style.setProperty('--mx', (e.clientX - box.left) + 'px');
        link.style.setProperty('--my', (e.clientY - box.top) + 'px');
      };
      const dialog = document.querySelector('#pw-copilot');
      const open = document.querySelector('[aria-controls="pw-copilot"]');
      open.onclick = () => { dialog.showModal(); open.setAttribute('aria-expanded', 'true'); };
      dialog.onclose = () => open.setAttribute('aria-expanded', 'false');
      dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
      dialog.querySelector('header button').onclick = () => dialog.close();
      const buttons = dialog.querySelectorAll('[data-ai="prompt"]');
      const reply = dialog.querySelector('[role="status"]');
      const answers = [
        '想直接做营销内容，选 CallWan。需要给自己的应用接入大模型，选 MaaSWan。',
        '打开右上角头像菜单，选择「身份认证」。当前可办理个人实名认证，企业主体认证暂未提供独立入口。',
        '推荐用 CallWan 做营销内容。需要团队协作时，进入「需求广场」点击「发布需求」，写明交付物、预算和截止时间。'
      ];
      buttons.forEach((button, index) => {
        button.onclick = () => {
          buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
          reply.hidden = false;
          reply.textContent = answers[index];
        };
      });
    });
  }
  return { ...sample, html, css, js:scripts.join('\n') };
};
