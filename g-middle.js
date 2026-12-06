(() => {
  const market = document.querySelector('#square .gm-market-scene');
  if (!market) return;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const projects = [
    ['门店要货上报工具','把各门店的要货清单汇总成总部采购表，按门店、商品和日期核对。','预算面议','58a0b63d-efa9-453d-a377-6bd5b76f8002'],
    ['汽车租赁单据数字化','复核 30 单租赁业务记录，核对费用与经营口径。','¥18,800','d5377fce-8ba4-408a-b813-f38f50142b7d'],
    ['红外健康设备服务','围绕红外健康设备开发健康算法和配套功能。','预算面议','39d345d7-925e-4109-acc2-a50b783b8d79'],
    ['物流客服对话系统','将物流客服接入门户 IM，集中处理运单咨询。','¥200,000','f6369831-8a9a-427c-933d-617def13c5a8']
  ];
  const panel = market.querySelector('#gm-project-detail');
  const notices = market.querySelectorAll('.gm-market-notices b');
  function wireTabs(group, select) {
    const buttons = [...group.querySelectorAll('[role="tab"]')];
    const activate = index => {
      buttons.forEach((button, i) => {
        button.setAttribute('aria-selected', String(i === index));
        button.tabIndex = i === index ? 0 : -1;
      });
      select(index, buttons[index]);
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => activate(index));
      button.addEventListener('keydown', event => {
        const next = {Home:0, End:buttons.length - 1, ArrowLeft:(index + buttons.length - 1) % buttons.length, ArrowRight:(index + 1) % buttons.length}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons[next].focus({preventScroll:true});
        activate(next);
      });
    });
    return activate;
  }
  function reveal(node, keyframes, duration) {
    if (!media.matches && node.animate) node.animate(keyframes, {duration, easing:'ease-out'});
  }
  wireTabs(market.querySelector('.gm-project-choice'), (index, button) => {
    const [title, description, budget, slug] = projects[index];
    panel.querySelector('h3').textContent = title;
    panel.querySelector('p').textContent = description;
    panel.querySelector('[data-gm-budget]').textContent = budget;
    panel.querySelector('a').href = 'https://dev.polawan.com/demand/' + slug;
    panel.setAttribute('aria-labelledby',button.id);
    notices[0].textContent = button.textContent;
    notices[1].textContent = budget.replace('预算','');
    reveal(panel,[{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],230);
  });

  const network = document.querySelector('.gm-network');
  const copy = document.getElementById('gm-stage-copy');
  const tabs = document.querySelector('.gm-steps');
  const core = network.querySelector('.gm-core');
  const parties = [...network.querySelectorAll('.gm-party')];
  const phases = [
    ['需求诊断','产出需求文档','描述业务目标','明确需求与交付预期','发现项目机会','了解项目并表达合作意向','企业用自然语言描述目标，平台梳理交付范围、验收标准并形成需求文档。'],
    ['精准匹配','双方达成合作','确认合作范围','选择适合的 OPC 服务方','提交合作方案','明确服务内容与交付节点','平台按服务包推荐 OPC 服务方，双方确认合作范围、交付时间和里程碑。'],
    ['里程碑验收','交付结算保证','按节点验收','逐项确认成果与验收记录','提交节点成果','交付资料并跟进结算','服务方按里程碑提交成果，企业依据约定验收，资金按节点释放。']
  ];
  const selectStep = wireTabs(tabs, (index, button) => {
    const [title, status, buyerTitle, buyerText, opcTitle, opcText, body] = phases[index];
    network.dataset.gmPhase = index;
    core.querySelector('strong').textContent = title;
    core.lastElementChild.textContent = status;
    parties[0].querySelector('strong').textContent = buyerTitle;
    parties[0].querySelector('p').textContent = buyerText;
    parties[1].querySelector('strong').textContent = opcTitle;
    parties[1].querySelector('p').textContent = opcText;
    copy.textContent = body;
    copy.setAttribute('aria-labelledby', button.id);
    reveal(core,[{transform:'scale(.96)',opacity:.85},{transform:'scale(1)',opacity:1}],310);
  });

  const canvas = network.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const toRad = Math.PI / 180;
  // Coarse continental outlines let the dotted globe stay crisp at any panel size.
  const continents = [
    [[-168,68],[-147,72],[-119,68],[-95,74],[-77,81],[-60,69],[-54,49],[-68,44],[-83,29],[-81,24],[-94,28],[-98,17],[-88,18],[-82,9],[-77,8],[-83,5],[-99,16],[-112,23],[-125,41],[-130,54],[-153,60]],
    [[-81,11],[-65,13],[-49,3],[-35,-6],[-44,-23],[-54,-33],[-67,-56],[-74,-44],[-70,-19],[-80,-5]],
    [[-54,59],[-43,60],[-19,75],[-24,83],[-52,83],[-65,77]],
    [[-17,15],[-16,28],[-8,36],[9,37],[24,33],[33,31],[43,13],[51,12],[48,2],[42,-12],[32,-25],[28,-34],[17,-33],[12,-18],[10,-4],[2,5],[-10,5]],
    [[-10,37],[-10,44],[2,48],[5,53],[13,55],[6,58],[8,64],[25,71],[39,68],[61,69],[80,73],[105,77],[128,72],[151,71],[176,65],[175,57],[145,48],[142,37],[128,33],[120,21],[108,16],[106,8],[99,7],[96,19],[88,21],[78,7],[71,16],[68,25],[61,25],[53,16],[45,12],[36,28],[29,39],[22,40],[17,38],[10,44],[3,43]],
    [[113,-23],[115,-33],[130,-34],[138,-36],[149,-38],[154,-26],[146,-17],[141,-11],[130,-13],[123,-17]],
    [[47,-13],[50,-14],[48,-25],[44,-23]], [[131,32],[137,37],[142,43],[144,44],[142,37],[136,33]],
    [[-8,50],[-5,58],[0,58],[1,52]], [[120,13],[124,18],[125,6],[122,8]]
  ];
  function onLand(x,y) {
    return continents.some(poly => {
      let inside = false;
      for (let i=0,j=poly.length-1; i<poly.length; j=i++) {
        const [a,b] = poly[i], [c,d] = poly[j];
        if ((b > y) !== (d > y) && x < (c-a) * (y-b) / (d-b) + a) inside = !inside;
      }
      return inside;
    });
  }
  const dots = [];
  for (let lat=-56; lat<84; lat+=3.8) {
    const radians = lat * toRad;
    const step = 3.8 / Math.cos(radians);
    for (let lon=-178; lon<181; lon+=step) {
      if(onLand(lon,lat)) dots.push([lon * toRad, Math.cos(radians), Math.sin(radians)]);
    }
  }
  let canvasSize = 0;
  let pixelRatio = 1;
  let visible = false;
  let elapsed = 0;
  let frame = 0;
  let previous = 0;
  function paint() {
    if (!ctx || !canvasSize) return;
    const mid = canvasSize / 2;
    const radius = mid * .895;
    const rotation = 47 * toRad + elapsed / 8500;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    ctx.clearRect(0,0,canvasSize,canvasSize);
    const tint = ctx.createRadialGradient(mid*.68,mid*.65,0,mid,mid,radius);
    tint.addColorStop(0,'rgba(235,249,255,.38)');
    tint.addColorStop(1,'rgba(184,225,253,.23)');
    ctx.beginPath(); ctx.arc(mid,mid,radius,0,Math.PI*2); ctx.fillStyle=tint; ctx.fill();
    ctx.strokeStyle='rgba(102,174,225,.3)';ctx.lineWidth=.65;ctx.stroke();
    ctx.save();
    ctx.translate(mid,mid);ctx.rotate(-.19);
    const knots = [];
    let point = 0;
    for (const [lon,cos,sin] of dots) {
      const hub = point++ % 29 === 0;
      const angle = lon - rotation;
      const z = cos*Math.cos(angle);
      if (z < .012) continue;
      const x = cos*Math.sin(angle)*radius;
      const y = (-sin*.97 + z*.24)*radius;
      if (x*x + y*y > radius*radius) continue;
      ctx.fillStyle = hub ? 'rgba(40,147,216,.72)' : 'rgba(71,159,216,'+(.14 + z*.26).toFixed(2)+')';
      ctx.beginPath();ctx.arc(x,y,hub ? 1.2+z*canvasSize*.0028 : .55+z*canvasSize*.0018,0,Math.PI*2);ctx.fill();
      if (hub) knots.push([x,y]);
    }
    ctx.strokeStyle='rgba(84,165,215,.22)';
    ctx.lineWidth=.55;
    ctx.beginPath();
    for (let i=0; i<knots.length; i++) {
      const [ax,ay]=knots[i];
      for (let j=i+1; j<knots.length; j++) {
        const [bx,by]=knots[j];
        const gap=(ax-bx)**2+(ay-by)**2;
        if (gap > radius*radius*.15 || gap < radius*radius*.018) continue;
        ctx.moveTo(ax,ay);ctx.lineTo(bx,by);
      }
    }
    ctx.stroke();

    ctx.strokeStyle='rgba(64,148,207,.32)';
    for (const angle of [-.45,.83]) {
      ctx.beginPath();ctx.ellipse(0,0,radius*1.04,radius*.38,angle,0,Math.PI*2);ctx.stroke();
      const progress = elapsed/2300 + angle*3.4;
      const x = Math.cos(progress) * radius * 1.04, y = Math.sin(progress) * radius * .38;
      ctx.beginPath();ctx.arc(x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle),2.2,0,Math.PI*2);ctx.fillStyle='#54a7df';ctx.fill();
    }
    ctx.restore();
  }
  function resize() {
    const size = Math.round(canvas.getBoundingClientRect().width);
    if (!size) return;
    pixelRatio = Math.min(2,devicePixelRatio || 1);
    canvasSize = size;
    canvas.width = Math.round(size * pixelRatio);
    canvas.height = Math.round(size * pixelRatio);
    paint();
  }
  function draw(time) {
    frame = 0;
    if (!visible || media.matches || document.hidden) return;
    if (!previous) previous = time;
    if (time - previous >= 48) {
      elapsed += Math.min(time-previous,120);
      previous = time;
      paint();
    }
    frame = requestAnimationFrame(draw);
  }
  let timer = 0;
  let manual = false;
  let started = false;
  const stopAuto = () => {manual=true;clearTimeout(timer)};
  tabs.addEventListener('pointerdown',stopAuto);
  tabs.addEventListener('focusin',stopAuto);
  function nextPhase() {
    const next = Number(network.dataset.gmPhase) + 1;
    if (manual || next > 2 || !visible || media.matches || document.hidden) return;
    selectStep(next);
    if (next < 2) timer = setTimeout(nextPhase,3100);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    clearTimeout(timer);
    if (visible && !media.matches && !document.hidden) {
      frame = requestAnimationFrame(draw);
      if (!manual && Number(network.dataset.gmPhase) < 2) {
        timer = setTimeout(nextPhase,started ? 3100 : 3200);
        started=true;
      }
    } else paint();
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(network);
  else window.addEventListener('resize',resize);
  resize();
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('gm-await');
        entry.target.classList.add('gm-entered');
        revealObserver.unobserve(entry.target);
      }
    }, {threshold:.13,rootMargin:'0px 0px -2% 0px'});
    const reveals = document.querySelectorAll('.gm-market-intro,.gm-market-scene,.gm-heading,.gm-cap-card');
    for (const element of reveals) {
      element.classList.add('gm-await');
      revealObserver.observe(element);
    }
    const ambientObserver = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('gm-inview',entry.isIntersecting);
    }, {threshold:.12});
    for (const card of document.querySelectorAll('.gm-cap-card')) ambientObserver.observe(card);
    new IntersectionObserver(([item])=>{
      visible = item.isIntersecting;
      network.classList.toggle('gm-inview',visible);
      sync();
    },{threshold:.28}).observe(network);
  }
  media.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
})();
