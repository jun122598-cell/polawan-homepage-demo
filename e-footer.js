(() => {
  const dialog = document.querySelector('.ef-dialog');
  if (!dialog) return;
  const actions = document.querySelector('.ef-contact-band .ef-actions');
  const contactButton = actions?.querySelector('.ef-contact-open');
  if (contactButton) {
    contactButton.classList.remove('ef-text');
    contactButton.classList.add('ef-btn', 'ef-primary');
    contactButton.setAttribute('aria-haspopup', 'dialog');
    contactButton.setAttribute('aria-controls', dialog.id);
    actions.replaceChildren(contactButton);
  }
  const form = dialog.querySelector('form');
  const preview = dialog.querySelector('#contact-preview');
  const previewText = preview.querySelector('#contact-preview-text');
  const status = preview.querySelector('.ef-copy-status');
  const budget = form.elements.budget;
  let opener;

  document.querySelectorAll('.ef-contact-open').forEach(button => {
    button.addEventListener('click', () => {
      opener = button;
      dialog.showModal();
    });
  });
  dialog.querySelectorAll('.dialog-close, .contact-cancel').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  budget.addEventListener('change', () => {
    form.elements.customBudget.hidden = budget.value !== '自定义';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = budget.value === '自定义' ? data.get('customBudget') : budget.value;
    status.textContent = '';
    previewText.textContent = [
      data.get('name') + ' · ' + data.get('company'),
      '手机号：' + data.get('phone'), data.get('matter'),
      '预计预算：' + (amount || '未填写')
    ].join('\n');
    form.hidden = true;
    preview.hidden = false;
    preview.tabIndex = -1;
    preview.focus();
  });
  form.querySelector('[type="submit"]').disabled = false;
  preview.querySelector('.contact-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(previewText.textContent);
      status.textContent = '联系信息已复制。';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(previewText);
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand('copy')) {
        status.textContent = '联系信息已复制。';
        selection.removeAllRanges();
      } else {
        status.textContent = '已选中联系信息，请使用系统复制操作。';
      }
    }
  });
  preview.querySelector('.contact-edit').addEventListener('click', () => {
    preview.hidden = true;
    form.hidden = false;
    form.elements.phone.focus();
  });
})();
