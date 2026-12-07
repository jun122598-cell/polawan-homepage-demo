// One quarter of the rounded four-point brand aperture. Rotate the same
// contour around its centre so its points remain round at any aspect ratio.
(() => {
  const gate = document.getElementById('welcome');
  if (!gate || !window.IntersectionObserver || !Element.prototype.animate) return;
  const field = gate.querySelector('.eg-field');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.querySelector('.e-nav');
  const lastTag = gate.querySelector('.eg-payment > span:last-of-type');
  const readTime = 2200;
  let held = false;
  let passed = false;
  let releaseTimer = 0;
  let fallbackTimer = 0;
  let previousY = scrollY;
  let gestureUntil = 0;
  let touchY = null;
  let clip;
  let inView = false;
  let observer;
  const quarter = [
    ['Q', .065,-1, .104,-.919],
    ['L', .285,-.51],
    ['Q', .345,-.35, .51,-.285],
    ['L', .919,-.104],
    ['Q', 1,-.065, 1,0]
  ];
  function roundedStar(radius, w, h) {
    const path = ['M', w/2, h*.47-radius];
    for (let turn=0; turn<4; turn++) {
      for (const [command,...coords] of quarter) {
        path.push(command);
        for (let i=0; i<coords.length; i+=2) {
          let x=coords[i], y=coords[i+1];
          for (let j=0; j<turn; j++) [x,y]=[-y,x];
          path.push((w/2+radius*x).toFixed(2),(h*.47+radius*y).toFixed(2));
        }
      }
    }
    return 'path("' + path.join(' ') + ' Z")';
  }
  function syncPlayback() {
    const paused = document.hidden || !inView;
    gate.toggleAttribute('data-paused', paused);
    if (!clip || !gate.classList.contains('is-running')) return;
    if (clip.playState === 'finished') return;
    if (paused) clip.pause();
    else if (clip.playState !== 'finished') clip.play();
  }
  function sizeAperture() {
    const {width:w,height:h} = field.getBoundingClientRect();
    if (!w || !h || reduced.matches) return;
    const start = .47*Math.min(w,h);
    const framed = (w*.22 + h*.23)/.515;
    const full = (w+h)*1.3;
    const radii = [start, framed, framed, full];
    const offsets = [0,.51,.84,1];
    const frames = radii.map((r,i) => ({clipPath:roundedStar(r,w,h), offset:offsets[i],
      easing: i===2?'ease-in':'cubic-bezier(.25,.6,.32,1)'}));
    if (clip) {
      clip.effect.setKeyframes(frames);
    } else {
      clip = field.animate(frames,{duration:1600, fill:'backwards'});
      clip.pause();
      clip.currentTime = 0;
    }
  }
  function anchor() {
    return gate.getBoundingClientRect().top + scrollY - (nav?.offsetHeight || 0);
  }
  function release(complete = false) {
    held = false;
    passed = complete;
    gestureUntil = 0;
    clearTimeout(releaseTimer);
    clearTimeout(fallbackTimer);
  }
  function startReading() {
    if (!held || document.hidden) return;
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => release(true),readTime);
  }
  function showFinal() {
    clearTimeout(fallbackTimer);
    if (!gate.classList.contains('eg-readable')) gate.classList.add('eg-readable');
    startReading();
  }
  gate.addEventListener('animationend', event => {
    if (event.target === lastTag && event.animationName === 'eg-map-chip') showFinal();
  });
  function align() {
    const point = anchor();
    if (Math.abs(scrollY - point) > 1) scrollTo({top:point,behavior:'instant'});
    previousY = scrollY;
  }
  function begin() {
    if (held || passed || reduced.matches || gate.clientHeight > innerHeight - (nav?.offsetHeight || 0) + 1) return false;
    held = true;
    align();
    gate.classList.add('is-running');
    inView = true;
    syncPlayback();
    if (gate.classList.contains('eg-readable')) startReading();
    else {
      // Custom browser styles can suppress animationend. Always release a completed scene.
      fallbackTimer = setTimeout(() => {
        gate.classList.add('eg-static');
        showFinal();
      },6900);
    }
    return true;
  }
  function approach(distance) {
    if (distance < 0) {
      if (held) release();
      gestureUntil = 0;
      return false;
    }
    if (distance === 0 || reduced.matches || passed) return false;
    gestureUntil = performance.now() + 1700;
    if (held) return true;
    const ahead = anchor() - scrollY;
    return ahead >= -2 && ahead <= distance && begin();
  }
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) || document.querySelector('dialog[open]')) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    if (approach(event.deltaY * unit) && event.cancelable) event.preventDefault();
  }, {passive:false});
  window.addEventListener('touchstart', event => {
    touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
    if (touchY === null && held) release(true);
  }, {passive:true});
  window.addEventListener('touchmove', event => {
    if (touchY === null || event.touches.length !== 1 || document.querySelector('dialog[open]')) return;
    const next = event.touches[0].clientY;
    const distance = touchY - next;
    touchY = next;
    if (approach(distance) && event.cancelable) event.preventDefault();
  }, {passive:false});
  window.addEventListener('touchend', () => {touchY=null}, {passive:true});
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey ||
        event.target.closest('input,textarea,select,[contenteditable="true"],dialog')) return;
    const key = event.key;
    if (['Tab','Escape','End','Home'].includes(key)) {
      gestureUntil = 0;
      if (held) release(true);
      return;
    }
    if (key === ' ' && event.target.closest('a,button')) return;
    const up = key === 'ArrowUp' || key === 'PageUp' || (key === ' ' && event.shiftKey);
    if (up) {approach(-1); return}
    const distance = key === 'ArrowDown' ? 44 : (key === 'PageDown' || key === ' ') ? innerHeight * .9 : 0;
    if (distance && approach(distance)) event.preventDefault();
  });
  document.addEventListener('click', event => {
    if (event.target.closest('a[href]')) release(held || passed);
  },true);
  // Safari may already be decelerating a native swipe before a touch listener can cancel it.
  // Re-align only the first forward crossing during an actual scroll gesture.
  window.addEventListener('scroll', () => {
    const y = scrollY;
    const point = anchor();
    if (held) {
      if (y < point - 2) release();
      else if (y > point + 1) align();
    } else if (!passed && performance.now() < gestureUntil && previousY <= point + 1 && y >= point && y > previousY) {
      begin();
    }
    if (y < point - innerHeight) passed = false;
    previousY = scrollY;
  }, {passive:true});
  function configure() {
    release();
    observer?.disconnect();
    clip?.cancel();
    clip = null;
    inView = false;
    gate.classList.remove('is-running','eg-static');
    gate.classList.toggle('eg-readable',reduced.matches);
    gate.removeAttribute('data-paused');
    gate.toggleAttribute('data-animated', !reduced.matches);
    if (reduced.matches) return;
    sizeAperture();
    observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRect.height > 0;
      const possible = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height || innerHeight);
      if (inView && entry.intersectionRect.height >= possible * .68) gate.classList.add('is-running');
      syncPlayback();
    }, {rootMargin:`-${nav?.offsetHeight || 0}px 0px 0px`, threshold:Array.from({length:31}, (_,i)=>i/30)});
    observer.observe(gate);
  }
  configure();
  new ResizeObserver(() => {sizeAperture();if (held) align()}).observe(field);
  document.addEventListener('visibilitychange', () => {
    syncPlayback();
    if (document.hidden) clearTimeout(releaseTimer);
    else if (held && gate.classList.contains('eg-readable')) startReading();
  });
  reduced.addEventListener('change', configure);
})();
