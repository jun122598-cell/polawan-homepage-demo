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
    enterprise: ['确认并发布需求', '企业核对需求文档，确认后发布到需求大厅。', '需求大厅 · 已发布'],
    platform: ['把需求文档交回企业', '企业决定发布内容。PolaWan 按企业确认的版本安排后续匹配。', '已确认的需求文档'],
    record: ['保留发布版本', '后续任务、方案与验收标准均对应这份已发布的需求。']
  },
  {
    enterprise: ['已发布项目需求', '企业可比较推荐的资源，与交付团队一起确认项目方案。', '需求大厅 · 已发布'],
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

  function makeSvg(parent, tag, className) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (className) element.setAttribute('class', className);
    parent.append(element);
    return element;
  }

  const defs = makeSvg(svg, 'defs');
  const palette = makeSvg(defs, 'linearGradient');
  palette.id = 'recon-pearl-stops';
  for (const [offset, color, opacity] of [
    [0, '#a095bc', 0], [.22, '#b5a1cd', .52], [.55, '#ac79b7', .96],
    [.77, '#ce9398', 1], [.90, '#eab67f', 1], [1, '#fff6df', 1]
  ]) {
    const stop = makeSvg(palette, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    stop.setAttribute('stop-opacity', opacity);
  }
  const tracks = makeSvg(svg, 'g');
  const lights = makeSvg(svg, 'g');
  const wires = Array.from({length: 2 + tasks.length * 2}, (_, i) => {
    const base = makeSvg(tracks, 'path', 'recon-wire-base');
    const gradient = makeSvg(defs, 'linearGradient');
    gradient.id = 'recon-light-' + i;
    gradient.setAttribute('href', '#' + palette.id);
    gradient.setAttribute('gradientUnits', 'userSpaceOnUse');
    const beam = makeSvg(lights, 'g', 'recon-beam');
    beam.dataset.reconWire = i;
    beam.setAttribute('stroke', 'url(#' + gradient.id + ')');
    beam.style.opacity = '0';
    const halo = makeSvg(beam, 'path', 'recon-wire-halo');
    const path = makeSvg(beam, 'path', 'recon-wire');
    const dot = makeSvg(beam, 'circle', 'recon-signal');
    dot.setAttribute('r', '1.6');
    return {base, gradient, beam, halo, path, dot, length: 0, trail: 0};
  });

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
    wires.forEach((wire, i) => {
      wire.base.setAttribute('d', paths[i]);
      wire.halo.setAttribute('d', paths[i]);
      wire.path.setAttribute('d', paths[i]);
      wire.length = wire.path.getTotalLength();
      wire.trail = Math.min(112, wire.length * .60);
      wire.beam.setAttribute('stroke-dasharray', wire.trail + ' ' + (wire.length + 2 * wire.trail));
    });
    paint();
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
    source.classList.toggle('is-current', [0, 2, 5].includes(index));
    platform.classList.toggle('is-current', [1, 3, 4].includes(index));
    output.classList.toggle('is-current', index >= 4);
    queueGeometry();
  }

  // Move one short gradient along the curve; the neutral rail stays visible between passes.
  function sweep(wire, active, age, duration, still) {
    wire.base.classList.toggle('is-routed', active);
    const period = duration + 360;
    const phase = (age % period) / duration;
    if (!active || still || age < 0 || phase >= 1 || !wire.length) {
      if (wire.beam.style.opacity !== '0') wire.beam.style.opacity = '0';
      return;
    }
    const head = phase * (wire.length + wire.trail);
    const tail = head - wire.trail;
    const front = wire.path.getPointAtLength(Math.min(wire.length, head));
    const back = wire.path.getPointAtLength(Math.max(0, tail));
    wire.gradient.setAttribute('x1', back.x);
    wire.gradient.setAttribute('y1', back.y);
    wire.gradient.setAttribute('x2', front.x);
    wire.gradient.setAttribute('y2', front.y);
    wire.beam.setAttribute('stroke-dashoffset', -tail);
    wire.beam.style.opacity = Math.min(1, head / 6, (wire.length - tail) / wire.trail);
    wire.dot.setAttribute('cx', front.x);
    wire.dot.setAttribute('cy', front.y);
    wire.dot.style.opacity = head < wire.length ? '1' : '0';
  }

  function paint() {
    const still = reduce.matches || getPaused();
    const time = still ? durations[stage] : elapsed;
    const index = stage ? stage + 2 : time < 1700 ? 0 : time < 4800 ? 1 : 2;
    renderScene(index);
    tabs[stage].style.setProperty('--recon-progress', String(time / durations[stage]));
    sweep(wires[0], stage === 0 && (still || time < 3950), time - 400, 1650, still);
    sweep(wires[1], stage === 0 && time >= 3950, time - 3950, 1600, still);
    tasks.forEach((task, i) => {
      const age = time - i * 520;
      sweep(wires[2 + i], stage === 1, age, 1720, still);
      sweep(wires[2 + tasks.length + i], stage >= 2, age, 2580, still);
      task.classList.toggle('is-current', (stage === 1 || stage === 2) && age >= 0);
    });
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
    if (visible && !document.hidden && !reduce.matches && !getPaused()) frame = requestAnimationFrame(tick);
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
  queueGeometry();
}
