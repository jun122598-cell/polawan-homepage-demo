(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const asset = name => 'assets/' + name;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer=matchMedia('(hover:hover) and (pointer:fine)');
  function play(video) {
    if(video.dataset.pendingSources){
      delete video.dataset.pendingSources;
      if(!video.currentSrc)video.load();
    }
    if(video.paused)video.play().catch(() => {});
  }
  // Each section plays on first exposure. A direct link can skip any number of sections.
  const effects = {
    focus: [{opacity:0,filter:'blur(20px)'}, {opacity:1,filter:'blur(0px)'}],
    up: [{opacity:0,transform:'translateY(48px)'}, {opacity:1,transform:'translateY(0)'}],
    zoom: [
      {offset:0,opacity:0,transform:'scale(.5)'},
      {offset:.43,opacity:1,transform:'scale(1.04)'},
      {offset:.71,opacity:1,transform:'scale(.97)'},
      {offset:1,opacity:1,transform:'scale(1)'}
    ]
  };
  const activeEntries=new Set();
  function enter(el,kind,delay=0,duration=kind==='zoom'?700:300) {
    if (reduce.matches || !el.animate) return;
    const animation=el.animate(effects[kind],{duration,delay,fill:'backwards',easing:'linear'});
    activeEntries.add(animation);
    const clear=()=>activeEntries.delete(animation);
    animation.onfinish=animation.oncancel=clear;
    return animation;
  }

  // Preserve original line breaks, nested spans, Chinese punctuation and accessible names.
  function titleIn(heading) {
    if (reduce.matches || !heading.animate) return;
    const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    const parts=[];
    while (walker.nextNode()) parts.push(walker.currentNode);
    const [duration,stagger] = ({
      'cw-title':[89,56.25], 'industry-title':[89,56.25],
      'pw-cloud-title':[72,52], 'pw-app-title':[85,55.4]
    })[heading.id] || (heading.closest('.closing-copy') ? [98,58.4] : [300,40]);
    let order=0;
    for (const original of parts) {
      if (!original.data) continue;
      const run=document.createElement('span');
      run.className='letter-run';
      const chars=Array.from(original.data,c=>{
        const letter=document.createElement('i');
        letter.textContent=c;
        run.append(letter);
        return letter;
      });
      original.replaceWith(run);
      let last;
      for (const letter of chars) last=enter(letter,'focus',stagger*order++,duration);
      const finish=()=>run.replaceWith(original);
      last.finished.then(finish,finish);
    }
  }

  const entries = new Map();
  const observer=new IntersectionObserver(events=>{
    for (const entry of events) if(entry.isIntersecting) expose(entry.target);
  },{rootMargin:'0px 0px -96px 0px'});
  function expose(el,immediate=false) {
    const show=entries.get(el);
    if(!show)return;
    entries.delete(el);
    observer.unobserve(el);
    el.classList.remove('await-entry');
    if(!immediate && !reduce.matches) show();
  }
  function once(el,show) {
    if(!el || reduce.matches || !el.animate)return;
    entries.set(el,show);
    el.classList.add('await-entry');
    observer.observe(el);
  }
  function reveal(selector,kind='up',delay=0) {
    all(selector).forEach(el=>once(el,()=>enter(el,kind,delay)));
  }
  function revealTitle(selector) {
    all(selector).forEach(el=>once(el,()=>titleIn(el)));
  }
  // A slow scroll reveals each row as it arrives. A fast scroll preserves the sequence.
  function sequence(selector,kind,interval,delay=0) {
    let next=0;
    all(selector).forEach(el=>once(el,()=>{
      const now=performance.now();
      const start=Math.max(now+delay,next);
      next=start+interval;
      enter(el,kind,start-now);
    }));
  }
  // Start each section’s timeline on entry. A direct link never waits for earlier sections.
  document.addEventListener('focusin',e=>{
    const pending=e.target.closest('.await-entry');
    if(pending)expose(pending,true);
  });
  reduce.addEventListener('change',()=>{
    if(!reduce.matches)return;
    for(const el of entries.keys())expose(el,true);
    for(const animation of activeEntries)animation.finish();
  });

  document.addEventListener('pointermove',event=>{
    if(!pointer.matches||reduce.matches)return;
    const button=event.target.closest('.cw-actions a:first-child,.pw-cloud-cta,.inside-wrap .action,.ep-primary');
    if(!button)return;
    const rect=button.getBoundingClientRect();
    button.style.setProperty('--mx',event.clientX-rect.left+'px');
    button.style.setProperty('--my',event.clientY-rect.top+'px');
  },{passive:true});


  window.PWUI = {one,all,asset,reduce,pointer,play,enter,titleIn,reveal,revealTitle,sequence};
})();
