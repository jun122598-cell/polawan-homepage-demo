(() => {
 'use strict';
 const icons = {
   message:'<path d="M21 11.2c0 4.8-4 8.3-9 8.3-1.4 0-2.6-.2-3.8-.7L3.6 20l1.1-4.1A7.8 7.8 0 0 1 3 11.2C3 6.6 7.1 3 12 3s9 3.6 9 8.2Z"/><path stroke-width="2.55" d="M8.2 11.3h.01m3.79 0h.01m3.79 0h.01"/>',
   close:'<path d="m6 6 12 12M18 6 6 18"/>',
   go:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
   right:'<path d="m9 6 6 6-6 6"/>',
 };
 function icon(name,size=17){
   return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+icons[name]+'</svg>';
 }
 function create(tag,cls,parent,txt){
   const node=document.createElement(tag);node.className=cls;
   if(txt!=null)node.textContent=txt;
   parent.append(node);return node
 }
 const inbox=window.PWA, community=window.PWCommunity;
 const layer=create('div','pn-layer',document.body);
 const card=create('aside','pn-alert',layer);
 layer.setAttribute('aria-live','polite');
 layer.setAttribute('aria-atomic','true');
 layer.hidden=true;
 card.setAttribute('aria-labelledby','pn-heading');
 card.innerHTML='<div class="pn-hd"><span class="pn-symbol">'+icon('message',20)+'</span><span>需求消息</span>'+
     '<time></time><button class="pn-close" aria-label="关闭提醒，保留未读" title="关闭提醒，保留未读">'+icon('close',18)+'</button></div>'+
     '<div id="pn-heading"></div><div class="pn-list"></div>'+
     '<div class="pn-foot"><span class="pn-total"></span><button class="pn-all">查看全部需求消息'+icon('go',16)+'</button></div>';
 const rows=card.querySelector('.pn-list'),heading=card.querySelector('#pn-heading');
 const age=card.querySelector('time'),total=card.querySelector('.pn-total');
 let last='',queued=0,newest=0;
 const reading=()=>/^#requests\/(?:detail|view)\//.test(location.hash);
 const overlay=()=>document.querySelector('dialog[open],.pa-pop:not([hidden]),[aria-modal="true"]:not([hidden]),#pw-copilot:not([hidden])');
 // The sign-in flow may open a reward dialog. Let that take priority.
 let settling=false,wait;
 function settle(){
   settling=true;clearTimeout(wait);sync();
   wait=setTimeout(()=>{settling=false;sync()},550)
 }
 function busy(){
   if(!inbox.logged()||document.hidden||settling||reading()||location.hash.startsWith('#messages')||overlay())return true;
   const editing='textarea:not([readonly]),input:not([type]),input[type=text],input[type=search],[contenteditable]:not([contenteditable=false])';
   if(document.activeElement?.closest(editing))return true;
   return [...document.querySelectorAll('.comments textarea,[contenteditable=true]')].some(el=>
     el.getClientRects().length && (el.value||el.textContent||'').trim())
 }
 function stamp(){
   if(layer.hidden)return;
   const mins=Math.floor((Date.now()-newest)/60000);
   age.textContent=mins<1?'刚刚':mins<60?mins+' 分钟前':mins<1440?Math.floor(mins/60)+' 小时前':Math.floor(mins/1440)+' 天前'
 }
 function render(){
   queued=0;refreshViewing();
   const pending=inbox.pendingCards();
   if(!pending.length||busy()){
     layer.hidden=true;
     if(!pending.length)last='';
     return
   }
   const signature=pending.map(m=>m.id).join(',');
   layer.hidden=false;
   if(signature===last)return;
   const grouped=new Map();
   pending.forEach(m=>{
     if(!grouped.has(m.need))grouped.set(m.need,[]);
     grouped.get(m.need).push(m)
   });
   const count=grouped.size,single=count===1;
   card.classList.toggle('pn-single',single);
   heading.textContent=single?'你的需求收到了新应答':count+' 个需求收到新应答';
   newest=pending[0].time;stamp();
   const previous=document.activeElement?.dataset?.need;
   const fragment=document.createDocumentFragment();
   for(const [id,items] of [...grouped].slice(0,3)){
     const b=create('button','pn-row',fragment);
     b.type='button';b.dataset.need=id;
     const subject=items[0].subject;
     b.title=subject;
     b.setAttribute('aria-label',subject+'，'+items.length+' 条新应答，查看应答');
     create('span','pn-name',b,subject);
     create('span','pn-count',b,items.length+' 条');
     b.insertAdjacentHTML('beforeend',icon('right',15));
   }
   rows.replaceChildren(fragment);
   if(previous)Array.from(rows.children).find(b=>b.dataset.need===previous)?.focus({preventScroll:true});
   total.textContent=single?'查看应答':('共 '+pending.length+' 条新应答');
   if(single)total.innerHTML='<button class="pn-direct">查看应答'+icon('go',16)+'</button>';
   if(last&&last!==signature&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     rows.firstElementChild?.animate([{background:'#e6efff'},{background:'transparent'}],{duration:550})
   }
   last=signature
 }
 function sync(){if(!queued)queued=requestAnimationFrame(render)}
 function dismiss(){
   layer.hidden=true;last='';
   inbox.suppressCards()
 }
 function open(need,eventId=''){
   if(!need||!inbox.logged())return;
   dismiss();
   community.openRequest(need,eventId)
 }
 window.PWAlerts={open};
 card.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.classList.contains('pn-close'))return dismiss();
   if(b.classList.contains('pn-all')){dismiss();location.hash='#messages/requests';return}
   const need=b.dataset.need||rows.firstElementChild?.dataset.need;
   if(need)open(need,inbox.pendingCards().find(m=>m.need===need)?.id)
 });
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!layer.hidden&&!busy()&&!e.defaultPrevented){e.preventDefault();dismiss()}
 });
 // Opening a request does not mark all its answers read. Track visible offers
 // only while the page is in the foreground and unobstructed.
 let detailRoot=null,watching=null;
 function stopViewing(){
   watching?.disconnect();watching=null;
 }
 function refreshViewing(){
   if(!detailRoot)return;
   if(!reading()||!inbox.logged()||!detailRoot.querySelector('[data-bid]')){
     stopViewing();detailRoot=null;return
   }
   if(document.hidden||overlay()||settling){stopViewing();return}
   if(watching)return;
   const unread=new Set(inbox.unread().filter(m=>m.kind==='response').map(m=>m.id));
   const offers=[...detailRoot.querySelectorAll('[data-bid]')].filter(el=>unread.has(el.dataset.bid));
   if(!offers.length)return;
   const see=new IntersectionObserver(entries=>{
     if(watching!==see||!reading()||document.hidden||overlay())return;
     const ids=[];
     for(const item of entries){
       if(!item.isIntersecting||!item.target.isConnected)continue;
       if(item.intersectionRect.height<.6*Math.min(item.boundingClientRect.height,item.rootBounds.height))continue;
       ids.push(item.target.dataset.bid);see.unobserve(item.target)
     }
     if(ids.length)inbox.markSeen(ids)
   },{rootMargin:'-66px 0px 0px 0px',threshold:[.1,.25,.4,.6]});
   watching=see;
   for(const offer of offers)see.observe(offer)
 }
 function mounted(root){
   stopViewing();
   detailRoot=root;
   if(root){
     const unread=new Set(inbox.unread().map(m=>m.id));
     for(const el of root.querySelectorAll('[data-bid]')){
       if(unread.has(el.dataset.bid))el.classList.add('pn-new-bid')
     }
   }
   sync()
 }
 document.addEventListener('pw:request-detail',e=>mounted(e.detail.root));
 for(const name of ['focusin','focusout','input','submit','visibilitychange','pw:inbox'])document.addEventListener(name,sync,true);
 for(const name of ['hashchange','pageshow'])window.addEventListener(name,sync);
 window.addEventListener('pw:authchange',settle);
 new MutationObserver(changes=>{
   if(changes.some(c=>!layer.contains(c.target)))sync()
 }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','hidden','aria-modal']});
 setInterval(stamp,30000);
 if(reading())mounted(document.querySelector('#market'));
 settle()
})();
