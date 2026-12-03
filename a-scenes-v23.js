import {renderSceneMedia} from './a-scene-media-v23.js';

const categories = ['财务与供应链', '企业知识管理', '零售运营', '法务协作', '生产运维', '品牌运营'];
const summaries = [
  '核对采购、入库与供应商账单，把有差异的记录和原单一起交给财务复核。',
  '把制度和产品文档整理成知识库，员工提问时，可以直接查看答案和出处。',
  '对照陈列标准检查门店照片，汇总待整改的问题，跟踪每家店的处理记录。',
  '从合同里提取付款、履约和责任条款，标明原文位置，方便法务逐条复核。',
  '从设备运行数据里发现异常，提醒值班人员排查，并保留现场处置记录。',
  '根据商品资料和品牌规范生成渠道文案，运营人员校对后即可安排发布。'
];

export function initSceneCarousel({root, scenes, reduce, getPaused, onStart}) {
  const rail = root.querySelector('.sc23-rail');
  const previous = root.querySelector('[data-sc23-prev]');
  const next = root.querySelector('[data-sc23-next]');
  const play = root.querySelector('[data-sc23-play]');
  const range = root.querySelector('.sc23-range');
  const status = root.querySelector('[data-sc23-status]');
  const names = scenes.map(scene => scene.tag.split(' · ')[0]);

  const cards = scenes.map((scene, index) => {
    const card = document.createElement('article');
    card.className = 'sc23-card';
    card.setAttribute('aria-labelledby', 'sc23-title-' + index);
    card.innerHTML = `<div class="sc23-card-copy">
      <span class="sc23-type"></span>
      <h3 id="sc23-title-${index}"></h3>
      <p></p>
      <button type="button" class="sc23-try">梳理这类需求</button>
    </div>
    <div class="sc23-media">${renderSceneMedia(index)}</div>`;
    card.querySelector('.sc23-type').textContent = categories[index];
    card.querySelector('h3').textContent = names[index];
    card.querySelector('p').textContent = summaries[index] || scene.deliver;
    const button = card.querySelector('.sc23-try');
    button.setAttribute('aria-label', '梳理' + names[index] + '需求');
    button.addEventListener('click', () => onStart(scene));
    card.addEventListener('click', event => {
      if (index !== active && !event.target.closest('button, a')) choose(index);
    });
    rail.append(card);
    return card;
  });

  const buttons = cards.map(card => card.querySelector('.sc23-try'));
  const count = cards.length;
  const wrap = value => ((value % count) + count) % count;
  const signedDistance = value => wrap(value + count / 2) - count / 2;
  let position = 0, destination = 0, active = 0, spacing = 320;
  let timer = 0, animation = 0, wheelTimer = 0;
  let visible = false, localPause = reduce.matches;
  let gesture = null, suppressClick = false;

  // A continuous position moves every card around the same shallow circle.
  // The farthest card crosses the seam outside the clipped stage.
  function draw(value) {
    position = value;
    const angleStep = Math.PI / 34;
    const radius = spacing / Math.sin(angleStep);
    for (const [index, card] of cards.entries()) {
      const offset = signedDistance(index - value);
      const distance = Math.abs(offset);
      const angle = offset * angleStep;
      const x = Math.sin(angle) * radius;
      const y = (1 - Math.cos(angle)) * radius * 1.18;
      const scale = 1 - Math.min(distance, 2.5) * .018;
      card.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${angle.toFixed(5)}rad) scale(${scale.toFixed(4)})`;
      card.style.zIndex = String(Math.round(100 - distance * 10));
      card.style.visibility = distance > 2.87 ? 'hidden' : 'visible';
      card.classList.toggle('sc23-in-view', distance < 2.87);
    }
  }

  function setActive(index, announce) {
    active = wrap(index);
    cards.forEach((card, i) => {
      card.dataset.active = String(i === active);
      buttons[i].tabIndex = i === active ? 0 : -1;
    });
    range.textContent = (active + 1) + ' / ' + count;
    if (announce) status.textContent = `当前场景，${names[active]}，第 ${active + 1} 张，共 ${count} 张。`;
  }

  function stopTransition() {
    cancelAnimationFrame(animation);
    animation = 0;
  }

  function moveTo(target, manual) {
    stopTransition();
    destination = target;
    setActive(target, manual);
    const start = position;
    if (reduce.matches || getPaused() || Math.abs(target - start) < .001) {
      draw(target);
    } else {
      const started = performance.now();
      const duration = Math.min(640, 410 + Math.abs(target - start) * 80);
      function step(now) {
        const t = Math.min(1, Math.max(0, (now - started) / duration));
        const eased = 1 - Math.pow(1 - t, 3);
        draw(start + (target - start) * eased);
        animation = t < 1 ? requestAnimationFrame(step) : 0;
      }
      animation = requestAnimationFrame(step);
    }
    syncMotion();
  }
  function choose(index) {
    moveTo(destination + signedDistance(index - destination), true);
  }
  function syncMotion() {
    clearTimeout(timer);
    const globalPause = getPaused();
    const paused = globalPause || localPause;
    play.disabled = globalPause || count < 2;
    play.setAttribute('aria-pressed', String(paused));
    play.textContent = globalPause ? '动效已暂停' : localPause ? '继续展示' : '暂停展示';
    root.dataset.sc23Motion = !visible || document.hidden || paused || reduce.matches ? 'paused' : 'playing';
    if (globalPause && animation) { stopTransition(); draw(destination); }
    const focused = document.activeElement;
    const keyboardReading = rail.contains(focused) && focused.matches(':focus-visible');
    if (visible && !document.hidden && !paused && !gesture && !wheelTimer && !keyboardReading && count > 1) {
      timer = setTimeout(() => moveTo(destination + 1, false), 5000);
    }
  }
  previous.addEventListener('click', () => moveTo(destination - 1, true));
  next.addEventListener('click', () => moveTo(destination + 1, true));
  play.addEventListener('click', () => { localPause = !localPause; syncMotion(); });
  rail.addEventListener('keydown', event => {
    const keys = {ArrowLeft: destination - 1, ArrowRight: destination + 1,
      Home: destination + signedDistance(-destination),
      End: destination + signedDistance(count - 1 - destination)};
    if (!(event.key in keys)) return;
    event.preventDefault();
    rail.focus({preventScroll:true});
    moveTo(keys[event.key], true);
  });
  rail.addEventListener('focusin', syncMotion);
  rail.addEventListener('focusout', () => queueMicrotask(syncMotion));

  rail.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    gesture = {id:event.pointerId, x:event.clientX, y:event.clientY, start:position, moved:false};
    syncMotion();
  });
  rail.addEventListener('pointermove', event => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    if (!gesture.moved) {
      if (Math.abs(distance) < 6 || Math.abs(distance) <= Math.abs(event.clientY - gesture.y)) return;
      stopTransition();
      gesture.start = position;
      gesture.moved = true;
      rail.setPointerCapture(event.pointerId);
      rail.classList.add('is-dragging');
    }
    event.preventDefault();
    draw(gesture.start - distance / spacing);
  });
  function release(event) {
    if (!gesture || gesture.id !== event.pointerId) return;
    const drag = gesture;
    gesture = null;
    if (drag.moved) {
      suppressClick = true;
      rail.classList.remove('is-dragging');
      if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
      const movedBy = position - drag.start;
      const snap = Math.abs(movedBy) > .17 && Math.abs(movedBy) < .5
        ? Math.round(drag.start) + Math.sign(movedBy) : Math.round(position);
      moveTo(snap, true);
    } else syncMotion();
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  rail.addEventListener('click', event => {
    if (suppressClick && event.detail !== 0) {
      event.preventDefault();event.stopPropagation();suppressClick = false;
    }
  }, true);

  rail.addEventListener('wheel', event => {
    const horizontal = event.shiftKey ? event.deltaX || event.deltaY : event.deltaX;
    if (!horizontal || (!event.shiftKey && Math.abs(horizontal) <= Math.abs(event.deltaY))) return;
    event.preventDefault();
    stopTransition();
    clearTimeout(timer);clearTimeout(wheelTimer);
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? spacing : 1;
    draw(position + horizontal * unit / spacing);
    wheelTimer = setTimeout(() => { wheelTimer = 0; moveTo(Math.round(position), true); }, 140);
  }, {passive:false});

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .12;
    syncMotion();
  }, {threshold:.12});
  observer.observe(rail);
  function resize() {
    spacing = cards[0].offsetWidth * 1.1;
    draw(position);
  }
  new ResizeObserver(resize).observe(rail);
  reduce.addEventListener('change', event => {
    if (event.matches) { localPause = true; stopTransition(); draw(destination); }
    syncMotion();
  });
  document.addEventListener('visibilitychange', syncMotion);
  setActive(0, false);
  resize();
  syncMotion();
  return {syncMotion};
}
