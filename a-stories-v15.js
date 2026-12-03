// Existing PolaWan website business films; replace sources here when brand films arrive.
export function initBusinessFilms({root,reduce,getPaused,getUserPaused=()=>false}) {
 if(!root)return;
 const $=s=>root.querySelector(s),tabs=[...root.querySelectorAll('[data-film]')];
 const films=[
  {src:'assets/hero.mp4',poster:'assets/factory.jpg',caption:'从生产到仓储，走进业务发生的地方。'},
  {src:'assets/factory.mp4',poster:'assets/factory.jpg',caption:'每一道工序，连接企业的生产日常。'},
  {src:'assets/warehouse.mp4',poster:'assets/warehouse.jpg',caption:'让货物与信息，在每个环节有序流转。'},
  {src:'assets/city.mp4',poster:'assets/city.jpg',caption:'城市里的每一家企业，都有自己的业务问题。'}
 ];
 const video=$('video'),play=$('[data-film-play]'),sound=$('[data-film-sound]'),seek=$('[data-film-seek]'),fullscreen=$('[data-film-fullscreen]'),status=$('[data-film-status]');
 let active=0,visible=false,userPaused=false,explicitPlay=false,hoverTimer=0,hovering=false,priorGlobal=getPaused();
 const format=t=>`${Math.floor((t||0)/60)}:${String(Math.floor((t||0)%60)).padStart(2,'0')}`;
 const blocked=()=>!visible||document.hidden||userPaused||getUserPaused()||(!explicitPlay&&(reduce.matches||getPaused()));
 function paint(){
  const paused=video.paused;
  play.disabled=getUserPaused();
  play.setAttribute('aria-label',getUserPaused()?'全局动效已暂停':paused?'播放视频':'暂停视频');
  play.setAttribute('aria-pressed',String(!paused));
  play.dataset.paused=String(paused);
  sound.setAttribute('aria-label',video.muted?'开启声音':'静音');sound.setAttribute('aria-pressed',String(!video.muted));sound.dataset.muted=String(video.muted);
  const duration=Number.isFinite(video.duration)?video.duration:0;
  seek.value=duration?String(video.currentTime/duration*1000):'0';
  seek.setAttribute('aria-valuetext',`${format(video.currentTime)}，共 ${format(duration)}`);
  $('[data-film-time]').textContent=`${format(video.currentTime)} / ${format(duration)}`;
  tabs.forEach((t,i)=>t.style.setProperty('--film-progress',i===active&&duration?video.currentTime/duration:0));
 }
 function sync(){
  if(blocked()){video.pause();paint();return;}
  video.play().catch(()=>{paint()});
 }
 function select(i,manual=false){
  if(i===active){if(manual)sync();return;}
  video.pause();active=i;const film=films[i];
  tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(n===i));t.tabIndex=n===i?0:-1});
  $('#film-player').setAttribute('aria-labelledby',tabs[i].id);
  $('[data-film-caption]').textContent=film.caption;
  $('[data-film-error]').hidden=true;
  video.poster=film.poster;video.src=film.src;video.load();paint();
  if(manual)status.textContent=`已切换至${tabs[i].querySelector('strong').textContent}`;
  sync();
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>{clearTimeout(hoverTimer);select(i,true)});
  tab.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;hovering=true;clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>select(i,true),180)});
  tab.addEventListener('pointerleave',()=>{hovering=false;clearTimeout(hoverTimer)});
  tab.addEventListener('keydown',e=>{let n;if(['ArrowDown','ArrowRight'].includes(e.key))n=(i+1)%tabs.length;if(['ArrowUp','ArrowLeft'].includes(e.key))n=(i+tabs.length-1)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();select(n,true);tabs[n].focus()}});
 });
 play.addEventListener('click',()=>{if(video.paused){userPaused=false;explicitPlay=true;sync()}else{userPaused=true;explicitPlay=false;video.pause()}});
 sound.addEventListener('click',()=>{video.muted=!video.muted;paint()});
 seek.addEventListener('input',()=>{if(Number.isFinite(video.duration)){video.currentTime=Number(seek.value)/1000*video.duration;paint()}});
 fullscreen.addEventListener('click',async()=>{
  try{
   if(document.fullscreenElement){await document.exitFullscreen();return;}
   if($('.film-screen').requestFullscreen)await $('.film-screen').requestFullscreen();
   else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
  }catch{status.textContent='当前浏览器暂不支持全屏，可继续在页面中观看。'}
 });
 document.addEventListener('fullscreenchange',()=>fullscreen.setAttribute('aria-label',document.fullscreenElement?'退出全屏':'全屏观看'));
 video.addEventListener('ended',()=>{if(blocked())return;const reading=hovering||tabs.some(t=>t===document.activeElement);if(reading){video.currentTime=0;sync()}else select((active+1)%films.length)});
 ['timeupdate','loadedmetadata','play','pause','volumechange','seeked'].forEach(name=>video.addEventListener(name,paint));
 video.addEventListener('canplay',sync);
 video.addEventListener('error',()=>{$('[data-film-error]').hidden=false;paint()});
 $('[data-film-retry]').addEventListener('click',()=>{$('[data-film-error]').hidden=true;video.load();sync()});
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.2});observer.observe($('.film-screen'));
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',()=>{explicitPlay=false;sync()});
 new MutationObserver(()=>{const now=getPaused();if(now!==priorGlobal){priorGlobal=now;explicitPlay=false;sync()}}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 paint();
}
