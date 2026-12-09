(() => {
  const html = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const marker = '_plaza_from';
  const current = new URL(location.href);
  const native = location.protocol !== 'file:' && window.isSecureContext &&
    'onpageswap' in window && 'onpagereveal' in window && 'startViewTransition' in document &&
    'navigation' in window;
  let pending = '';
  let departureTimer = 0;
  let settleTimer = 0;
  let light;

  // In insecure LAN and file previews the live DOM handles both halves. Avoid
  // a browser-generated screenshot crossfade competing with that transition.
  if (native) {
    const style = document.createElement('style');
    style.textContent = '@view-transition { navigation: auto; }';
    document.head.append(style);
  }

  function plaza(url) {
    if (url.pathname.endsWith('/e-activities.html')) return 'activities';
    if (url.pathname.endsWith('/e-parks.html')) return 'parks';
    if (url.pathname.endsWith('/e-market.html')) return 'market';
    if (/\/e-demand(?:-v3|-network)?\.html$/.test(url.pathname)) return 'demand';
    return '';
  }
  function sibling(url) {
    return new URL('.',url).href === new URL('.',current).href;
  }
  function currentPlaza() {
    if (document.getElementById('activities-stage')) return 'activities';
    if (document.getElementById('park-stage')) return 'parks';
    if (document.getElementById('market-stage')) return 'market';
    if (document.getElementById('projects') && document.getElementById('hero-title')) return 'demand';
    return plaza(current);
  }
  function direction(destination, source) {
    const order = ['demand','market','parks','activities'];
    html.dataset.plazaDirection = source ? (order.indexOf(destination) > order.indexOf(source) ? 'forward' : 'back') :
      (destination === 'demand' ? 'back' : 'forward');
  }
  function addLight() {
    const hero = document.querySelector('.signal-hero,.network-hero,.hero');
    if (light || !hero) return;
    light = document.createElement('span');
    light.className = 'plaza-transit-light';
    light.setAttribute('aria-hidden','true');
    hero.append(light);
  }
  function reset() {
    clearTimeout(departureTimer);
    clearTimeout(settleTimer);
    departureTimer = 0;
    pending = '';
    light?.remove();
    light = undefined;
    delete html.dataset.plazaMotion;
    delete html.dataset.plazaDirection;
  }

  // File documents can have independent storage origins. Consume the arrival
  // flag before first paint and leave a normal, shareable history entry.
  const entered = current.searchParams.get(marker);
  if (plaza(current) && entered !== null) {
    current.searchParams.delete(marker);
    try { history.replaceState(history.state, '', current.href); } catch { /* restricted file origins */ }
    const [stamp, source] = entered.split(':');
    const age = Date.now() - Number(stamp);
    const type = performance.getEntriesByType('navigation')[0]?.type;
    if (!motion.matches && age >= 0 && age < 15000 && type === 'navigate') {
      direction(plaza(current), source);
      html.dataset.plazaMotion = 'arriving';
      addEventListener('DOMContentLoaded', () => {
        addLight();
        settleTimer = setTimeout(reset, 650);
      }, {once:true});
    }
  }

  function targetOf(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
    const anchor = event.target.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const url = new URL(anchor.href);
    const destination = plaza(url);
    if (!destination || !sibling(url)) return;
    // Offline bundles may use index.html as an alias for either plaza.
    const source = currentPlaza();
    if (source && source !== destination) return url;
  }

  document.addEventListener('click', event => {
    const url = targetOf(event);
    if (!url || motion.matches) return;
    direction(plaza(url), currentPlaza());
    if (native) {
      pending = url.href;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(reset, 2500);
      return;
    }
    event.preventDefault();
    if (departureTimer) return;
    html.dataset.plazaMotion = 'departing';
    url.searchParams.set(marker, Date.now() + ':' + currentPlaza());
    departureTimer = setTimeout(() => {
      departureTimer = 0;
      location.assign(url.href);
    }, Number.parseFloat(getComputedStyle(html).getPropertyValue('--plaza-copy-exit-time')) || 240);
  });

  function skipSnapshot(transition) {
    transition.ready.catch(() => {});
    transition.skipTransition();
  }
  addEventListener('pageswap', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    if (!motion.matches && pending && event.activation?.entry?.url === pending) {
      clearTimeout(settleTimer);
      html.dataset.plazaMotion = 'snapshot-out';
    } else {
      skipSnapshot(transition);
    }
  });
  addEventListener('pagereveal', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    const activation = window.navigation?.activation;
    const source = activation?.from?.url && new URL(activation.from.url);
    const dest = plaza(current);
    if (!motion.matches && activation?.navigationType === 'push' && source && sibling(source) &&
        dest && (plaza(source) || source.pathname.endsWith('/index.html')) && plaza(source) !== dest) {
      direction(dest, plaza(source));
      html.dataset.plazaMotion = 'snapshot-in';
      addLight();
      transition.ready.catch(() => {});
      transition.finished.then(reset, reset);
    } else {
      skipSnapshot(transition);
    }
  });
  addEventListener('pageshow', event => { if (event.persisted) reset(); });
  addEventListener('pagehide', () => {
    clearTimeout(departureTimer);
    clearTimeout(settleTimer);
    departureTimer = 0;
  });
})();
