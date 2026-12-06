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
})();
