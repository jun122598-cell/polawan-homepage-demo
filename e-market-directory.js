(() => {
  const root = document.getElementById('market-directory');
  const data = window.polaMarketData;
  if (!root || !data || !data.categories.length) return;

  const escape = text => String(text ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const icons = {
    link: '<path d="M6 18 18 6M7 6h11v11"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function icon(name) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  }
  const categories = data.categories;
  let category = categories.some(c=>c.id==='workers')?'workers':categories[0].id;
  let query = '';
  let currentPage = 1;
  const perPage = 20;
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
    const cards = visible.map(item => window.createPlazaListing({
      label: tags(item)[0] || label, title: item.title, description: item.description,
      fieldLabel: '资源类型', fieldValue: label, priceLabel: '参考价', price: item.price,
      onOpen: () => openResource(String(item.id))
    }));
    grid.replaceChildren(...cards);
    select('.md-empty').hidden=pool.length>0;
    const browseTeam = category==='teams' && !term && !pool.length;
    select('.md-empty h3').textContent = browseTeam?'到平台查看团队成员与服务方向':'未找到相关资源';
    select('.md-empty button').hidden=!term;
    const teamLink=select('.md-empty a');
    teamLink.hidden=!browseTeam;
    if (browseTeam) teamLink.href=categories.find(c=>c.id==='teams').url;
    select('.md-sr').textContent = label+'，共 '+pool.length+' 项资源';
    pager.hidden=totalPages<=1;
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
    grid.querySelector('.listing-details')?.focus({preventScroll:true});
  });
  function openResource(id) {
    const item=data.items.find(entry=>String(entry.id)===id);
    if (!item || dialog.open) return;
    const facts = [item.price&&['参考价',item.price], tags(item).length&&['资源标签',tags(item).join(' · ')]].filter(Boolean);
    const detail = select('.md-detail-content');
    detail.innerHTML='<div class="md-detail-body"><span class="md-role">'+escape(categoryLabel(item.category))+'</span><h3 id="md-detail-title">'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p><dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+escape(v)+'</dd></div>').join('')+'</dl></div>';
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
  window.addEventListener('market-resource',e=>openResource(e.detail?.id));
  select('.md-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  render();
})();
