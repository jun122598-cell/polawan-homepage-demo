(() => {
  'use strict';

  // One stable local identifier per prototype account. Keep profile fields out of links.
  const codes = new Map();
  function invitationCode(account) {
    const key = 'pw-callwan-invite-' + account;
    if (codes.has(key)) return codes.get(key);
    let code;
    try { code = localStorage.getItem(key); } catch {}
    if (!/^PW[A-HJ-NP-Z2-9]{6}$/.test(code || '')) {
      const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const bytes = crypto.getRandomValues(new Uint8Array(6));
      code = 'PW' + Array.from(bytes, n => alphabet[n % alphabet.length]).join('');
      try { localStorage.setItem(key, code); } catch {}
    }
    codes.set(key, code);
    return code;
  }

  async function copy(value, field) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch { /* Fall back when clipboard permission is unavailable. */ }
    }
    // LAN HTTP is generally not a secure context. The field must be inside the open dialog.
    if (!field.isConnected || !field.closest('dialog[open]')) return false;
    field.value = value;
    field.hidden = false;
    field.focus({preventScroll:true});
    field.select();
    field.setSelectionRange(0, value.length);
    try { return document.execCommand('copy'); }
    catch { return false; }
  }

  window.PWCommunity.inviteCallWan = ({modal, dialog, icon, account, ledger = []}) => {
    const code = invitationCode(account);
    const base = location.protocol === 'file:' ? 'index.html' : new URL('index.html', location.href).href;
    const link = base + '?invite=' + code + '#products/detail/callwan';
    const count = ledger.filter(e => e.key?.startsWith('invite-') && e.delta === 50).length;
    const steps = [0,1,2].map(i => '<span' + (i < count % 3 ? ' class="earned"' : '') + '></span>').join('');
    const copyIcon = icon('copy',17), check = icon('check',18);
    const linkIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M10 13.8a4.7 4.7 0 0 0 6.7 0l3.1-3.1a4.7 4.7 0 0 0-6.7-6.7l-1.7 1.7M14 10.2a4.7 4.7 0 0 0-6.7 0l-3.1 3.1a4.7 4.7 0 0 0 6.7 6.7l1.7-1.7"/></svg>';

    modal('邀请好友注册 CallWan',
      '<section class="cw-invite">' +
        '<p>每成功邀请 1 位好友，可获得 <b>50 积分</b></p>' +
        '<div class="cw-ticket"><span>我的邀请码</span>' +
          '<div><strong>' + code + '</strong><button type="button" class="cw-copy-code" aria-label="复制邀请码" title="复制邀请码">' + copyIcon + '</button></div>' +
        '</div>' +
        '<div class="cw-progress"><span>已邀请 <b>' + count + '</b> 人</span><span>每满 3 人额外获得 <b>100 积分</b></span></div>' +
        '<div class="cw-steps" aria-hidden="true">' + steps + '</div>' +
        '<button type="button" class="primary cw-copy-link" autofocus>' + linkIcon + '复制邀请链接</button>' +
        '<small role="status"></small><input type="text" aria-label="手动复制" readonly hidden>' +
      '</section>');

    const area = dialog.querySelector('.cw-invite');
    const field = area.querySelector('input'), status = area.querySelector('[role=status]');
    const codeButton = area.querySelector('.cw-copy-code'), linkButton = area.querySelector('.cw-copy-link');
    function restore() {
      codeButton.innerHTML = copyIcon;
      linkButton.innerHTML = linkIcon + '复制邀请链接';
      status.textContent = '';
    }
    let reset;
    area.addEventListener('click', async e => {
      const button = e.target.closest('button');
      if (!button) return;
      clearTimeout(reset);
      restore();
      const isCode = button === codeButton;
      const success = await copy(isCode ? code : link, field);
      if (!area.isConnected || !dialog.open) return;
      if (!success) {
        status.innerHTML = window.PWState.feedback('请手动复制下方' + (isCode ? '邀请码' : '链接'), 'warning');
        field.select();
        return;
      }
      field.hidden = true;
      button.focus({preventScroll:true});
      codeButton.innerHTML = isCode ? check : copyIcon;
      linkButton.innerHTML = isCode ? linkIcon + '复制邀请链接' : check + '邀请链接已复制';
      window.PWState.toast(isCode ? '邀请码已复制' : '邀请链接已复制', 'success');
      reset = setTimeout(restore, 2000);
    });
    dialog.scrollTop = 0;
  };
})();
