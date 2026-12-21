'use strict';
/* 共用一个工作台，子栏目只替换标题、统计与内容区。 */
window.PWSections = function({tree, $, ico, todos, face, panel, btn, note, nf, close, details, side}) {
  const {packs,sources,stats,share,sum,amount,bills,splitBill}=window.PWBoardData;
  const routes=[{route:'#workbench'},{route:'#workbench/packages'},{route:'#workbench/analytics'},{route:'#workbench/settlement'}];
  const content=$('#section'), tools=$('#tools'), metrics=$('#metrics');
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const find=key=>packs.find(p=>p.key===key);
  const state={page:0,tab:'all',search:'',stage:-1,confirmed:false,submitted:[],days:30,key:'all',log:'all',source:-1,offset:0,bill:'all',bp:0};
  const base=todos.slice(0,3).map((d,i)=>({...d,i}));
  const pending=d=>!state.submitted.some(p=>p.key===d.key);
  const cell=(cls,label)=>`<span class="flag ${cls}">${label}</span>`;
  const act=(label,a,cls='link')=>btn(label,'wb:'+a,cls);
  const tabs=(id,items,current)=>`<div class="switch segment">${items.map(([v,t])=>`<button data-act="wb:${id}:${v}" aria-pressed="${v===current}">${t}</button>`).join('')}</div>`;
  const head=(title,extra='')=>`<div class="heading"><h2>${title}</h2>${extra}</div>`;
  const empty=(txt,action='')=>`<div class="blank">${txt}${action}</div>`;
  const pager=(count,index,id,size=5)=>count>size?`<div class="wb-pager"><span>共 ${count} 条</span><button aria-label="上一页" data-act="wb:${id}:${index-1}" ${index?'':'disabled'}>${ico('prev',15)}</button>${index+1} / ${Math.ceil(count/size)}<button aria-label="下一页" data-act="wb:${id}:${index+1}" ${(index+1)*size>=count?'disabled':''}>${ico('next',15)}</button></div>`:'';
  function kpis(list){
    metrics.innerHTML=list.map(([k,label,value,sub,unit=''])=>`<div class="kpi"><div class="cap">${ico(k)}${label}</div><div class="amount"><b>${value}</b>${unit?`<span>${unit}</span>`:''}</div><p>${sub}</p></div>`).join('');
  }
  function syncTasks(){
    const open=todos.map((d,i)=>i===3?!state.confirmed:pending(d));
    tree.querySelectorAll('#issues article').forEach((el,i)=>el.hidden=!open[i]);
    const n=open.slice(0,3).filter(Boolean).length;
    $('.tasks em').textContent=n+Number(open[3]);
    $('.tasks .heading p').textContent=[n?n+' 个能力包待修改':'',open[3]?'1 份账单待确认':''].filter(Boolean).join('　·　');
    $('.tasks .blank').hidden=open.includes(true);
    $('#issues').hidden=!open.includes(true);
  }
  function summary(page){
    if(page===1){resetPacks();state.tab='live'}
    if(page===2)Object.assign(state,{key:'all',days:30,log:'all',source:-1,offset:0});
    navigate(page);
  }
  function navigate(page){
    close();
    if(location.hash===routes[page].route){render(page);window.scrollTo({top:0,behavior:'instant'})}
    else location.hash=routes[page].route;
  }
  function allPacks(){return [...state.submitted,...base.filter(pending),packs[0]]}
  function upload(i){
    const item=base[i]||null;
    if(item&&!pending(item))return;
    if(!window.PWA.hasRole('dev'))return window.PWA.requireRole('dev',()=>upload(i));
    close();
    window.pwUpload({ico,existsName:name=>allPacks().some(d=>d.name===name),onSubmit(d){
      const row={...item,...d,key:d.key||'submitted'+state.submitted.length,state:'拆包中',inProgress:true,icon:item?.icon||'pack',color:'#346afa',bg:'#eaf1ff'};
      state.submitted.unshift(row);
      resetPacks();syncTasks();navigate(1);
    }},item);
  }
  function packDetails(d){
    if(d.inProgress){
      panel('处理详情',`<h3>${escape(d.name)}　${escape(d.ver)}</h3>`+note('拆包中','平台将解析接口和依赖。拆包成功后进入审核，审核通过后再组装。')+
        (find(d.key)?`<p class="ok">${find(d.key).ver} 仍在架，可继续调用。</p>`:'')+
        (d.i!=null?act('查看上一版 '+base[d.i].ver+' 的记录','history:'+d.i):''));return;
    }
    if(d.i!=null)return details(d.i);
    const st=stats(30,d.key);
    panel('在架版本',`<div class="lead">${face(d)}<h3>${d.name}　${d.ver}</h3></div>`+
      note('已上架','已通过拆包、审核和组装，可以被调用。')+
      `<h3>近 30 天成功调用　${nf(st.success)} 次</h3>`+sources.map((n,i)=>st.counts[i]?`<div class="pair line"><p>${n}</p><b>${nf(st.counts[i])} 次</b></div>`:'').join(''),
      act('查看调用分析','calls:'+d.key,'primary'));
  }
  function resetPacks(){Object.assign(state,{tab:'all',stage:-1,search:''})}
  function flow(){
    const delta=state.submitted.length;
    const stages=[['upload','提交',14+delta,'个版本','近 30 天提交',0],['pack','拆包',13,'成功','约 10 分钟',1],
      ['cert','审核',11,'通过','1–2 个工作日',2],['grid','组装',10,'成功','约 2 小时',1],['check','上架',10,'个版本','当前在架 2 个包',0]];
    return stages.map(([icon,title,qty,unit,hint,fail],j)=>{
      const stage=j-1, tag=fail?'button':'div';
      return `<${tag} class="phase f${j}" ${fail?`data-act="wb:stage:${stage}" aria-pressed="${stage===state.stage}" aria-label="筛选${title}失败的 ${fail} 个版本"`:''}>
        <span class="phase-h"><i>${ico(icon,19)}</i>${title}<small>${hint}</small></span>
        <span class="phase-v"><b>${qty}</b> ${unit}${fail?`<span>${fail} 失败 ${ico('next',12)}</span>`:''}</span>
        <span class="rail"><i style="width:${100*qty/(qty+fail)}%"></i></span>
      </${tag}>`;
    }).join('');
  }
  function packRows(){
    const {tab,stage,search}=state;
    const list=stage>=0?[base[stage]]:tab==='live'?packs:tab==='fix'?base.filter(pending):allPacks();
    const rows=list.filter(d=>d.name.toLowerCase().includes(search.trim().toLowerCase()));
    if(stage===1&&!search.trim())rows.push({name:'历史审核记录',ver:'',legacy:true,icon:'clock',color:'#607090',bg:'#f0f5fb'});
    const html=rows.map(d=>{
      const live=find(d.key), historical=d.legacy||!pending(d)&&!d.inProgress, status=d.inProgress?cell('process','拆包中'):d.legacy?cell('muted','已被替代'):d.i!=null?cell('err',d.state):cell('ok','在架');
      const op=d.legacy?'':historical?'history:'+d.i:d.i!=null&&!d.inProgress?'detail:'+d.i:'pack:'+d.key;
      const main=historical?act('返回最新版本','reset'):d.i!=null&&!d.inProgress?btn('重新上传','upload'+d.i,'wb-action'):d.inProgress?'':act('调用分析','calls:'+d.key,'wb-action');
      return `<div class="wb-row pack-row">
        <div class="wb-name">${face(d)}<div><strong>${escape(d.name)}</strong><small>${d.legacy?'1 个早期版本，已由新版替代':d.inProgress?'正在解析接口和依赖':d.why||'已通过全部处理环节'}</small></div></div>
        <span class="ver">${escape(d.ver||'—')}</span>
        <span>${status}</span>
        <span class="live-ver">${live?`<span class="liveName">${live.ver}</span>`:'—'}</span>
        <div class="wb-ops">${op?act(d.i!=null||d.inProgress?'处理详情':'版本详情',op):''}${main}</div></div>`;
    }).join('');
    $('#packRows').innerHTML=html||empty('没有匹配的能力包',act('清空筛选','reset'));
  }
  function packages(){
    const count=base.filter(pending).length;
    kpis([['pack','全部能力包',allPacks().length,'按能力包去重统计','个'],['cert','在架能力包',packs.length,'当前可被调用','个'],['resume','待修改能力包',count,'仅统计最新失败版本','个']]);
    const {stage,tab,search}=state;
    content.innerHTML=`<section class="card pipeline">${head('版本处理进度',`<p>近 30 天 · 按提交版本统计${state.submitted.length?' · '+state.submitted.length+' 个拆包中':''}</p>`)}
      <div class="phase-grid">${flow()}</div></section>
      <section class="card wb-table packs">${head('能力包列表',`<div class="filters">${stage<0?tabs('tab',[['all','全部'],['live','在架'],['fix','待修改']],tab):act(['拆包失败','审核未通过','组装失败'][stage]+'　×','reset','wb-action')}
        <label class="filter-search">${ico('search',17)}<input type="search" aria-label="搜索能力包" placeholder="搜索能力包" value="${escape(search)}"></label></div>`)}
        <div class="wb-head pack-row"><span>能力包名称</span><span>${stage>=0?'失败版本':tab==='live'?'当前版本':'最新版本'}</span><span>版本状态</span><span>在架版本</span><span>操作</span></div>
        <div class="rows" id="packRows"></div></section>`;
    $('.filter-search input').addEventListener('input',e=>{state.search=e.target.value;packRows()});
    packRows();
  }
  const api={state,content,tools,metrics,kpis,act,tabs,head,empty,pager,cell,face,nf,ico,tree,$,panel,btn,note,close,find,syncTasks,navigate};
  const calls=window.PWCalls(api), settlement=window.PWSettlement(api);
  function render(page){
    state.page=page;
    tree.querySelectorAll('#side button').forEach((b,i)=>{
      b.classList.toggle('on',i===page);
      if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
    });
    $('#overview h1').textContent=side[page];
    document.title=side[page]+' · PolaWan 开发者工作台';
    $('#kpis').hidden=$('.columns').hidden=page!==0;
    content.hidden=metrics.hidden=page===0;
    $('.top [data-act="new"]').hidden=page>1;
    tools.hidden=page<2;
    tools.replaceChildren();content.replaceChildren();
    content.dataset.view=['overview','packages','analytics','settlement'][page];
    if(page===1)packages();
    if(page===2)calls.render();
    if(page===3)settlement.render();
  }
  tree.addEventListener('click',e=>{
    const b=e.target.closest('button[data-act^="wb:"]');
    if(!b)return;
    const [,a,v]=b.dataset.act.split(':');
    switch(a){
      case 'latest':close();resetPacks();return navigate(1);
      case 'reset':resetPacks();return packages();
      case 'tab':resetPacks();state.tab=v;return packages();
      case 'stage':
        if(state.stage===+v){resetPacks();return packages()}
        resetPacks();state.stage=+v;packages();
        if(+v!==1)details(+v);
        return;
      case 'pack':return packDetails(state.tab==='live'?find(v):allPacks().find(p=>p.key===v));
      case 'detail':case 'history':return details(+v);
      case 'calls':Object.assign(state,{key:v,days:30,log:'all',source:-1,offset:0});return navigate(2);
      case 'income':state.bp=0;state.bill='all';return navigate(3);
      default:if(state.page===2)calls.action(a,v);else settlement.action(a,v);
    }
  });
  return {show:id=>render(routes.findIndex(r=>r.route==='#'+id)),navigate,summary,upload,
    bill:()=>settlement.detail(0),isCurrent:i=>pending(base[i]),confirmed:()=>state.confirmed};
};
