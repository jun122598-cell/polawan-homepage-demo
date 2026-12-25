/* Each initializer runs in its own isolated, local example. Keep it self-contained. */
(() => {
  function popular() {
    const list = document.querySelector('#leaders');
    const change = document.querySelector('[data-act="nextRank"]');
    const pages = [[["p3","门店要货单如何自动汇总？","58 赞　1 评论"],
      ["v1","红色收音机的 8 秒花絮，从布景到海报","48 赞　2 评论"],
      ["p8","海外评论里，哪些值得先回？","45 赞　1 评论"],
      ["p7","半日游路线的实地复盘","47 赞　0 评论"],
      ["p9","把评论里的采购线索整理成表","39 赞　0 评论"],
      ["v2","MaaSWan 的开场动画，哪一帧是起点？","29 赞　1 评论"]],
      [["p11","把一张春季上新海报拆成了三种尺寸","27 赞　1 评论"],
      ["p10","表格识别别漏掉空白行","29 赞　0 评论"],
      ["p12","需要把客户问过的规格带进打样单","25 赞　1 评论"],
      ["p15","给亲子游做海报，怎么让人一眼看出适合几岁？","24 赞　1 评论"],
      ["p13","给模型做了一套只有八道题的小测验","26 赞　0 评论"],
      ["p14","CallWan 客服技巧｜客户问能不能团购，先问什么？","23 赞　1 评论"]]];
    const original = [...list.children];
    const number = list.querySelector('.rankno');
    let page = 0;
    list.setAttribute('aria-live', 'polite');
    change.addEventListener('click', () => {
      page = (page + 1) % 3;
      if (page === 0) list.replaceChildren(...original);
      else list.replaceChildren(...pages[page - 1].map(([id,title,metric], index) => {
        const item = original[index].cloneNode(true);
        const rank = number.cloneNode(true);
        rank.textContent = String(page * 6 + index + 1).padStart(2, '0');
        item.firstElementChild.replaceWith(rank);
        item.dataset.id = id;
        item.querySelector('.headline').textContent = title;
        item.querySelector('small').textContent = metric;
        return item;
      }));
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        change.querySelector('svg')?.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}], 380);
        list.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],220);
      }
    });
  }

  function creators() {
    const list = document.querySelector('#people');
    const original = [...list.children];
    const profiles = [
      ['云栖','内容设计师'], ['青岚','数据可视化'], ['海盐','电商运营'],
      ['晚风','独立开发者'], ['半夏','摄影创作'], ['小满','产品策划']
    ];
    const alternate = profiles.map(([name,role], index) => {
      const row = original[index].cloneNode(true);
      const avatar = original[3 + index % 3].querySelector('.avatar').cloneNode(true);
      avatar.textContent = name[0];
      row.querySelector('.avatar').replaceWith(avatar);
      row.querySelector('.author').textContent = name;
      row.querySelector('small').textContent = role;
      row.querySelector('.follow').setAttribute('aria-label','关注' + name);
      row.querySelectorAll('[data-id]').forEach(e => e.dataset.id = String(index + 8));
      return row;
    });
    list.setAttribute('aria-live','polite');
    const change = document.querySelector('[data-act="nextCreators"]');
    change.addEventListener('click', () => {
      const next = list.firstElementChild === original[0] ? alternate : original;
      list.replaceChildren(...next);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        change.querySelector('svg')?.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}], 380);
        list.animate([{opacity:.35},{opacity:1}],220);
      }
    });
    list.addEventListener('click', event => {
      const button = event.target.closest('.follow');
      if (!button) return;
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      button.lastChild.textContent = on ? '已关注' : '关注';
      button.querySelector('svg').style.display = on ? 'none' : '';
      button.style.background = on ? '#f3f6fc' : '';
      button.style.color = on ? '#66758c' : '';
      button.style.width = 'auto';
      button.style.whiteSpace = 'nowrap';
    });
  }

  function discussion() {
    document.querySelectorAll('[data-act="follow"],[data-act="like"],[data-act="save"],[data-hub="bookmark"]').forEach(button => {
      const name = button.dataset.act || button.dataset.hub;
      const initial = Number(button.lastChild.textContent) || 0;
      button.addEventListener('click', () => {
        const on = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(on));
        const icon = button.querySelector('svg');
        if (name === 'follow') {
          button.lastChild.textContent = on ? '已关注' : '关注';
          if (icon) icon.style.display = on ? 'none' : '';
          button.style.background = on ? '#f3f6fc' : '';
          button.style.width = 'auto';
        } else {
          const color = name === 'like' ? '#ef604c' : '#2450ff';
          button.style.color = on ? color : '';
          if (icon) icon.querySelectorAll('path').forEach(path => {
            path.style.fill = on ? color : '';
            path.style.stroke = on ? color : '';
          });
          if (name === 'like') button.lastChild.textContent = String(initial + Number(on));
          else if (button.lastChild.nodeType === 3) {
            button.lastChild.textContent = on ? '已收藏' : '收藏';
            button.style.width = 'auto';
          }
        }
      });
    });
    const tabs = document.querySelectorAll('[data-act="profileTab"]');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(item => {
        item.setAttribute('aria-pressed',String(item === tab));
        item.style.color = item === tab ? '#2450ff' : '#66758c';
        item.style.borderBottom = item === tab ? '2px solid #2450ff' : '2px solid transparent';
      });
    }));
  }

  function options() {
    const tabs = document.querySelectorAll('button[aria-pressed],button.sectionBtn');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(item => {
        const selected = item === tab;
        if (item.classList.contains('sectionBtn')) {
          if (selected) item.setAttribute('aria-current','page');
          else item.removeAttribute('aria-current');
        } else item.setAttribute('aria-pressed',String(selected));
        item.style.color = selected ? '#2450ff' : '#536078';
        item.style.background = selected ? '#edf2ff' : 'transparent';
        item.querySelectorAll('svg,span,small').forEach(node => node.style.color = 'inherit');
      });
      if (tab.dataset.hub === 'flow') {
        const all = tab.dataset.key === 'all';
        document.querySelector('[role="status"]').textContent = all ? '共 1 条' : '共 0 条';
        document.querySelector('.l-row').style.display = all ? '' : 'none';
      }
    }));
    const reset = document.querySelector('#rq-clear');
    if (!reset) return;
    const selects = [...document.querySelectorAll('.m-selects select')];
    const total = document.querySelector('#rq-total');
    function update() {
      const active = selects.some(el => el.selectedIndex > 0);
      reset.disabled = !active;
      reset.style.opacity = active ? '1' : '.4';
      total.textContent = active ? '已筛选' : '共 24 条';
    }
    selects.forEach(el => el.addEventListener('change', update));
    reset.addEventListener('click', () => {
      selects.forEach(el => el.selectedIndex = 0);
      update();
    });
  }

  function review() {
    const form = document.querySelector('#pw-review');
    function show(group, score) {
      group.querySelectorAll('label').forEach(label => {
        const value = Number(label.querySelector('input').value);
        const color = value <= score ? '#ec8266' : '#c3cde0';
        label.classList.toggle('is-lit', value <= score);
        label.classList.toggle('is-choice', value === score);
        if (group.classList.contains('pr-overall')) {
          label.querySelector('span').style.background = value <= score ? '#fff0ea' : '#eff2f9';
        }
        label.querySelectorAll('svg,path,polygon').forEach(shape => {
          shape.style.fill = color;
          shape.style.color = color;
          shape.style.stroke = color;
        });
        const text = label.querySelector('em');
        if (text) {
          text.style.color = value === score ? '#ec8266' : '#74829a';
          text.style.fontWeight = value === score ? '600' : '400';
        }
      });
    }
    form.querySelectorAll('.pr-rate').forEach(group => {
      const restore = () => show(group, Number(group.querySelector(':checked')?.value || 0));
      group.addEventListener('change',restore);
      group.addEventListener('mouseleave',restore);
      group.querySelectorAll('label').forEach(label => label.addEventListener('mouseenter', () => {
        show(group, Number(label.querySelector('input').value));
      }));
    });
    form.querySelector('.pr-reset').addEventListener('click', () => {
      form.querySelectorAll('.pr-subrate').forEach(group => {
        group.querySelectorAll('input').forEach(input => input.checked = false);
        show(group, 0);
      });
    });
    const field = form.querySelector('textarea');
    field.addEventListener('input', () => {
      form.querySelector('.pr-body small').textContent = field.value.length + ' / ' + field.maxLength;
    });
    form.addEventListener('submit', event => { event.preventDefault(); form.reportValidity(); });
  }

  function search() {
    const input = document.querySelector('#query');
    const panel = document.querySelector('#pw-suggestions');
    const clear = document.querySelector('.qs-clear');
    if (input) {
      function reset() {
        input.value = '';
        input.focus();
        input.dispatchEvent(new Event('input'));
      }
      if (panel) panel.style.display = 'none';
      input.setAttribute('aria-expanded','false');
      input.addEventListener('input', () => {
        if (clear) clear.style.visibility = input.value ? 'visible' : 'hidden';
      });
      clear?.addEventListener('click', reset);
      input.addEventListener('keydown', e => { if (e.key === 'Escape') reset(); });
      return;
    }
    panel.querySelectorAll('[role="option"]').forEach(item => {
      item.tabIndex = 0;
      item.addEventListener('click', () => {
        if (item.closest('.qs-title')) {
          const head = item.closest('.qs-title');
          head.nextElementSibling.remove();
          head.remove();
          return;
        }
        panel.querySelectorAll('[role="option"]').forEach(el => {
          el.setAttribute('aria-selected', String(item === el));
          el.style.background = el === item ? '#e8efff' : '';
          el.style.color = el === item ? '#2450ff' : '';
        });
      });
    });
  }

  function forms() {
    const deal = document.querySelector('[name="negotiable"]');
    deal?.addEventListener('change', () => {
      document.querySelectorAll('.re-range input').forEach(el => {
        el.disabled = deal.checked;
        el.style.opacity = deal.checked ? '.55' : '1';
        el.style.background = deal.checked ? '#f5f7fb' : '#fff';
      });
    });
    const choices = document.querySelectorAll('[name="delivery"]');
    choices.forEach(el => el.addEventListener('change', () => {
      choices.forEach(item => {
        const label = item.closest('label');
        const color = item.checked ? '#2450ff' : '#536078';
        for (const node of [label, label.querySelector('span')]) {
          node.style.color = color;
          node.style.background = item.checked ? '#edf2ff' : '#fff';
          node.style.borderColor = item.checked ? color : '#e3e8f2';
        }
      });
    }));
    document.querySelectorAll('[maxlength]').forEach(el => {
      el.addEventListener('input', () => {
        const counter = document.getElementById('re-' + el.name + '-count') ||
          (el.name === 'content' && document.querySelector('#counter'));
        if (counter) counter.textContent = el.value.length + ' / ' + el.maxLength;
        if (el.name === 'reply') {
          const bad = !el.value.trim();
          el.setAttribute('aria-invalid',String(bad));
          const hint = document.getElementById(el.getAttribute('aria-describedby'));
          if (hint) hint.style.visibility = bad ? 'visible' : 'hidden';
          el.style.borderColor = bad ? '#d23c42' : '#2450ff';
        }
      });
    });
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', event => {
        event.preventDefault();
        form.reportValidity();
      });
    });
  }

  function thread() {
    const toggle = document.querySelector('.rt-toggle');
    const panel = document.querySelector('.rt-thread');
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded',String(open));
      panel.style.display = open ? '' : 'none';
    });
    const form = panel.querySelector('form');
    const text = form.querySelector('textarea');
    const send = form.querySelector('button');
    const log = panel.querySelector('.rt-log');
    text.addEventListener('input', () => {
      send.disabled = !text.value.trim();
      send.style.opacity = send.disabled ? '.5' : '1';
      send.style.background = send.disabled ? '' : '#2450ff';
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!text.value.trim()) return;
      const row = log.querySelector('.rt-self').cloneNode(true);
      row.querySelector('p').textContent = text.value.trim();
      const time = row.querySelector('time');
      time.textContent = '刚刚';
      time.dateTime = new Date().toISOString();
      log.style.overflowY = 'auto';
      log.append(row);
      log.scrollTop = log.scrollHeight;
      toggle.querySelector('.rt-count').textContent = String(log.children.length);
      text.value = '';
      text.dispatchEvent(new Event('input'));
    });
  }

  Object.assign(window.PWLiveActions ||= {}, {
    'co-popular': popular,
    'co-creators': creators,
    'co-review-editor': review,
    'co-actions': discussion,
    'co-author': discussion,
    'co-post': discussion,
    'co-profile': discussion,
    'co-request-card': discussion,
    'co-request-brief': discussion,
    'co-request-tools': options,
    'co-request-selects': options,
    'co-request-reset': options,
    'co-feed-chips': options,
    'co-forum-tabs': options,
    'co-results-tabs': options,
    'co-review-tabs': options,
    'co-ledger': options,
    'co-search-empty': search,
    'co-search-clear': search,
    'co-search-hot': search,
    'co-search-history': search,
    'co-suggest': search,
    'co-post-editor': forms,
    'co-request-editor': forms,
    'co-reply-error': forms,
    'co-responses': forms,
    'co-delivery': forms,
    'co-terms': forms,
    'co-offer': forms,
    'co-thread': thread
  });
})();
