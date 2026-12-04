export function initHomepageContent() {
 const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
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
