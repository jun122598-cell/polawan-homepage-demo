(() => {
  const plaza = new URLSearchParams(location.search).get('plaza');
  if (plaza === '2' || plaza === '3') {
    document.querySelectorAll('a[href="e-demand.html"]').forEach(link => {
      link.href = plaza === '3' ? 'e-demand-v3.html' : 'e-demand-network.html';
    });
  }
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
  let navFrame;
  function updateNav() {
    navFrame = null;
    nav.classList.toggle('is-solid', scrollY > 24);
  }
  addEventListener('scroll', () => { if (!navFrame) navFrame = requestAnimationFrame(updateNav); }, {passive:true});
  updateNav();
})();
