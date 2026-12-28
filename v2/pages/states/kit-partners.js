/* Standalone ecosystem controls: real HTML, flexible layouts and local interactions. */
window.PWKitPartners = function(sample, id) {
  const role = id === 'dev-plugin-partner' || id === 'dev-referral';
  const road = id === 'dev-road';
  const tabs = id === 'dev-partner-switch';
  const group = id === 'dev-commission';
  if (!role && !road && !tabs && !group && id !== 'dev-revenue') return sample;

  const clean = html => html.replace(/ data-part="\d+"/g, '');
  const base = `
body {grid-template-columns:minmax(0,1fr)}
.stage {
  --face:"PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
  --pw-brand:#2450ff;--ep-blue:var(--pw-brand);
  font:400 16px/1.5 var(--face);color:#191c21;min-width:0;
}
.ep {min-width:0}
.stage {max-width:calc(100% - clamp(20px,2.5vw,36px))}
@media (prefers-reduced-motion:reduce) {
  .ep *,.ep *::before,.ep *::after {transition:none!important;animation:none!important}
}
`;
  const wrapJS = fn => '(' + fn.toString() + ')();';
  if (role || road) {
    const layout = road ? `
.ep-process .ep-road {
  position:relative;
  isolation:isolate;
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  margin-top:0;
  border-radius:16px;
  background:#fff;
  box-shadow:0 12px 44px #457bc229,0 1px 4px #5273a308;
}
.ep-process .ep-road>article {
  position:relative;
  display:grid;
  grid-template-rows:auto auto auto 1fr auto auto;
  align-items:start;
  padding:24px clamp(22px,2.08vw,40px) 24px clamp(22px,1.67vw,32px);
  min-width:0;
  container-type:inline-size;
}
@supports (grid-template-rows:subgrid) {
  .ep-process .ep-road>article {grid-row:span 6;grid-template-rows:subgrid}
}
.ep-process .ep-road>article:not(:last-child)::after {
  content:"";
  position:absolute;
  z-index:1;
  pointer-events:none;
  top:0;
  bottom:0;
  right:-9px;
  width:26px;
  background:white;
  border-radius:0 85% 85% 0/0 50% 50% 0;
  box-shadow:8px 0 18px #24345124;
  clip-path:inset(0 -26px 0 0);
}
.ep-process .ep-index {color:#72757c;font-size:14px;line-height:28px;font-variant-numeric:tabular-nums}
.ep-process .ep-road h3 {margin:16px 0 0;font-size:18px;font-weight:600;letter-spacing:0;line-height:28px;color:#181818}
.ep-process .ep-road p {margin:12px 0 0;min-height:48px;text-align:left;font-size:14px;line-height:24px;color:#656970;max-width:32em;text-wrap:pretty}
.ep-process .ep-road .ep-actions {gap:10px;flex-wrap:wrap;margin:0;justify-content:flex-start}
.ep-process .ep-road .ep-primary {min-width:0;width:clamp(142px,10.42vw,200px);padding-inline:clamp(14px,1.25vw,24px);white-space:nowrap}
.ep-process .ep-road [data-ep-invite] {height:44px;min-width:0;padding-inline:clamp(12px,1.2vw,22px);white-space:nowrap}
.ep-process .ep-road .ep-code {min-width:0;overflow-wrap:anywhere}

/* A translucent blue edge and soft light on the supporting surface. */
.ep-process .ep-art {
  --pane:linear-gradient(120deg,#fff 1%,#fff9 22%,#ffffff1a 52%,#ffffff70 100%),linear-gradient(160deg,#d7e7ff9c,#fbfcffcc 49%,#e7eaffab 74%,#b0deff96);
  --glint:inset 0 1px 1px #fff,inset 1px 0 2px #fff, inset 0 -2px 3px #869ffa4d,0 1px 2px #96b2ef88,0 .7em 1.3em -.45em #668bdb54;
  --blue:linear-gradient(138deg,#d7f6ff 0%,#6cbdff 23%,#4b8eff 55%,#6370ee 87%,#9ca6ff);
  display:grid;
  place-items:center;
  justify-self:center;
  align-self:center;
  isolation:isolate;
  position:relative;
  margin:16px auto;
  font-size:clamp(12px,3.3cqi,16px);
  width:min(100%,21em);
  height:12em;
  background:radial-gradient(ellipse 44% 8% at 50% 87%,#5389ee27,transparent),radial-gradient(ellipse closest-side,#f0f7ff 20%,#f8faff8c 79%,transparent);
  pointer-events:none;
  user-select:none;
}
.ep-process .ep-art::before,.ep-process .ep-art::after {
  content:"";position:absolute;z-index:-1;pointer-events:none;
}
.ep-process .ep-art::before {
  top:9%;width:15.5em;aspect-ratio:1;border-radius:50%;
  border:1px solid #d9eaff;
  background:repeating-radial-gradient(circle,#edf4ff7a 0,#fff 1.05em,#c3d9ff4d 1.1em,transparent 1.18em,transparent 1.72em);
  mask-image:linear-gradient(#000,#0009 35%,transparent 69%);
}
.ep-process .ep-art::after {
  left:12%;top:51%;width:.46em;height:.46em;border-radius:50%;
  background:#fff;box-shadow:0 0 0 1px #adcfff,0 0 10px #7eafff8c,1.5em -2.75em 0 -.08em #98c0ff,14.6em 1.1em 0 -.08em #a8a8ff,13.2em -3.4em 0 #c7e4ff;
}
.ep-process .ep-art b,.ep-process .ep-check {
  display:grid;place-items:center;position:absolute;
  border-radius:50%;
  border:1px solid #fff;
  font-family:Arial,"PingFang SC",sans-serif;font-weight:600;
  line-height:1;color:white;
  text-shadow:0 1px 2px #234cce30;
  background:radial-gradient(ellipse at 12% 18%,#fff8,transparent 50%),var(--blue);
  box-shadow:inset 0 2px 4px #fffe,inset -2px -3px 5px #2855cd73,0 0 0 3px #ffffffcb,0 4px 4px #6795d74d,0 11px 22px #658ced38;
}
/* Identity pass */
.ep-process .ep-art-brand {
  position:absolute;top:6.5%;left:50%;transform:translateX(-50%);z-index:2;
  box-sizing:content-box;width:4.9em;height:auto;padding:.52em .85em;
  border-radius:2em;background:#ffffffe8;box-shadow:0 3px 12px #4b87e72b;
}
.ep-process .ep-id {
  position:relative;width:10.25em;height:5.85em;margin-top:1.5em;
  border:1px solid #fff;border-radius:.94em;
  background:var(--pane);box-shadow:var(--glint);
  transform:perspective(28em) rotateY(10deg) rotateZ(-3deg);
}
.ep-process .ep-id::before {
  content:"";position:absolute;left:9%;right:9%;top:12%;
  height:.45em;border-radius:1em;background:#8faefe22;
}
.ep-process .ep-id span {
  position:absolute;left:.9em;top:1.65em;
  width:3em;height:3em;border-radius:50%;overflow:hidden;
  background:linear-gradient(140deg,#d3ecff,#f5faff);box-shadow:inset 0 1px 5px #a1c4f9aa,0 2px 3px #fff;
}
.ep-process .ep-id span::before,.ep-process .ep-id span::after {content:"";position:absolute;left:50%;transform:translateX(-50%);background:var(--blue);border-radius:50%}
.ep-process .ep-id span::before {width:1.16em;height:1.16em;top:.43em}
.ep-process .ep-id span::after {width:2.35em;height:2.1em;top:1.8em}
.ep-process .ep-id i {
  position:absolute;left:47%;top:40%;width:36%;height:.4em;border-radius:.4em;
  background:linear-gradient(90deg,#90b7ff,#b1c6ff);
}
.ep-process .ep-id i+i {top:60%;width:26%;opacity:.55}
.ep-process .ep-id b {font-size:1.5em;width:2em;height:2em;bottom:-.31em;right:-.54em}
/* Capability package */
.ep-process .ep-file-icon {
  position:relative;isolation:isolate;width:9.6em;height:6.25em;top:.65em;
  transform:perspective(28em) rotateY(-10deg) rotateZ(3deg);
  background:linear-gradient(132deg,#98ceff 0%,#4776fd 58%,#7d7fff);
  border:1px solid #c6dbff;border-radius:.8em;
  box-shadow:inset 0 2px 5px #c5f1ff,0 .85em 1.8em -.5em #6894eb66;
}
.ep-process .ep-file-icon::before {
  content:"";position:absolute;inset:-.64em auto auto 0;
  width:44%;height:1.2em;z-index:-1;background:linear-gradient(#99d2ff,#82b9ff);
  transform:skewX(22deg);border-radius:.5em .4em 0 0;
}
.ep-process .ep-file-icon span {
  display:grid;place-items:start center;position:absolute;
  left:13%;top:-22%;height:105%;width:75%;
  padding-top:.42em;border-radius:.4em;
  font:600 1.9em/1.1 "Menlo",monospace;letter-spacing:-.1em;
  color:#537df4;
  background:linear-gradient(140deg,#fff 40%,#dce9ff);
  box-shadow:0 0 0 1px #e2edff,0 -.2em .6em #8ca8eb22;
}
.ep-process .ep-file-icon::after {
  content:"";position:absolute;inset:33% -2% -4% 1%;border-radius:.65em;
  background:linear-gradient(129deg,#fff7,transparent 60%),linear-gradient(177deg,#b1ebffb0,#6799ffde 60%,#787af8f5);
  transform:skewX(-7deg);transform-origin:center bottom;
  border:1px solid #ecf9ff;box-shadow:var(--glint);backdrop-filter:blur(4px);
}
.ep-process .ep-check {font-size:1.45em;width:2em;height:2em;left:66%;top:49%;transform:rotate(5deg)}
/* Earnings report */
.ep-process .ep-report {
  position:relative;display:flex;align-items:flex-end;justify-content:center;
  gap:.5em;width:10.35em;height:7.3em;padding:0 .95em 1.15em;
  transform:perspective(28em) rotateY(12deg) rotateZ(-4deg);
  background:var(--pane);border:1px solid white;border-radius:.95em;box-shadow:var(--glint);
}
.ep-process .ep-report::before {
  content:"";position:absolute;inset:.78em auto auto .97em;
  width:2em;height:.34em;border-radius:.5em;background:#a8c0f9;
}
.ep-process .ep-report::after {
  content:"";position:absolute;inset:1.6em 1em 1em;z-index:-1;
  background:repeating-linear-gradient(0deg,#c4d7fc99 0 1px,transparent 1px 25%);
}
.ep-process .ep-report i {
  width:1.12em;height:24%;display:block;border-radius:.26em .26em .09em .09em;
  background:linear-gradient(95deg,#ffffff61 0%,transparent 34%),linear-gradient(#53caff,#577ffc 77%,#707bf4);
  box-shadow:inset 1px 1px 1px #fff9,2px 0 0 #85a6f7;
  transform-origin:center bottom;
}
.ep-process .ep-report i:nth-child(2){height:44%}
.ep-process .ep-report i:nth-child(3){height:36%}
.ep-process .ep-report i:nth-child(4){height:58%}
.ep-process .ep-report i:nth-child(5){height:75%}
.ep-process .ep-art .ep-yuan {font-size:1.75em;width:2.05em;height:2.05em;top:52%;left:62%;transform:rotate(8deg);background:linear-gradient(134deg,#ceebff,#777ffa 59%,#644bf0)}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
  .ep-process .ep-art,.ep-process .ep-art b,.ep-process .ep-check,.ep-process .ep-file-icon span,.ep-process .ep-report i {
    transition:translate .48s cubic-bezier(.2,.7,.15,1),scale .48s cubic-bezier(.2,.7,.15,1);
  }
  .ep-process .ep-road article:is(:hover,:focus-within) .ep-art {translate:0 -3px}
  .ep-process .ep-road article:is(:hover,:focus-within) :is(.ep-art b,.ep-check) {translate:1px -3px;scale:1.06}
  .ep-process .ep-road article:is(:hover,:focus-within) .ep-file-icon span {translate:0 -6px}
  .ep-process .ep-road article:is(:hover,:focus-within) .ep-report i {scale:1 1.1}
}
@media(min-width:951px) and (max-width:1199px){
  .ep-process .ep-road>article {padding-inline:20px}
  .ep-process .ep-road .ep-primary,.ep-process .ep-road [data-ep-invite] {font-size:14px;padding-inline:10px;width:auto}
  .ep-process .ep-road .ep-primary {width:118px}
}
@media(max-width:950px){
  .ep-process .ep-road {grid-template-columns:minmax(0,1fr);gap:18px;background:none;box-shadow:none}
  .ep-process .ep-road>article {grid-row:auto;grid-template-rows:auto;display:flex;flex-direction:column;padding:22px 24px 26px;border-radius:16px;background:white;box-shadow:0 6px 30px #366eb214}
  .ep-process .ep-road>article:not(:last-child)::after {display:none}
  .ep-process .ep-road h3 {margin-top:8px}
  .ep-process .ep-road p {margin-top:8px;min-height:0;max-width:none}
  .ep-process .ep-art {font-size:clamp(12px,4cqi,16px)}
  .ep-process .ep-road .ep-primary {width:auto;min-width:142px}
}
@media(max-width:410px){
  .ep-process .ep-road>article {padding-inline:18px}
  .ep-process .ep-road .ep-primary,.ep-process .ep-road [data-ep-invite] {width:auto;min-width:0;padding-inline:12px;font-size:14px}
}
.ep-process .ep-road [data-ep-invite]:is(:hover,:focus-visible){text-decoration:underline;}
` : `
.ep-roles article {
  display:grid;grid-template-columns:minmax(0,1fr) 43%;grid-template-rows:auto 1fr auto;
  position:relative;isolation:isolate;min-height:clamp(266px,16vw,304px);overflow:hidden;border-radius:20px;
  padding:36px 0 36px 30px;
  background:linear-gradient(90deg,#f6f9ff,#f4f8ff 43%,#dfe8ff 80%,#d7eaff);
  box-shadow:0 0 0 1px #517bcd12 inset;transition:box-shadow .32s ease;
}
.ep-roles article[data-ep-row="dis"] {background:linear-gradient(90deg,#f6f9ff,#f4f8ff 43%,#dcecff 80%,#dbe6ff)}
.ep-role-head {display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.ep-role-head h3 {font-size:clamp(22px,1.36vw,26px);line-height:38px}
.ep-role-head small {font-size:13px;line-height:22px;color:var(--pw-brand);background:#e6eeff;border-radius:4px;padding:0 8px}
.ep-roles p {font-size:clamp(14px,.85vw,16px);line-height:1.75;margin:16px 0 28px;color:#505a6b;max-width:min(98%,386px);text-wrap:wrap}
.ep-role-links {gap:10px clamp(16px,1.25vw,24px)}
.ep-roles .ep-role-links .ep-primary{font-size:15px;height:42px;min-width:148px;padding-inline:18px;font-weight:500}

.ep-role-links span {font:17px/20px Arial;transition:transform .25s ease}
.ep-role-links a:is(:hover,:focus-visible) span {transform:translate(2px,-2px)}
.ep-role-art {grid-column:2;grid-row:1/4;align-self:center;position:relative;pointer-events:none;margin-inline:0 4%}
.ep-role-art img {width:100%;height:auto;aspect-ratio:342/192;mask-image:linear-gradient(90deg,transparent,#000 13% 87%,transparent),linear-gradient(transparent,#000 13% 87%,transparent);mask-composite:intersect;transition:transform .45s cubic-bezier(.2,.7,.25,1)}
.ep-roles article:is(:hover,:focus-within) {box-shadow:0 0 0 1px #517bcd26 inset,0 12px 32px -12px #2362ae24}
.ep-roles article:is(:hover,:focus-within) .ep-role-art img {transform:translateY(-4px) scale(1.035)}
.ep-roles .ep-code {grid-column:1;grid-row:4}
.ep-role-head h3{font-weight:700}
@media(max-width:588px){
 .ep-roles article{grid-template-columns:1fr;grid-template-rows:auto 1fr auto auto auto;padding:24px 22px 0;border-radius:16px}
 .ep-role-art{grid-area:5/1;justify-self:center;width:min(93%,310px);margin:14px 0 10px}
 .ep-roles p{font-size:14px;line-height:1.75;margin:12px 0 22px;max-width:none}
 .ep-role-head h3 {font-size:21px;line-height:30px}
 .ep-roles .ep-role-links .ep-primary{min-width:120px;padding-inline:10px;height:40px;font-size:14px}
 .ep-role-links {gap:10px 14px}
 .ep-role-links [data-ep-rule]{gap:3px;font-size:13px}
}
`;
    const css = base + `
.ep {--ep-grad:linear-gradient(24.25392deg,#7250ff 30.597%,#2865ff 73.881%,#0c95f8 105.22%)}
.ep-actions,.ep-role-links {display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.ep .ep-primary {position:relative;display:inline-flex;justify-content:center;align-items:center;gap:12px;padding:0 24px;height:44px;border-radius:999px;font-size:16px;font-weight:500;color:#fff;background:var(--ep-grad);box-shadow:0 10px 24px #305de128;transition:box-shadow .3s ease-in-out;overflow:hidden}
.ep-primary:after {content:"";position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at var(--mx,50%) var(--my,60%),#ffffff50,transparent 80%);pointer-events:none;transition:opacity .3s ease-in-out}
.ep-primary:is(:hover,:focus-visible):after {opacity:1}
.ep .ep-primary:hover {box-shadow:0 12px 30px #3566eb36}
.ep-role-links [data-ep-rule],.ep .ep-process [data-ep-invite],.ep-code button {padding:0;display:inline-flex;align-items:center;color:var(--ep-blue);gap:6px;font:500 14px/24px var(--face)}
.ep-code:not([hidden]) {display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:12px;font-size:14px}
.ep-code output {user-select:all;font:500 14px/22px ui-monospace,monospace}
.ep-code span {color:#55647a;font-size:13px}
.ep-code button:hover,.ep-process [data-ep-invite]:hover {text-decoration:underline}
` + layout;
    const tpl = document.createElement('template');
    tpl.innerHTML = clean(sample.html);
    const dom = tpl.content;
    const destinations = ['https://dev-developer.callwan.cn/my/plugins','https://dev-developer.callwan.cn/'];
    dom.querySelectorAll('a[href="#"]').forEach((link,i) => {
      link.setAttribute('href', destinations[i]);
      link.target = '_blank';
      link.rel = 'noopener';
    });
    const invite = dom.querySelector('[data-ep-invite]');
    if (invite) {
      invite.setAttribute('aria-controls', 'sample-invite');
      invite.setAttribute('aria-expanded', 'false');
      const code = document.createElement('div');
      code.id = 'sample-invite';
      code.className = 'ep-code';
      code.hidden = true;
      code.setAttribute('role', 'status');
      code.innerHTML = '<span>示例邀请码</span><output></output><button type="button" data-ep-copy>复制</button>';
      invite.closest('article').append(code);
    }
    function enableActions() {
      document.querySelectorAll('.ep-primary').forEach(btn => {
        btn.addEventListener('pointermove', event => {
          const rect = btn.getBoundingClientRect();
          btn.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
          btn.style.setProperty('--my', (event.clientY - rect.top) + 'px');
        });
      });
      const invite = document.querySelector('[data-ep-invite]');
      if (!invite) return;
      const box = document.getElementById(invite.getAttribute('aria-controls'));
      const code = box.querySelector('output');
      const copy = box.querySelector('[data-ep-copy]');
      invite.addEventListener('click', () => {
        if (!code.textContent) code.textContent = 'CW-DEMO-2026';
        box.hidden = false;
        invite.setAttribute('aria-expanded','true');
        copy.textContent = '复制';
      });
      copy.addEventListener('click', async () => {
        const select = () => {
          const selection = getSelection();
          const range = document.createRange();
          range.selectNodeContents(code);
          selection.removeAllRanges();
          selection.addRange(range);
        };
        let copied = false;
        try {
          if (navigator.clipboard && window === window.top) {
            await navigator.clipboard.writeText(code.textContent);
            copied = true;
          } else {
            select();
            copied = document.execCommand('copy');
          }
        } catch {}
        if (copied) getSelection().removeAllRanges();
        else select();
        copy.textContent = copied ? '已复制' : '已选中，请复制';
      });
    }
    const html = '<div class="ep"><div class="' + (road ? 'ep-process' : 'ep-roles') + '">' + tpl.innerHTML + '</div></div>';
    const hint = (road ? '悬停或聚焦各步骤，查看图形动效。' : '悬停卡片或聚焦按钮，查看插图和阴影变化。')
      + (invite ? '点击「生成专属邀请码」可复制示例码，示例码不能用于注册。' : '点击「查看分成规则」进入开发者权益。');
    return {...sample,flow:true,html,css,js:wrapJS(enableActions),hint};
  }

  const css = base + `
/* Icons from Lucide v0.468.0
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
.ep-plans {--gap:clamp(14px,1.04167vw,20px);display:grid;gap:var(--gap)}
.ep-plan {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
.ep-rule {
  --pad:clamp(18px,1.5625vw,30px);--top:clamp(72px,5vw,96px);--move:clamp(22px,1.67vw,32px);
  --radius:clamp(18px,1.2vw,23px);--rim:clamp(6px,.47vw,9px);
  --slide:340ms cubic-bezier(.22,.74,.22,1);
  position:relative;isolation:isolate;border-radius:var(--radius);min-width:0;overflow:hidden;
  display:grid;grid-template-columns:minmax(0,1fr);padding-top:var(--top);
  background:linear-gradient(116deg,var(--c0),var(--c1));box-shadow:0 1px 2px #2732570a;
}
.ep-rule .ep-art {
  position:absolute;inset:0 0 auto;width:100%;height:calc(var(--top) + var(--move) + 27px);max-width:none;
  object-fit:fill;pointer-events:none;
  transform-origin:50% 0;transform:scale(1.02);transition:transform var(--slide);
  -webkit-mask-image:linear-gradient(#000 0 84%,transparent 100%);mask-image:linear-gradient(#000 0 84%,transparent 100%);
}
.ep-rule::before {content:"";position:absolute;inset:30% 0 0;background:radial-gradient(ellipse at 0% 95%,var(--c0),transparent 43%),radial-gradient(ellipse at 55% 105%,#ffffffa8,transparent 43%),linear-gradient(135deg,var(--c1),var(--c0) 47%,var(--c1));opacity:0;transition:opacity var(--slide)}
.ep-paper {
  z-index:1;display:flex;flex-direction:column;min-height:clamp(256px,14.38vw,276px);
  padding:calc(49px + var(--move)) calc(var(--pad) + 4px) calc(18px + var(--rim));pointer-events:none;
}
.ep-paper::before {content:"";position:absolute;inset:var(--top) 0 0;background:#fff;border-radius:var(--radius);z-index:-1;transition:inset var(--slide)}
.ep-rule-logo {
  position:absolute;left:var(--pad);top:calc(var(--top) - 11px);width:52px;height:52px;border:4px solid white;border-radius:50%;
  color:var(--tint);display:grid;place-items:center;background:#f6f8fb;transition:transform var(--slide);
}
.ep-paper h4,.ep-paper p,.ep-rule-meta {transition:transform var(--slide);transform:translateY(calc(-1 * var(--move)))}
.ep-paper h4 {position:relative;font-size:clamp(19px,1.1vw,21px);font-weight:500;line-height:30px;color:#121419}
.ep-activate {padding:0;text-align:left;pointer-events:auto;outline:none}
.ep-paper p,.ep-paper dd {text-wrap:balance}
.ep-paper p {margin-top:6px;line-height:23px;color:#576174;font-size:14px}
.ep-paper .ep-rule-meta {margin-top:auto;padding-top:17px;display:flex;gap:16px;align-items:center;font-size:14px;line-height:21px;color:#758096}
.ep-rule-meta b {font-weight:500;color:#181c24}
.ep-paper dl {margin:0;display:grid;gap:6px;transform:translateY(-3px);transition:transform var(--slide)}
.ep-paper dl>div {display:flex;gap:12px;align-items:center}
.ep-paper dt {
  height:34px;width:44px;flex:none;display:flex;align-items:center;
  border-radius:9px;box-shadow:inset 0 0 0 1px #dde3ec;color:#222939;overflow:hidden;
  font-size:14px;line-height:20px;white-space:nowrap;transition:width var(--slide);
}
.ep-paper dt span {display:grid;min-width:44px;place-items:center;transition:min-width var(--slide)}
.ep-paper dt strong {font-weight:400;opacity:0;transition:opacity .15s}
.ep-paper dl>div:first-child dt {background:#111214;color:white;box-shadow:none}
.ep-paper dd {flex:1;max-width:calc(100% - 116px);margin:0;font-size:14px;line-height:21px;color:#485268}
.ep-rule {cursor:pointer}
.ep-rule:has(:focus-visible) {outline:3px solid var(--pw-brand);outline-offset:3px}
.ep-rule.on::before {opacity:1}
.ep-rule.on .ep-art {transform:scale(1.055)}
.ep-rule.on .ep-paper::before {inset:calc(var(--top) + var(--move)) var(--rim) var(--rim)}
.ep-rule.on .ep-rule-logo {transform:translateY(var(--move))}
.ep-rule.on :is(h4,p,.ep-rule-meta) {transform:none}
.ep-rule.on .ep-rule-meta {transform:translateY(-7px)}
.ep-rule.on dl {transform:none}
.ep-rule.on dt {width:104px}
.ep-rule.on dt span {min-width:36px}
.ep-rule.on dt strong {opacity:1;transition:opacity .2s ease-out .08s}
.ep-rule .ep-activate:focus-visible{outline:none}
@media(min-width:1601px){
  .ep-paper .ep-rule-meta {padding-top:9px;margin-bottom:8px}
  .ep-paper dd {display:flex;align-items:center;min-height:34px}
  .ep-rule .ep-art {height:calc((var(--top) + var(--move) + 27px) / 1.02)}
}
@media(max-width:1600px) {
  .ep-paper {padding-inline:calc(var(--pad) + 1px)}
  .ep-paper dl>div {gap:9px}
  .ep-paper dd {max-width:calc(100% - 101px)}
  .ep-paper dd,.ep-paper dt {font-size:13px}
  .ep-rule.on dt {width:92px}
  .ep-rule.on dt span {min-width:32px}
}
@media(max-width:1440px) {
  .ep-paper {min-height:268px}
  .ep-paper dd {min-height:42px;display:flex;align-items:center}
  .ep-paper dl {gap:3px}
  .ep-rule-logo {width:46px;height:46px}
  .ep-paper {padding-top:calc(43px + var(--move))}
  .ep-paper .ep-rule-meta {padding-top:17px}
}
@media(max-width:1150px) {
  .ep-plans {--gap:14px}
  .ep-rule {--pad:16px}
  .ep-paper p {min-height:46px}
}
@media(max-width:950px) {
  .ep-plan {grid-template-columns:minmax(0,1fr)}
  .ep-paper p {min-height:0}
}
@media(max-width:730px) {
  .ep-rule {--pad:20px;--top:clamp(68px,18vw,92px)}
}
@media(max-width:375px) {
  .ep-rule {--pad:16px}
  .ep-rule.on dt {width:86px}
  .ep-rule.on dt span {min-width:28px}
  .ep-paper dd {max-width:calc(100% - 95px)}
}

.ep-partner-tabs{
  --ep-grad:linear-gradient(214.53deg,#7f49ff,#2450ff);--pad:6px;display:grid;grid-template-columns:1fr 1fr;position:relative;isolation:isolate;
  max-width:446px;padding:var(--pad);margin:0 auto clamp(24px,2vw,38px);border-radius:26px;
  background:linear-gradient(#eee3,#eee3),linear-gradient(#ffffffe5,#ffffff4d);
  box-shadow:0 20px 40px #3080ff33,0 2px 12px #094ebd0f,inset 0 0 32px #ffffff80;
}
.ep-partner-tabs:before{
  content:"";position:absolute;inset:var(--pad) auto var(--pad) var(--pad);
  width:calc(50% - var(--pad));border-radius:20px;background:var(--ep-grad);
  transition:transform .26s cubic-bezier(.22,.72,.25,1);z-index:-1;
}
.ep-partner-tabs[data-active="dis"]:before{transform:translateX(100%)}
.ep-partner-tabs button{position:relative;height:40px;line-height:28px;padding:0 8px;border-radius:20px;font-size:clamp(15px,1.05vw,17px);font-weight:500;color:#202638;transition:color .19s}
.ep-partner-tabs button:hover{color:var(--pw-brand)}
.ep-partner-tabs button[aria-selected="true"]{color:#fff}
.ep-partner-tabs button:focus-visible{outline:2px solid var(--pw-brand);outline-offset:3px}
/* Share the row so that switching partner never moves the next section. */
.ep-billing .ep-plans{grid-template-columns:minmax(0,1fr);gap:0}
.ep-plan {grid-area:1/1;min-width:0}
.ep-plan[aria-hidden=true]{visibility:hidden;pointer-events:none;opacity:0;transform:translateY(7px)}
.ep-plan[aria-hidden=false]{visibility:visible;opacity:1;transform:none;transition:opacity .24s ease-out,transform .26s ease-out}
@media(max-width:730px){
  .ep-partner-tabs{--pad:4px;margin-bottom:24px;max-width:370px}
  .ep-partner-tabs button{height:38px;font-size:14px}
}
@media(prefers-reduced-motion:reduce){
  .ep-partner-tabs:before,.ep-partner-tabs button,.ep-plan[aria-hidden=false]{transition:none}
}
[data-palette="0"]{--c0:#f6d6ce;--c1:#e3d1ef;--tint:#FF748C}
[data-palette="1"]{--c0:#b1a5f1;--c1:#98d5d8;--tint:#24A8B6}
[data-palette="2"]{--c0:#c1a6ef;--c1:#c9bdf4;--tint:#946EF2}
[data-palette="3"]{--c0:#c1c9ef;--c1:#98d4dc;--tint:#4397D4}
[data-palette="4"]{--c0:#e5bee8;--c1:#facbc8;--tint:#FE7868}
[data-palette="5"]{--c0:#e0d8e4;--c1:#e5e5f2;--tint:#DC669A}
.ep-partner-tabs {width:100%;grid-template-columns:repeat(2,minmax(0,1fr))}
.ep-partner-tabs button {white-space:nowrap;min-width:0}
.ep-plans {overflow:clip;overflow-clip-margin:6px}
.ep-plan[aria-hidden=true] {transform:none}
.ep-paper dl>div,.ep-paper dd {min-width:0}
.ep-paper dt strong {flex:none}
.ep-paper dt {padding-right:3px}
@media (max-width:390px) {
  .ep-paper p,.ep-paper dd {text-wrap:pretty}
}
`;
  let html = clean(sample.html);
  if (tabs) {
    // Use the same card content as the standalone examples. Only cards 2 and 3
    // lack their own catalogue entries and are sourced from the portal markup.
    const developer = clean(PWParts['dev-revenue'][2]) + `
<article class="ep-rule" data-palette="1">
          <img loading="lazy" class="ep-art" src="./assets/settlement-2.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-shield-check" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-1">分成结算</button></h4>
            <p id="ep-summary-1">在工作台查看全部调用记录，核对月度账单</p>
            <div class="ep-rule-meta"><b>开发者伙伴</b><span>按月出账</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-calculator" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" /> </svg></span><strong>资金托管</strong></dt><dd>双方签订电子合同，由第三方托管资金</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg></span><strong>打款时间</strong></dt><dd>确认账单后，平台按月打款</dd></div>
            </dl>
          </div>
        </article>
<article class="ep-rule" data-palette="2">
          <img loading="lazy" class="ep-art" src="./assets/settlement-3.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-file-key-2" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v6" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <circle cx="4" cy="16" r="2" /> <path d="m10 10-4.5 4.5" /> <path d="m9 11 1 1" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-2">买断授权</button></h4>
            <p id="ep-summary-2">企业可按项目需求与开发者协商买断</p>
            <div class="ep-rule-meta"><b>开发者伙伴</b><span>按项目议价</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="M7 21h10" /> <path d="M12 3v18" /> <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /> </svg></span><strong>授权范围</strong></dt><dd>可约定私有化部署权或改编权</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg></span><strong>结算方式</strong></dt><dd>按合同约定的金额和验收条件付款</dd></div>
            </dl>
          </div>
        </article>
`;
    const referral = clean(PWParts['dev-commission'][2]).replace('aria-hidden="false"','aria-hidden="true" inert');
    html += '<div class="ep-plans"><section class="ep-plan" id="ep-dev" role="tabpanel" aria-labelledby="ep-tab-dev" aria-hidden="false">'
      + developer + '</section>' + referral + '</div>';
  } else if (group) {
    html = '<div class="ep-plans">' + html.replace('role="tabpanel" aria-labelledby="ep-tab-dis"','aria-label="分销伙伴权益"') + '</div>';
  }
  html = '<div class="ep ep-billing">' + html + '</div>';
  function enableRules() {
    const cards = [...document.querySelectorAll('.ep-rule')];
    let selected = null;
    function show(current) {
      cards.forEach(card => {
        card.classList.toggle('on',card === current);
        card.querySelector('.ep-activate').setAttribute('aria-pressed',String(card === selected));
      });
    }
    function reset() { selected = null; show(null); }
    cards.forEach(card => {
      const trigger = card.querySelector('.ep-activate');
      card.addEventListener('pointerenter',event => {
        if (event.pointerType === 'touch') return;
        if (selected !== card) selected = null;
        show(card);
      });
      card.addEventListener('pointerleave',event => {
        if (event.pointerType !== 'touch') reset();
      });
      trigger.addEventListener('focus',() => {
        if (trigger.matches(':focus-visible')) show(card);
      });
      trigger.addEventListener('blur',() => { if (!card.matches(':hover')) reset(); });
      card.addEventListener('click',() => {
        selected = selected === card ? null : card;
        show(selected);
      });
    });
    document.addEventListener('keydown',event => { if (event.key === 'Escape') reset(); });
    document.addEventListener('pointerdown',event => { if (!event.target.closest('.ep-rule')) reset(); });
    const bar = document.querySelector('.ep-partner-tabs');
    if (!bar) return;
    const tabs = [...bar.querySelectorAll('[role="tab"]')];
    function choose(next) {
      reset();
      bar.dataset.active = next.dataset.partner;
      tabs.forEach(tab => {
        const active = tab === next;
        tab.setAttribute('aria-selected',String(active));
        tab.tabIndex = active ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.setAttribute('aria-hidden',String(!active));
        panel.inert = !active;
      });
    }
    tabs.forEach((tab,i) => {
      tab.addEventListener('click',() => choose(tab));
      tab.addEventListener('keydown',event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const j = {ArrowLeft:(i+tabs.length-1)%tabs.length, ArrowRight:(i+1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
        if (j === undefined) return;
        event.preventDefault();
        choose(tabs[j]);
        tabs[j].focus({preventScroll:true});
      });
    });
  }
  const hint = (tabs ? '点击伙伴类型或按左右方向键、Home、End 切换权益。' : '')
    + '悬停卡片或聚焦标题展开标签，轻触或点击切换，按 Esc 收起。';
  const example = {...sample,flow:true,width:tabs?1280:sample.width,height:tabs?430:sample.height,html,css,js:wrapJS(enableRules),hint};
  if (tabs) {
    // Keep the same focus and selection logic in the directory, with a single line of benefits.
    const preview = document.createElement('template');
    preview.innerHTML = html;
    preview.content.querySelectorAll('.ep-plan').forEach(plan => {
      plan.textContent = [...plan.querySelectorAll('.ep-activate')].map(b=>b.textContent.trim()).join(' · ');
    });
    example.thumbnail = {...example,width:446,height:84,html:preview.innerHTML,css:css + `
.ep-partner-tabs {margin-bottom:14px}
.ep-plan {display:block;font-size:13px;text-align:center;color:#495a72;line-height:22px}
@media(max-width:310px){.ep-plan{font-size:12px}.ep-partner-tabs button{font-size:13px}}
`};
  }
  return example;
};
