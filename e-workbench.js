(() => {
  'use strict';
  const byId = id => document.getElementById(`wb-${id}`);
  const body = document.querySelector('body.wb-app');
  const form = byId('form');
  if (!body || !form) return;

  const input = byId('input');
  const threadView = byId('thread');
  const status = byId('status');
  const LIMIT = input.maxLength > 0 ? input.maxLength : 500;
  const space = 'polawan.intake.v5.1.';
  const threadPrefix = `${space}conversation.`;
  const selectionKey = `${space}selection`;
  const sessions = new Map();
  const suggestions = [
    ['门店巡检', '门店巡检照片分散在群聊里，怎样汇总问题并跟踪各店的整改进度？'],
    ['库存对账', '门店库存表和采购单经常对不上，怎样自动找出差异并交给采购复核？'],
    ['知识库客服', '客服每天重复查资料，怎样从已有文档里找到带出处的答案？'],
    ['合同审查', '能否先标出合同里的付款条件和异常条款，再交给法务逐项复核？'],
    ['门店要货', '每周都要手动合并各店的要货清单，怎样按商品和日期自动汇总？'],
    ['设备预警', '设备记录出现异常时，怎样及时提醒值班人员并保留排查记录？'],
    ['报表汇总', '每周要从几张销售表里整理经营周报，能否自动生成一份可复核的初稿？'],
    ['工单分派', '客户反馈来自多个渠道，怎样归类工单、分派负责人并跟进处理结果？'],
  ];
  const fields = [
    ['goal', '业务目标'], ['details', '范围与补充信息'], ['materials', '可用资料'], ['acceptance', '验收标准'],
  ];
  let current;
  let view = 'welcome';
  let editing = false;
  let questionOffset = 0;
  let storageAvailable = true;
  let composing = false;
  let restoringInput = false;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }
  function button(label, className, handler) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }
  function notify(message) {
    if (status) status.textContent = storageAvailable ? message : `${message} 本次内容仅在当前页面保留。`.trim();
  }
  function readJSON(raw) {
    try { return JSON.parse(raw); } catch { return null; }
  }
  function validDraft(value) {
    return value == null || (typeof value.title === 'string' && Number.isInteger(value.included) &&
      fields.every(([key]) => typeof value[key] === 'string'));
  }
  function validSession(value, id) {
    return value?.id === id && typeof value.title === 'string' && Number.isFinite(value.updated) &&
      validDraft(value.draft) && validDraft(value.saved) && typeof value.input === 'string' && Array.isArray(value.messages) &&
      value.messages.every(m => m && ['user', 'assistant'].includes(m.role) && typeof m.text === 'string');
  }
  function persist() {
    sessions.set(current.id, current);
    try { localStorage.setItem(threadPrefix + current.id, JSON.stringify(current)); }
    catch { storageAvailable = false; }
  }
  function selectView() {
    const serialized = JSON.stringify({id:current.id, view, editing});
    try { sessionStorage.setItem(selectionKey, serialized); } catch { /* Some browsers block file storage. */ }
    try { localStorage.setItem(selectionKey, serialized); } catch { storageAvailable = false; }
  }
  function load() {
    let selected;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith(threadPrefix)) continue;
        const value = readJSON(localStorage.getItem(key));
        if (validSession(value, key.slice(threadPrefix.length))) sessions.set(value.id, value);
      }
      selected = readJSON(localStorage.getItem(selectionKey));
    } catch { storageAvailable = false; }
    try { selected = readJSON(sessionStorage.getItem(selectionKey)) || selected; } catch { /* The local selection is sufficient. */ }
    current = sessions.get(selected?.id) || newSession();
    view = current.draft && selected?.view === 'document' ? 'document' : current.messages.length ? 'chat' : 'welcome';
    editing = view === 'document' && selected?.editing === true;
  }
  function newSession() {
    const id = self.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return {id, title:'', input:'', messages:[], draft:null, saved:null, updated:Date.now()};
  }
  function shortTitle(text) {
    const first = text.split(/[。！？\n]/u).find(part => part.trim())?.trim() || '新需求';
    return [...first].slice(0, 25).join('');
  }
  function firstQuestion(text) {
    const prompts = [
      [/巡检|整改|照片/, '巡检照片目前保存在哪里？请说说希望怎样归类问题，以及谁来确认整改完成。'],
      [/库存|采购|对账|要货/, '现在需要核对哪些单据或表格？请举一个典型差异，再说说希望最后收到什么结果。'],
      [/客服|知识库|文档查询/, '客服平时从哪里查找资料？请举一个常见问题，并说明什么样的答案可以直接使用。'],
      [/合同|法务/, '希望优先复核哪些条款？请说说现有合同的格式，以及法务需要看到哪些风险提示。'],
      [/设备|预警|告警/, '设备记录来自哪里？请举一种需要提醒的异常，并说明收到提醒后由谁处理。'],
    ];
    return prompts.find(([matcher]) => matcher.test(text))?.[1] || '这项工作目前由谁负责，手头有哪些资料？请举一个具体例子，说说希望最终交付什么、怎样判断它可用。';
  }
  function makeDraft() {
    const notes = current.messages.filter(m => m.role === 'user').map(m => m.text);
    if (!current.draft) {
      current.draft = {title:current.title, goal:notes[0], details:notes.slice(1).join('\n\n'), materials:'', acceptance:'', included:notes.length};
    } else if (current.draft.included < notes.length) {
      current.draft.details = [current.draft.details, ...notes.slice(current.draft.included)].filter(Boolean).join('\n\n');
      current.draft.included = notes.length;
    }
    persist();
    open(current, 'document');
  }
  function showQuestions() {
    const host = byId('questions');
    if (!host) return;
    host.replaceChildren(...Array.from({length:4}, (_, index) => {
      const [label, text] = suggestions[(questionOffset + index) % suggestions.length];
      const choice = button('', 'wb-question', () => {
        input.value = text.slice(0, LIMIT);
        input.dispatchEvent(new Event('input', {bubbles:true}));
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
        notify('问题已填入，可以编辑后发送。');
      });
      choice.title = text;
      choice.setAttribute('aria-label', text);
      choice.append(element('span', 'wb-question-label', label), element('span', 'wb-question-text', text));
      return choice;
    }));
  }
  function writeInput() {
    if (restoringInput) return;
    current.input = input.value;
    current.updated = Date.now();
    persist(); selectView();
    syncComposer();
  }
  function syncComposer() {
    byId('send').disabled = !input.value.trim();
    if (byId('count')) byId('count').textContent = `${input.value.length}/${LIMIT}`;
  }
  function addMessage(text) {
    const initial = !current.messages.length;
    if (initial) {
      const suggested = suggestions.find(([, prompt]) => prompt === text);
      current.title = suggested?.[0] || shortTitle(text);
    }
    current.messages.push({role:'user', text});
    current.messages.push({role:'assistant', text:initial ? firstQuestion(text) : '已记下这次补充。你可以继续说明细节，也可以把已有信息整理成需求草案。'});
    current.input = '';
    current.updated = Date.now();
    persist();
    open(current, 'chat');
    input.focus({preventScroll:true});
    notify(initial ? '已收到业务问题，请补充需求信息。' : '补充已保留，可以整理需求草案。');
  }
  function renderThread() {
    const entries = current.messages.map(({role, text}) => {
      const entry = element('article', `wb-msg wb-msg-${role}`);
      entry.setAttribute('aria-label', role === 'user' ? '你的消息' : '需求接诊');
      if (role === 'assistant') entry.append(element('span', 'wb-msg-author', '需求接诊'));
      entry.append(element('p', 'wb-msg-text', text));
      return entry;
    });
    if (current.messages.length >= 4) {
      const tools = element('div', 'wb-chat-actions');
      tools.append(button(current.draft ? '查看需求草案' : '生成需求草案', 'wb-chat-btn wb-chat-btn-primary', makeDraft));
      entries.push(tools);
    }
    threadView.replaceChildren(...entries);
  }
  function renderDocument() {
    const draft = current.draft;
    const card = element('article', 'wb-doc');
    const head = element('header', 'wb-doc-head');
    const unchanged = current.saved && ['title', ...fields.map(([key]) => key)].every(key => current.saved[key] === draft[key]);
    head.append(element('span', 'wb-doc-eyebrow', '需求草案'), element('span', 'wb-doc-state', unchanged ? '已保存' : '待保存'));
    card.append(head);
    function editField(key, label) {
      const group = element('label', 'wb-doc-field');
      const control = element(key === 'title' ? 'input' : 'textarea', 'wb-doc-control');
      if (key !== 'title') control.rows = key === 'details' ? 4 : 2;
      control.value = draft[key] || '';
      control.placeholder = key === 'title' ? '给这项需求起个名字' : `补充${label}`;
      control.addEventListener('input', () => {
        draft[key] = control.value;
        card.querySelector('.wb-doc-state').textContent = '待保存';
        persist();
      });
      group.append(element('span', 'wb-doc-label', label), control);
      return group;
    }
    if (editing) card.append(editField('title', '需求名称'));
    else card.append(element('h2', 'wb-doc-title', draft.title || current.title));
    fields.forEach(([key, label]) => {
      if (editing) { card.append(editField(key, label)); return; }
      const block = element('section', 'wb-doc-field');
      block.append(element('h3', 'wb-doc-label', label), element('p', `wb-doc-value${draft[key] ? '' : ' wb-doc-empty'}`, draft[key] || '待补充'));
      card.append(block);
    });
    const actions = element('div', 'wb-doc-actions');
    const save = button('保存草案', 'wb-chat-btn wb-chat-btn-primary', () => {
      draft.title = draft.title.trim() || current.title;
      current.saved = {...draft, at:Date.now()};
      current.updated = current.saved.at;
      editing = false;
      persist(); selectView(); render();
      notify(storageAvailable ? '需求草案已保存在此设备，可从最近需求打开。' : '草案已保留。');
    });
    actions.append(button('返回会话', 'wb-chat-btn', () => open(current, 'chat')));
    if (!editing) actions.append(button('编辑草案', 'wb-chat-btn', () => {
      editing = true; selectView(); renderDocument(); threadView.querySelector('input')?.focus();
    }));
    actions.append(save);
    card.append(actions);
    threadView.replaceChildren(card);
  }
  function renderSidebar() {
    const list = [...sessions.values()];
    const renderList = (id, items, documentList, emptyText) => {
      const host = byId(id);
      if (!host) return;
      const nodes = items.map(item => {
        const title = documentList ? item.saved.title : item.title || shortTitle(item.input);
        const entry = button(title, 'wb-recent-item', () => open(item, documentList ? 'document' : item.messages.length ? 'chat' : 'welcome'));
        entry.title = title;
        if (item.id === current.id && (documentList === (view === 'document'))) entry.setAttribute('aria-current', 'true');
        return entry;
      });
      host.replaceChildren(...(nodes.length ? nodes : [element('span', 'wb-recent-empty', emptyText)]));
    };
    renderList('recents-chats', list.filter(s => s.messages.length || s.input.trim()).sort((a,b) => b.updated-a.updated), false, '暂无会话');
    renderList('recents-demands', list.filter(s => s.saved).sort((a,b) => b.saved.at-a.saved.at), true, '暂无已保存需求');
  }
  function render() {
    body.dataset.view = view;
    byId('welcome').hidden = view !== 'welcome';
    byId('popular').hidden = view !== 'welcome';
    threadView.hidden = view === 'welcome';
    form.hidden = view === 'document';
    if (view === 'chat') renderThread();
    else if (view === 'document') renderDocument();
    else threadView.replaceChildren();
    if (byId('page-title')) byId('page-title').textContent = view === 'welcome' ? '需求接诊台' : view === 'chat' ? current.title : current.draft.title || current.title;
    input.value = current.input;
    input.placeholder = view === 'chat' ? '补充业务细节、交付要求或验收标准…' : input.dataset.homePlaceholder;
    syncComposer(); renderSidebar();
    restoringInput = true;
    input.dispatchEvent(new Event('input', {bubbles:true}));
    restoringInput = false;
  }
  function open(session, mode) {
    current = session; view = mode; editing = false;
    selectView(); render();
    window.dispatchEvent(new CustomEvent('wb:navigate', {detail:{view}}));
    if (view !== 'welcome') requestAnimationFrame(() => {
      const target = view === 'chat' ? threadView.lastElementChild : threadView;
      target?.scrollIntoView({block:'nearest'});
    });
  }
  input.dataset.homePlaceholder = input.placeholder;
  input.addEventListener('input', writeInput);
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; });
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing || composing || event.keyCode === 229) return;
    event.preventDefault();
    if (input.value.trim()) form.requestSubmit();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    if (view !== 'document' && value && !composing) addMessage(value.slice(0,LIMIT));
  });
  byId('refresh')?.addEventListener('click', () => { questionOffset = (questionOffset+4) % suggestions.length; showQuestions(); notify('已更换推荐问题。'); });
  document.querySelectorAll('[data-new-chat]').forEach(node => node.addEventListener('click', () => {
    open(current.messages.length || current.input.trim() ? newSession() : current, 'welcome');
    notify('已开始新的需求咨询。'); input.focus();
  }));
  window.addEventListener('storage', event => {
    if (!event.key?.startsWith(threadPrefix) || !event.newValue) return;
    const session = readJSON(event.newValue);
    if (!validSession(session, event.key.slice(threadPrefix.length))) return;
    sessions.set(session.id, session);
    if (systemHasFocus(session)) return;
    if (session.id === current.id) { current = session; render(); }
    else renderSidebar();
  });
  function systemHasFocus(session) {
    return session.id === current.id && (document.activeElement === input || threadView.contains(document.activeElement));
  }
  load(); showQuestions(); render();
  if (!storageAvailable) notify('');
})();
