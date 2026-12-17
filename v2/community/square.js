'use strict';
(() => {
  const root = new URL('.', document.currentScript.src);
  const shared = '../assets/';
  const image = new URL('winter.webp',root).href;
  const models = ['DeepSeek','Qwen','GLM','Kimi'];
  const mark = name => '<img src="'+shared+'model-'+name.toLowerCase()+'.svg" alt="">';
  const photos = [2,1,0].map(i => '<span class="xp-photo xp-photo-'+i+'"><img src="'+image+'" alt=""></span>').join('');
  const copy = ['为雪镜设计一张冬季新品海报','为滑雪新品写一句广告语'];
  const tiles = models.map(m => '<span class="xp-model"><span>'+mark(m)+'</span>'+m+'</span>').join('');
  const poster = '<span class="xp-print"><img src="'+image+'" alt=""><span class="xp-copy"><small>SNOW SERIES</small><b>逐雪而行</b><span>冬季滑雪装备上新</span></span></span>';
  const answers = '<span class="xp-replies">'+['向雪而生，向光而行。','第一道雪痕，留给你。'].map((s,i)=>'<span class="xp-answer">'+mark(models[i])+'<span><small>'+models[i]+'</small><b>'+s+'</b></span></span>').join('')+'</span>';
  const pair=document.querySelector(document.currentScript.dataset.pair || '#pair');
  pair.classList.add('xp-pair');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  pair.querySelectorAll('a').forEach((link,i)=>{
    const p=products[i], card=document.createElement('div'), scene=document.createElement('button');
    card.className='xp-card '+(i?'xp-maas':'xp-call');
    scene.className='xp-scene';
    scene.type='button';
    scene.setAttribute('aria-label','播放 '+p.name+(i?' 多模型文案对比':' 海报创作')+'动效');
    scene.innerHTML='<span class="xp-field" aria-hidden="true"></span><span class="xp-deck" aria-hidden="true">'+(i?tiles:photos)+'</span>'+
      '<span class="xp-entry" aria-hidden="true"><span>'+copy[i]+'</span><i>'+icon('arrow-up',16)+'</i></span>'+
      '<span class="xp-result" aria-hidden="true">'+(i?answers:poster)+'</span>';
    link.replaceWith(card);
    const score=link.querySelector('.rating');
    link.className='xp-link';
    link.setAttribute('aria-label','立即体验 '+p.name+'，'+p.title+'，评分 '+p.score+'，'+p.reviews+' 条评价');
    link.innerHTML='<span class="xp-info"><span class="xp-name">'+p.name+'</span><span class="xp-desc">'+p.title+'</span></span><span class="xp-go">立即体验'+icon('arrow-right',15)+'</span>';
    link.querySelector('.xp-info').append(score);
    card.append(scene,link);

    // Only the image previews the workflow. The product link always opens directly.
    let hover=false,clicked=false,timer;
    function stop(){
      clearTimeout(timer);clicked=false;
      scene.classList.remove('xp-playing');
    }
    function play(){
      scene.classList.add('xp-playing');
      if(clicked){
        clearTimeout(timer);
        timer=setTimeout(()=>{clicked=false;if(!hover||motion.matches)stop()},3100);
      }
    }
    scene.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse'||motion.matches)return;
      hover=true;play();
    });
    scene.addEventListener('pointerleave',()=>{hover=false;if(!clicked)stop()});
    scene.addEventListener('click',()=>{
      clicked=true;play();
      // A click replays the sequence, even while the pointer is still over it.
      for(const anim of scene.getAnimations({subtree:true}))if(anim.animationName)anim.currentTime=0;
    });
    scene.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
    motion.addEventListener('change',stop);
    window.addEventListener('hashchange',()=>{hover=false;stop()});
  });
})();
