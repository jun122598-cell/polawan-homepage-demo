/* Each function also runs by itself inside the copied sample. */
(() => {
  // Only the conversation itself scrolls. The surrounding sample follows its content.
  window.PWKitAccountLayout = function(sample,id) {
    let css = '\n.stage { max-width:calc(100% - 28px) }\n';
    if (id === 'ac-biography') {
      css += `
.stage label { width:100%; height:auto; grid-template-columns:minmax(0,1fr) auto; grid-template-rows:none; align-items:center }
.stage textarea { width:100%; min-width:0; grid-column:1/-1; margin-bottom:0 }
`;
    } else if (id === 'ac-toolbar') {
      css += `
.stage .pw-ai-bar { width:100% }
.stage .pw-ai-bar::before { position:absolute; inset:0 0 auto; width:auto }
.pw-ai-bar b { width:auto; margin-right:auto }
@media (max-width:380px) {
  .stage .pw-ai-bar { padding-inline:8px; gap:0 }
  .pw-ai-bar b { font-size:14px }
  .pw-ai-bar button { width:32px }
}
`;
    } else if (id === 'ac-prompts' || id === 'ac-prompts-side') {
      const side = id === 'ac-prompts-side';
      css += `
.stage .pw-ai-questions { width:100%; height:auto; grid-template-columns:minmax(0,1fr); grid-template-rows:none }
.pw-ai-questions button { width:${side ? '100%' : 'fit-content'}; max-width:100%; min-width:0; height:auto; padding:7px ${side ? '16' : '11'}px }
.pw-ai-questions button span { width:auto; min-width:0; height:auto; text-align:left; overflow-wrap:anywhere }
.pw-ai-questions button > svg { margin-left:auto }
`;
    } else if (id === 'ac-response') {
      css += `
.stage :is(.pw-ai-log,.pw-ai-reply,.pw-ai-answer,.pw-record,.pw-steps,.pw-result-links),
.pw-ai-log :is(details,summary,p) { min-width:0; width:auto; height:auto }
.pw-ai-log .pw-ai-user { align-self:flex-end }
.pw-ai-reply .pw-north { flex:none }
.pw-ai-log summary :is(b,strong,span) { width:auto; height:auto }
.pw-ai-log summary span { margin-left:auto; flex:none }
.pw-ai-log summary > svg { transform:rotate(0) }
.pw-ai-log details[open] > summary > svg { transform:rotate(90deg) }
`;
    } else if (id === 'ac-composer' || id === 'ac-floating') {
      if (id === 'ac-floating') css = `
.pw-ai-room .pw-ai-welcome { margin-top:auto }
.pw-ai-room .pw-ai-questions { margin-bottom:auto }
`;
      css += `
.stage .pw-ai-bottom, .pw-ai-bottom :is(.pw-composer,.pw-ai-input,.pw-ai-limit,.pw-ai-actions),
.pw-ai-bottom .pw-composer::before { width:auto; height:auto }
.pw-ai-input :is(textarea,.pw-ai-hint) { width:100% }
.pw-composer textarea:focus { outline:none }
.pw-composer:focus-within { box-shadow:0 0 0 2px #d6e5ff,0 9px 36px #699fff30,6px -7px 26px #887bff26 }
@media (forced-colors:active) {
  .pw-composer:focus-within { outline:2px solid Highlight; outline-offset:2px }
}
`;
    } else return sample;
    return {...sample, flow:id !== 'ac-floating', css:sample.css + css};
  };

  function chatDemo() {
    const root = document.querySelector('.stage');
    const find = s => root.querySelector(s);
    const field = find('textarea'), send = find('[data-ai=send]');
    const room = find('.pw-ai-room'), form = find('.pw-composer');
    const hint = find('.pw-ai-hint'), limit = find('.pw-ai-limit');
    const title = find('.pw-ai-bar b');
    const welcome = room ? [...room.children] : [];
    const arrow = send.querySelector('svg');
    const examples = ['问问 PolaWan…','哪款产品适合做营销海报？','在哪里提交插件？','签到积分怎么兑换服务？'];
    const threads = examples.slice(1).map(q => [{q, answer:reply(q)}]);
    let active = [], pending = false, paused = false, timer, index = 0;
    let view = 'chat';
    function reply(q) {
      if (/比较|区别|对比/.test(q)) return '用 CallWan 制作营销内容，用 MaaSWan 给应用接入大模型。';
      if (/认证/.test(q)) return '打开右上角头像菜单，选择「身份认证」。目前可办理个人实名认证。';
      if (/插件/.test(q)) return '在开发者中心打开「插件管理」，创建插件并填写信息后提交审核。';
      if (/积分|签到/.test(q)) return '前往社区的积分商城，选择产品服务，点击「立即兑换」。';
      if (/海报|营销|需求/.test(q)) return '用 CallWan 的「海报视觉」制作营销海报。如需协作，前往社区需求广场发布需求。';
      return '这是本地演示。你可以问我如何制作营销海报、提交插件或兑换积分。';
    }
    const node = (tag, text, css) => {
      const el = document.createElement(tag);
      el.textContent = text;
      el.style.cssText = css;
      return el;
    };
    function updateHint() {
      hint.textContent = field.value || field === document.activeElement || pending ? '' :
        active.length ? '继续提问…' : examples[index];
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        if (active.length || field.value || field === document.activeElement || document.hidden) return;
        index = (index + 1) % examples.length;
        updateHint();
        hint.animate([{opacity:0},{opacity:1}],{duration:380});
      },4900);
    }
    function fitInput() {
      field.style.height = '0px';
      field.style.height = field.scrollHeight + 'px';
    }
    window.addEventListener('resize',fitInput);
    function update() {
      updateHint();
      fitInput();
      const ended = active.length >= 10 && !pending;
      field.disabled = ended;
      send.disabled = !pending && (ended || !field.value.trim());
      send.title = pending ? (paused ? '继续生成' : '暂停生成') : '发送';
      send.setAttribute('aria-label', send.title);
      send.style.background = send.disabled ? '#eaf0fc' : '#2450ff';
      send.style.cursor = send.disabled ? 'default' : 'pointer';
      send.style.color = '#fff';
      arrow.style.stroke = send.disabled ? '#93a5c7' : '#fff';
      if (pending) send.textContent = paused ? '▶' : 'Ⅱ';
      else if (!send.contains(arrow)) send.replaceChildren(arrow);
      limit.textContent = ended ? '已达 10 轮，' : !active.length ? '每次对话最多 10 轮' :
        (pending ? (paused ? '已暂停' : '正在生成') : '本次对话') + ' ' + active.length + ' / 10 轮';
      if (ended) {
        const button = node('button','新建会话','border:none;background:none;color:#2450ff;cursor:pointer');
        button.dataset.ai = 'new';
        limit.append(button,'继续提问');
      }
    }
    function render() {
      update();
      if (!room) return;
      room.replaceChildren();
      const history = view === 'history';
      find('[data-ai=history]').setAttribute('aria-expanded',history);
      title.textContent = history ? '历史会话' : active[0]?.q || 'PolaWan Copilot';
      title.style.cssText += ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
      if (!history && !active.length) return room.append(...welcome);
      const list = node('div','','width:100%;flex:1;min-height:0;overflow:auto;line-height:1.65;text-align:left;overflow-wrap:anywhere');
      list.setAttribute('aria-live','polite');
      room.append(list);
      if (history) {
        threads.forEach((turns,i) => {
          const button = node('button',turns[0].q,'display:block;width:100%;border:0;border-radius:9px;padding:13px;text-align:left;margin:4px 0;background:#f0f5ff;color:#18223b;cursor:pointer;overflow-wrap:anywhere');
          button.dataset.ai = 'thread';
          button.dataset.id = i;
          list.append(button);
        });
      } else {
        for (const turn of active) {
          list.append(node('div',turn.q,'margin:10px 0 10px auto;width:fit-content;max-width:85%;white-space:pre-wrap;padding:9px 14px;border-radius:14px 14px 3px;background:#eef3ff'));
          list.append(node('div',turn.answer || (paused ? '已暂停生成' : '正在整理回答…'),'margin:10px 4px 18px'));
        }
        list.scrollTop = list.scrollHeight;
      }
    }
    function finish() {
      clearTimeout(timer);
      if (!pending) return;
      active[active.length-1].answer = reply(active[active.length-1].q);
      pending = paused = false;
      render();
    }
    function submit(question) {
      if (pending || !question.trim() || active.length >= 10) return;
      if (!active.length) threads.unshift(active);
      active.push({q:question.trim()});
      view = 'chat';
      field.value = '';
      pending = true;
      render();
      timer = setTimeout(finish,1500);
    }
    field.addEventListener('input',update);
    field.addEventListener('focus',updateHint);
    field.addEventListener('blur',updateHint);
    field.addEventListener('keydown',event => {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
        event.preventDefault();
        submit(field.value);
      }
    });
    form.addEventListener('submit',event => event.preventDefault());
    send.type = 'button';
    root.addEventListener('click',event => {
      const b = event.target.closest('[data-ai]');
      if (!b) return;
      const action = b.dataset.ai;
      if (action === 'send') {
        if (!pending) return submit(field.value);
        paused = !paused;
        clearTimeout(timer);
        if (!paused) timer = setTimeout(finish,850);
        render();
      }
      if (action === 'prompt') submit(b.querySelector('span').textContent);
      if (action === 'new' || action === 'thread') {
        finish();
        active = action === 'new' ? [] : threads[Number(b.dataset.id)];
        field.value = '';
        view = 'chat';
        render();
        field.focus();
      }
      if (action === 'history') {
        view = view === 'history' ? 'chat' : 'history';
        render();
      }
      if (action === 'dock' || action === 'expand') {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed',on);
        b.style.background = on ? '#edf2ff' : '';
        title.textContent = !on ? 'PolaWan Copilot' : action === 'dock' ? '已吸附到右侧' : '已展开助手';
        const panel = find('#pw-copilot');
        panel.style.borderRadius = on ? '0' : '';
        panel.style.boxShadow = on ? 'none' : '';
      }
      if (action === 'close') {
        const panel = find('#pw-copilot');
        const reopen = node('button','打开 AI 助手','margin:auto;padding:10px 18px;background:#2450ff;color:white;border:0;border-radius:24px;cursor:pointer');
        panel.style.display = 'none';
        root.append(reopen);
        reopen.onclick = () => { reopen.remove(); panel.style.display = ''; };
      }
    });
    update();
  }

  function choices() {
    const buttons = document.querySelectorAll('.stage button');
    buttons.forEach(button => {
      button.addEventListener('click',() => {
        buttons.forEach(item => {
          const on = item === button;
          item.setAttribute('aria-pressed',on);
          item.style.background = on ? '#edf2ff' : '#fff';
          item.style.color = on ? '#2450ff' : '#18223b';
          item.style.borderColor = on ? '#2450ff' : '#e5eaf8';
        });
      });
    });
  }

  function historyDemo() {
    const root = document.querySelector('.stage');
    const list = root.querySelector('.pw-thread-list');
    root.querySelectorAll('.pw-thread').forEach(item => {
      const select = item.querySelector('[data-ai=thread]');
      const remove = item.querySelector('[data-ai=remove]');
      remove.style.opacity = '1';
      remove.style.visibility = 'visible';
      remove.style.pointerEvents = 'auto';
      select.addEventListener('click',() => {
        root.querySelectorAll('.pw-thread').forEach(row => {
          const active = row === item;
          row.style.background = active ? '#edf2ff' : '';
          row.querySelector('[data-ai=thread]')?.setAttribute('aria-current',active);
        });
        root.querySelector('.pw-ai-brand span').textContent = select.title;
      });
      remove.addEventListener('click',() => {
        const prompt = document.createElement('div');
        prompt.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px;font-size:14px';
        prompt.textContent = '删除此会话？';
        for (const [act,label] of [['keep','取消'],['delete','删除']]) {
          const b = document.createElement('button');
          b.dataset.ai = act;
          b.textContent = label;
          b.style.cssText = 'background:none;border:0;cursor:pointer;color:' + (act==='keep' ? '#2450ff' : '#d23c42');
          b.onclick = () => {
            if (act === 'keep') item.replaceChildren(select,remove);
            else item.remove();
            root.querySelector('.pw-ai-brand span').textContent = '历史会话';
            if (!list.children.length) list.textContent = '暂无历史会话';
          };
          prompt.append(b);
        }
        item.replaceChildren(prompt);
      });
    });
    const fold = root.querySelector('[data-ai=fold]');
    fold.onclick = () => {
      const collapsed = list.style.display !== 'none';
      list.style.display = collapsed ? 'none' : '';
      fold.setAttribute('aria-label',collapsed?'展开历史会话':'关闭历史会话');
      fold.style.transform = collapsed ? 'rotate(180deg)' : '';
    };
  }

  function toolbarDemo() {
    const bar = document.querySelector('.pw-ai-bar');
    const title = bar.querySelector('b');
    bar.addEventListener('click',event => {
      const b = event.target.closest('[data-ai]');
      if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      const key = b.dataset.ai;
      b.setAttribute('aria-pressed',on);
      if (key === 'history') b.setAttribute('aria-expanded',on);
      if (key === 'dock' || key === 'expand') b.style.background = on ? '#edf2ff' : 'transparent';
      title.textContent = on ? ({new:'新建会话',history:'历史会话',dock:'已吸附',expand:'已展开',close:'已关闭'})[key] : 'PolaWan Copilot';
    });
  }

  function verificationDemo() {
    const root = document.querySelector('.stage');
    const get = s => root.querySelector(s);
    const form = get('form'), doc = get('#pa-documentNo'), code = get('[data-pa=code]');
    const terms = get('[data-pa=terms]'), check = get('#pa-agree');
    const main = get('.pa-main');
    function error(input,text) {
      const id = 'err-' + input.name;
      let note = document.getElementById(id);
      if (!note) {
        note = document.createElement('small');
        note.id = id;
        note.style.cssText = 'display:block;color:#cc3641;font-size:12px;line-height:18px';
        note.setAttribute('role','alert');
        input.parentElement.after(note);
      }
      input.setAttribute('aria-invalid', Boolean(text));
      note.textContent = text;
      return !text;
    }
    if (terms) terms.onclick = () => {
      let note = get('#pa-terms');
      if (!note) {
        note = document.createElement('p');
        note.id = 'pa-terms';
        note.textContent = doc ? '实名认证用于核验账号持有人身份。' : '请遵守平台推广规则，确保提交资料真实有效。';
        note.style.cssText = 'font-size:12px;line-height:18px;color:#66758c;margin:0';
        (get('.pa-consent') || terms.parentElement).after(note);
      }
      const expanded = terms.getAttribute('aria-expanded') !== 'true';
      terms.setAttribute('aria-expanded',expanded);
      note.style.display = expanded ? 'block' : 'none';
    };
    if (code) code.onclick = () => {
      const otp = get('#pa-otp');
      otp.value = String(Math.floor(100000 + Math.random() * 900000));
      error(otp,'');
      const end = Date.now()+60000;
      function tick() {
        const remaining = Math.ceil((end-Date.now())/1000);
        code.disabled = remaining > 0;
        code.style.whiteSpace = 'nowrap';
        code.textContent = remaining > 0 ? remaining+' 秒后重发' : '重新获取';
        if (remaining > 0) setTimeout(tick,1000);
      }
      tick();
    };
    const checkDoc = () => error(doc,/^\d{17}[\dX]$/.test(doc.value) ? '' : '请输入 18 位身份证号，末位可以是 X');
    if (doc) {
      doc.placeholder = '仅限演示，请勿输入真实证件号';
      doc.addEventListener('blur', () => { if (doc.value) checkDoc(); });
    }
    root.addEventListener('input', e => {
      if (e.target === doc) doc.value = doc.value.toUpperCase();
      error(e.target,'');
    });
    if (form) {
      form.onsubmit = e => e.preventDefault();
      main.type = 'button';
      main.onclick = () => {
        if (doc) {
          const person = get('#pa-realName'), otp = get('#pa-otp');
          const valid = [error(person,person.value.trim().length < 2 ? '请输入正确的姓名' : ''),checkDoc()];
          if (otp) valid.push(error(otp,otp.value ? '' : '请先获取验证码'));
          if (check) valid.push(error(check,check.checked ? '' : '请先阅读并勾选协议'));
          if (valid.includes(false)) return;
        }
        main.textContent = doc ? '演示验证完成' : '演示申请完成';
        main.disabled = true;
      };
    }
    for (const b of root.querySelectorAll('[data-pa=close]')) b.onclick = () => {
      form?.reset();
      root.querySelectorAll('[role=alert]').forEach(n=>n.remove());
      const dialog = get('dialog');
      dialog.style.display = 'none';
      const reopen = document.createElement('button');
      reopen.textContent = '重新打开';
      reopen.onclick = () => { dialog.style.display=''; reopen.remove(); };
      root.append(reopen);
    };
  }

  function profileDemo() {
    const root = document.querySelector('.stage');
    const find = s => root.querySelector(s);
    const canvas = find('canvas'), slider = find('[type=range]');
    const face = find('.pa-face'), bio = find('textarea');
    const pick = find('[data-pa=pick-image]');
    const note = find('#pa-formats');
    if (bio) {
      const count = document.createElement('small');
      count.style.cssText = 'float:right;color:#66758c;font:12px/18px sans-serif';
      bio.before(count);
      bio.oninput = () => {
        count.textContent = bio.value.length + ' / ' + bio.maxLength;
        bio.style.height = '0px';
        bio.style.height = bio.scrollHeight + bio.offsetHeight - bio.clientHeight + 'px';
      };
      window.addEventListener('resize',bio.oninput);
      bio.oninput();
    }
    if (slider && !canvas) {
      const hint = find('.pa-adjust small');
      slider.oninput = () => hint.textContent = '缩放 ' + Math.round(slider.value*100)+'%';
    }
    if (pick) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/jpeg,image/png,image/webp';
      pick.onclick = () => input.click();
      if (face) face.closest('button').onclick = pick.onclick;
      let photo, x=0, y=0;
      const clamp = (n,max) => Math.max(0,Math.min(max,n));
      const size = () => Math.min(photo.width,photo.height)/Number(slider.value);
      function draw() {
        if (!photo?.naturalWidth) return;
        const ctx=canvas.getContext('2d'), edge=size();
        x=clamp(x,photo.width-edge); y=clamp(y,photo.height-edge);
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(photo,x,y,edge,edge,0,0,canvas.width,canvas.height);
      }
      function load(src) {
        if (face) { face.src=src; return; }
        photo = new Image();
        photo.onload = () => {
          slider.value = '1';
          x=(photo.width-size())/2;
          y=(photo.height-size())/2;
          draw();
        };
        photo.src=src;
      }
      input.onchange = () => {
        const file = input.files[0];
        if (!file) return;
        if (!input.accept.split(',').includes(file.type) || file.size > 5242880) {
          note.style.color='#d23c42';
          return;
        }
        note.style.color='';
        const reader = new FileReader();
        reader.onload = () => load(reader.result);
        reader.readAsDataURL(file);
        input.value='';
      };
      if (canvas) {
        const reset = () => load('./assets/community/avatar-aurora.jpg');
        reset();
        find('[data-pa=reset-image]').onclick = reset;
        slider.oninput = draw;
        canvas.style.touchAction='none';
        canvas.onpointerdown = e => {
          if (!photo?.naturalWidth) return;
          canvas.setPointerCapture(e.pointerId);
          const startX=x, startY=y, unit=size()/canvas.getBoundingClientRect().width;
          canvas.onpointermove = ev => {
            if (!canvas.hasPointerCapture(ev.pointerId)) return;
            x=startX+(e.clientX-ev.clientX)*unit;
            y=startY+(e.clientY-ev.clientY)*unit;
            draw();
          };
        };
        canvas.onkeydown = e => {
          if (!e.key.startsWith('Arrow')) return;
          e.preventDefault();
          x+=e.key==='ArrowLeft'?8:e.key==='ArrowRight'?-8:0;
          y+=e.key==='ArrowUp'?8:e.key==='ArrowDown'?-8:0;
          draw();
        };
      }
    }
    const save = find('.pa-main'), form = find('form');
    if (form) form.onsubmit = e => e.preventDefault();
    if (save) {
      save.type = 'button';
      save.onclick = () => {
        if (form && !form.reportValidity()) return;
        save.textContent='已保存';
        setTimeout(()=>save.textContent='保存资料',1600);
      };
    }
    for (const close of root.querySelectorAll('[data-pa=close]')) close.onclick=()=>{
      form?.reset();
      if (bio) bio.oninput();
      find('[data-pa=reset-image]')?.click();
      const old=close.getAttribute('aria-label') || close.textContent;
      const feedback = find('h2') || close;
      const original=feedback.textContent;
      feedback.textContent = old==='取消' ? '已取消' : '已关闭';
      setTimeout(()=>feedback.textContent=original,1100);
    };
  }

  function messagesDemo() {
    const root = document.querySelector('.stage');
    const get = s => root.querySelector(s);
    const inbox = get('.pa-inbox'), mark = get('[data-pa=all]');
    if (inbox) {
      const row = get('.pa-msg'), unread = get('#pa-unread');
      const empty = document.createElement('p');
      empty.textContent = '暂无未读消息';
      empty.style.cssText = 'text-align:center;color:#66758c;font-size:14px';
      inbox.append(empty);
      const filter = () => {
        const hide = mark.disabled && unread.checked;
        row.style.display = hide ? 'none' : '';
        empty.style.display = hide ? '' : 'none';
      };
      unread.onchange = filter;
      filter();
      mark.onclick = () => {
        const label = get('[data-pa^=mark]');
        label.textContent='已读';
        label.disabled=mark.disabled=true;
        label.style.color='#66758c';
        row.style.opacity='.7';
        filter();
      };
      row.querySelectorAll('button').forEach(b=>b.onclick=mark.onclick);
    } else {
      const read = button => {
        button.remove();
        if (!get('.pa-brief')) {
          get('.pa-mini-head strong').textContent = '暂无未读消息';
          mark.disabled=true;
        }
      };
      root.querySelectorAll('.pa-brief').forEach(b=>b.onclick=()=>read(b));
      mark.onclick=()=>root.querySelectorAll('.pa-brief').forEach(read);
    }
  }

  function accountDemo() {
    const root=document.querySelector('.stage');
    const get=s=>root.querySelector(s);
    const dialog=get('dialog'), agree=get('#pa-consent');
    if (agree) {
      const note=document.createElement('small');
      note.id='pa-consent-note';
      note.setAttribute('role','alert');
      note.style.cssText='display:block;color:#cc3641;font-size:12px;margin-top:4px';
      if(dialog)get('.pa-legal').after(note);
      agree.onchange=()=>{
        note.textContent='';
        agree.style.outline='';
        agree.style.accentColor='#2450ff';
      };
      root.querySelectorAll('[data-pa=login],[data-pa=register]').forEach(button=>button.onclick=()=>{
        if (!agree.checked) {
          note.textContent='请先阅读并勾选用户协议和隐私政策';
          agree.style.outline='1px solid #d23c42';
          return;
        }
        get('.pa-main').textContent=button.dataset.pa==='login'?'已登录 · 演示账号':'已注册 · 演示账号';
      });
    }
    root.querySelectorAll('[data-pa=close],[data-daily=skip],[data-daily=later]').forEach(button=>button.onclick=()=>{
      dialog.style.display='none';
      const reopen=document.createElement('button');
      reopen.textContent='重新打开';
      reopen.style.cssText='padding:8px 18px;background:#edf2ff;color:#2450ff;border:none;border-radius:20px;cursor:pointer';
      reopen.onclick=()=>{dialog.style.display='';reopen.remove()};
      root.append(reopen);
    });
    const claim=get('[data-daily=claim],[data-pa=sign]');
    if (claim) claim.onclick=()=>{
      const welcome=!!get('.pw-newcomer');
      claim.disabled=true;
      claim.textContent=welcome?'已领取':'已签到';
      get('.pw-available strong,.pa-points strong').textContent=welcome?'1,010':'30';
      const today=get('.is-today span');
      if (today) today.textContent='已签到';
    };
    const logout=get('[data-pa=logout]');
    if (logout) logout.onclick=()=>{
      logout.textContent='已退出登录';
      logout.disabled=true;
      claim.disabled=true;
    };
    const switcher=get('[data-pa=switch]');
    if (switcher) switcher.onclick=()=>{
      const name=get('.pa-row p'), account=switcher.previousElementSibling.querySelector('p');
      name.textContent=name.textContent==='极光'?'星云':'极光';
      account.textContent=name.textContent==='极光'?'常用账号':'新注册账号';
    };
    const rows=[...root.querySelectorAll('.pa-choose')];
    rows.forEach(row=>{
      row.tabIndex=0;
      row.style.cursor='pointer';
      row.onclick=e=>{
        e.preventDefault();
        const tag=get('.pa-tag');
        row.append(tag);
        rows.forEach(other=>{
          other.setAttribute('aria-current',other===row);
          const icon=other.querySelector('svg');
          if (icon) icon.style.display=other===row?'none':'';
        });
      };
      row.onkeydown=e=>{if(e.key==='Enter')row.click()};
    });
  }

  Object.assign(window.PWLiveActions ||= {}, {
    'ac-composer':chatDemo,
    'ac-floating':chatDemo,
    'ac-toolbar':toolbarDemo,
    'ac-history':historyDemo,
    'ac-prompts':choices,
    'ac-prompts-side':choices,
    'ac-categories':choices,
    'ac-confirm-delete':function() {
      const box=document.querySelector('.pw-confirm');
      box.addEventListener('click',e=>{
        const button=e.target.closest('button');
        if (!button) return;
        const children=[...box.childNodes];
        box.textContent=button.dataset.ai==='delete'?'已删除会话':'已取消删除';
        setTimeout(()=>box.replaceChildren(...children),1400);
      });
    },
    'ac-response':function() {
      document.querySelectorAll('.stage details').forEach(d=>d.style.height='auto');
    },
    'ac-otp':verificationDemo,
    'ac-verify':verificationDemo,
    'ac-steps':verificationDemo,
    'ac-document':verificationDemo,
    'ac-apply':verificationDemo,
    'ac-terms':verificationDemo,
    'ac-avatar':profileDemo,
    'ac-edit':profileDemo,
    'ac-dialog-heading':profileDemo,
    'ac-actions':profileDemo,
    'ac-zoom':profileDemo,
    'ac-biography':profileDemo,
    'ac-bell':messagesDemo,
    'ac-inbox':messagesDemo,
    'ac-daily':accountDemo,
    'ac-welcome':accountDemo,
    'ac-notice':accountDemo,
    'ac-login':accountDemo,
    'ac-menu':accountDemo,
    'ac-profile':accountDemo,
    'ac-switch':accountDemo,
    'ac-consent':accountDemo,
    'ac-record':accountDemo,
    'ac-invitation':function() {
      const button=document.querySelector('[data-ep-invite]');
      button.onclick=()=>{
        button.textContent=button.textContent.includes('PW-')?'生成专属邀请码':'示例码 PW-1024';
      };
    }
  });
})();
