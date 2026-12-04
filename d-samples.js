import {initDemandComposer} from './a-experience-v18.js';
import {initExperienceFlow} from './a-experience-flow-v20.js';
import {initExperienceTitle} from './a-experience-title-v20.js';

const root = document.querySelector('#diagnosis .experience-v18');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const options = {root, reduce};
const composer = initDemandComposer(options);

initExperienceTitle(options);

const nearby = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  nearby.disconnect();
  initExperienceFlow(options);
}, {rootMargin: '180px'});
nearby.observe(root);

window.addEventListener('pageshow', composer.sync);
