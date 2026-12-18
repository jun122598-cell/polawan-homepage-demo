/* The comparison uses the same renderers as the live community. */
(() => {
  const root = document.getElementById('compare-root');
  const groups = [
    ['热门产品', [['classic','场景插画'],['native','原生产品'],['square','体验广场']]],
    ['浅色渐变', [['light-native','原生产品'],['light-square','体验广场']]],
    ['社区横幅', [['aurora','极光字浪'],['polaris','北极星'],['classic','摄影封面']]]
  ];
  let ready=false;
  window.showComparison = function () {
    document.title='社区方案对比 · PolaWan';
    window.scrollTo(0,0);
    if(ready) return;
    ready=true;
    const {drawProducts,banner}=window.PWCommunity;
    root.innerHTML = '<div class="compare-top"><h1>社区方案对比</h1><a href="./index.html#community">查看定稿 ↗</a></div><div class="compare-tabs" role="group" aria-label="对比范围"></div>';
    const tabs=root.querySelector('.compare-tabs');
    groups.forEach(([name,items],i)=>{
      const tab=document.createElement('button');
      tab.type='button'; tab.textContent=name;
      tabs.append(tab);
      const body=document.createElement('section');
      body.hidden=!!i; body.setAttribute('aria-label',name); root.append(body);
      tab.setAttribute('aria-pressed',String(!body.hidden));
      tab.onclick=()=>{
        [...tabs.children].forEach(button=>button.setAttribute('aria-pressed',String(button===tab)));
        root.querySelectorAll(':scope > section').forEach(section=>section.hidden=section!==body);
      };
      for(const [id,label] of items){
        const heading=document.createElement('div');
        heading.className='compare-label';
        const url='?skin='+id+'#community';
        heading.innerHTML='<h2>'+label+'</h2><a href="'+url+'">查看完整页面 ↗</a>';
        body.append(heading);
        if(i===2){
          const sample=document.getElementById('community-home').cloneNode(true);
          sample.removeAttribute('id');
          sample.hidden=false;
          const photo=id==='classic';
          sample.className=photo?'hero':'hero sky-banner '+id;
          sample.querySelector('.poster').hidden=!photo;
          sample.querySelector('canvas').hidden=photo;
          sample.querySelector('.sky-compose').hidden=id!=='aurora';
          sample.querySelector('.intro .primary').hidden=id==='aurora';
          sample.querySelectorAll('button').forEach(b=>b.onclick=()=>{location.href='?skin='+id+'#forum/new'});
          body.append(sample);
          if(!photo)banner(sample);
        }else{
          const pair=document.createElement('div');pair.className='pair';body.append(pair);
          drawProducts(pair,id.replace('light-',''),i===1);
        }
      }
    });
    const extra=document.createElement('a');
    extra.className='compare-more'; extra.href='?skin=polaris-square#community';
    extra.textContent='北极星与体验广场组合版 ↗';root.append(extra);
  };
})();
