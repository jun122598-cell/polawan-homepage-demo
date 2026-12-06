(() => {
  'use strict';
  const market = document.querySelector('#square.fm-market');
  const match = document.querySelector('#matching.fm-match');
  if (!market || !match) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const usePin = window.matchMedia('(min-height: 620px) and (prefers-reduced-motion: no-preference)');

  function keyboardTabs(buttons) {
    buttons.forEach((button, index) => {
      button.addEventListener('keydown', event => {
        const destinations = {
          ArrowRight: (index + 1) % buttons.length,
          ArrowLeft: (index + buttons.length - 1) % buttons.length,
          Home: 0, End: buttons.length - 1
        };
        if (!(event.key in destinations)) return;
        event.preventDefault();
        const target = buttons[destinations[event.key]];
        target.focus({preventScroll: true});
        target.click();
      });
    });
  }

  const gallery = market.querySelector('.fm-gallery');
  if ('IntersectionObserver' in window) {
    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entrance.disconnect();
      if (!motion.matches) gallery.classList.add('fm-arriving');
    }, {threshold: .12});
    entrance.observe(gallery);
  }
  const galleryButtons = [...market.querySelectorAll('[data-fm-gallery]')];
  const track = market.querySelector('.fm-track i');
  function updateGallery() {
    const range = gallery.scrollWidth - gallery.clientWidth;
    const progress = range > 1 ? gallery.scrollLeft / range : 0;
    const handle = Math.min(100, 100 * gallery.clientWidth / gallery.scrollWidth);
    track.style.width = handle + '%';
    track.style.left = Math.max(0, Math.min(1, progress)) * (100 - handle) + '%';
    galleryButtons[0].disabled = gallery.scrollLeft <= 2;
    galleryButtons[1].disabled = gallery.scrollLeft >= range - 2;
  }
  function shiftGallery(direction) {
    const stride = gallery.children[1].offsetLeft - gallery.children[0].offsetLeft;
    gallery.scrollBy({left: direction * stride, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  galleryButtons.forEach(button => button.addEventListener('click', () => shiftGallery(Number(button.dataset.fmGallery))));
  gallery.addEventListener('scroll', updateGallery, {passive: true});
  gallery.addEventListener('keydown', event => {
    if (!['ArrowRight','ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    shiftGallery(event.key === 'ArrowRight' ? 1 : -1);
  });
  if ('ResizeObserver' in window) new ResizeObserver(updateGallery).observe(gallery);
  window.addEventListener('resize', updateGallery, {passive:true});
  updateGallery();

  const phases = [
    ['企业需求方','明确交付预期','需求文档'],
    ['企业与 OPC','确认合作范围','合作约定'],
    ['项目双方','逐项核对成果','验收记录'],
    ['企业与 OPC','按节点释放款项','结算记录']
  ];
  const stops = market.querySelector('.fm-stops');
  const stopButtons = [...stops.querySelectorAll('button')];
  const readout = market.querySelector('.fm-readout');
  const values = [...readout.querySelectorAll('dd')];
  const process = market.querySelector('.fm-process');
  const colors = ['#73558e', '#7651a1', '#446956', '#826029'];
  let phase = 0;
  let manualY = null;
  let phaseFrame = 0;
  function setPhase(index) {
    const changed = index !== phase;
    phase = index;
    stopButtons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    readout.setAttribute('aria-labelledby', stopButtons[index].id);
    stops.style.setProperty('--fm-stop', index);
    process.style.setProperty('--ft-ink', colors[index]);
    values.forEach((value, i) => {
      value.textContent = phases[index][i];
      if (changed) window.polaTextRise?.(value, i * 55, 7);
    });
  }
  function syncPhase() {
    phaseFrame = 0;
    if (motion.matches) return;
    if (manualY !== null && Math.abs(window.scrollY - manualY) < Math.max(85, innerHeight * .18)) return;
    manualY = null;
    const top = process.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (innerHeight * .79 - top) / (innerHeight * .55)));
    process.style.setProperty('--ft-progress', progress.toFixed(3));
    const index = Math.min(phases.length - 1, Math.floor(progress * phases.length));
    if (index !== phase) setPhase(index);
  }
  function requestPhase() {
    if (!phaseFrame) phaseFrame = requestAnimationFrame(syncPhase);
  }
  stopButtons.forEach((button, i) => button.addEventListener('click', () => {
    manualY = window.scrollY;
    process.style.setProperty('--ft-progress', i / (phases.length - 1));
    setPhase(i);
  }));
  keyboardTabs(stopButtons);
  window.addEventListener('scroll', requestPhase, {passive:true});
  window.addEventListener('resize', requestPhase, {passive:true});
  motion.addEventListener('change', requestPhase);
  setPhase(0);
  requestPhase();

  const walk = match.querySelector('.fm-match-walk');
  const stage = match.querySelector('.fm-match-stage');
  const lines = [...stage.querySelectorAll('[data-fm-lines]')];
  const panels = [...stage.querySelectorAll('.fm-match-panel')];
  const steps = [...stage.querySelectorAll('.fm-match-select button')];
  const parties = [...stage.querySelectorAll('.fm-party')];
  const counter = stage.querySelector('.fm-match-toolbar small');
  const roles = [
    [['明确交付预期','描述业务目标，确认需要交付的成果。'],['发现合作机会','查看项目内容，表达合作意向。']],
    [['确认合作范围','与服务方确认任务边界及验收标准。'],['确认服务方案','提供实施方案，约定交付节点。']],
    [['按标准验收','核对节点成果，确认结算条件。'],['提交里程碑成果','按约提交交付物，跟进节点结算。']]
  ];
  let currentStep = 0;
  function paintMatch(index) {
    if (currentStep === index) return;
    currentStep = index;
    panels.forEach((panel,i) => {panel.hidden = i !== index});
    lines.forEach((line,i) => line.setAttribute('opacity', i === index ? '1' : '0'));
    steps.forEach((button,i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    parties.forEach((party,i) => {
      party.querySelector('strong').textContent = roles[index][i][0];
      party.querySelector('p').textContent = roles[index][i][1];
    });
    counter.textContent = '0' + (index + 1) + ' / 03';
    window.polaTextRise?.(counter, 0, 5);
    panels[index].querySelectorAll(':scope > *').forEach((row, i) => window.polaTextRise?.(row, i * 65, 8));
    parties.forEach(party => {
      window.polaTextRise?.(party.querySelector('strong'), 0, 9);
      window.polaTextRise?.(party.querySelector('p'), 75, 9);
    });
  }
  function pinMetrics() {
    const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
    return {offset: walk.getBoundingClientRect().top - top, travel: walk.offsetHeight - stage.offsetHeight};
  }
  let pendingFrame = 0;
  function syncMatch() {
    pendingFrame = 0;
    if (!usePin.matches) return;
    const {offset,travel} = pinMetrics();
    if (travel <= 0) return;
    const progress = -offset / travel;
    paintMatch(progress < .34 ? 0 : progress < .70 ? 1 : 2);
  }
  function queueMatch() {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(syncMatch);
  }
  function applyPin() {
    walk.classList.toggle('fm-pinned', usePin.matches);
    queueMatch();
  }
  steps.forEach((button,i) => button.addEventListener('click', () => {
    if (usePin.matches) {
      const {offset,travel} = pinMetrics();
      window.scrollTo({top: window.scrollY + offset + travel * [0,.5,.92][i], behavior:'instant'});
    }
    paintMatch(i);
  }));
  keyboardTabs(steps);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      stage.classList.toggle('fm-visible', entry.isIntersecting);
    }).observe(stage);
  } else {
    stage.classList.add('fm-visible');
  }
  usePin.addEventListener('change', applyPin);
  window.addEventListener('scroll', queueMatch, {passive: true});
  window.addEventListener('resize', applyPin, {passive: true});
  applyPin();
})();
