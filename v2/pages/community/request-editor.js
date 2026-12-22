/* Shared by the new and edit flows. Persistence, authentication and navigation
   belong to the community controller. */
(() => {
  'use strict';
  const glyphs = {
    '线上远程':'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 20h8m-4-3v3"/>',
    '线下到场':'<path d="M19.5 10c0 5.2-7.5 11.5-7.5 11.5S4.5 15.2 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    '线上线下结合':'<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
    '都可以':'<path d="M12 12c-2-3-3.3-5-5.8-5a5 5 0 0 0 0 10c4.7 0 6.9-10 11.6-10a5 5 0 0 1 0 10c-2.5 0-3.8-2-5.8-5Z"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>'
  };
  const symbol = name => '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[name]+'</svg>';
  const split = value => value.split(/[,，、\n]/).map(s => s.trim()).filter(Boolean);

  function open(n, {modal, dialog, ic, txt, cats, deliveryModes, day, inDays, readImage, save}) {
    const preset = deliveryModes.includes(n?.delivery) ? n.delivery : '都可以';
    const skills = [...(n?.skills || [])];
    const photos = (n?.refs || []).map(ref => ({
      ref, src:ref.src?.startsWith('./assets/') ? ref.src : ''
    }));
    const modes = deliveryModes.map(mode => '<label><input type="radio" name="delivery" value="'+txt(mode)+'"'+(mode===preset?' checked':'')+'><span>'+symbol(mode)+txt(mode)+'</span></label>').join('');
    const categories = cats.map((cat,i) => '<option value="'+i+'">'+txt(cat)+'</option>').join('');
    const submitText = n ? '保存修改' : '发布需求';

    modal(n ? '编辑需求' : '发布需求', `
      <form id="m-form" class="pw-re" novalidate>
        <div class="re-body">
          <div class="re-section">
            <label class="re-field">
              <span>需求标题<small id="re-title-count"></small></span>
              <input name="title" required minlength="5" maxlength="70" autocomplete="off" placeholder="用一句话说明你想做什么，至少 5 个字">
            </label>
            <label class="re-field">
              <span>详细描述<small id="re-description-count"></small></span>
              <textarea name="description" required minlength="10" maxlength="2000" rows="3" placeholder="介绍业务场景、要解决的问题和期望的交付成果，至少 10 个字"></textarea>
            </label>
            <div class="re-terms">
              <label class="re-field">
                <span>需求类型</span>
                <span class="re-select"><select name="category">${categories}</select>${ic('chevron-down',16)}</span>
              </label>
              <label class="re-field">
                <span>应答截止日期</span>
                <input name="deadline" type="date" required min="${day()}" value="${inDays(14)}">
              </label>
              <div class="re-field" role="group" aria-label="预算范围">
                <span>预算（元）<label class="re-negotiable"><input type="checkbox" name="negotiable">面议</label></span>
                <div class="re-range">
                  <input aria-label="预算下限（元）" name="min" type="number" inputmode="numeric" min="1" max="999999999" required placeholder="最低">
                  <small>至</small>
                  <input aria-label="预算上限（元）" name="max" type="number" inputmode="numeric" min="1" max="999999999" required placeholder="最高">
                </div>
              </div>
            </div>
            <div class="re-field">
              <span id="re-modes-title">期望交付方式</span>
              <div class="re-modes" role="radiogroup" aria-labelledby="re-modes-title">${modes}</div>
            </div>
          </div>
          <div class="re-section re-extras">
            <div class="re-pair">
              <div class="re-field">
                <label for="re-skills">技能标签 <small id="re-skill-count"></small></label>
                <div class="re-tags">
                  <div id="re-chips"></div>
                  <input id="re-skills" name="skills" autocomplete="off" enterkeyhint="done" placeholder="输入后回车添加，如 Python">
                </div>
              </div>
              <label class="re-field">
                <span>硬性要求 <small>选填</small></span>
                <input name="requirements" maxlength="200" placeholder="如需本地部署，多项用逗号分隔">
              </label>
            </div>
            <div class="re-field">
              <span>参考图片 <small id="re-photo-count"></small></span>
              <div class="re-gallery">
                <div id="re-thumbs"></div>
                <input hidden type="file" name="refs" multiple accept="image/jpeg,image/png,image/webp">
                <button type="button" id="re-upload" aria-label="上传参考图片">${ic('image-plus',20)} 添加图片</button>
                <small>支持 JPG、PNG、WebP<br>每张不超过 5 MB</small>
              </div>
            </div>
          </div>
        </div>
        <div class="re-footer">
          <div role="alert" class="re-error" hidden></div>
          <small>${symbol('lock')} 应答仅双方可见，平台不提供在线支付</small>
          <button type="button" id="re-cancel">取消</button>
          <button type="submit" class="primary">${submitText}</button>
        </div>
        <dialog class="re-preview" aria-label="预览参考图片">
          <button type="button" aria-label="关闭预览">${ic('x',22)}</button>
          <img alt="参考图片">
        </dialog>
      </form>`);
    const form = dialog.querySelector('#m-form');
    const $ = selector => form.querySelector(selector);
    const fields = form.elements;
    const close = dialog.querySelector('[data-act="close"]');
    const submit = $('[type=submit]');
    const error = $('.re-error');
    const preview = $('.re-preview');
    const upload = $('#re-upload');
    const intro = document.createElement('small');
    intro.className = 're-intro';
    intro.textContent = '需求发布后公开可见，请勿填写隐私信息';
    dialog.querySelector('#dialog-title').after(intro);

    let busy = false, reading = false, disposed = false;
    function feedback(message) {
      error.textContent = message || '';
      error.hidden = !message;
    }
    function invalid(el, message) {
      feedback(message);
      el.setAttribute('aria-invalid','true');
      el.focus();
      el.addEventListener('input', () => el.removeAttribute('aria-invalid'), {once:true});
    }
    form.addEventListener('input', () => feedback(''));
    for (const key of ['title','description']) {
      const field = fields[key];
      field.value = n?.[key] || '';
      const count = () => { $('#re-'+key+'-count').textContent = field.value.length+' / '+field.maxLength; };
      field.addEventListener('input', count);
      count();
    }
    if (n) {
      fields.deadline.value = n.deadline || inDays(14);
      fields.category.value = n.cat;
      fields.requirements.value = (n.requirements || []).join('，');
      fields.min.value = n.min || '';
      fields.max.value = n.max || '';
      fields.negotiable.checked = !Number(n.min) && !Number(n.max);
    }
    function toggleRange() {
      fields.min.disabled = fields.max.disabled = fields.negotiable.checked;
      for (const field of [fields.min,fields.max]) field.removeAttribute('aria-invalid');
    }
    fields.negotiable.onchange = toggleRange;
    toggleRange();

    // Chips stay separate from the free-text requirements of older requests.
    function showSkills() {
      $('#re-skill-count').textContent = '选填 · '+skills.length+' / 5';
      $('#re-chips').innerHTML = skills.map((skill,i) =>
        '<button type="button" data-skill="'+i+'" aria-label="移除标签 '+txt(skill)+'"><span>'+txt(skill)+'</span>'+ic('x',13)+'</button>'
      ).join('');
      fields.skills.hidden = skills.length >= 5;
      fields.skills.placeholder = skills.length ? '回车添加' : '输入后回车添加，如 Python';
    }
    function addSkills() {
      const seen = new Set(skills.map(s => s.toLowerCase()));
      const next = [];
      for (const skill of split(fields.skills.value)) {
        if (!seen.has(skill.toLowerCase())) {
          next.push(skill);
          seen.add(skill.toLowerCase());
        }
      }
      if (next.length+skills.length > 5) {
        invalid(fields.skills,'最多添加 5 个技能标签，请删减后再试');
        return false;
      }
      skills.push(...next);
      fields.skills.value = '';
      fields.skills.removeAttribute('aria-invalid');
      showSkills();
      return true;
    }
    fields.skills.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode===229) return;
      if (['Enter',',','，','、'].includes(e.key)) {
        e.preventDefault();
        addSkills();
      } else if (e.key==='Backspace' && !fields.skills.value && skills.length) {
        skills.pop();
        showSkills();
      }
    });
    fields.skills.addEventListener('blur', () => {
      if (fields.skills.value.trim() && split(fields.skills.value).length + skills.length <= 5) addSkills();
    });
    $('.re-tags').onclick = e => {
      const button = e.target.closest('button');
      if (button) {
        skills.splice(+button.dataset.skill,1);
        feedback('');
        showSkills();
      }
      fields.skills.focus();
    };
    showSkills();

    // A thumbnail belongs to this editing session. Only the save callback
    // persists new Files or removes references from an old request.
    function release(photo) {
      if (photo.src?.startsWith('blob:')) URL.revokeObjectURL(photo.src);
    }
    function showPhotos() {
      $('#re-photo-count').textContent = '选填 · '+photos.length+' / 4';
      $('#re-thumbs').innerHTML = photos.map(({ref,src,failed},i) => {
        const label = txt(ref.name || '参考图 '+(i+1));
        const thumb = src ? '<img src="'+txt(src)+'" alt="'+label+'">' : (failed?'无法加载':'读取中');
        return '<div class="re-thumb"><button type="button" data-preview="'+i+'" aria-label="预览 '+label+'" '+(src?'':'disabled')+'>'+thumb+'</button>'+
          '<button type="button" data-remove="'+i+'" aria-label="移除 '+label+'">'+ic('x',13)+'</button></div>';
      }).join('');
      upload.hidden = photos.length >= 4;
      upload.disabled = reading;
      submit.disabled = reading || busy;
    }
    async function loadPhoto(photo, blob) {
      if (disposed || !photos.includes(photo)) return;
      const src = URL.createObjectURL(blob);
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        if (disposed || !photos.includes(photo)) return;
        photo.src = src;
      } finally {
        if (!photo.src) URL.revokeObjectURL(src);
      }
    }
    showPhotos();
    photos.filter(photo => !photo.src).forEach(async photo => {
      try { await loadPhoto(photo, await readImage(photo.ref)); }
      catch { photo.failed = true; }
      if (!disposed) showPhotos();
    });
    upload.onclick = () => fields.refs.click();
    fields.refs.onchange = async () => {
      const files = [...fields.refs.files];
      fields.refs.value = '';
      if (reading || busy || !files.length) return;
      if (photos.length + files.length > 4) return feedback('最多上传 4 张参考图片，还可添加 '+(4-photos.length)+' 张');
      if (files.some(f => !['image/jpeg','image/png','image/webp'].includes(f.type))) return feedback('请选择 JPG、PNG 或 WebP 格式的图片');
      if (files.some(f => f.size > 5*1024*1024)) return feedback('每张图片不得超过 5 MB，请压缩后再添加');
      feedback('');
      reading = true;
      const batch = files.map(ref => ({ref}));
      photos.push(...batch);
      showPhotos();
      await Promise.all(batch.map(async photo => {
        try { await loadPhoto(photo, photo.ref); }
        catch {
          const i = photos.indexOf(photo);
          if (i >= 0) {
            photos.splice(i,1);
            feedback('有图片无法打开，已跳过。请选择有效的 JPG、PNG 或 WebP 图片');
          }
        }
      }));
      reading = false;
      if (!disposed) showPhotos();
    };
    $('#re-thumbs').onclick = e => {
      const b = e.target.closest('button');
      if (!b || busy) return;
      feedback('');
      if ('remove' in b.dataset) {
        release(photos.splice(+b.dataset.remove,1)[0]);
        showPhotos();
        upload.focus({preventScroll:true});
      } else {
        const photo = photos[+b.dataset.preview];
        if (!photo?.src) return;
        preview.querySelector('img').src = photo.src;
        preview.showModal();
      }
    };
    preview.onclick = e => {
      if (e.target===preview || e.target.closest('button')) preview.close();
    };
    preview.onclose = () => preview.querySelector('img').removeAttribute('src');

    function dispose() {
      disposed = true;
      observer.disconnect();
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('cancel', preventBusy);
      dialog.removeEventListener('click', preventBusy, true);
      close.disabled = false;
      intro.remove();
      if (preview.open) preview.close();
      photos.forEach(release);
      form.remove();
    }
    function onClose() { if (!dialog.open) dispose(); }
    function preventBusy(e) {
      if (busy) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }
    const observer = new MutationObserver(() => { if (!form.isConnected) dispose(); });
    observer.observe(form.parentNode, {childList:true});
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('cancel', preventBusy);
    dialog.addEventListener('click', preventBusy, true);
    $('#re-cancel').onclick = () => { if (!busy) dialog.close(); };

    function setBusy(value) {
      busy = value;
      submit.disabled = close.disabled = $('#re-cancel').disabled = value;
      submit.textContent = value ? '正在保存…' : submitText;
      $('.re-body').inert = value;
      form.setAttribute('aria-busy', String(value));
    }
    form.onsubmit = async e => {
      e.preventDefault();
      e.stopPropagation();
      if (busy || reading || disposed || !dialog.open) return;
      feedback('');
      const {title, description, category, deadline, min, max, negotiable, requirements, delivery} = fields;
      if (title.value.trim().length < 5 || title.value.length > 70) return invalid(title,'请填写 5 至 70 个字的需求标题');
      if (description.value.trim().length < 10 || description.value.length > 2000) return invalid(description,'请填写 10 至 2000 个字的详细描述');
      if (category.selectedIndex < 0) return invalid(category,'请选择需求类型');
      if (!deadline.value || deadline.value < day()) return invalid(deadline,'请选择今天或之后的应答截止日期');
      if (!negotiable.checked) {
        for (const field of [min,max]) {
          if (!field.validity.valid) return invalid(field,'请填写有效的预算范围，金额为正整数。预算未定可勾选「面议」');
        }
        if (+max.value < +min.value) return invalid(max,'预算上限不能低于下限');
      }
      if (!addSkills()) return;
      setBusy(true);
      try {
        const ok = await save({
          title:title.value.trim(), description:description.value.trim(), cat:+category.value,
          min:negotiable.checked ? 0 : +min.value, max:negotiable.checked ? 0 : +max.value,
          deadline:deadline.value, requirements:split(requirements.value), delivery:delivery.value,
          skills:[...skills], refs:photos.map(photo => photo.ref)
        });
        if (ok && dialog.open && form.isConnected) dialog.close();
        if (!ok) feedback('未能保存，请稍后重试');
      } catch (err) {
        feedback(err?.message || '保存失败，请稍后重试');
      } finally {
        if (!disposed) setBusy(false);
      }
    };
    dialog.scrollTop = 0;
    fields.title.focus({preventScroll:true});
  }
  window.PWRequestEditor = {open};
})();
