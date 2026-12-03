(() => {
 const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
 const businesses=[
 {title:'门店要货上报工具：店长填报与总部汇总',budget:'预算面议',applicants:2,href:'/demand/58a0b63d-efa9-453d-a377-6bd5b76f8002'},
 {title:'汽车租赁单据数字化试点：30单复核与经营口径核对',budget:'¥18,800',applicants:0,href:'/demand/d5377fce-8ba4-408a-b813-f38f50142b7d'},
 {title:'红外健康设备健康服务能力建设：健康算法与配套功能',budget:'预算面议',applicants:0,href:'/demand/39d345d7-925e-4109-acc2-a50b783b8d79'},
 {title:'物流客服对话系统：接入门户网 IM',budget:'¥200,000',applicants:0,href:'/demand/f6369831-8a9a-427c-933d-617def13c5a8'}
 ];
 let selectedCategory='全部';
 function renderDemands(){
  const query=$('#demand-search').value.trim().toLowerCase();
  const filtered=businesses.filter(x=>(selectedCategory==='全部'||selectedCategory==='其他')&&(x.title+' 统一登录有限公司').toLowerCase().includes(query));
  $('#demand-list').replaceChildren(...filtered.map(item=>{
   const a=document.createElement('a');a.className='demand-entry';a.href='https://dev.polawan.com'+item.href;a.target='_blank';a.rel='noopener';
   a.innerHTML='<div><h3></h3><p>统一登录有限公司 · 其他</p><div class="demand-meta"><span>周期：待确认</span><span>阶段：征集中</span><span class="demand-applicants"></span></div></div><span class="demand-budget"></span><span class="pill">查看需求</span>';
   a.querySelector('h3').textContent=item.title;a.querySelector('.demand-budget').textContent=item.budget;a.querySelector('.demand-applicants').textContent='申请：'+item.applicants+' 人';return a;
  }));
  $('#demand-empty').hidden=filtered.length>0;
 }
 $('#demand-search').addEventListener('input',renderDemands);
 $$('[data-demand-category]').forEach(button=>button.addEventListener('click',()=>{
  selectedCategory=button.dataset.demandCategory;
  $$('[data-demand-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  renderDemands();
 }));renderDemands();
 function settle(kind){const person=kind==='person';$$('[data-settle]').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.settle===kind));b.tabIndex=b.dataset.settle===kind?0:-1});$('#settlement-summary').setAttribute('aria-labelledby','settle-'+kind);$('#settle-note').textContent=person?'由合作税务平台代征个税、代开发票，到手为税后金额。':'自行向企业开票，平台存管资金，验收后放款。';$('#settle-one').textContent=person?'¥29,550':'¥30,000';$('#settle-two').textContent=person?'¥49,250':'¥50,000';$('#settle-tax').textContent=person?'¥1,200':'¥0';$('#settle-net').textContent=person?'¥78,800':'¥80,000'}
 $$('[data-settle]').forEach(b=>b.addEventListener('click',()=>settle(b.dataset.settle)));
 const dialog=$('#contact-dialog');const close=()=>dialog.close();$('#contact-open').addEventListener('click',()=>dialog.showModal());$('#footer-contact').addEventListener('click',()=>dialog.showModal());$('.dialog-close').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
 $('#contact-form select[name=budget]').addEventListener('change',e=>{$('#custom-budget-label').hidden=e.target.value!=='自定义'});
 $('#contact-form').addEventListener('submit',e=>{e.preventDefault();$('#contact-result').textContent='填写内容完整。此为页面演示，信息未发送；可前往原平台联系团队。'});
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#contact-form [type="submit"]').disabled = false;
})();
