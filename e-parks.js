(() => {
  const parks = window.parkDirectory;
  const byId = id => document.getElementById(id);
  const province = byId('park-province');
  const city = byId('park-city');
  const benefit = byId('park-benefit');
  const query = byId('park-query');
  const grid = byId('park-grid');
  const chips = document.querySelector('.park-provinces');
  const dialog = byId('park-dialog');
  const benefits = {office:'办公空间',compute:'算力资源',funding:'资金支持',housing:'安居保障',business:'商机对接'};
  const hot = ['上海市','江苏省','广东省','浙江省','湖北省','北京市','四川省'];
  const api = 'https://dev.polawan.com/pola/parks/public/parks';
  const online = location.protocol !== 'file:';
  const collator = new Intl.Collator('zh-CN');
  const pageSize = 20;
  let page = 1;
  let activePark = '';
  let opener;
  let detailRequest;

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }
  function options(select, values, all) {
    select.replaceChildren(new Option(all,''), ...[...new Set(values.filter(Boolean))].sort(collator.compare).map(v => new Option(v,v)));
  }
  function updateCity() {
    options(city, parks.filter(p => !province.value || province.value === p.province).map(p => p.city), '全部城市');
  }
  function cover(park) {
    const holder = node('div','park-cover');
    const fallback = node('span','region-art',park.city || park.province);
    fallback.setAttribute('aria-hidden','true');
    const filename = window.parkCityImages[park.city];
    if (!filename) {
      holder.append(fallback);
      return holder;
    }
    const image = new Image();
    image.alt = park.city+'城市风貌';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error',() => holder.replaceChildren(fallback),{once:true});
    image.src = 'assets/parks/cities/'+filename;
    holder.append(image);
    return holder;
  }
  function locationText(p) {return [p.city,p.district].filter(Boolean).join(' · ');}
  function tags(labels) {
    const list = node('div','park-tags');
    for (const label of labels) list.append(node('span','',label));
    return list;
  }
  function card(park) {
    const article = node('article','park-card');
    const body = node('div','park-card-body');
    body.append(node('p','park-location',locationText(park)),node('h3','',park.name),tags(park.tags || []),node('p','park-summary',park.summary));
    const foot = node('div','park-card-foot');
    const facts = park.benefits.map(key => benefits[key]).filter(Boolean);
    foot.append(node('small','',facts.slice(0,2).join(' · ')));
    const button = node('button','park-detail-open','查看详情');
    button.type = 'button';
    button.setAttribute('aria-label','查看园区详情：'+park.name);
    button.addEventListener('click',() => showDetail(park,button));
    foot.append(button);body.append(foot);article.append(cover(park),body);
    return article;
  }
  function render() {
    const term = query.value.toLocaleLowerCase().trim();
    const result = parks.filter(p => (!province.value || p.province === province.value) && (!city.value || p.city === city.value) &&
      (!benefit.value || p.benefits.includes(benefit.value)) && (!term || [p.name,p.city,p.district,p.province,...p.tags].join(' ').toLocaleLowerCase().includes(term)));
    const pages = Math.ceil(result.length/pageSize);
    page = Math.max(1,Math.min(page,pages));
    grid.replaceChildren(...result.slice((page-1)*pageSize,page*pageSize).map(card));
    byId('park-count').textContent = '共 '+result.length.toLocaleString('zh-CN')+' 个园区';
    byId('park-reset').hidden = ![term,province.value,city.value,benefit.value].some(Boolean);
    document.querySelector('.park-empty').hidden = !!result.length;
    document.querySelector('.park-pager').hidden = pages <= 1;
    byId('park-page').textContent = page+' / '+pages;
    byId('park-prev').disabled = page<=1;
    byId('park-next').disabled = page>=pages;
    for (const b of chips.children) b.setAttribute('aria-pressed',String(b.dataset.province === province.value));
  }
  function resetPage() {page=1;render();}
  function changeProvince() {updateCity();resetPage();}
  function turn(delta) {
    page += delta;render();
    const first = grid.querySelector('button');
    byId('park-directory').scrollIntoView({block:'start',behavior:'instant'});
    first?.focus({preventScroll:true});
  }

  options(province,parks.map(p => p.province),'全部省份');
  updateCity();
  benefit.replaceChildren(new Option('全部入驻支持',''),...Object.entries(benefits).map(([k,v]) => new Option(v,k)));
  for (const value of ['',...hot]) {
    const b = node('button','',value ? value.replace(/[市省]$/,'') : '全国');
    b.type = 'button';b.dataset.province = value;
    b.addEventListener('click',() => {province.value=value;changeProvince();});
    chips.append(b);
  }
  province.addEventListener('change',changeProvince);
  city.addEventListener('change',resetPage);
  benefit.addEventListener('change',resetPage);
  query.addEventListener('input',resetPage);
  byId('park-reset').addEventListener('click',() => {province.value='';benefit.value='';query.value='';changeProvince();query.focus();});
  byId('park-prev').addEventListener('click',() => turn(-1));
  byId('park-next').addEventListener('click',() => turn(1));

  function showDetail(park, button) {
    opener = button;
    activePark = park.id;
    const title = node('h2','',park.name);title.id='park-detail-name';
    const detail = byId('park-detail');
    const support = node('ul','');
    for (const key of park.benefits) if (benefits[key]) support.append(node('li','',benefits[key]));
    detail.replaceChildren(node('p','park-location',locationText(park)),title,tags(park.tags),node('p','',park.summary));
    if (support.childElementCount) detail.append(node('h3','','入驻支持'),support);
    if (park.address) {
      const map = node('a','park-map','在地图中查看');
      map.href='https://uri.amap.com/search?keyword='+encodeURIComponent(park.name+' '+park.address);
      map.target='_blank';map.rel='noopener noreferrer';
      detail.append(node('h3','','园区位置'),node('p','',park.address),map);
    }
    const actions=node('div','');
    const apply = node('a','solid','申请入驻');
    apply.href='https://dev.polawan.com/parks?apply='+encodeURIComponent(park.slug);
    actions.append(apply);detail.append(actions);
    dialog.showModal();
    dialog.scrollTop=0;
    if (online) {
      detailRequest?.abort();
      detailRequest=new AbortController();
      fetch(api+'/'+encodeURIComponent(park.slug),{credentials:'omit',signal:detailRequest.signal})
        .then(r => r.ok ? r.json() : null)
        .then(payload => {
          if (!dialog.open || activePark!==park.id) return;
          const rows=payload?.data?.park?.benefits?.filter(b=>b.summary);
          if (rows?.length && support.isConnected) support.replaceChildren(...rows.map(b=>node('li','',b.summary)));
        }).catch(()=>{});
    }
  }
  dialog.querySelector('.park-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog) {const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();}});
  dialog.addEventListener('close',()=>{detailRequest?.abort();activePark='';opener?.focus({preventScroll:true});});
  render();
})();
