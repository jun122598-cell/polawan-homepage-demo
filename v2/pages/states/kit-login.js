/* Use natural dialog sizing in the kit. The embedding frame measures the stage. */
window.PWKitLogin = function(sample, id) {
  const verify = ['ac-verify','ac-steps','ac-apply'].includes(id);
  if (!verify && !['ac-login','ac-switch','ac-record','ac-edit','ac-notice'].includes(id)) return sample;
  const html = sample.html.replace(/ data-part="\d+"/g, '');
  let css = `
body { grid-template-columns:minmax(0,1fr) }
.stage {
  --face:"PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
  --pw-brand:#2450ff; --pa:var(--pw-brand); --dim:#68738a; --edge:#e9edf5;
  --pw-error:#c93636; --pw-success:#108360;
  max-width:calc(100% - 28px); font:400 15px/1.6 var(--face);
}
dialog.pa-modal {
  position:relative; inset:auto; margin:0 auto; width:100%; max-height:none;
  padding:26px 28px; border:0; border-radius:18px; background:white; color:#191c22;
  box-shadow:0 12px 36px #10213f18; overflow:visible;
}
.pa-modal-head,.pa-end,.pa-login-id,.pa-editor-face,.pa-row { display:flex; gap:8px; align-items:center }
.pa-modal-head { justify-content:space-between }
.pa-modal-head h2 { font-size:21px; font-weight:600; line-height:1.4; letter-spacing:-.02em }
.pa-icon { flex:none; width:36px; height:36px; display:grid; place-items:center; color:#55617a; border-radius:50% }
.pa-icon:is(:hover,:focus-visible) { background:#345eb00d; color:#101d34 }
.pa-end { gap:12px; justify-content:flex-end; flex-wrap:wrap }
.pa-face { width:34px; height:34px; border-radius:50%; object-fit:cover; flex:none }
small { font-size:13px; color:var(--dim) }
.pa-main,.pa-soft {
  display:inline-flex; justify-content:center; align-items:center; border-radius:99px;
  min-height:40px; padding:10px 19px; font:500 14px/1.5 var(--face); color:white;
  background:linear-gradient(229deg,#7c49ff,#2452ff); transition:filter .2s,background-color .2s;
}
.pa-main:is(:hover,:focus-visible) { filter:brightness(1.07) }
.pa-soft { color:var(--pa); background:#eff4ff }
.pa-soft:is(:hover,:focus-visible) { background:#e6edff }
.pa-full { width:100%; height:45px }
button:disabled { opacity:.7; cursor:default }
label[for],input[type=checkbox] { cursor:pointer }
input[type=checkbox] { accent-color:var(--pa) }
input[aria-invalid=true] { outline:2px solid var(--pw-error); outline-offset:2px }
.pa-feedback:not(:empty) {
  position:absolute; left:50%; top:-12px; transform:translateX(-50%); z-index:2;
  width:max-content; max-width:100%; font-size:13px; text-align:center; pointer-events:none;
  padding:7px 14px; background:white; color:#152036; border:1px solid var(--edge);
  border-radius:12px; box-shadow:0 5px 16px #15295117;
}
.pa-feedback[role=alert] { color:var(--pw-error) }
.pa-reopen { display:flex; margin:auto }
@media(max-width:460px) {
  dialog.pa-modal { padding:20px 16px }
  .pa-modal-head h2 { font-size:19px }
  .pa-end { gap:10px }
}
`;
  if (id === 'ac-login') css += `
.pa-modal.pa-login{
 padding:42px 32px 26px;isolation:isolate;
 background:radial-gradient(ellipse 48% 44% at 0 -8%,#c9f1ff99,transparent),
  radial-gradient(ellipse 44% 46% at 98% -10%,#ddd7ffbd,transparent),linear-gradient(180deg,#f2f8ff,white 39%);
 box-shadow:0 18px 72px #091d4e29,0 2px 8px #091d4e09,inset 0 1px 0 #ffffffd9
}
.pa-login .pa-modal-head{justify-content:center;margin:22px 0 20px}
.pa-login .pa-modal-head h2{font:600 24px/34px var(--face);letter-spacing:-.4px}
.pa-login .pa-modal-head .pa-icon{position:absolute;top:9px;right:9px}
.pa-lockup{display:flex;align-items:center;justify-content:center;gap:19px;color:#677994;height:44px}
.pa-lockup img{display:block;width:131px;height:auto;max-width:43%}
.pa-lockup img:last-child{width:108px;max-width:35%}
.pa-lockup svg{flex:none}
.pa-login-id{background:#f6f8fd;border:1px solid #ebeff8;padding:14px 16px;border-radius:var(--pw-login-profile-radius,12px);margin-bottom:20px;gap:13px}
.pa-login-id img{width:46px;height:46px}
.pa-login-id>div{min-width:0}
.pa-login-id strong{display:block;font-size:16px;line-height:24px;font-weight:550;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.pa-login-id small{display:block;line-height:20px;margin-top:2px}
.pa-login-id svg{margin-left:auto;flex:none}
.pa-login .pa-main.pa-full{height:var(--pw-login-button-height,46px);font-size:16px}
.pa-login-alt{display:flex;justify-content:center;align-items:center;gap:12px;font-size:14px;line-height:22px;margin:15px 0 22px}
.pa-login .pa-alternate{color:var(--pa);font-weight:500;max-width:100%;overflow-wrap:anywhere;min-height:24px}
.pa-login .pa-alternate:hover,.pa-legal a:hover{text-decoration:underline}
.pa-login-alt>span{border-left:1px solid #dfe4ee;color:var(--dim);font-size:13px;padding-left:12px;line-height:14px}
.pa-legal{display:flex;gap:7px;justify-content:center;align-items:flex-start;font-size:13px;line-height:20px;color:#596580}
.pa-legal input[type=checkbox]{flex:none;width:15px;height:15px;margin:2px 0 0;accent-color:var(--pa);cursor:pointer}
.pa-login .pa-legal label{display:inline;cursor:pointer}
.pa-legal a{color:var(--pw-brand);text-decoration:none;white-space:nowrap}
@media(max-width:460px){
 dialog.pa-modal.pa-login{padding:38px 20px 22px}
 .pa-lockup{gap:13px}
 .pa-login .pa-modal-head{margin:15px 0 17px}
 .pa-login .pa-modal-head h2{font-size:22px}
 .pa-login .pa-legal{font-size:12px;gap:5px}
 .pa-login-id{padding:12px;gap:10px}
 .pa-login-alt{gap:9px;margin:13px 0 18px}
 .pa-login-alt>span{padding-left:9px;font-size:12px}
}
@media(max-width:365px) {
  .pa-login .pa-lockup { gap:8px }
  .pa-login .pa-legal { padding-inline:3px; text-wrap:balance }
  .pa-login .pa-login-alt { flex-wrap:wrap }
}
`;
  if (id === 'ac-switch' || id === 'ac-record') css += `
.pa-row { padding:22px 0; gap:16px; border-bottom:1px solid var(--edge) }
.pa-row:last-child { border:0; padding-bottom:0 }
.pa-row>div { flex:1; min-width:0 }
.pa-row p,.pa-record p { color:var(--dim); margin-top:5px }
.pa-row strong,.pa-record strong { font-size:16px; font-weight:500 }
.pa-choose:not([aria-current]):is(:hover,:focus-visible) { color:var(--pa) }
.pa-tag { padding:4px 10px; font-size:13px; border-radius:5px; color:var(--pa); background:#eff4ff; white-space:nowrap }
@media(max-width:460px) { .pa-row { gap:8px; padding-block:16px } .pa-row p,.pa-record p { font-size:13px } }
.pa-record{list-style:none;padding:0 0 0 6px;margin:22px 0 0}
.pa-record li{position:relative;padding:0 0 18px 18px;border-left:1px solid var(--edge)}
.pa-record li:before{content:'';position:absolute;border-radius:50%;top:7px;left:-5px;width:9px;height:9px;background:#a1afcd}
.pa-record li:first-child:before{background:var(--pa);box-shadow:0 0 0 4px #ecf2ff}
.pa-record li:last-child{border-color:transparent;padding-bottom:0}
.pa-record small{margin-left:12px}
.pa-record p{overflow-wrap:anywhere}
.pa-record+.pa-end{margin-top:22px}
`;
  if (id === 'ac-notice') css += `
.pn-article { margin:18px 0 22px; color:#44516b; line-height:1.75 }
`;
  if (verify || id === 'ac-edit') css += `
form { display:grid; grid-template-columns:minmax(0,1fr); gap:16px; margin-top:18px }
input:not([type=checkbox],[type=range]),textarea {
  min-width:0; width:100%; border:1px solid #dce1ed; padding:11px 14px; border-radius:8px;
  color:#152036; background:#fcfdff; font:400 15px/1.6 var(--face);
}
:is(textarea,input):not([type=checkbox]):focus { border-color:var(--pw-brand); outline:3px solid #305cff16 }
`;
  if (verify) css += `
.pa-intro { margin-top:8px; color:var(--dim); font-size:14px }
.pa-link:is(:hover,:focus-visible):not(:disabled) { text-decoration:underline }
.pa-consent input { align-self:start; margin-top:4px }
.pa-error:not(:empty) { display:block; margin-top:4px; color:var(--pw-error) }
.pa-dis-steps svg { color:var(--pw-success) }
.pa-verification .pa-link{color:var(--pa);font-size:14px;white-space:nowrap;align-items:center}
.pa-verification .pa-inline .pa-link{margin-left:auto;height:auto}
.pa-verification .pa-inline{display:flex;align-items:center;gap:14px;margin-top:6px}
.pa-verification .pa-inline input{min-width:0}
.pa-verification .pa-inline button{min-width:92px;justify-content:center}
.pa-verification .pa-inline button:disabled{color:var(--dim);cursor:default}
.pa-verification .pa-field label{display:flex;justify-content:space-between;align-items:center;font-weight:500}
.pa-verification .pa-field small{font-weight:400;font-size:13px;color:var(--dim)}
.pa-verification .pa-consent{display:flex;align-items:center;gap:8px;font-size:14px}
.pa-verification .pa-consent label,.pa-verification .pa-consent .pa-link{display:inline;cursor:pointer}
.pa-verification input[type=checkbox]{margin:0;flex:none;width:16px;height:16px;accent-color:var(--pa);cursor:pointer}
.pa-verification input[aria-invalid=true]{border-color:var(--pw-error)}
.pa-verification .pa-error{margin:4px 0 0}
#pa-terms{padding:12px 15px;margin:9px 0 0;border-radius:9px;background:#f6f8fc;color:var(--dim);font-size:13px}
.pa-dis-steps,.pa-dis-steps span,.pa-dis-steps b,.pa-dis-user,.pa-dis-user>span{display:flex;align-items:center}
.pa-dis-steps{margin:20px 0;gap:16px;font-size:14px;font-weight:500;color:var(--dim)}
.pa-dis-steps::before{content:"";flex:1;height:1px;background:#dce3f4;order:1}
.pa-dis-steps span{gap:8px}
.pa-dis-steps span:last-child{order:2}
.pa-dis-steps b{width:24px;height:24px;border-radius:50%;background:#f1f4fa;justify-content:center;font-size:13px}
.pa-dis-steps [aria-current]{color:var(--pa)}
.pa-dis-steps [aria-current] b{background:var(--pa);color:white}
.pa-dis-steps b:has(svg){background:#e9efff}
.pa-dis-user{gap:12px;padding:16px;border-radius:12px;background:linear-gradient(106deg,#eff6ff,#f2f3ff)}
.pa-dis-user .pa-face{width:44px;height:44px;flex:none}
.pa-dis-user div{min-width:0}
.pa-dis-user strong{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:600;font-size:16px}
.pa-dis-user small{color:var(--dim);font-size:13px}
.pa-dis-user>span{margin-left:auto;flex:none;font-size:13px;color:var(--pw-success);gap:4px}
#pa-dis-apply>p:not(.pa-error){color:#44516b;line-height:1.75}
.pa-dis-agreement,.pa-dis-agreement .pa-link{font-size:13px}
.pa-dis-agreement{color:var(--dim)}
.pa-dis-agreement .pa-link{display:inline}
#pa-dis-apply .pa-end{margin-top:4px}
@media(max-width:420px){
 .pa-dis-steps{gap:9px}
 .pa-dis-user{padding:13px 11px;gap:8px}
 .pa-dis-user .pa-face{width:38px;height:38px}
}
@media(max-width:460px) {
  .pa-verification :is(.pa-link,.pa-consent) { font-size:13px }
  .pa-verification .pa-inline { gap:6px }
  .pa-verification .pa-inline input { padding-inline:10px; font-size:14px }
}
`;
  if (id === 'ac-edit') css += `
#pa-edit label { display:grid; gap:7px; grid-template-columns:1fr auto }
#pa-edit :is(textarea,[name=nickname]) { grid-column:1/-1 }
.pa-edit-modal .pa-modal-head .pa-icon{margin-right:-9px}
#pa-edit{gap:20px;margin-top:21px}
#pa-edit label{font-size:14px;font-weight:500}
#pa-edit textarea{resize:none;min-height:96px}
#pa-edit .pa-editor-face{gap:18px}
#pa-edit .pa-portrait,#pa-edit .pa-face,#pa-edit canvas{width:76px;height:76px;border-radius:50%;flex:none;background:#edf3ff}
#pa-edit .pa-portrait:hover{box-shadow:0 0 0 3px #e3ebff}
#pa-edit canvas{width:118px;height:118px;cursor:grab;touch-action:none;box-shadow:0 0 0 3px #e4edff}
#pa-edit canvas:active{cursor:grabbing}
.pa-upload{min-width:0}
.pa-upload>div{display:flex;align-items:center;flex-wrap:wrap;gap:4px 15px}
.pa-upload small{display:block;margin-top:7px;line-height:1.55}
.pa-modal .pa-upload .pa-soft{min-height:34px;padding:6px 14px}
.pa-modal .pa-reset{font-size:13px;color:#5b6984;padding:6px 0}
.pa-modal .pa-reset:hover{color:var(--pa)}
.pa-adjust{display:flex;align-items:center;gap:12px;font-size:13px;margin-top:-6px;color:#41506a}
.pa-adjust input[type=range]{margin:0;padding:0;min-width:42px;width:auto;flex:1;cursor:pointer;accent-color:var(--pw-brand)}
.pa-adjust small{font-size:12px}
.pa-edit-modal .pa-main:disabled{opacity:.55;cursor:wait}
.pa-edit-modal .pa-end{gap:10px}
.pa-edit-modal .pa-end button{min-width:92px}
@media(max-width:480px){
 #pa-edit{gap:16px;margin-top:16px}
 #pa-edit .pa-editor-face{gap:14px}
 #pa-edit .pa-face,#pa-edit .pa-portrait{width:64px;height:64px}
 #pa-edit canvas{width:94px;height:94px}
 .pa-upload small{font-size:12px}
 .pa-upload>div{gap:2px 10px}
 .pa-modal .pa-upload .pa-soft{padding:5px 10px;font-size:13px}
}
`;
  function controls() {
    const root = document.querySelector('.stage'), get = selector => root.querySelector(selector);
    const dialog = get('dialog'), consent = get('#pa-consent');
    const feedback = document.createElement('p');
    feedback.className = 'pa-feedback';
    feedback.id = 'pa-consent-note';
    root.append(feedback);
    let dismiss;
    function notify(text, error=false) {
      clearTimeout(dismiss);
      feedback.setAttribute('role',error?'alert':'status');
      feedback.textContent=text;
      if (text && !error) dismiss=setTimeout(()=>feedback.textContent='',2400);
    }
    const reopen = document.createElement('button');
    reopen.className='pa-soft pa-reopen';
    reopen.textContent='重新打开';
    reopen.hidden=true;
    root.append(reopen);
    function close() {
      notify('');
      dialog.close();
      reopen.hidden=false;
      reopen.focus({preventScroll:true});
    }
    reopen.onclick=()=>{
      reopen.hidden=true;
      dialog.show();
      get('.pa-icon').focus({preventScroll:true});
    };
    root.querySelectorAll('[data-pa=close]').forEach(button=>button.onclick=close);
    document.addEventListener('keydown',e=>{if(e.key==='Escape' && dialog.open)close()});
    if (consent) {
      consent.onchange=()=>{
        consent.removeAttribute('aria-invalid');
        notify('');
      };
      root.querySelectorAll('[data-pa=login],[data-pa=register]').forEach(button=>button.onclick=()=>{
        if (!consent.checked) {
          consent.setAttribute('aria-invalid','true');
          notify('请先阅读并勾选用户协议和隐私政策',true);
          consent.focus({preventScroll:true});
          return;
        }
        const login=button.dataset.pa==='login';
        get('.pa-main').textContent=login?'已登录 · 演示账号':'已注册 · 演示账号';
        notify(login?'登录成功':'注册成功');
      });
      root.querySelectorAll('.pa-legal a').forEach(link=>link.onclick=e=>{
        e.preventDefault();
        notify(link.textContent+'请在官网查看完整条款');
      });
    }
    const rows=[...root.querySelectorAll('.pa-choose')];
    if (rows.length) {
      const tag=get('.pa-tag'), arrow=get('.pa-choose svg');
      function select(current) {
        rows.forEach(row=>{
          if (row===current) {
            row.append(tag);
            row.setAttribute('aria-current','true');
          } else {
            row.append(arrow);
            row.removeAttribute('aria-current');
          }
        });
      }
      rows.forEach(row=>{
        row.tabIndex=0;
        row.setAttribute('role','button');
        row.style.cursor='pointer';
        row.onclick=e=>{
          e.preventDefault();
          select(row);
          notify('已切换至'+row.querySelector('strong').textContent);
        };
        row.onkeydown=e=>{
          if (e.key==='Enter'||e.key===' ') { e.preventDefault(); row.click() }
        };
      });
      select(rows[0]);
    }
    const record=get('.pa-record + .pa-end a');
    if (record) record.onclick=e=>{e.preventDefault();notify('请在官网进入工作台')};
  }
  const js = verify || id === 'ac-edit' ? sample.js : '(' + controls.toString() + ')();';
  const hint = id === 'ac-login' ? '勾选协议后可试用登录与注册。示例不会登录或注册真实账号。' : sample.hint;
  return {...sample, flow:true, html, css, js, hint};
};
