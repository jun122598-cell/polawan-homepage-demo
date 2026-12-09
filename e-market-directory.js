(() => {
  const root = document.getElementById('market-directory');
  const data = window.polaMarketData;
  if (!root || !data || !data.categories.length) return;

  const escape = text => String(text ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const icons = {
    spark: '<path d="m12 2 2.2 6.4L21 11l-6.8 2.6L12 20l-2.2-6.4L3 11l6.8-2.6L12 2Z"/><path d="m19 2 .7 2 2.3.8-2.3.9L19 8l-.8-2.3-2.2-.9 2.2-.8Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    team: '<circle cx="10" cy="8" r="3"/><path d="M3 19v-1a7 7 0 0 1 14 0v1M16 5a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 5"/>',
    scan: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M4 12h16"/>',
    doc: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>',
    board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v6m4-6v9m4-9v4"/>',
    sound: '<path d="M2 10v4m4-7v10m4-14v18m4-16v14m4-11v8m4-6v4"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16m10-16v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    link: '<path d="M6 18 18 6M7 6h11v11"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function icon(name) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  }
  const bars = '<s></s><s></s><s></s>';
  function sheet(title, symbol, content) {
    return '<div class="md-sheet"><strong>'+icon(symbol)+title+'</strong>'+content+'</div>';
  }
  function badge(label, symbol) {
    return '<span class="md-art-badge">'+icon(symbol)+label+'</span>';
  }
  function network() {
    return '<div class="md-network"><div class="md-network-wire"></div><span class="md-network-person np-one">'+icon('team')+'</span><span class="md-network-person np-two">'+icon('layers')+'</span><span class="md-network-person np-three">'+icon('board')+'</span><div class="md-core-shadow"></div><div class="md-core">'+icon('spark')+'</div></div>';
  }
  function intake(title) {
    return sheet(title,'doc','<div class="md-sheet-lines">'+bars+'</div><div class="md-fields"><i></i><i></i><i></i></div>') +
      '<div class="md-lens"><i></i></div>'+badge('业务目标','check');
  }
  function plan() {
    return sheet('任务排期','board','<div class="md-gantt"><i></i><i></i><i></i></div>')+badge('里程碑','layers');
  }
  function contract() {
    return sheet('合同识别','scan','<div class="md-paper-lines">'+bars+'</div><div class="md-scanner"><div></div></div>')+badge('条款提取','check');
  }
  function audio() {
    const heights = [18,28,16,45,65,39,78,95,54,81,42,75,51,31,60,38,65,28,42,19,33,16];
    return sheet('音轨工作区','sound','<div class="md-wave">'+heights.map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div><div class="md-play-track"><i></i></div>');
  }
  function video(title) {
    return sheet(title,'film','<div class="md-frames"><i></i><i></i><i></i></div><div class="md-edit-track"><i></i><i></i><i></i></div>');
  }
  function copy() {
    return sheet('内容工作区','doc','<div class="md-editor"><em>Aa</em><div class="md-sheet-lines">'+bars+'</div></div>')+badge('编辑文稿','doc');
  }
  function product(title,symbol) {
    return sheet(title,symbol,'<div class="md-feature-grid"><i>'+icon(symbol)+'</i><div class="md-sheet-lines">'+bars+'</div></div>')+badge(title,'layers');
  }
  function art(item) {
    const t = item.title;
    let type, markup;
    if (item.category==='experts' || item.category==='teams' || /编排/.test(t)) {
      type='network'; markup=network();
    } else if (/合同|条款/.test(t)) {
      type='scan'; markup=contract();
    } else if (/需求拆解/.test(t)) {
      type='intake'; markup=intake('需求分析');
    } else if (/任务拆解|排程|规划/.test(t)) {
      type='plan'; markup=plan();
    } else if (/字幕|音乐|配音|音频/.test(t)) {
      type='audio'; markup=audio();
    } else if (/文稿|文案|写作|材料整理/.test(t)) {
      type='copy'; markup=copy();
    } else if (/成片体检/.test(t)) {
      type='audio';
      markup=sheet('成片检查','scan','<div class="md-quality">'+['画面','声音','字幕'].map(label=>'<span>'+icon('check')+label+'</span>').join('')+'</div>')+badge('检查清单','doc');
    } else if (/剪辑回放/.test(t)) {
      type='video'; markup=video('版本回放')+badge('对比剪辑','film');
    } else if (/视频|成片|剪辑|分镜|调色|视觉/.test(t)) {
      type='video'; markup=video(/调色/.test(t)?'色彩调整':/分镜/.test(t)?'分镜脚本':'画面工作区');
    } else {
      type=item.category==='packages'?'plan':'intake';
      const label = item.category==='tools'?'工具能力':item.category==='packages'?'服务内容':'岗位能力';
      markup=product(label,item.category==='packages'?'layers':'spark');
    }
    return '<div aria-hidden="true" class="md-art md-art-'+type+'"><div class="md-scene">'+markup+'</div></div>';
  }

  const categories = data.categories;
  let category = categories.some(c=>c.id==='workers')?'workers':categories[0].id;
  let query = '';
  let currentPage = 1;
  const perPage = 8;
  root.innerHTML = '<div class="md-wrap"><div class="md-heading"><h2 id="md-heading"></h2></div><div class="md-tools"><div class="md-categories" role="group" aria-label="筛选资源分类"></div><label class="md-search">'+icon('search')+'<input type="search" maxlength="120" placeholder="搜索资源名称、能力" aria-label="搜索当前分类的资源"></label></div><div class="md-grid"></div><div class="md-empty" hidden><h3></h3><button type="button">清除搜索</button><a class="md-details" target="_blank" rel="noopener noreferrer" hidden>浏览平台团队</a></div><div class="md-pager" aria-label="资源分页"></div><span class="md-sr" role="status" aria-live="polite"></span></div><dialog class="md-dialog" aria-labelledby="md-detail-title"><div class="md-detail-inner"><button type="button" class="md-close" aria-label="关闭详情">'+icon('close')+'</button><div class="md-detail-content"></div></div></dialog>';
  const select = s=>root.querySelector(s);
  const filters=select('.md-categories'), search=select('input'), grid=select('.md-grid');
  const dialog=select('dialog'), pager=select('.md-pager');
  const categoryLabel = id => categories.find(c=>c.id===id)?.label || '';
  filters.innerHTML = categories.map(c=>'<button type="button" data-id="'+escape(c.id)+'">'+escape(c.label)+'</button>').join('');
  function tags(item) {
    return (item.tags || []).filter(label=>label && label!==categoryLabel(item.category));
  }
  function render() {
    const label = categoryLabel(category);
    select('h2').textContent = category==='workers'?'探索数字员工':label;
    filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===category)));
    const term = query.trim().toLocaleLowerCase();
    const pool=data.items.filter(item=>item.category===category && [item.title,item.description,...tags(item)].join(' ').toLocaleLowerCase().includes(term));
    const totalPages = Math.ceil(pool.length/perPage);
    const visible = pool.slice((currentPage-1)*perPage,currentPage*perPage);
    grid.innerHTML=visible.map(item=>'<article class="md-card"><div class="md-card-copy"><span class="md-role">'+escape(tags(item)[0]||label)+'</span><h3>'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p><button class="md-details" type="button" data-id="'+escape(item.id)+'" aria-label="'+escape('查看'+item.title+'详情')+'">查看详情</button></div>'+art(item)+'</article>').join('');
    select('.md-empty').hidden=pool.length>0;
    const browseTeam = category==='teams' && !term && !pool.length;
    select('.md-empty h3').textContent = browseTeam?'到平台查看团队成员与服务方向':'未找到相关资源';
    select('.md-empty button').hidden=!term;
    const teamLink=select('.md-empty a');
    teamLink.hidden=!browseTeam;
    if (browseTeam) teamLink.href=categories.find(c=>c.id==='teams').url;
    select('.md-sr').textContent = label+'，共 '+pool.length+' 项资源';
    pager.innerHTML=totalPages>1?Array.from({length:totalPages},(_,i)=>'<button type="button" data-page="'+(i+1)+'" aria-label="第 '+(i+1)+' 页"'+(i+1===currentPage?' aria-current="page"':'')+'>'+(i+1)+'</button>').join(''):'';
  }
  function setCategory(id) {
    if (!categories.some(c=>c.id===id) || category===id) return;
    category=id;
    query=search.value='';
    currentPage=1;
    render();
  }
  filters.addEventListener('click',e=>{
    const b=e.target.closest('button[data-id]');
    if (!b) return;
    setCategory(b.dataset.id);
    window.dispatchEvent(new CustomEvent('market-category-select',{detail:{id:category}}));
  });
  window.addEventListener('market-category',e=>setCategory(e.detail?.id));
  search.addEventListener('input',()=>{query=search.value;currentPage=1;render();});
  select('.md-empty button').addEventListener('click',()=>{query=search.value='';render();search.focus();});
  pager.addEventListener('click',e=>{
    const b=e.target.closest('[data-page]');
    if (!b || currentPage===Number(b.dataset.page)) return;
    currentPage=Number(b.dataset.page);
    render();
    select('h2').scrollIntoView({block:'start'});
    grid.querySelector('button')?.focus({preventScroll:true});
  });
  function openResource(id) {
    const item=data.items.find(entry=>String(entry.id)===id);
    if (!item || dialog.open) return;
    const facts = [item.price&&['参考价',item.price], tags(item).length&&['资源标签',tags(item).join(' · ')]].filter(Boolean);
    const detail = select('.md-detail-content');
    detail.innerHTML=art(item)+'<div class="md-detail-body"><span class="md-role">'+escape(categoryLabel(item.category))+'</span><h3 id="md-detail-title">'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p><dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+escape(v)+'</dd></div>').join('')+'</dl></div>';
    if (item.url) {
      const source=new URL(item.url,'https://dev.polawan.com/market');
      if(source.protocol==='https:') {
        const a=document.createElement('a');
        a.className='md-details';a.href=source.href;a.target='_blank';a.rel='noopener noreferrer';
        a.innerHTML='前往资源档案'+icon('link');
        detail.querySelector('.md-detail-body').append(a);
      }
    }
    dialog.showModal();
    select('.md-close').focus();
  }
  grid.addEventListener('click',e=>{
    if (e.target.closest('a') || !window.getSelection().isCollapsed) return;
    const button = e.target.closest('.md-card')?.querySelector('.md-details');
    if (button) {
      button.focus({preventScroll:true});
      openResource(button.dataset.id);
    }
  });
  window.addEventListener('market-resource',e=>openResource(e.detail?.id));
  select('.md-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  render();
})();
