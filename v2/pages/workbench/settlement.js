'use strict';
window.PWSettlement=function({state:s,content,tools,kpis,act,tabs,head,empty,pager,cell,nf,ico,$,panel,note,close,syncTasks,navigate}){
  const {packs,stats,share,sum,amount,bills,splitBill}=window.PWBoardData;
  const paid=sum(bills.slice(1).map(b=>b.net)), current=bills[0];
  const status=i=>i?'已到账':s.confirmed?'待打款':'待确认';
  const badge=i=>cell(i?'ok':s.confirmed?'process':'due',status(i));
  const period=b=>'2026 年 '+b.month+' 月';
  function detail(i){
    const b=bills[i];
    const rows=[['成功调用',nf(b.calls)+' 次'],['调用流水',amount(b.flow)],['平台服务费（20%）','− '+amount(b.flow-b.net)],['实得收益（80%）',amount(b.net)]];
    const split=i?'':`<h3>按能力包查看</h3><div>${[['能力包','成功调用','流水','实得'],...splitBill.map(([n,f],j)=>[packs[j].short,nf(n),amount(f),amount(share(f))])].map((r,j)=>`<div class="lt ${j?'':'thead'}" data-bill>${r.map(v=>`<span>${v}</span>`).join('')}</div>`).join('')}</div>`;
    const go=s.page===3?act('确认账单','confirm','primary'):act('去收益结算','income','primary');
    panel('账单明细',`<div class="pair"><h3>${period(b)}</h3>${badge(i)}</div>
      <div class="note"><p>本期实得</p><div class="amount"><b>${amount(b.net)}</b></div><p>按自然月统计，分成比例 80%</p></div>
      <div>${rows.map(([k,v])=>`<div class="pair line"><p>${k}</p><b>${v}</b></div>`).join('')}</div>${split}`+
      (!i&&!s.confirmed?note('核对账单','核对无误后确认账单，等待平台打款。'):'')+'<small>演示账单，不会产生真实交易。</small>',!i&&!s.confirmed?go:'');
  }
  function confirm(){
    if(s.confirmed)return;
    panel('确认 11 月账单',note(period(current)+' · 实得 '+amount(current.net),'确认后账单将进入「待打款」，到账后才计入累计已到账。')+'<p>本次仅演示状态变化，不会发起真实打款。刷新后恢复示例状态。</p>',act('确认无误','accept','primary'));
  }
  function revenue(){
    const max=16000;
    const bars=bills.map((b,i)=>`<button class="wb-bar" data-act="wb:bill:${i}" aria-label="${b.month} 月实得 ${b.net} 元，${status(i)}" style="--bar:${100*b.net/max}%"><i></i><span>${b.month}月</span><b>${amount(b.net)}</b></button>`).reverse();
    return `<section class="card wb-chart income">${head('月度收益',`<div class="legend"><span><i></i>已到账</span><span><i></i>${status(0)}</span></div>`)}
      <div class="bars">${[0,4000,8000,12000,16000].map(v=>`<span class="y-tick" style="bottom:${v/160}%">${nf(v)}</span>`).join('')}${bars.join('')}</div></section>`;
  }
  function due(){
    return `<section class="card review">${head('本期账单',badge(0))}
      <div class="bill-box"><p>${period(current)} · 实得收益</p><strong>${amount(current.net)}</strong>
      <div class="pair"><span>调用流水</span><b>${amount(current.flow)}</b></div>
      <div class="pair"><span>收益分成</span><b>80%</b></div></div>
      ${act((s.confirmed?'查看明细':'核对账单')+ico('next',16),'bill:0','primary')}</section>`;
  }
  function records(){
    const list=bills.map((b,i)=>({b,i})).filter(({i})=>s.bill==='all'||(s.bill==='paid')===(i>0));
    const rows=list.slice(s.bp*5,s.bp*5+5).map(({b,i})=>`<div class="wb-row bill-row"><strong>${period(b)}</strong><span>${nf(b.calls)}</span><span>${amount(b.flow)}</span><span>80%</span><strong>${amount(b.net)}</strong><span>${badge(i)}</span>${act(i||s.confirmed?'查看明细':'核对账单','bill:'+i)}</div>`).join('');
    return `<section class="card wb-table ledger">${head('结算记录',tabs('billFilter',[['all','全部'],['due',status(0)],['paid','已到账']],s.bill))}
      <div class="wb-head bill-row"><span>结算账期</span><span>成功调用</span><span>调用流水</span><span>分成比例</span><span>实得收益</span><span>结算状态</span><span>操作</span></div>
      <div class="rows">${rows}</div><div class="foot"><small>按自然月结算 · 金额单位为元</small>${pager(list.length,s.bp,'bp')}</div></section>`;
  }
  function render(){
    const flow=stats().flow;
    tools.innerHTML=act(ico('download',17)+'导出账单','csv','outline export');
    kpis([['activity','近 30 天预估收益',amount(share(flow)),'调用流水 '+amount(flow)+' × 80%'],['bill',status(0)+'账单',amount(current.net),period(current)+' · 1 份'],['wallet','累计已到账',amount(paid),'共 10 期 · 不含未到账款项']]);
    content.innerHTML=`<div class="wb-split">${revenue()}${due()}</div>${records()}`;
  }
  function csv(){
    const rows=[['账期','成功调用','调用流水（元）','分成比例','实得收益（元）','结算状态'],...bills.map((b,i)=>[period(b),b.calls,b.flow,'80%',b.net,status(i)])];
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'}));
    link.download='PolaWan-2026-收益账单-演示.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
  }
  function action(a,v){
    if(a==='bill')return detail(+v);
    if(a==='csv')return csv();
    if(a==='confirm')return confirm();
    if(a==='accept'&&!s.confirmed){
      s.confirmed=true;syncTasks();close();render();
    }
    if(a==='bp'||a==='billFilter'){
      if(a==='bp')s.bp=+v;else{s.bill=v;s.bp=0}
      $('.ledger').outerHTML=records();
    }
  }
  return {render,detail,action};
};
