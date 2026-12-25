/* Controlled visual overrides for this design prototype. Shared defaults live in component-tokens.css. */
(() => {
 'use strict';
 const sections = {
 "配色与反馈": [
  ["brand", "品牌蓝", "#2450FF"],
  ["success", "成功", "#00C37D"],
  ["warning", "警告与评分", "#ED8164"],
  ["error", "错误", "#EF4033"],
  ["toast-radius", "轻提示圆角", "12px"],
  ["state-radius", "反馈面板圆角", "16px"],
  ["state-radius-button", "反馈按钮圆角", "8px"]
 ],
 "首页与导航": [
  ["nav-height", "桌面顶栏高度", "64px"],
  ["nav-brand-gap", "标志与主导航间距", "52px"],
  ["nav-gap", "主导航间距", "31px"],
  ["footer-top", "页脚顶部留白", "64px"],
  ["cta-radius", "官网主操作按钮圆角", "999px"],
  ["card-radius", "首页卡片与媒体圆角", "20px"],
  ["hero-title", "桌面首屏字号", "72px"],
  ["section-title", "桌面模块标题字号", "64px"],
  ["section-half", "桌面模块单侧留白", "80px"],
  ["section-gap", "桌面标题到卡片间距", "56px"],
  ["apps-gap", "应用轮播卡片间距", "12px"]
 ],
 "搜索与筛选": [
  ["search-radius", "搜索框圆角", "30px"],
  ["search-bg", "搜索框默认底色", "#f4f6fa"],
  ["search-height", "搜索框桌面高度", "38px"],
  ["search-popup-radius", "搜索建议浮层圆角", "16px"],
  ["search-choice-radius", "搜索热词圆角", "8px"],
  ["search-active-bg", "搜索建议高亮底色", "#eaf1ff"],
  ["feed-filter-radius", "讨论分类标签圆角", "7px"],
  ["feed-filter-active-bg", "讨论分类选中底色", "#e6edff"],
  ["filter-select-radius", "需求筛选下拉框圆角", "8px"],
  ["filter-select-bg", "需求筛选默认底色", "#f8faff"]
 ],
 "社区与表单": [
  ["community-card-radius", "社区列表与详情卡片圆角", "var(--radius)"],
  ["community-card-bg", "社区列表与详情卡片底色", "#ffffff"],
  ["feed-gap", "帖子列表间距", "16px"],
  ["product-cover-radius", "热门产品封面圆角", "12px"],
  ["product-detail-gap", "产品详情区块间距", "14px"],
  ["request-detail-padding", "需求详情卡片内边距", "var(--pad)"],
  ["community-compose-radius", "社区首屏发帖按钮圆角", "100px"],
  ["forum-compose-height", "论坛发帖按钮桌面高度", "38px"],
  ["forum-dialog-width", "发帖弹窗宽度", "min(720px,94vw)"],
  ["forum-input-radius", "帖子标题与正文圆角", "9px"],
  ["forum-input-bg", "帖子标题与正文底色", "#f6f8fc"],
  ["request-input-radius", "发布需求输入框圆角", "9px"],
  ["review-input-radius", "产品点评文本域圆角", "10px"],
  ["community-form-radius", "需求应答与兑换输入框圆角", "8px"],
  ["request-dialog-radius", "需求发布弹窗桌面圆角", "20px"],
  ["community-dialog-radius", "社区通用对话框圆角", "16px"],
  ["community-button-radius", "社区渐变主按钮圆角", "var(--pw-cta-radius)"],
  ["community-button-bg", "社区主按钮背景", "var(--brand)"],
  ["community-banner-radius", "社区首屏横幅圆角", "var(--radius)"]
 ],
 "账户与助手": [
  ["account-dialog-radius", "账户与登录弹窗圆角", "18px"],
  ["account-input-radius", "账户弹窗输入框圆角", "8px"],
  ["account-actions-gap", "账户弹窗操作间距", "12px"],
  ["login-width", "登录弹窗宽度", "min(436px,calc(100% - 32px))"],
  ["login-button-height", "登录主按钮高度", "46px"],
  ["login-profile-radius", "登录账号卡片圆角", "12px"],
  ["assistant-composer-radius", "AI 助手输入区圆角", "17px"]
 ]
};
 const fields = Object.values(sections).flat();
 const props = new Map(fields.map(([id,,original])=>[id, original]));
 const prefix = '--pw-';
 const key = 'polawan.design.v1.' + location.pathname.replace(/index\.html$/, '');
 const html = document.documentElement;
 const preview = parent !== window && window.name === 'pw-style-preview';
 const ranges={
   'nav-height':[48,76], 'hero-title':[40,84], 'section-title':[30,72], 'section-half':[16,120],
   'search-height':[32,46], 'forum-compose-height':[30,50], 'login-button-height':[36,56]
 };
 function limits(id){ return ranges[id] || [0,id.endsWith('radius')?999:100] }
 function valid(id,value){
   if(!props.has(id) || typeof value!=='string')return false;
   if(props.get(id).startsWith('#')) return /^#[0-9a-f]{6}$/i.test(value);
   if(!/^\d{1,3}px$/.test(value) || /^(min|var\(--brand)/.test(props.get(id)))return false;
   const [min,max]=limits(id);
   return parseInt(value)>=min && parseInt(value)<=max;
 }
 function clean(obj){
   return Object.fromEntries(Object.entries(obj||{}).filter(([id,val])=>valid(id,val)));
 }
 function read(){
   try{return clean(JSON.parse(localStorage.getItem(key)))}catch{return {}}
 }
 let current={};
 function apply(values){
   for(const id of Object.keys(current))html.style.removeProperty(prefix+id);
   current=clean(values);
   for(const [id,v] of Object.entries(current))html.style.setProperty(prefix+id,v);
 }
 function save(values){
   const overrides=clean(values);
   try{
     if(Object.keys(overrides).length)localStorage.setItem(key,JSON.stringify(overrides));
     else localStorage.removeItem(key);
   }catch{return false}
   apply(overrides);
   return true;
 }
 // Keep expressions such as var(--radius) intact, even on a desktop preview.
 const sheet=document.querySelector('#pw-component-tokens').sheet;
 const defaults={};
 let source;
 try{source=sheet.cssRules[0].style}catch{}
 for(const [id,,original] of fields){
   const raw=source?.getPropertyValue(prefix+id).trim();
   defaults[id]=raw || (original.startsWith('var(')?original:getComputedStyle(html).getPropertyValue(prefix+id).trim()) || original;
 }
 apply(read());
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(read())});
 window.PWStyles={sections,fields,limits,defaults,valid,read,save};
 if(!preview)return;
 // Frames display the real page. Only accept known properties from our own editor.
 let lastId;
 addEventListener('message',e=>{
   if(e.source!==parent || (e.origin!==location.origin && !(location.protocol==='file:' && e.origin==='null')) || e.data?.kind!=='pw-style')return;
   apply(e.data.values);
   const id=e.data.id;
   if(!id || lastId===id)return;
   lastId=id;
   const item=e.data.item;
   if(!item || typeof item.selector!=='string'||item.id!==id)return;
   const one=s=>document.querySelector(s);
   if(['banner-maas','media-gateway'].includes(id))one('[data-slide="1"]')?.click();
   if(id==='media-scenes')one('.cw-workbench')?.click();
   if(id==='nav-faq')one('footer details')?.setAttribute('open','');
   if(id==='ac-floating')one('#pw-copilot-toggle:not([aria-expanded="true"])')?.click();
   if(item.group==='search'&&['co-search-hot','co-search-empty'].includes(id))one('#query')?.focus({preventScroll:true});
   if(item.group==='applications'&&id!=='apps-full'){
     for(let n=0;n<5&&!one(item.selector);n++)one('[data-shift="1"]')?.click();
   }
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     const target=one(item.selector);
     if(target && target.getClientRects().length && !target.closest('header.nav,dialog')){
       const rect=target.getBoundingClientRect();
       const bar=one('header.nav')?.offsetHeight||0;
       const offset=Math.max(bar,(innerHeight-rect.height+bar)/2);
       scrollTo({top:scrollY+rect.top-offset,behavior:'instant'})
     }
     parent.postMessage({kind:'pw-target',found:!!target?.getClientRects().length},location.protocol==='file:'?'*':location.origin);
   }));
 });
})();
