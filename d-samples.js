import {initDemandComposer} from './a-experience-v18.js';
import {initExperienceFlow} from './a-experience-flow-v20.js';
import {initExperienceTitle} from './a-experience-title-v20.js';

const root = document.querySelector('#diagnosis .experience-v18');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const pause = root.querySelector('[data-example-pause]');
const options = {root, reduce};
const composer = initDemandComposer(options);
const sceneMotion = {...options, getPaused: () => pause.getAttribute('aria-pressed') === 'true'};
const heading = initExperienceTitle(sceneMotion);
let flow;

const nearby = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  nearby.disconnect();
  flow = initExperienceFlow(sceneMotion);
}, {rootMargin: '180px'});
nearby.observe(root);

pause.addEventListener('click', () => {
  flow?.sync();
  heading.sync();
});
window.addEventListener('pageshow', composer.sync);
