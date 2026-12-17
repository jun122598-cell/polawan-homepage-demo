'use strict';
(() => {
 const area=$('#productRanking'), board=$('#pr-list'), ed=$('#pr-editor');
 const seed=[[1,0,10,"2 小时前","同一副雪镜要出竖版海报和店铺横幅。我固定了产品图和标题，只改画面比例，两版的雪道背景还能接得上。"],[2,1,9,"4 小时前","把同一批工单分别交给 DeepSeek 和 Qwen 做分类，换模型只改了一处参数。希望以后能把两次调用的用量放在一起看。"],[3,1,10,"昨天","之前每接一个模型都要重新写请求。现在用同一套接口跑摘要和校对，调试时能直接查到哪次调用出了问题。"],[6,0,9,"昨天","我用同一份产品资料做了中英文两版图文，型号和规格都保留了。英文标题有点长，发布前又删了几个词。"],[5,0,9,"2 天前","拍完一条半日游线路，把沿途照片和时间表交给 CallWan，就能先排好视频顺序。换个开头还能再剪一版。"],[4,1,9,"3 天前","给客服和销售分别建了密钥，月底核对模型用量方便了很多。按项目筛选以后，测试时的调用也能单独看。"]];
 const labels=products.map(p=>p.name.toLowerCase());
 const registration='https://www.callwan.cn/api/v3/referrals/web/login?next=%2F';
 const canInvite=i=>labels[i]==='callwan';
 const base=products.map(p=>({sum:Number(p.score)*p.reviews,count:p.reviews}));
 const mine=state.productReviews||={};
 const covers=all('#pair .native-card');
 const branch='<path d="M15 36C6 31 3 19 10 8 M13 32Q10 23 4 24Q6 31 13 32Z M9 26Q8 18 1 16Q2 24 9 26Z M7 19Q10 11 5 8Q2 14 7 19Z M8 12Q15 7 13 2Q7 5 8 12Z M8 21Q15 18 15 13Q9 14 8 21Z M11 28Q18 25 17 20Q12 22 11 28Z"/>';
 const laurel='<svg width="19" height="38" viewBox="0 0 19 38" fill="currentColor" stroke="currentColor" stroke-width=".65" stroke-linejoin="round">'+branch+'</svg>';
 const star=icon('star',18);
 let scoped=-1, needle='', target=-1, returnTo=null;
 const draft={};
 function sync(){
   products.forEach((p,i)=>{
    const vote=mine[labels[i]], total=base[i].count+Number(!!vote);
    p.score=((base[i].sum+(vote?.score||0))/total).toFixed(1);p.reviews=total;
    const card=covers[i];
    card.querySelector('.rating strong').textContent=p.score;
    card.querySelector('.rating span').textContent=total+' 条评价';
    card.setAttribute('aria-label',p.name+'，'+p.title+'，评分 '+p.score+'，'+total+' 条评价')
   });
   drawReviews()
 }
 function renderRanking(){
  board.replaceChildren();
  const sorted=products.map((p,i)=>({p,i})).sort((a,b)=>b.p.score-a.p.score||b.p.reviews-a.p.reviews);
  sorted.forEach(({p,i},idx)=>{
    const item=document.createElement('article');
    item.className='pr-card paper';item.dataset.index=i;
    item.setAttribute('aria-label','第 '+(idx+1)+' 名，'+p.name);
    const scene=covers[i].cloneNode(true);
    scene.querySelector('.rating').remove();
    const mark=scene.querySelector('.np-mark');
    mark.className='pr-place';mark.innerHTML=laurel+'<b>0'+(idx+1)+'</b>'+laurel;
    scene.querySelectorAll('[id]').forEach(node=>{const id=node.id;node.id='pr-'+id;scene.querySelectorAll('[fill="url(#'+id+')"]').forEach(z=>z.setAttribute('fill','url(#pr-'+id+')'))});
    item.append(scene);
    item.insertAdjacentHTML('beforeend','<div class="pr-bottom"><div class="pr-score">'+star+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></div>'+
     (canInvite(i)?'<button data-rank="invite" class="pr-invite" aria-controls="pr-editor">'+icon('share-2',16)+'邀请注册</button>':'')+
     '<button data-rank="write" class="primary" aria-controls="pr-editor">'+icon('pen-line',16)+(mine[labels[i]]?'修改点评':'写点评')+'</button></div>');
    board.append(item)
  });
 }
 function comments(){
   $('#pr-filters').innerHTML=['全部',...products.map(p=>p.name)].map((t,k)=>'<button data-rank="filter" data-product="'+(k-1)+'" class="chip" aria-pressed="'+(scoped===k-1)+'">'+t+'</button>').join('');
   const own=Object.entries(mine).filter(([key])=>labels.includes(key)).sort((a,b)=>b[1].date-a[1].date).map(([key,v])=>[7,labels.indexOf(key),v.score,Date.now()-v.date<60000?'刚刚':new Date(v.date).toLocaleDateString('zh-CN'),v.text]);
   const rows=[...own,...seed].filter(([u,i,s,t,body])=>(scoped===-1||scoped===i)&&(!needle||[products[i].name,products[i].title,products[i].desc,users[u][0],body].join(' ').toLowerCase().includes(needle)));
   $('#pr-comments').innerHTML=rows.map(([u,i,s,t,body])=>'<article class="paper pr-comment"><div class="row"><div class="personName">'+avatar(u)+'<span>'+author(u)+'<small>'+txt(t)+'</small></span></div>'+
   '<div class="pr-value"><span>'+products[i].name+'</span>'+star+'<b>'+s+' 分</b></div></div><p>'+txt(body)+'</p></article>').join('')||'<div class="paper empty">没有符合条件的点评</div>';
 }
 function resetLink(){if(location.hash.includes('#products/'))history.replaceState(null,'',location.pathname+location.search+'#products')}
 function close(focus=true){
  ed.hidden=true;ed.replaceChildren();target=-1;resetLink();
  if(focus)returnTo?.focus({preventScroll:true});
  returnTo=null
 }
 function panel(i,action,el){
   const code=labels[i],name=products[i].name, write=action==='write';
   if(!write&&!canInvite(i))return;
   target=i;returnTo=el||board.querySelector('[data-index="'+i+'"] [data-rank="'+action+'"]');
   ed.hidden=false;
   ed.innerHTML='<div class="row"><h3>'+(write?'点评 '+name:'邀请好友注册 '+name)+'</h3><button data-rank="close" aria-label="关闭">'+icon('x',19)+'</button></div>';
   if(!write){
    ed.insertAdjacentHTML('beforeend','<div class="pr-link"><p>将注册链接发给好友，好友可用手机号注册 CallWan。</p><button class="primary" data-rank="copy">'+icon('copy',16)+'复制注册链接</button></div>');
   }else{
    const prev=draft[code]||mine[code]||{};
    const scores=Array.from({length:10},(_,k)=>'<label><input type="radio" name="rate" aria-label="'+(k+1)+' 分" value="'+(k+1)+'" '+(prev.score===k+1?'checked':'')+'><span>'+(k+1)+'</span></label>').join('');
    ed.insertAdjacentHTML('beforeend','<form id="pr-form"><fieldset><legend>我的评分</legend><div>'+scores+'</div></fieldset>'+
     '<textarea name="review" maxlength="500" rows="3" aria-label="点评内容" placeholder="分享使用场景、实际效果或改进建议">'+txt(prev.text||'')+'</textarea>'+
     '<div class="row"><small id="pr-counter"></small><button class="primary" type="submit">发布点评</button></div></form>');
    const form=$('#pr-form');
    function save(){const text=form.elements.review.value;draft[code]={score:Number(form.elements.rate.value),text};$('#pr-counter').textContent=text.length+' / 500'}
    save();form.oninput=save;
    form.onsubmit=e=>{
      e.preventDefault();save();
      const {score,text}=draft[code],previous=mine[code];
      if(!score){notice('请先评分');form.querySelector('input').focus();return}
      if(!text.trim()){notice('请填写点评内容');form.elements.review.focus();return}
      mine[code]={score,text:text.trim(),date:Date.now()};
      if(!persist()){if(previous)mine[code]=previous;else delete mine[code];return}
      delete draft[code];close(false);scoped=-1;needle='';query.value='';sync();renderRanking();comments();
      $('#pr-heading').scrollIntoView({block:'nearest'});notice(previous?'点评已更新':'点评已发布');
    }
   }
   ed.scrollIntoView({block:'nearest'});
   ed.querySelector(write?'input':'[data-rank="copy"]').focus({preventScroll:true})
 }
 area.addEventListener('click',async e=>{
   const k=e.target.closest('[data-rank]');if(!k)return;
   const action=k.dataset.rank;
   if(action==='filter'){scoped=+k.dataset.product;comments();return}
   if(action==='close'){close();return}
   if(action==='copy'){
     if(!canInvite(target))return;
     try{await navigator.clipboard.writeText(registration);notice('注册链接已复制')}catch{
      const area=ed.querySelector('.pr-link');
      let input=area.querySelector('input');
      if(!input){
        input=document.createElement('input');input.readOnly=true;input.value=registration;
        input.setAttribute('aria-label','CallWan 注册链接');area.prepend(input);
      }
      input.select();
      if(document.execCommand('copy')){input.remove();k.focus({preventScroll:true});notice('注册链接已复制')}
      else{area.querySelector('p').hidden=true;notice('已选中注册链接，请复制')}
     }return
   }
   if(action==='invite'||action==='write'){
     const i=+k.closest('.pr-card').dataset.index;
     if(target===i&&returnTo===k){close();return}
     resetLink();panel(i,action,k)
   }
 });
 ed.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 function open(anchor,slug){
  ed.hidden=true;ed.replaceChildren();target=-1;returnTo=null;needle='';scoped=-1;comments();
  const i=labels.indexOf(slug);
  if(i>=0&&anchor==='review')panel(i,'write');
  if(anchor==='invite'){
    if(canInvite(i))panel(i,'invite');
    else resetLink()
  }
  if(anchor==='comments'){
    scoped=i;comments();go('#pr-heading')
  }
 }
 window.productRank={open,search(value){needle=value.toLowerCase();scoped=-1;comments();if(needle)go('#pr-heading');else go('#productRanking')}};
 sync();renderRanking();
 if(mode===1)open(...location.hash.split('/').slice(1))
})();

