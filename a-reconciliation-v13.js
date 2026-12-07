// The introductory stage follows the document from diagnosis to enterprise publication.
const workflowScenes = [
  {
    enterprise: ['提出任务，完成需求诊断', '说明要解决的问题、已有条件和预期成果。', '企业任务'],
    platform: ['诊断完成后介入', '根据企业的诊断结果，用 AI 匹配服务方向并生成需求文档。', '需求文档'],
    record: ['从需求文档开始', '企业确认的目标、范围和验收条件，是后续拆解任务的依据。']
  },
  {
    enterprise: ['完成需求诊断', '企业已说明任务目标、约束条件和预期成果。', '诊断结果'],
    platform: ['AI 匹配需求，生成文档', 'PolaWan 此时介入，匹配适合的服务方向，把诊断结果整理成需求文档。', '交企业确认'],
    record: ['待确认的需求文档', '企业可以补充资料、修订范围，核对期望交付的成果。']
  },
  {
    enterprise: ['确认并发布需求', '企业核对需求文档，确认后发布到需求广场。', '需求广场 · 已发布'],
    platform: ['把需求文档交回企业', '企业决定发布内容。PolaWan 按企业确认的版本安排后续匹配。', '已确认的需求文档'],
    record: ['保留发布版本', '后续任务、方案与验收标准均对应这份已发布的需求。']
  },
  {
    enterprise: ['已发布项目需求', '企业可比较推荐的资源，与交付团队一起确认项目方案。', '需求广场 · 已发布'],
    platform: ['拆解任务，推荐资源', '按已确认的需求拆解工作，推荐交付团队、工具与数字员工，给出方案与里程碑。', '任务分工与交付计划'],
    record: ['约定方案与里程碑', '企业与团队逐项约定负责人、交付物、完成时间、验收标准和结算条件。']
  },
  {
    enterprise: ['协同推进项目', '企业提供必要资料，在约定的节点确认进展与变更。', '里程碑计划'],
    platform: ['按里程碑协同交付', '团队按分工推进任务，使用约定的工具与数字员工，提交本节点成果。', '任务进展与成果版本'],
    record: ['协作过程留痕', '每次提交保留责任人、时间、版本与变更记录，可沿里程碑回查。']
  },
  {
    enterprise: ['逐项验收成果', '企业对照约定标准核验交付物，记录通过项与待补充项。', '企业验收意见'],
    platform: ['汇集本节点交付物', '把团队提交的文件、版本和协作记录关联到对应里程碑，供企业复核。', '节点验收清单'],
    record: ['记录验收结论', '通过的成果进入节点结算，待补充的内容交回负责人修订后再验收。']
  },
  {
    enterprise: ['确认节点交付', '企业依据本节点已通过的验收记录，与交付团队核对结算条件。', '已验收的交付物'],
    platform: ['按节点交付结算', '把约定的结算安排与已通过的里程碑对应起来。', '里程碑结算记录'],
    record: ['归档本节点成果', '交付物、验收意见与结算记录一同归档，后续节点继续按同一流程推进。']
  }
];

export function initProjectWorkflow({root, reduce, getPaused, onStart}) {
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll('button[data-recon-stage]'));
  const panel = root.querySelector('.recon-canvas');
  const flow = root.querySelector('.recon-flow');
  const svg = flow.querySelector('svg.recon-connections');
  const source = flow.querySelector('.recon-source');
  const platform = flow.querySelector('.recon-platform');
  const output = flow.querySelector('.recon-output');
  const tasks = Array.from(flow.querySelectorAll('[data-recon-task]'));
  const narrow = matchMedia('(max-width: 767px)');
  const durations = [8500, 6200, 5800, 5400, 5400];
  let stage = 0;
  let elapsed = 0;
  let last = 0;
  let frame = 0;
  let geometryFrame = 0;
  let visible = false;
  let sceneIndex = -1;

  const svgElement = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);
  const rails = svgElement('g');
  rails.setAttribute('class', 'recon-wire-rails');
  svg.append(rails);

  // A repeating colour ramp in path-length units follows bends as well as straight runs.
  // Its bands inherit a single animated dash offset per route.
  const period = 120;
  const stops = ['#a3d9ff', '#5598ef', '#7876df', '#adbcf5', '#d4f7fb', '#a3d9ff']
    .map(hex => hex.slice(1).match(/../g).map(channel => parseInt(channel, 16)));
  const bandCount = 40;
  const bands = Array.from({length: bandCount}, (_, i) => {
    const position = i / bandCount * (stops.length - 1);
    const stop = Math.floor(position);
    const mix = position - stop;
    const rgb = stops[stop].map((v, channel) => Math.round(v + mix * (stops[stop + 1][channel] - v)));
    const start = i * period / bandCount;
    const width = Math.min(period - start, period / bandCount + .5);
    return {color: 'rgb(' + rgb.join(',') + ')', dash: [0, start, width, period - start - width].join(' ')};
  });
  const wires = Array.from({length: 2 + tasks.length * 2}, (_, index) => {
    const rail = svgElement('path');
    rail.setAttribute('id', 'recon-route-' + index);
    rail.setAttribute('class', 'recon-wire-base');
    rails.append(rail);
    const ribbon = svgElement('g');
    ribbon.setAttribute('class', 'recon-wire-flow');
    ribbon.setAttribute('data-route', index);
    for (const band of bands) {
      const ink = svgElement('use');
      ink.setAttribute('href', '#' + rail.id);
      ink.setAttribute('stroke', band.color);
      ink.setAttribute('stroke-dasharray', band.dash);
      ribbon.append(ink);
    }
    svg.append(ribbon);
    return {rail, ribbon};
  });
  const outgoing = tasks.map((_, i) => 2 + i);
  const incoming = outgoing.map(i => i + tasks.length);
  const toPlatform = [0], toEnterprise = [1];
  let activeRoutes = null;

  function drawConnections() {
    geometryFrame = 0;
    const origin = flow.getBoundingClientRect();
    if (!origin.width) return;
    const bounds = node => {
      const rect = node.getBoundingClientRect();
      return {
        x: rect.left - origin.left, y: rect.top - origin.top,
        right: rect.right - origin.left, bottom: rect.bottom - origin.top,
        cx: rect.left + rect.width / 2 - origin.left, cy: rect.top + rect.height / 2 - origin.top
      };
    };
    const enterprise = bounds(source), hub = bounds(platform), result = bounds(output);
    const resources = tasks.map(bounds);
    function curve(x, y, endX, endY) {
      const middle = (x + endX) / 2;
      return `M ${x} ${y} C ${middle} ${y}, ${middle} ${endY}, ${endX} ${endY}`;
    }
    const paths = narrow.matches
      ? [`M ${enterprise.cx-9} ${enterprise.bottom} L ${hub.cx-9} ${hub.y}`,
         `M ${hub.cx+9} ${hub.y} L ${enterprise.cx+9} ${enterprise.bottom}`]
      : [curve(enterprise.right, enterprise.cy-10, hub.x, hub.cy-10),
         curve(hub.x, hub.cy+10, enterprise.right, enterprise.cy+10)];
    for (const card of resources) {
      if (narrow.matches) {
        const rail = card.x - 13;
        paths.push(`M ${hub.x} ${hub.cy} H ${rail+6} Q ${rail} ${hub.cy} ${rail} ${hub.cy+6} V ${card.cy-6} Q ${rail} ${card.cy} ${rail+6} ${card.cy} H ${card.x}`);
      } else {
        paths.push(curve(hub.right, hub.cy, card.x, card.cy));
      }
    }
    for (const card of resources) {
      const rail = card.right + (narrow.matches ? 13 : 19);
      const joinY = result.y - 12;
      paths.push(`M ${card.right} ${card.cy} H ${rail-6} Q ${rail} ${card.cy} ${rail} ${card.cy+6} V ${joinY-6} Q ${rail} ${joinY} ${rail-6} ${joinY} H ${result.cx+6} Q ${result.cx} ${joinY} ${result.cx} ${joinY+6} V ${result.y}`);
    }
    wires.forEach(({rail, ribbon}, i) => {
      if (rail.getAttribute('d') === paths[i]) return;
      rail.setAttribute('d', paths[i]);
      // Align the phase at the destination, so overlapping merge segments agree.
      const length = Math.max(period, rail.getTotalLength());
      rail.setAttribute('pathLength', length);
      ribbon.style.setProperty('--route-phase', -(length % period) + 'px');
    });
  }
  function queueGeometry() {
    if (!geometryFrame) geometryFrame = requestAnimationFrame(drawConnections);
  }

  function renderScene(index) {
    if (sceneIndex === index) return;
    sceneIndex = index;
    const {enterprise, platform: platformCopy, record} = workflowScenes[index];
    const set = (node, fields, text) => {
      fields.forEach((field, i) => { node.querySelector(field).textContent = text[i]; });
    };
    set(source, ['h3','p','.recon-document-label'], enterprise);
    set(platform, ['h3','p','.recon-document-label'], platformCopy);
    set(output, ['h3','p'], record);
    queueGeometry();
  }

  function paint() {
    const time = reduce.matches ? durations[stage] : elapsed;
    const introStep = time < 1700 ? 0 : time < 4800 ? 1 : 2;
    renderScene(stage === 0 ? introStep : stage + 2);

    const progress = time / durations[stage];
    let routes;
    switch (stage) {
      case 0: routes = introStep < 2 ? toPlatform : toEnterprise; break;
      case 1: routes = outgoing; break;
      case 2: routes = incoming; break;
      case 3: routes = progress < .45 ? incoming : toEnterprise; break;
      default: routes = progress < .4 ? toPlatform : incoming;
    }
    if (routes !== activeRoutes) {
      wires.forEach(({ribbon}, i) => ribbon.classList.toggle('is-active', routes.includes(i)));
      activeRoutes = routes;
    }
    tabs[stage].style.setProperty('--recon-progress', String(progress));
  }

  function select(index) {
    stage = (index + tabs.length) % tabs.length;
    elapsed = 0;
    last = 0;
    root.dataset.reconStage = stage;
    tabs.forEach((tab, i) => {
      tab.tabIndex = stage === i ? 0 : -1;
      tab.setAttribute('aria-selected', String(stage === i));
      tab.style.setProperty('--recon-progress', '0');
    });
    panel.setAttribute('aria-labelledby', tabs[stage].id);
    paint();
  }
  function tick(now) {
    elapsed += last ? now - last : 0;
    last = now;
    if (elapsed >= durations[stage]) select(stage + 1);
    else paint();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    paint();
    const running = visible && !document.hidden && !reduce.matches && !getPaused();
    root.dataset.flowRunning = String(running);
    if (running) frame = requestAnimationFrame(tick);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const steps = {ArrowRight: i+1, ArrowDown: i+1, ArrowLeft: i-1, ArrowUp: i-1, Home: 0, End: tabs.length-1};
      if (!(event.key in steps)) return;
      event.preventDefault();
      select(steps[event.key]);
      tabs[stage].focus({preventScroll:true});
    });
  });
  root.querySelector('[data-recon-start]').addEventListener('click', onStart);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(panel);
  const resize = new ResizeObserver(queueGeometry);
  for (const node of [flow, source, platform, ...tasks, output]) resize.observe(node);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  new MutationObserver(sync).observe(document.documentElement, {attributes:true, attributeFilter:['class']});
  select(0);
  sync();
  queueGeometry();
}
