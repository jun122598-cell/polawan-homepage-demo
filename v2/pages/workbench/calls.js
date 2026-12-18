'use strict';
window.PWCalls = function({state:s,content,tools,kpis,act,tabs,head,empty,pager,cell,nf,ico,tree,$}) {
  const {packs,sources,colors,stats,dates,daily,logs}=window.PWBoardData;
  const match=i=>s.key==='all'||packs[i].key===s.key;
  function chart(){
    const offset=30-s.days, labels=dates.slice(offset);
    const x=i=>i*800/(s.days-1), y=n=>210-200*n/1200;
    const series=packs.map((p,j)=>({name:p.short,color:[colors[0],'#0bb5aa'][j],vals:daily[j].slice(offset),j})).filter(p=>match(p.j));
    const ticks=s.days===30?[0,5,10,15,20,25,29]:[0,1,2,3,4,5,6];
    const traces=series.map(({color,vals,j})=>{
      const points=vals.map((v,i)=>[x(i),y(v)]);
      let path='M'+points[0];
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[c,d]=points[i],mid=(a+c)/2;
        path+=` C${mid} ${b},${mid} ${d},${c} ${d}`;
      }
      return `<defs><linearGradient id="grad${j}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity=".21"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/></linearGradient></defs>
        <path d="${path} V210H0Z" fill="url(#grad${j})"/><path class="trace" pathLength="1" d="${path}" stroke="${color}" stroke-width="2.7" fill="none" vector-effect="non-scaling-stroke"/>`;
    }).join('');
    const legend=series.map(p=>`<span><i style="background:${p.color}"></i>${p.name}</span>`).join('');
    return `<section class="card wb-chart">${head('成功调用趋势',`<div class="legend">${legend}</div>`)}
      <div class="plot" tabindex="0" role="slider" aria-label="每日成功调用，左右方向键切换日期" aria-valuemin="1" aria-valuemax="${s.days}" aria-valuenow="${s.days}">
      ${[0,300,600,900,1200].map(v=>`<span class="y-tick" style="bottom:${v/12}%">${nf(v)}</span>`).join('')}
      <svg preserveAspectRatio="none" viewBox="0 10 800 200" aria-hidden="true">${traces}</svg>
      ${ticks.map(i=>`<span class="x-tick" style="left:${x(i)/8}%">${labels[i]}</span>`).join('')}
      <div class="cursor" hidden></div><div class="plot-tip" hidden></div></div></section>`;
  }
  function bindChart(){
    const plot=$('.plot'),cursor=$('.cursor'),tip=$('.plot-tip');
    let index=s.days-1;
    function show(i){
      index=Math.min(s.days-1,Math.max(0,i));
      const pos=100*index/(s.days-1),day=30-s.days+index;
      cursor.hidden=tip.hidden=false;
      cursor.style.left=pos+'%';tip.style.left=pos+'%';
      tip.classList.toggle('end',pos>=50);
      tip.innerHTML=`<b>${dates[day]} · 成功调用</b>`+packs.map((p,j)=>match(j)?`<div class="pair">${p.short} <b>${nf(daily[j][day])}</b></div>`:'').join('');
      plot.setAttribute('aria-valuenow',index+1);plot.setAttribute('aria-valuetext',tip.innerText);
    }
    plot.onpointermove=e=>{const r=plot.getBoundingClientRect();show(Math.round((e.clientX-r.left)/r.width*(s.days-1)))};
    plot.onpointerleave=plot.onblur=()=>{tip.hidden=cursor.hidden=true};
    plot.onfocus=()=>show(index);
    plot.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}};
  }
  function distribution({counts,success}){
    const rows=counts.map((n,i)=>({n,i})).filter(d=>d.n).sort((a,b)=>b.n-a.n);
    return `<section class="card by-source">${head('调用来源',s.source>=0?act('取消筛选','src:-1'):'<p>成功调用占比</p>')}
      <div class="rows">${rows.map(({n,i})=>`<button class="source" data-act="wb:src:${i}" aria-pressed="${s.source===i}" title="筛选下方调用明细" style="--tone:${colors[i]};--share:${n*100/success}%"><span><i></i>${sources[i]}</span><b>${nf(n)}</b><span>${(100*n/success).toFixed(1)}%</span></button>`).join('')}</div></section>`;
  }
  function records(){
    const rows=logs.filter(([,p,i,,fail])=>match(p)&&(s.source<0||i===s.source)&&(s.log==='all'||(s.log==='bad')===!!fail));
    const html=rows.slice(s.offset*5,s.offset*5+5).map(([time,p,i,user,fail])=>`<div class="wb-row log-row"><span>12-07　${time}</span><strong>${packs[p].name}</strong><span>${sources[i]}</span><span>${user}</span><span>${fail?cell('err',fail):cell('ok','成功')}</span><span>${fail?'不计费':'已计费'}</span></div>`).join('');
    return `<section class="card wb-table logs">${head('调用明细',`<div class="filters">${s.source>=0?act(sources[s.source]+' ×','src:-1','wb-action'):''}${tabs('log',[['all','全部'],['ok','成功'],['bad','失败']],s.log)}</div>`)}
      <div class="wb-head log-row"><span>调用时间</span><span>能力包</span><span>调用来源</span><span>调用方</span><span>结果</span><span>计费状态</span></div>
      <div class="rows">${html||empty('最近 10 条中没有匹配记录',act('清空筛选','clear'))}</div>
      <div class="foot"><small>仅展示最近 10 条示例记录，失败和超时不计费</small>${pager(rows.length,s.offset,'offset')}</div></section>`;
  }
  function render(){
    const d=stats(s.days,s.key);
    tools.innerHTML=`<select aria-label="按能力包筛选"><option value="all">全部能力包</option>${packs.map(p=>`<option value="${p.key}" ${p.key===s.key?'selected':''}>${p.name}</option>`).join('')}</select>`+tabs('days',[[7,'近 7 天'],[30,'近 30 天']],s.days);
    tools.querySelector('select').onchange=e=>action('key',e.target.value);
    kpis([['activity','成功调用',nf(d.success),'近 '+s.days+' 天 · 成功计费','次'],['cert','调用成功率',d.rate,'总调用 '+nf(d.success+d.failed)+' 次'],['clock','失败调用',nf(d.failed),'含超时 · 不计费','次']]);
    content.innerHTML=`<div class="wb-split">${chart()}${distribution(d)}</div>${records()}`;
    bindChart();
  }
  function action(a,v){
    if(a==='offset'||a==='log'){
      if(a==='offset')s.offset=+v;else{s.log=v;s.offset=0}
      $('.logs').outerHTML=records();return;
    }
    s.offset=0;
    if(a==='src')s.source=+v===s.source?-1:+v;
    if(a==='days')s.days=+v;
    if(a==='clear'||a==='key'){s.key=v||'all';s.source=-1;s.log='all'}
    render();
  }
  return {render,action};
};
