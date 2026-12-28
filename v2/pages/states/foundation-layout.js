/* Content boundaries and grid measurements for the PolaWan handbook. */
(() => {
  'use strict';
  const widths = [390, 1055, 1056, 1280, 1440, 1920, 2560];
  const clamp = (low, value, high) => Math.max(low, Math.min(value, high));
  const px = n => Number(n.toFixed(2)) + ' px';
  const heading = (label, aside) => `<div class="fd-section"><h2>${label}</h2>${aside}</div>`;
  const copy = (css, name, label='复制 CSS') => `<button type="button" class="fd-action" data-fd-css="${PWState.escape(css)}" aria-label="复制${name} CSS"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M9 9h11v12H9zM15 6V3H4v12h2"/></svg>${label}</button>`;
  const wrapCSS = `:root {
  --pw-max: 1760px;
  --pw-gutter: 16px;
  --pw-side: max(var(--pw-gutter), (100% - var(--pw-max)) / 2);
}
@media (min-width: 1056px) {
  :root { --pw-gutter: 80px; }
}
.wrap {
  width: calc(100% - 2 * var(--pw-side));
  margin-inline: auto;
}`;
  const homeCSS = `#home {
  --pw-half-gap: var(--pw-section-half, 80px);
  --pw-title-gap: var(--pw-section-gap, 56px);
}
@media (max-width: 1000px) {
  #home { --pw-half-gap: 56px; --pw-title-gap: 40px; }
}
@media (max-width: 680px) {
  #home { --pw-half-gap: 42px; --pw-title-gap: 32px; }
}
#home #solutions, #home #models { padding-block: var(--pw-half-gap); }
#solutions h2 { margin-bottom: var(--pw-title-gap); }
#models .pw-cloud-grid, #applications .app-band { margin-top: var(--pw-title-gap); }`;
  const communityCSS = `.page {
  display: grid;
  grid-template-columns: clamp(200px, 12vw, 224px) minmax(0, 1fr) clamp(340px, 20vw, 368px);
  align-items: start;
  gap: 24px;
}
@media (max-width: 1449px) {
  .page { grid-template-columns: 192px minmax(0, 1fr) 302px; gap: 18px; }
}
@media (max-width: 1250px) {
  .page { grid-template-columns: 176px minmax(0, 1fr) 274px; gap: 16px; }
}
@media (max-width: 1200px) {
  .page { grid-template-columns: minmax(0, 1fr) 284px; }
  .page > .rail { grid-column: 1/-1; position: static; }
}
@media (max-width: 914px) {
  .page { display: flex; flex-direction: column; }
  .page > :is(.rail,.side,.content) { width: 100%; }
}
@media (max-width: 560px) {
  .page { gap: 12px; }
}`;
  // Values here describe the production viewport, independent of handbook column size.
  function dimensions(w) {
    const side = w < 1056 ? 16 : Math.max(80, (w - 1760) / 2);
    const body = w - 2 * side;
    const gap = w <= 560 ? 12 : w <= 1250 ? 16 : w <= 1449 ? 18 : 24;
    const left = w <= 1200 ? 0 : w <= 1250 ? 176 : w <= 1449 ? 192 : clamp(200,w*.12,224);
    const right = w <= 914 ? 0 : w <= 1200 ? 284 : w <= 1250 ? 274 : w <= 1449 ? 302 : clamp(340,w*.2,368);
    const main = body - left - right - (left ? 2 : right ? 1 : 0) * gap;
    return {w,side,body,gap,left,main,right};
  }
  function preview(m) {
    const {side,body,gap,left,main,right} = m;
    const cols = (left ? 3 : right ? 2 : 1);
    const block = (name, value, type) => `<div class="lg-block lg-${type}"><b>${name}</b><span>${px(value)}</span></div>`;
    return `<div class="lg-screen">
      <div class="lg-canvas lg-cols-${cols}">
        <div class="lg-measure"><strong>内容区 ${px(body)}</strong></div>
        <div class="lg-mast">顶部导航</div>
        <div class="lg-board">
          ${block('菜单',left || body,'rail')}
          ${block('主内容',main,'main')}
          ${block('侧栏',right || body,'aside')}
        </div>
        <div class="lg-mast">页脚</div>
      </div>
    </div>
    <div class="lg-stats" role="status">
      <div>单侧留白<strong>${px(side)}</strong></div>
      <div>内容宽度<strong>${px(body)}</strong></div>
      <div>社区首页<strong>${cols} 栏</strong></div>
      <div>${cols===1?'区块':'栏'}间距<strong>${px(gap)}</strong></div>
    </div>`;
  }
  function grids(w) {
    const grids = [
      ['CallWan 产品区','studio',w <= 1000 ? 1 : 2,w <= 1000 ? 40 : Math.min(w*.0375,72),'1000 px 及以下改为单列'],
      ['行业方案','solutions',w <= 560 ? 1 : w <= 960 ? 2 : 3,w <= 560 ? 24 : w <= 680 ? 16 : clamp(22,w*.033333,64),'960 px 及以下两列，560 px 及以下单列'],
      ['MaaSWan 模型接入','models',w <= 720 ? 1 : w <= 1110 ? 2 : 3,clamp(14,w*.0125,24),'1110 px 及以下两列，720 px 及以下单列'],
      ['开发者生态 · 合作模式','ecosystem',w <= 760 ? 1 : 2,w <= 1199 ? 18 : 24,'760 px 及以下改为单列'],
      ['开发者中心 · 入口卡片','workbench',w <= 760 ? 1 : 3,w <= 760 ? 14 : w <= 880 ? 12 : clamp(16,w*.0115,22),'760 px 及以下改为单列']
    ];
    return grids.map(([label,route,count,gap,note]) => `<div class="lg-example">
      <a href="#${route}">${label} <span aria-hidden="true">↗</span></a>
      <div aria-hidden="true" class="lg-grid lg-${route}-${count} ${w<=1360?'lg-compact':''}">${'<i></i>'.repeat(count)}</div>
      <strong>${count} 列 · 间距 ${px(gap)}</strong><span>${note}</span>
    </div>`).join('');
  }
  const spaces = [
    [8,'社区同行图文'],[12,'账户操作按钮'],[14,'产品详情区块'],[16,'社区帖子之间'],
    [20,'社区侧栏卡片'],[24,'合作模式卡片'],[28,'社区帖子上内边距'],[32,'社区帖子左右内边距'],
    [40,'合作模式标题至卡片'],[56,'首页标题至卡片'],[80,'首页板块上下各留'],[160,'首页相邻板块合计']
  ];
  const surfaces = [
    ['主操作按钮','全圆角','首页、生态、社区','border-radius: var(--pw-cta-radius, 999px);'],
    ['社区卡片','16 px','760 px 及以下为 13 px',`border-radius: var(--pw-community-card-radius, 16px);
box-shadow: 0 3px 15px #223f8106;`],
    ['MaaSWan 卡片','20 px','两层柔和投影',`border-radius: var(--pw-card-radius, 20px);
box-shadow: 0 12px 32px -10px #203f8e27, 0 2px 6px #253d7810;`],
    ['行业方案卡片','20 px','图片与视频等比裁切',`aspect-ratio: 4 / 5;
border-radius: var(--pw-card-radius, 20px);
overflow: hidden;`]
  ];
  const media = [
    ['行业方案封面','容器宽高比 4∶5，画面铺满，按主体位置调整裁切。',`.industry-picture img, .industry-film video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--focal, 50%) 50%;
}`],
    ['模型标志','保留图标原始比例，完整显示在标志框内。','.np-models img { object-fit: contain; }'],
    ['登录弹窗','最大宽 436 px，窄屏左右各预留 16 px。','.pa-modal.pa-login { width: min(436px, calc(100% - 32px)); }'],
    ['发帖弹窗','最大宽 720 px，窄屏取视口宽度的 94%，最高占可见屏高的 90%。','#composer { width: min(720px, 94vw); max-height: 90dvh; }']
  ];
  function render() {
    const initial = matchMedia('(max-width:680px)').matches ? 390 : 1440;
    const m = dimensions(initial);
    return `<div class="fd-layout-guide">
      ${heading('内容边界',copy(wrapCSS,'全站内容容器','复制容器 CSS'))}
      <section class="fd-paper lg-container" aria-label="视口宽度模拟">
        <div class="lg-picker">
          <div class="lg-presets" role="group" aria-label="常用视口宽度">${widths.map(w=>`<button type="button" data-lg-preset="${w}" aria-pressed="${w===initial}">${w}</button>`).join('')}</div>
          <div class="lg-inputs">
            <input type="range" min="320" max="3840" value="${initial}" aria-label="模拟视口宽度，单位像素">
            <label><input type="number" inputmode="numeric" aria-label="输入视口宽度，单位像素" min="320" max="3840" value="${initial}"> px</label>
          </div>
        </div>
        <div class="lg-visual" style="--lg-side:${100*m.side/initial}%;--lg-gap:${100*m.gap/m.body}%;--lg-cols:${[m.left,m.main,m.right].filter(Boolean).map(n=>n+'fr').join(' ')}">${preview(m)}</div>
        <div class="lg-key">
          ${[['＜ 1056 px','两侧各留 16 px'],['1056 – 1920 px','两侧各留 80 px'],['＞ 1920 px','正文宽 1760 px，左右均分余量']].map(([range,description],i)=>`<div class="${i===(initial<1056?0:1)?'lg-current':''}"><b>${range}</b>${description}</div>`).join('')}
        </div>
      </section>
      <p class="fd-note">按社区首页的横向比例展示。全宽背景铺满视口，导航、内容、页脚对齐。外层用 <code>.wrap</code> 或 <code>padding-inline: var(--pw-side)</code>，内层不用再加一次。</p>
      ${heading('栅格与重排','<span>跟随上方视口 · <b class="lg-selected">${initial} px</b></span>')}
      <section class="fd-paper lg-patterns">
        <div class="lg-grids">${grids(initial)}</div>
        <div class="lg-annotation"><p><a href="#community">社区首页 ↗</a>　1200 px 及以下菜单移至内容上方，914 px 及以下侧栏移至主内容下方。</p>${copy(communityCSS,'社区首页栅格','复制社区栅格')}</div>
      </section>
      ${heading('间距标尺','<span>1920 px 设计稿 · 点击复制数值</span>')}
      <div class="fd-paper lg-spacing">${spaces.map(([n,text])=>`<button type="button" data-pc-copy="${n}px" title="复制 ${n}px"><strong>${px(n)}</strong><span>${text}</span><i class="lg-bar-${n}"></i></button>`).join('')}</div>
      ${heading('模块与卡片留白',copy(homeCSS,'首页板块间距','复制首页间距'))}
      <div class="lg-details">
        <article class="fd-paper">
          <h3>首页 · 模块间距</h3>
          <p>上下模块各留一半间距，标题到内容的距离单独计算。</p>
          <dl>${[['视口宽度','模块之间','标题至内容'],['≥ 1001 px','80 + 80 = 160','56 px'],['681 – 1000 px','56 + 56 = 112','40 px'],['≤ 680 px','42 + 42 = 84','32 px']].map(([w,a,b])=>`<div><dt>${w}</dt><dd>${a}</dd><dd>${b}</dd></div>`).join('')}</dl>
        </article>
        <article class="fd-paper">
          <h3>社区 · 帖子内边距</h3>
          <p>列表上下相邻的帖子间距为 16 px。</p>
          <dl>${[['视口宽度','上 / 右 / 下 / 左'],['≥ 1450 px','28 / 32 / 23 / 32 px'],['1251 – 1449 px','四边 24 px'],['761 – 1250 px','四边 20 px'],['≤ 760 px','四边 18 px，≤ 560 时 16 px，≤ 395 时 14 px']].map(([w,a])=>`<div><dt>${w}</dt><dd>${a}</dd></div>`).join('')}</dl>
        </article>
      </div>
      ${heading('圆角与阴影','<span>按组件查看样式</span>')}
      <div class="lg-surfaces">${surfaces.map(([name,radius,note,css])=>`<article class="fd-paper"><div aria-hidden="true"><i></i></div><h3>${name}</h3><strong>${radius}</strong><p>${note}</p>${copy(css,name)}</article>`).join('')}</div>
      ${heading('图片与弹窗','<span>内容适配规则</span>')}
      <section class="fd-paper lg-patterns">${media.map(([name,text,css])=>`<div class="lg-media"><strong>${name}</strong><p>${text}</p>${copy(css,name)}</div>`).join('')}</section>
    </div>`;
  }
  function update(root, w) {
    const m = dimensions(w);
    const visual = root.querySelector('.lg-visual');
    visual.innerHTML = preview(m);
    visual.style.setProperty('--lg-side',100*m.side/w+'%');
    visual.style.setProperty('--lg-gap',100*m.gap/m.body+'%');
    visual.style.setProperty('--lg-cols',[m.left,m.main,m.right].filter(Boolean).map(n=>n+'fr').join(' '));
    root.querySelectorAll('[data-lg-preset]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.lgPreset === w)));
    root.querySelectorAll('.lg-key div').forEach((row,i)=>row.classList.toggle('lg-current',i===(w<1056?0:w<=1920?1:2)));
    root.querySelector('.lg-selected').textContent=px(w);
    root.querySelector('.lg-grids').innerHTML=grids(w);
    root.querySelectorAll('.lg-inputs input').forEach(el=>{if(el.valueAsNumber!==w)el.value=w});
  }
  const gallery = document.getElementById('pw-gallery');
  gallery.addEventListener('click',e=>{
    const button=e.target.closest('[data-lg-preset]');
    if(button)update(button.closest('.fd-layout-guide'),+button.dataset.lgPreset);
  });
  gallery.addEventListener('input',e=>{
    if(e.target.matches('.lg-inputs input') && e.target.validity.valid && e.target.value){
      update(e.target.closest('.fd-layout-guide'),e.target.valueAsNumber);
    }
  });
  gallery.addEventListener('change',e=>{
    if(e.target.matches('.lg-inputs input[type="number"]')){
      const root=e.target.closest('.fd-layout-guide');
      const previous=root.querySelector('input[type="range"]').valueAsNumber;
      update(root,e.target.value?clamp(320,Math.round(e.target.valueAsNumber),3840):previous);
    }
  });
  window.PWLayoutGuide = {render};
})();
