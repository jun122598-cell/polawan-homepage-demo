(() => {
  const stage = document.querySelector('#market-stage');
  const categories = window.polaMarketData?.categories;
  if (!stage || !categories?.length) return;

  const scenes = {
    workers: ['assets/desk.jpg', '58% 48%'],
    tools: ['assets/hero-poster.jpg', '56% 52%'],
    experts: ['assets/b-professional.jpg', '50% 42%'],
    teams: ['assets/a-salon.jpg', '51% 50%'],
    packages: ['assets/a-fde-poster.jpg', '62% 45%']
  };
  const resources = categories.filter(item => scenes[item.id]);
  if (!resources.length) return;

  stage.innerHTML = `
    <div class="mks-background" aria-hidden="true"></div>
    <div class="mks-flight" aria-hidden="true" hidden></div>
    <div class="mks-tint" aria-hidden="true"></div>
    <div class="mks-clock" aria-hidden="true"><i></i></div>
    <div class="mks-inner">
      <div class="mks-copy">
        <span class="mks-breadcrumb">资源广场</span>
        <div class="mks-headline"><h1></h1></div>
        <p class="mks-desc"></p>
        <a class="mks-browse" href="#market-directory"><span></span><span aria-hidden="true">↗</span></a>
      </div>
      <div class="mks-gallery" role="group" aria-label="其他资源分类"><div class="mks-track"></div></div>
      <div class="mks-controls" role="group" aria-label="资源分类轮播">
        <button class="mks-nav" type="button" data-action="back" aria-label="上一个资源分类">←</button>
        <button class="mks-nav" type="button" data-action="next" aria-label="下一个资源分类">→</button>
        <button class="mks-nav mks-pause" type="button" data-action="play"></button>
        <span class="mks-rule" aria-hidden="true"></span>
        <span class="mks-index"><b></b><i>/</i><span></span></span>
      </div>
    </div>`;
  const bg = stage.querySelector('.mks-background');
  const flight = stage.querySelector('.mks-flight');
  const track = stage.querySelector('.mks-track');
  const title = stage.querySelector('h1');
  const desc = stage.querySelector('.mks-desc');
  const browse = stage.querySelector('.mks-browse');
  const pauseButton = stage.querySelector('.mks-pause');
  const progress = stage.querySelector('.mks-clock i');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = number => String(number).padStart(2, '0');
  const stillTime = 3650;
  const travelTime = 860;
  const total = resources.length;
  let active = 0;
  let timer = 0;
  let progressAnimation;
  let flightAnimation;
  let paused = reduced.matches;
  let inView = true;
  let hovered = false;

  function scene(element, item) {
    const [image, position] = scenes[item.id];
    element.style.backgroundImage = 'url("' + image + '")';
    element.style.backgroundPosition = position;
  }

  const tiles = resources.map((item, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mks-tile';
    button.setAttribute('aria-label', '切换至' + item.label);
    const photo = document.createElement('span');
    photo.className = 'mks-photo';
    scene(photo, item);
    const label = document.createElement('span');
    label.className = 'mks-tile-name';
    label.textContent = item.label;
    button.append(photo, label);
    button.addEventListener('click', () => select(i));
    return button;
  });

  function update() {
    const item = resources[active];
    title.textContent = item.label;
    desc.textContent = item.description;
    browse.firstElementChild.textContent = '浏览' + item.label;
    stage.querySelector('.mks-index b').textContent = pad(active + 1);
    stage.querySelector('.mks-index span').textContent = pad(total);
    // Keeping buttons in visual order also keeps the keyboard tab order correct.
    track.replaceChildren(...Array.from({length: total - 1}, (_, n) => tiles[(active + n + 1) % total]));
    scene(bg, item);
  }

  function schedule(delay = stillTime) {
    clearTimeout(timer);
    progressAnimation?.cancel();
    pauseButton.setAttribute('aria-label', paused ? '播放自动切换' : '暂停自动切换');
    pauseButton.classList.toggle('is-paused', paused);
    if (total < 2 || paused || hovered || document.hidden || !inView) return;
    progressAnimation = progress.animate([{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}],
      {duration: delay, fill: 'both'});
    timer = setTimeout(() => select(active + 1), delay);
  }

  function select(index) {
    const dest = (index + total) % total;
    if (dest === active) return;
    if (flightAnimation) {
      flightAnimation.onfinish = null;
      flightAnimation.cancel();
      flightAnimation = undefined;
      flight.hidden = true;
      scene(bg, resources[active]);
    }
    const from = new Map([...track.children].map(tile => [tile, tile.getBoundingClientRect()]));
    const picked = from.get(tiles[dest]);
    const bounds = stage.getBoundingClientRect();
    const oldBackground = bg.style.cssText;
    const focusedTile = track.contains(document.activeElement);
    active = dest;
    update();

    if (!reduced.matches && picked) {
      const nextBackground = bg.style.cssText;
      bg.style.cssText = oldBackground;
      scene(flight, resources[active]);
      flight.hidden = false;
      const startX = Math.min(picked.x - bounds.x, bounds.width - picked.width * .5);
      flightAnimation = flight.animate([
        {left: startX + 'px', top: picked.y - bounds.y + 'px', width: picked.width + 'px', height: picked.height + 'px', borderRadius: '12px'},
        {left: '0px', top: '0px', width: '100%', height: '100%', borderRadius: '0px'}
      ], {duration: travelTime, easing: 'cubic-bezier(.69,0,.22,1)', fill: 'both'});
      flightAnimation.onfinish = () => {
        bg.style.cssText = nextBackground;
        flight.hidden = true;
        flightAnimation.cancel();
        flightAnimation = undefined;
      };
      for (const tile of track.children) {
        const position = tile.getBoundingClientRect();
        const shift = from.has(tile) ? from.get(tile).x - position.x : position.width + 18;
        tile.animate([{transform: 'translateX(' + shift + 'px)'}, {transform: 'none'}],
          {duration: travelTime * .86, easing: 'cubic-bezier(.22,.72,.24,1)'});
      }
      [title, desc].forEach((el, i) => el.animate(
        [{opacity: 0, transform: 'translateY(20px)'}, {opacity: 1, transform: 'none'}],
        {duration: 460, delay: 180 + 75 * i, easing: 'ease-out', fill: 'backwards'}));
    } else {
      flight.hidden = true;
    }
    if (focusedTile) stage.querySelector('[data-action="next"]').focus({preventScroll: true});
    schedule(stillTime + (reduced.matches ? 0 : travelTime));
  }

  stage.querySelector('[data-action="back"]').addEventListener('click', () => select(active - 1));
  stage.querySelector('[data-action="next"]').addEventListener('click', () => select(active + 1));
  pauseButton.addEventListener('click', () => { paused = !paused; schedule(); });
  stage.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  stage.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') && event.target !== pauseButton) {
      paused = true;
      schedule();
    }
  });
  const gallery = stage.querySelector('.mks-gallery');
  gallery.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') { hovered = true; schedule(); }
  });
  gallery.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  let startTouch;
  stage.addEventListener('touchstart', e => {
    const t = e.touches[0];
    startTouch = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
  }, {passive: true});
  stage.addEventListener('touchend', e => {
    if (!startTouch) return;
    const dx = e.changedTouches[0].clientX - startTouch[0];
    const dy = e.changedTouches[0].clientY - startTouch[1];
    startTouch = null;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.6) select(active + (dx < 0 ? 1 : -1));
  }, {passive: true});
  stage.addEventListener('touchcancel', () => { startTouch = null; });
  browse.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('market-category', {detail: {id: resources[active].id}}));
  });
  window.addEventListener('market-category-select', event => {
    const i = resources.findIndex(r => r.id === event.detail?.id);
    if (i >= 0) select(i);
  });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); }).observe(stage);
  document.addEventListener('visibilitychange', () => schedule());
  reduced.addEventListener('change', () => { paused = reduced.matches; schedule(); });
  update();
  schedule();
})();
