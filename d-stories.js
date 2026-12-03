(() => {
  const cases = document.querySelector('#cases');
  const dialog = cases.querySelector('.ds-cinema');
  const video = dialog.querySelector('video');
  const error = dialog.querySelector('.ds-film-error');
  const films = [...dialog.querySelectorAll('[data-film]')];
  const opener = cases.querySelector('.ds-watch');
  let activeFilm = films[0];

  function playFilm(button) {
    const name = button.dataset.film;
    const file = 'assets/' + name + '.mp4';
    activeFilm = button;
    films.forEach(film => film.setAttribute('aria-pressed', String(film === button)));
    error.hidden = true;
    error.querySelector('a').href = file;
    video.setAttribute('aria-label', button.textContent + '宣传短片');
    if (video.getAttribute('src') !== file) {
      video.poster = 'assets/' + (name === 'hero' ? 'hero-poster' : name) + '.jpg';
      video.src = file;
    }
    video.play().catch(() => {
      // Native playback controls remain available if autoplay is restricted.
    });
  }

  opener.addEventListener('click', () => {
    dialog.showModal();
    syncPreview();
    playFilm(activeFilm);
  });
  films.forEach(button => button.addEventListener('click', () => playFilm(button)));
  video.addEventListener('error', () => { error.hidden = false; });
  dialog.addEventListener('close', () => { video.pause(); syncPreview(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
  });


  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preview = cases.querySelector('.ds-city');
  const previewToggle = cases.querySelector('.ds-film-toggle');
  let previewVisible = false;
  let previewEnabled = !reduced.matches;
  let playRequest = 0;

  function labelToggle(button, running, subject) {
    const label = (running ? '暂停' : '播放') + subject;
    button.dataset.playing = String(running);
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  function syncPreview() {
    const request = ++playRequest;
    const play = previewEnabled && previewVisible && !document.hidden && !dialog.open;
    if (!play) {
      preview.pause();
      labelToggle(previewToggle, false, '现场影像');
      return;
    }
    if (!preview.getAttribute('src')) preview.src = preview.dataset.previewSrc;
    preview.play().then(() => {
      if (playRequest === request) labelToggle(previewToggle, true, '现场影像');
    }).catch(() => {
      if (playRequest !== request) return;
      previewEnabled = false;
      labelToggle(previewToggle, false, '现场影像');
    });
  }
  previewToggle.addEventListener('click', () => { previewEnabled = !previewEnabled; syncPreview(); });
  new IntersectionObserver(([entry]) => {
    previewVisible = entry.isIntersecting;
    syncPreview();
  }, {threshold:0.03}).observe(cases.querySelector('.ds-case-stage'));

  const show = document.querySelector('.ds-partner-show');
  const companyButtons = [...show.querySelectorAll('[data-company]')];
  const companyPanels = [...show.querySelectorAll('[data-company-panel]')];
  const companyToggle = show.querySelector('.ds-company-toggle');
  let companyIndex = 0;
  let companyVisible = false;
  let companyEnabled = !reduced.matches;
  let companyTimer;
  const showCompany = index => {
    companyIndex = index;
    companyButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    companyPanels.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== index)));
  };
  function runCompanyShow() {
    clearInterval(companyTimer);
    const running = companyEnabled && companyVisible && !document.hidden;
    labelToggle(companyToggle, running, '企业展示');
    if (running) companyTimer = setInterval(() => showCompany((companyIndex + 1) % companyPanels.length), 4300);
  }
  companyButtons.forEach((button, index) => button.addEventListener('click', () => {
    showCompany(index);
    runCompanyShow();
  }));
  companyToggle.addEventListener('click', () => { companyEnabled = !companyEnabled; runCompanyShow(); });
  new IntersectionObserver(([entry]) => {
    companyVisible = entry.isIntersecting;
    runCompanyShow();
  }, {threshold:0.1}).observe(show);
  document.addEventListener('visibilitychange', () => { syncPreview(); runCompanyShow(); });
  reduced.addEventListener('change', () => {
    previewEnabled = companyEnabled = !reduced.matches;
    syncPreview(); runCompanyShow();
  });
})();
