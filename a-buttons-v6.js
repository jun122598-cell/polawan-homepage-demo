// Only primary actions receive the animated material. Selection controls retain
// their existing palette, label DOM and event handlers.
export function initButtonMaterial(){
  const selector='.btn.primary';
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('button-in-view',entry.isIntersecting);
  },{rootMargin:'40px'});
  function register(root){
    const nodes=[...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];
    for(const node of nodes){
      if(node.classList.contains('pw-primary'))continue;
      node.classList.add('pw-primary');observer.observe(node);
    }
  }
  register(document);
  new MutationObserver(records=>{
    for(const record of records){
      for(const node of record.addedNodes)if(node.nodeType===1)register(node);
      for(const node of record.removedNodes)if(node.nodeType===1&&!node.isConnected){
        if(node.matches(selector))observer.unobserve(node);
        node.querySelectorAll(selector).forEach(child=>observer.unobserve(child));
      }
    }
  }).observe(document.body,{childList:true,subtree:true});
  const visibility=()=>document.documentElement.classList.toggle('page-hidden',document.hidden);
  document.addEventListener('visibilitychange',visibility);visibility();
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  document.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||reduce.matches||document.documentElement.classList.contains('motion-paused'))return;
    const button=event.target.closest(selector);
    if(!button||button.disabled)return;
    const rect=button.getBoundingClientRect();
    button.style.setProperty('--pw-pointer-x',`${(event.clientX-rect.left).toFixed(1)}px`);
    button.style.setProperty('--pw-pointer-y',`${(event.clientY-rect.top).toFixed(1)}px`);
  },{passive:true});
}
