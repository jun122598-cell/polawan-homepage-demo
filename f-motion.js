(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  const active = new Map();
  function rise(element, delay = 0, distance = 16, scale = 1) {
    if (!element) return;
    active.get(element)?.cancel();
    if (motion.matches || !element.animate) return;
    const animation = element.animate([
      {opacity: 0, transform: 'translateY(' + distance + 'px) scale(' + scale + ')'},
      {opacity: 1, transform: 'translateY(0) scale(1)'}
    ], {duration: 600, delay, easing: ease, fill: 'backwards'});
    active.set(element, animation);
    const release = () => { if (active.get(element) === animation) active.delete(element); };
    animation.onfinish = animation.oncancel = release;
  }
  window.polaTextRise = rise;
  const pending = new Map();
  function enter(target, animate) {
    const callback = pending.get(target);
    if (!callback) return;
    pending.delete(target);
    observer?.unobserve(target);
    target.classList.remove('ft-wait');
    if (animate && !motion.matches) callback();
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) enter(entry.target, true); });
  }, {rootMargin: '0px 0px -12% 0px'}) : null;
  function whenVisible(target, callback, conceal = false) {
    if (!target || motion.matches || !observer) return;
    pending.set(target, callback);
    if (conceal) target.classList.add('ft-wait');
    observer.observe(target);
  }
  function group(target, nodes, delay = 80) {
    if (!target) return;
    whenVisible(target, () => nodes.forEach((node, i) => rise(node, i * delay)), true);
  }
  document.querySelectorAll('.fm-heading,.fc-section-intro').forEach(heading => group(heading, [...heading.children], 100));
  group(document.querySelector('.f-intro'), [...document.querySelectorAll('.f-brandline,.f-intro-side')], 100);
  document.querySelectorAll('.fm-project').forEach((card, i) => {
    const copy = card.querySelector('.fm-project-copy');
    whenVisible(copy, () => rise(copy, (i % 4) * 80), true);
  });
  const heroCases = document.querySelector('.f-cases');
  whenVisible(heroCases, () => [...heroCases.children].forEach((tab, i) => rise(tab, 45 * i, 8)));
  const matchRow = document.querySelector('.fm-match-row');
  group(matchRow, [...matchRow.children], 90);
  const invite = document.querySelector('.fc-invite');
  whenVisible(invite, () => {
    rise(invite, 0, 10, .96);
    [...invite.querySelector('.fc-invite-copy').children].forEach((item, i) => rise(item, i * 90));
  });
  const publish = document.querySelector('.fc-publish-content');
  group(publish, [...publish.querySelectorAll(':scope > h2,:scope > p,:scope > form')], 60);
  whenVisible(document.querySelector('.fc-footer-grid'), () => {
    document.querySelectorAll('.fc-footer-grid > *').forEach((column,i) => rise(column, i * 60, 28));
  });
  document.addEventListener('focusin', event => {
    for (const element of pending.keys()) {
      if (element.contains(event.target)) enter(element, false);
    }
    for (const [element, animation] of active) {
      if (element.contains(event.target)) animation.cancel();
    }
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    for (const element of pending.keys()) enter(element, false);
    for (const animation of active.values()) animation.cancel();
  });

  function countText(element, duration) {
    const node = element?.firstChild;
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const original = node.data;
    const digits = original.match(/\d+/);
    if (!digits) return;
    const value = Number(digits[0]);
    const start = performance.now();
    function frame(now) {
      const t = motion.matches ? 1 : Math.min(1, (now - start) / duration);
      node.data = t >= 1 ? original : original.replace(/\d+/, String(Math.round(value * (1 - (1 - t) ** 3))));
      if (t < 1) requestAnimationFrame(frame);
    }
    frame(start);
  }
  const invoice = document.querySelector('.fm-invoice-pair b');
  whenVisible(invoice, () => countText(invoice, 1000));
  document.querySelectorAll('.fm-cap').forEach((card, i) => {
    whenVisible(card, () => {
      rise(card.querySelector('.fm-cap-screen'), i * 65, 12, .96);
      [...card.querySelectorAll(':scope > small,:scope > h3,:scope > p')].forEach((element, j) => rise(element, 220 + j * 80));
      [...card.querySelectorAll('.fm-milestone,.fm-eco-record,.fm-eco-path b')].forEach((row, j) => rise(row, 200 + 95 * j, 7));
      rise(card.querySelector('.fm-interface-tags'), 580, 7);
      const score = card.querySelector('.fm-match-score strong');
      if (score) countText(score, 1400);
    }, true);
  });
  function typeText(element, field, interval, delay) {
    if (!element) return;
    const original = element[field];
    let timer = 0;
    let dismissed = false;
    function finish() {
      clearTimeout(timer);
      element[field] = original;
      dismissed = true;
    }
    const isInput = element instanceof HTMLInputElement;
    if (isInput) {
      ['focus','input'].forEach(event => element.addEventListener(event, finish, {once:true}));
      window.addEventListener('pola:prefill', finish, {once:true});
    }
    whenVisible(element, () => {
      if (dismissed || (isInput && (element.value || element === document.activeElement))) return;
      const chars = Array.from(original);
      let index = 0;
      element[field] = '';
      const tick = () => {
        if (motion.matches || dismissed || index >= chars.length) return finish();
        element[field] += chars[index++];
        timer = setTimeout(tick, interval);
      };
      timer = setTimeout(tick, delay);
    });
  }
  typeText(document.querySelector('.fm-chat span'), 'textContent', 36, 240);
  typeText(document.getElementById('fc-request'), 'placeholder', 45, 700);
  const result = document.querySelector('.fc-result');
  new MutationObserver(() => {
    if (!result.hidden) {
      [...result.querySelectorAll('h3,dl,.fc-result-actions')].forEach((item,i) => rise(item, i * 80, 8));
    }
  }).observe(result, {attributes:true, attributeFilter:['hidden']});
})();
