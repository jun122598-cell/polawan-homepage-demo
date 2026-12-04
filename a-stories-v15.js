export function initBusinessFilms({root, reduce, getPaused, getUserPaused = () => false}) {
  if (!root) return;
  const menu = root.querySelector('.film-menu');
  const stage = root.querySelector('.film-stage');
  const tabs = Array.from(menu.querySelectorAll('[data-film]'));
  const cards = Array.from(stage.querySelectorAll('[data-film-card]'));
  const video = stage.querySelector('#business-film');
  const controls = stage.querySelector('.film-controls');
  const play = controls.querySelector('[data-film-play]');
  const sound = controls.querySelector('[data-film-sound]');
  const seek = controls.querySelector('[data-film-seek]');
  const clock = controls.querySelector('[data-film-time]');
  const fullscreen = controls.querySelector('[data-film-fullscreen]');
  const errorBox = stage.querySelector('[data-film-error]');
  const status = root.querySelector('[data-film-status]');
  const narrow = matchMedia('(max-width: 767px)');

  let active = 0;
  let chosen = 0;
  let onScreen = false;
  let paused = false;
  let explicitlyPlaying = false;
  let fallbackTimer;
  let previousPointer;

  function mayPlay() {
    return (onScreen || document.fullscreenElement === stage) && !document.hidden && !paused
      && !getUserPaused() && (explicitlyPlaying || (!reduce.matches && !getPaused()));
  }

  function formatTime(seconds) {
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  }

  function paintPlayer() {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    const current = video.currentTime || 0;
    const playing = !video.paused && !video.ended;
    play.disabled = getUserPaused();
    play.dataset.paused = String(!playing);
    play.setAttribute('aria-label', playing ? '暂停视频' : '播放视频');
    play.setAttribute('aria-pressed', String(playing));
    sound.dataset.muted = String(video.muted);
    sound.setAttribute('aria-label', video.muted ? '开启声音' : '静音');
    sound.setAttribute('aria-pressed', String(!video.muted));
    seek.value = duration ? String(1000 * current / duration) : '0';
    seek.setAttribute('aria-valuetext', formatTime(current) + '，共 ' + formatTime(duration));
    clock.textContent = formatTime(current) + ' / ' + formatTime(duration);
  }

  function next() {
    if (!mayPlay()) return;
    chosen = (active + 1) % cards.length;
    show(chosen);
  }

  // Keep the photo sequence usable if a device blocks autoplay or a clip stalls.
  function armFallback() {
    clearTimeout(fallbackTimer);
    if (mayPlay()) fallbackTimer = setTimeout(next, 12000);
  }

  function syncPlayback() {
    if (!mayPlay()) {
      clearTimeout(fallbackTimer);
      video.pause();
      paintPlayer();
      return;
    }
    if (video.error) {
      armFallback();
      return;
    }
    const requested = active;
    if (video.paused) {
      video.play().catch(error => {
        if (requested === active && error.name !== 'AbortError') armFallback();
      });
    }
    if (video.readyState < 3) armFallback();
  }

  function syncCardLayers() {
    cards.forEach((card, i) => {
      card.querySelector('.film-compact').inert = i === active || narrow.matches;
      card.querySelector('.film-detail').inert = i !== active && !narrow.matches;
    });
  }

  function show(index) {
    if (index === active) return;
    clearTimeout(fallbackTimer);
    video.pause();
    active = index;
    cards.forEach((card, i) => {
      const selected = i === index;
      card.classList.toggle('is-active', selected);
      tabs[i].tabIndex = selected ? 0 : -1;
      tabs[i].setAttribute('aria-selected', String(selected));
    });
    syncCardLayers();
    menu.style.setProperty('--film-index', index);
    const card = cards[index];
    const label = tabs[index].textContent.trim();
    errorBox.hidden = true;
    const cover = card.querySelector('.film-cover');
    cover.append(video);
    card.querySelector('.film-detail').append(controls, errorBox);
    video.poster = cover.querySelector('img').getAttribute('src');
    video.setAttribute('aria-label', label + '影像');
    video.src = card.dataset.filmSrc;
    video.load();
    paintPlayer();
    syncPlayback();
  }

  function choose(index, fromTab = false) {
    chosen = index;
    show(index);
    status.textContent = '已切换至' + tabs[index].textContent.trim();
    if (fromTab && narrow.matches) {
      cards[index].scrollIntoView({block: 'nearest', behavior: reduce.matches ? 'instant' : 'smooth'});
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(i, true));
    tab.addEventListener('keydown', event => {
      const step = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1}[event.key];
      let index;
      if (step) index = (i + step + tabs.length) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault();
      choose(index);
      tabs[index].focus({preventScroll: true});
    });
  });

  stage.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || narrow.matches || document.fullscreenElement === stage) return;
    if (previousPointer?.x === event.clientX && previousPointer.y === event.clientY) return;
    previousPointer = {x: event.clientX, y: event.clientY};
    const card = event.target.closest('[data-film-card]');
    if (card) show(Number(card.dataset.filmCard));
  });
  stage.addEventListener('pointerleave', () => {
    previousPointer = undefined;
    show(chosen);
  });
  stage.addEventListener('click', event => {
    if (event.target.closest('.film-controls, [data-film-error]')) return;
    const card = event.target.closest('[data-film-card]');
    if (!card) return;
    const index = Number(card.dataset.filmCard);
    const watch = event.target.closest('[data-film-choose]');
    choose(index);
    if (watch) {
      paused = false;
      explicitlyPlaying = true;
      syncPlayback();
      if (event.detail === 0) play.focus({preventScroll: true});
    }
  });

  play.addEventListener('click', () => {
    paused = !video.paused;
    explicitlyPlaying = !paused;
    syncPlayback();
  });
  sound.addEventListener('click', () => { video.muted = !video.muted; });
  seek.addEventListener('input', () => {
    if (Number.isFinite(video.duration)) video.currentTime = video.duration * Number(seek.value) / 1000;
  });
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (stage.requestFullscreen) await stage.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    } catch {
      status.textContent = '当前浏览器暂不支持全屏。';
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreen.setAttribute('aria-label', document.fullscreenElement === stage ? '退出全屏' : '全屏观看');
    syncPlayback();
  });
  video.addEventListener('ended', next);
  video.addEventListener('playing', () => clearTimeout(fallbackTimer));
  video.addEventListener('waiting', armFallback);
  video.addEventListener('error', () => {
    if (!video.error) return;
    errorBox.hidden = false;
    paintPlayer();
    armFallback();
  });
  errorBox.querySelector('[data-film-retry]').addEventListener('click', () => {
    errorBox.hidden = true;
    video.load();
    syncPlayback();
  });
  for (const event of ['timeupdate', 'loadedmetadata', 'play', 'pause', 'volumechange', 'seeked']) {
    video.addEventListener(event, paintPlayer);
  }

  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    syncPlayback();
  });
  visibility.observe(stage);
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('film-in-view');
        entrance.unobserve(entry.target);
      }
    }
  });
  narrow.addEventListener('change', syncCardLayers);
  syncCardLayers();
  root.classList.add('film-enhanced');
  for (const element of [root.querySelector('.film-heading'), menu, stage]) entrance.observe(element);
  document.addEventListener('visibilitychange', syncPlayback);
  reduce.addEventListener('change', () => { explicitlyPlaying = false; syncPlayback(); });
  new MutationObserver(syncPlayback).observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
  paintPlayer();
}
