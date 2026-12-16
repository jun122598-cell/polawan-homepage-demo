'use strict';
// The independent product preview inherits the same destinations and review totals.
(() => {
 const marks=["<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"1375 240 96 96\"><defs><linearGradient id=\"cBrand\"><stop stop-color=\"#0042eb\"/><stop offset=\"1\" stop-color=\"#a85efc\"/></linearGradient></defs><path d=\"M 1401.335938 288.289062 C 1401.335938 270.320312 1408.996094 255.121094 1423.863281 250.09375 C 1420.46875 248.945312 1416.867188 248.324219 1413.128906 248.324219 C 1393.023438 248.324219 1376.722656 266.21875 1376.722656 288.289062 C 1376.722656 310.363281 1393.023438 328.253906 1413.128906 328.253906 C 1416.867188 328.253906 1420.46875 327.636719 1423.863281 326.488281 C 1408.996094 321.457031 1401.335938 306.261719 1401.335938 288.289062 \" fill=\"#002059\"/><path d=\"M 1423.863281 250.09375 C 1434.667969 253.75 1440.160156 264.363281 1444.085938 275.925781 L 1468.722656 275.925781 C 1463.566406 260.726562 1450.238281 248.324219 1434.597656 248.324219 C 1430.859375 248.324219 1427.257812 248.945312 1423.863281 250.09375  M 1444.296875 300.046875 C 1440.476562 311.902344 1434.859375 322.765625 1423.863281 326.488281 C 1427.257812 327.636719 1430.859375 328.253906 1434.597656 328.253906 C 1450.445312 328.253906 1463.917969 315.5625 1468.921875 300.046875 Z M 1444.296875 300.046875 \" fill=\"url(#cBrand)\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"34\" height=\"34\" viewBox=\"-1 -21 122 122\"><path fill=\"#002059\" d=\"M48.34 0 L28.97 0 L0 79.88 L14.64 79.88 L38.66 13.66 L49.93 44.73 L57.24 24.55 L48.34 0 M91.26 0 L71.89 0 L42.92 79.88 L57.55 79.88 L81.57 13.66 L105.6 79.88 L120.23 79.88 L91.26 0\"/><path fill=\"#a461ff\" d=\"M68.16 79.87 L94.99 79.87 L81.57 44.34 Z\"/></svg>"];
 const previewRoot = new URL('.',document.currentScript.src);
 const shared = '../assets/';
 const models=['DeepSeek','Qwen','GLM','Kimi'];
 const lines=[
  '<i>from</i> openai <i>import</i> <em>OpenAI</em>',
  '',
  'client = <em>OpenAI</em>()',
  'reply = client.chat.completions.<b>create</b>(',
  '    model=<s>"qwen3.7-plus"</s>,',
  '    messages=[{<s>"role"</s>: <s>"user"</s>, <s>"content"</s>: <s>"你好"</s>}]',
  ')',
  '<b>print</b>(reply.choices[<strong>0</strong>].message.content)'
 ];
 const creative=`<span class="np-view np-creative">
  <span class="np-sheet">
   <span class="np-bar"><span class="np-mini">${marks[0]}</span><b>海报视觉</b><span class="np-menu"></span></span>
   <span class="np-art"><img src="${new URL('winter.webp',previewRoot)}" alt=""><span class="np-art-copy"><small>SNOW SERIES</small><b>逐雪而行</b></span></span>
  </span>
  <span class="np-prompt"><span>为这款雪镜设计一张冬季新品海报</span><span class="np-prompt-bottom">${icon('image',16)}<span>16:9</span><span>写实</span><i>${icon('arrow-up',16)}</i></span></span>
 </span>`;
 const gateway=`<span class="np-view np-console">
  <span class="np-bar"><span class="np-leds"><i></i><i></i><i></i></span><b>模型调用</b><span class="np-python">Python ${icon('chevron-down',12)}</span></span>
  <span class="np-models">${models.map(name=>'<span><img src="'+shared+'model-'+name.toLowerCase()+'.svg" alt="">'+name+'</span>').join('')}</span>
  <span class="np-code">${lines.map((l,i)=>'<span><u>'+(i+1)+'</u>'+l+'</span>').join('')}</span>
 </span>`;
 const pair=document.querySelector('#pair');
 pair.classList.add('native-pair');
 pair.querySelectorAll('a').forEach((a,i)=>{
  const p=products[i];
  a.className='native-card '+(i?'np-maas':'np-call');
  a.setAttribute('aria-label',p.name+'，'+p.title+'，评分 '+p.score+'，'+p.reviews+' 条评价');
  a.innerHTML=`<span class="np-cover" aria-hidden="true">
   <span class="np-field"></span>
   <span class="np-mark">${marks[i]}</span>
   <span class="np-title">${p.name}</span><span class="np-desc">${p.title}</span>
   ${i?gateway:creative}
  </span>
  <span class="np-meta"><span class="np-name">${p.name}${icon('arrow-up-right',17)}</span><span class="rating">${icon('star',15)}<strong>${p.score}</strong><span>${p.reviews} 条评价</span></span></span>`;
 });
})();
