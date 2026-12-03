export function initHomepageContent({keyboardTabs}) {
 const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
 function showTaxMode(i){const company=i===0;$$('[data-tax-mode]').forEach((e,n)=>{e.setAttribute('aria-selected',String(n===i));e.tabIndex=n===i?0:-1});$('#settlement-mode-desc').textContent=company?'自己开发票给企业，平台存管资金，验收后放款。':'合作税务平台代征个税、代开发票，到手为税后金额。';$('#net-first').textContent=company?'¥30,000':'¥29,550';$('#net-second').textContent=company?'¥50,000':'¥49,250';$('#settlement-tax').textContent=company?'¥0':'¥1,200';$('#settlement-net').textContent=company?'¥80,000':'¥78,800'}
 $$('[data-tax-mode]').forEach((e,i)=>e.addEventListener('click',()=>showTaxMode(i)));keyboardTabs($$('[data-tax-mode]'),showTaxMode);

 const dialog=$('#contact-dialog');let opener=null;
 $$('.contact-open').forEach(e=>e.addEventListener('click',()=>{opener=e;dialog.showModal()}));
 $('.contact-cancel').addEventListener('click',()=>dialog.close());
 $('#contact-budget').addEventListener('change',()=>{$('#contact-custom-budget').hidden=$('#contact-budget').value!=='自定义'});
 $('#contact-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const budget=data.get('budget')==='自定义'?data.get('customBudget'):data.get('budget');$('#contact-preview-text').textContent=`${data.get('name')} · ${data.get('company')}\n手机号：${data.get('phone')}\n${data.get('matter')}\n预计预算：${budget||'未填写'}`;$('#contact-form').hidden=true;$('#contact-preview').hidden=false;$('#contact-preview').tabIndex=-1;$('#contact-preview').focus()});
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#contact-form [type="submit"]').disabled = false;
 $('.contact-edit').addEventListener('click',()=>{$('#contact-form').hidden=false;$('#contact-preview').hidden=true;$('#contact-phone').focus()});
 $('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
}
