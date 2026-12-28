/* Reuse the four portal links and inline icons, without captured element coordinates. */
window.PWKitBenefits = function (sample, id) {
  if (id !== 'dev-features') return sample;
  const html = sample.html.replace(/ data-part="\d+"/g, '');
  const css = `
.ep-gallery {
  --pw-brand:#2450ff;
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  font-family:"PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
}
.ep-shot {
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:8px;
  min-height:108px;
  padding:7px 8px;
  text-align:center;
  transition:background-color .2s;
}
.ep-feature { display:flex; align-items:center; gap:12px }
.ep-shot h3 { font-size:16px; line-height:28px; font-weight:700; color:#16181b; white-space:nowrap; transition:color .3s }
.ep-shot p { font-size:13px; line-height:20px; color:#41454d; text-wrap:pretty }
.ep-symbol {
  position:relative;
  isolation:isolate;
  display:grid;
  place-items:center;
  width:48px;
  height:46px;
  flex:none;
}
.ep-symbol svg { display:block; width:32px; height:32px; transform-origin:center }
.ep-shot:last-child .ep-symbol::before, .ep-shot:last-child .ep-symbol::after {
  content:"";
  position:absolute;
  top:50%;
  left:50%;
  z-index:-1;
  width:32px;
  height:32px;
  border-radius:7px;
  box-shadow:0 3px 7px #373b931a;
}
.ep-shot:last-child .ep-symbol::before { transform:translate(-36%,-46%) rotate(12deg); background:linear-gradient(140deg,#72bfff,#b9c5ff) }
.ep-shot:last-child .ep-symbol::after { transform:translate(-56%,-52%) rotate(-12deg); background:linear-gradient(140deg,#fff 10%,#f4f7ff 100%); border:1px solid white }
.ep-shot:last-child svg { width:21px; height:21px; position:relative; left:-2px; top:-1px; rotate:-12deg; filter:drop-shadow(0 2px 3px #4c69e426) }
.ep-shot:last-child svg path:first-child { stroke:#4f60f7; fill:#7789ff }
.ep-shot:last-child svg path:last-child { stroke:#4f60f7 }
.ep-shot:is(:hover,:focus-visible,[aria-current]) { background:rgb(255 255 255 / 82%) }
.ep-shot:focus-visible { outline-offset:-3px }
.ep-shot:is(:hover,:focus-visible,[aria-current]) h3 { color:var(--pw-brand) }
@keyframes ep-symbol-pop {
  0%,72%,100% { transform:none }
  24% { transform:translateY(-3px) rotate(-5deg) scale(1.1) }
  46% { transform:rotate(4deg) }
}
@keyframes ep-orbit { 50% { transform:scaleX(-1) } }
@keyframes ep-bars { 40% { transform:scaleY(.35) } }
@media (prefers-reduced-motion:no-preference) {
  .ep-shot:is(:hover,:focus-visible) svg { animation:ep-symbol-pop 1.5s ease-in-out infinite }
  .ep-shot:first-child:is(:hover,:focus-visible) svg path[stroke] { transform-origin:center; animation:ep-orbit 1.5s ease-in-out infinite }
  .ep-shot:nth-child(3):is(:hover,:focus-visible) svg path:not([stroke]) { transform-origin:center 90%; animation:ep-bars 1.5s ease-in-out infinite }
}
@media (max-width:1100px) {
  .ep-shot h3 { font-size:15px }
  .ep-shot p { font-size:12px; line-height:19px }
}
@media (max-width:940px) {
  .ep-gallery { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .ep-shot { align-items:flex-start; text-align:left; padding:12px 24px; gap:9px }
  .ep-shot p { font-size:13px; line-height:21px }
}
@media (max-width:730px) {
  .ep-shot { padding:17px 15px; justify-content:flex-start }
  .ep-shot h3 { line-height:23px }
}
@media (max-width:520px) {
  .ep-shot { padding:16px 12px }
  .ep-feature { flex-direction:column; align-items:flex-start; gap:8px }
  .ep-shot h3 { font-size:clamp(13px,3.8vw,16px) }
}
@media (max-width:365px) {
  .ep-shot { padding-inline:12px 8px }
  .ep-shot p { font-size:12px; line-height:19px }
}
@media (max-width:309px) {
  .ep-gallery { grid-template-columns:1fr }
  .ep-feature { flex-direction:row }
}
`;
  function preview() {
    const gallery = document.querySelector('.ep-gallery');
    gallery.addEventListener('click', event => {
      const link = event.target.closest('.ep-shot');
      if (!link) return;
      if(window===parent)event.preventDefault();
      gallery.querySelector('[aria-current]')?.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'location');
    });
  }
  const hint = '悬停或按 Tab 聚焦，查看标题变色和图标动效。点击进入对应的伙伴、权益或社区页面。';
  return { ...sample, flow:true, html, css, js:'('+preview.toString()+')();', hint };
};
