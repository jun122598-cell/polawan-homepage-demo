// 每个应答独立沟通。详情页只传入当前身份可见的应答和对应留言。
(() => {
 'use strict';
 const lock='<svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 1 1 10 0v3m-5 5v2"/></svg>';
 const limit=500;
 const keyOf=b=>b.id||'self';

 function message(name,text,at,self){
   const el=document.createElement('li');
   el.className='rt-line'+(self?' rt-self':'');
   el.innerHTML='<div><b></b><time></time></div><p></p>';
   el.querySelector('b').textContent=self?'我':name;
   el.querySelector('p').textContent=text;
   const time=el.querySelector('time'), d=new Date(at), now=new Date();
   if(Number.isFinite(+d)){
     const clock=d.toTimeString().slice(0,5);
     const date=(d.getFullYear()===now.getFullYear()?'':d.getFullYear()+'/')+
       String(d.getMonth()+1).padStart(2,'0')+'/'+String(d.getDate()).padStart(2,'0');
     time.dateTime=d.toISOString();
     time.textContent=(d.toDateString()===now.toDateString()?'今天':date)+' '+clock;
   }
   return el;
 }

 function render(n,bids,options){
   const {ic,txt,money,mine,has,logged,open,targetId,history,portrait}=options;
   const shown=logged&&(mine||has)?bids:[];
   const heading=mine?'全部应答':has?'我的应答':'应答情况';
   const focus=shown.find(b=>b.id&&b.id===targetId);
   const selected=focus||shown.find(b=>history[keyOf(b)]?.length)||(!mine?shown[0]:null);
   const title='<h2 id="pn-replies">'+heading+(mine?'<span>'+shown.length+'</span>':'')+'</h2>';
   const privacy=mine?'每份应答和留言仅你与该应答人可见':'应答和留言仅你与需求发布者可见';
   const intro='<div class="rt-intro">'+title+
     (shown.length?'<div class="rt-privacy">'+lock+privacy+'</div>':'')+'</div>';
   const empty=()=>{
     const title=mine?'暂无应答':open?'提交应答后可私下沟通':'需求已关闭';
     const description=mine?(open?'有新应答时，消息中心会通知你。':'这条需求关闭前没有收到应答。'):
       (open?'只有你和发布者能查看你的方案、附件和留言。':'这条需求不再接受应答。');
     return window.PWState.block('messages',{size:'mini',title,description})
   };

   const offers=shown.map((b,i)=>{
     const key=keyOf(b), id='rt-thread-'+i, expanded=selected===b;
     const peer=mine?b.name:n.owner, self=mine?'owner':'bidder';
     const messages=history[key]||[];
     const quote=(b.price?'<b>'+money(b.price)+'</b>':'')+(b.duration?'<span>工期 '+txt(b.duration)+' 天</span>':'');
     const photo=portrait?.(b.name)||'<span class="pn-monogram" aria-hidden="true">'+txt(Array.from(b.name)[0])+'</span>';
     const files=(b.files||[]).map((f,j)=>'<button type="button" class="m-download" data-hub="download" data-ix="'+i+'" data-file="'+j+'">'+
       ic('file',16)+'<span>'+txt(f.name)+'</span>'+ic('download',15)+'</button>').join('');
     const prompt='给'+txt(peer)+'留言';
     const thread=messages.map(m=>message(peer,m.text,m.at,m.side===self).outerHTML).join('');
     const compose=open?'<form class="rt-form"><textarea rows="1" required maxlength="'+limit+'" aria-label="'+prompt+'" placeholder="'+prompt+'…"></textarea>'+
       '<small class="rt-limit" hidden></small><button type="submit" disabled>'+ic('send',15)+'发送</button></form>'+
       '<div class="rt-error pw-field-error" role="status"></div>':'<div class="rt-readonly">需求已关闭，留言仅供查看</div>';
     const toggle='<button class="rt-toggle" type="button" aria-controls="'+id+'" aria-expanded="'+expanded+'">'+ic('message-circle',16)+
       '双方留言<span class="rt-count"'+(messages.length?'':' hidden')+'>'+messages.length+'</span>'+ic('chevron-down',14)+'</button>';
     return '<article class="pn-offer'+(b===focus?' pn-target-bid':'')+'" data-bid="'+txt(key)+'">'+
       '<div class="pn-head">'+photo+'<h3>'+txt(b.name)+'</h3>'+(quote?'<div class="pn-quote">'+quote+'</div>':'')+'</div>'+
       '<p>'+txt(b.note)+'</p>'+
       (open||messages.length||files?'<div class="rt-actions">'+files+(open||messages.length?toggle:'')+'</div>':'')+
       (open||messages.length?'<div id="'+id+'" class="rt-thread"'+(expanded?'':' hidden')+'><ol class="rt-log" aria-label="与'+
        txt(peer)+'的留言" aria-live="polite" aria-relevant="additions">'+thread+'</ol>'+compose+'</div>':'')+'</article>';
   }).join('');

   return '<section class="paper pn-answers" aria-labelledby="pn-replies">'+intro+
     (offers||empty())+'</section>';
 }

 // 监听器仅绑定在本次渲染的子节点上。折叠时保留各自的未发送内容。
 function mount(market,{send}){
   const section=market.querySelector('.pn-answers');
   if(!section)return;
   const buttons=section.querySelectorAll('.rt-toggle');
   for(const button of buttons){
     const offer=button.closest('.pn-offer'), panel=offer.querySelector('.rt-thread');
     const log=panel.querySelector('.rt-log'), form=panel.querySelector('.rt-form');
     if(!panel.hidden)log.scrollTop=log.scrollHeight;
     button.onclick=()=>{
       const opening=panel.hidden;
       for(const other of buttons){
         other.setAttribute('aria-expanded',opening&&other===button);
         other.closest('.pn-offer').querySelector('.rt-thread').hidden=!opening||other!==button;
       }
       if(opening){
         log.scrollTop=log.scrollHeight;
         panel.scrollIntoView({block:'nearest',behavior:'instant'});
       }
     };
     if(!form)continue;
     const input=form.querySelector('textarea'), submit=form.querySelector('button');
     const length=form.querySelector('.rt-limit'), error=panel.querySelector('.rt-error');
     input.oninput=()=>{
       submit.disabled=!input.value.trim();
       length.hidden=input.value.length<limit-50;
       length.textContent=input.value.length+'/'+limit;
       error.textContent='';
     };
     input.onkeydown=e=>{
       if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!e.isComposing){
         e.preventDefault();
         if(!submit.disabled)form.requestSubmit();
       }
     };
     form.onsubmit=e=>{
       e.preventDefault();
       const text=input.value.trim();
       if(!text||text.length>limit||panel.hidden)return;
       if(!send(offer.dataset.bid,text)){
         error.textContent='留言未发送，内容已保留。请确认需求仍在招募后重试。';
         return;
       }
       log.append(message('我',text,Date.now(),true));
       const count=button.querySelector('.rt-count');
       count.textContent=log.children.length;
       count.hidden=false;
       input.value='';
       input.oninput();
       log.scrollTop=log.scrollHeight;
       input.focus({preventScroll:true});
       input.scrollIntoView({block:'nearest',behavior:'instant'});
     };
   }
 }

 window.PWRequestThreads={render,mount};
})();
