// One quarter of the rounded four-point brand aperture. Rotate the same
// contour around its centre so its points remain round at any aspect ratio.
(() => {
  const gate = document.getElementById('welcome');
  if (!gate || !window.IntersectionObserver || !Element.prototype.animate) return;
  const field = gate.querySelector('.eg-field');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compactNav = matchMedia('(max-width: 850px)');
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
  function configure() {
    observer?.disconnect();
    clip?.cancel();
    clip = null;
    inView = false;
    gate.classList.remove('is-running');
    gate.removeAttribute('data-paused');
    gate.toggleAttribute('data-animated', !reduced.matches);
    if (reduced.matches) return;
    sizeAperture();
    const navHeight = document.querySelector('.e-nav')?.offsetHeight || 0;
    observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRect.height > 0;
      const possible = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height || innerHeight);
      if (!inView) {
        gate.classList.remove('is-running');
        if (clip) {
          clip.pause();
          clip.currentTime = 0;
        }
      } else if (entry.intersectionRect.height >= possible*.68) {
        gate.classList.add('is-running');
      }
      syncPlayback();
    }, {rootMargin:`-${navHeight + 1}px 0px 0px`, threshold:Array.from({length:31}, (_,i)=>i/30)});
    observer.observe(gate);
  }
  configure();
  new ResizeObserver(sizeAperture).observe(field);
  document.addEventListener('visibilitychange',syncPlayback);
  reduced.addEventListener('change', configure);
  compactNav.addEventListener('change', configure);
})();
