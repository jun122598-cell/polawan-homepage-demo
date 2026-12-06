(() => {
  const nav = document.querySelector('.e-nav');
  const toggle = nav.querySelector('.e-menu-toggle');
  function menu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  }
  toggle.onclick = () => menu(!nav.classList.contains('is-open'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) menu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); toggle.focus(); }
  });
  const links = [...nav.querySelectorAll('nav a')];
  let navFrame;
  function updateNav() {
    navFrame = null;
    nav.classList.toggle('is-solid', scrollY > 24);
    const current = [...links].reverse().find(link => document.querySelector(link.hash).getBoundingClientRect().top < innerHeight * .48);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll', () => { if (!navFrame) navFrame = requestAnimationFrame(updateNav); }, {passive:true});
  updateNav();
  const field = document.querySelector('#e-need'), brief = document.querySelector('#e-brief');
  const dialog = document.querySelector('.e-handoff'), status = dialog.querySelector('.e-status');
  try { field.value = sessionStorage.getItem('polawan-enterprise-brief') || ''; } catch {}
  function save(value) { try { sessionStorage.setItem('polawan-enterprise-brief', value); } catch {} }
  field.addEventListener('input', () => { field.setCustomValidity(''); save(field.value); });
  addEventListener('pola:prefill', event => { field.value = event.detail.text; field.setCustomValidity(''); save(field.value); });
  document.querySelector('.e-entry').onsubmit = event => {
    event.preventDefault();
    if (!field.value.trim()) { field.setCustomValidity('请填写业务目标或希望交付的成果。'); field.reportValidity(); return; }
    brief.value = field.value.trim(); status.textContent = ''; dialog.showModal();
  };
  brief.oninput = () => { field.value = brief.value; save(brief.value); status.textContent = ''; };
  dialog.querySelector('.e-close').onclick = () => dialog.close();
  dialog.querySelector('.e-copy').onclick = async () => {
    if (!brief.value.trim()) { status.textContent = '请补充需求内容。'; brief.focus(); return; }
    try {
      if (!navigator.clipboard?.writeText) throw Error();
      await navigator.clipboard.writeText(brief.value);
      status.textContent = '需求已复制，可前往平台发布。';
    } catch {
      brief.select(); status.textContent = document.execCommand('copy') ? '需求已复制，可前往平台发布。' : '需求内容已选中，请复制后前往平台。';
    }
  };
})();
