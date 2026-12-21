/* The developer site and workbench share one modal and one submission flow. */
(() => {
  'use strict';
  const steps = ['基本信息', '代码包', '接口定义', '定价与结算', '安全与合规'];
  const examples = {
    resume: ['对比简历与岗位要求，返回匹配结果', 'resume_text', 'matches'],
    invoice: ['识别发票二维码，提取报销信息', 'invoice_url', 'invoice'],
    contract: ['识别合同风险，返回风险条款和等级', 'contract_text', 'risks']
  };
  const parseVersion = value => /^v?\d{1,6}\.\d{1,6}(?:\.\d{1,6})?$/i.test(value.trim())
    ? value.trim().replace(/^v/i, '').split('.').map(Number) : null;
  const newer = ([a,b,c=0], [x,y,z=0]) => (a-x || b-y || c-z) > 0;
  const schema = (key, definition) => JSON.stringify({
    type: 'object', properties: { [key]: definition }, required: [key]
  }, null, 2);

  const dialog = document.getElementById('kit-dialog');
  function close() {
    dialog.close();
    if (location.hash === '#workbench/upload') history.replaceState(history.state, '', '#workbench');
  }
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dialog.addEventListener('keydown', e => { if (e.key === 'Escape') e.stopPropagation(); });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) dialog.replaceChildren();
  });

  window.pwUpload = function({ico, onSubmit, existsName}, item) {
    if (dialog.open) return;
    const old = item && parseVersion(item.ver);
    const next = old ? 'v' + [old[0], old[1], (old[2] || 0)+1].join('.') : 'v1.0.0';
    const contract = item?.key === 'contract';
    const [intro, inputKey, outputKey] = examples[item?.key] || ['', 'input', 'output'];
    dialog.innerHTML = `
      <header class="kit-head">
        <h2 id="kit-title">${item ? '修改并重新上传' : '提交能力包'}</h2>
        <button type="button" data-close aria-label="关闭">${ico('cross',22)}</button>
      </header>
      <ol class="kit-steps" aria-label="提交流程">
        ${steps.map((name,i)=>`<li><span aria-hidden="true">${i+1}</span>${name}</li>`).join('')}
      </ol>
      <form id="ep-upload" data-upload method="dialog" autocomplete="off" novalidate>
        <div data-pane hidden>
          <label class="field"><span>能力包名称</span><input name="packName" maxlength="64" placeholder="例如，会议纪要助手" required></label>
          <label class="field"><span>一句话介绍</span><input name="intro" maxlength="160" required placeholder="说明使用场景、输入和输出"></label>
          <div class="fields">
            <label class="field"><span>分类</span><select name="category" required><option>数据分析</option><option>AI 生成</option><option>需求与交付</option><option>智能体</option><option>企业连接器</option></select></label>
            <label class="field"><span>标签<small>（选填）</small></span><input name="tags" placeholder="多个标签用逗号分隔" maxlength="100"></label>
          </div>
          <label class="field"><span>能力详情<small>（选填，支持 Markdown）</small></span><textarea name="description" rows="4" placeholder="适用场景、输入输出示例和使用限制"></textarea></label>
          <div class="note kit-prepare">${ico('pack',18)}请准备代码包、接口定义和定价信息。提交后将依次进行拆包、审核和组装。</div>
        </div>
        <div data-pane hidden>
          ${item ? '<div class="up-fix"><b></b><p></p><p></p></div>' : ''}
          <div class="fields">
            <label class="field">提交方式<select name="source"><option value="file">本地代码包</option><option value="git">Git 仓库</option><option value="image">容器镜像</option></select></label>
            <label class="field">${item ? '新版本号' : '版本号'}<input name="ver" maxlength="22" required></label>
          </div>
          <div class="up-file">
            <input type="file" name="archive" hidden accept=".zip,.tar.gz" aria-label="本地代码包">
            <button data-pick type="button">${ico('upload',26)}<b>选择${item ? '修改后的' : ''}代码包或拖放至此</b><small aria-live="polite">支持 .zip 和 .tar.gz，最大 500 MB</small></button>
            <button data-sample type="button">使用模板包</button>
          </div>
          <label class="field" data-address hidden><span></span><input name="address" maxlength="256" autocomplete="off" spellcheck="false"><small>请勿在地址中包含账号、密码或令牌。</small></label>
          <div class="fields">
            <label class="field">运行环境<select name="env"><option>Python 3.11</option><option>Node 20</option><option disabled>自定义镜像</option></select></label>
            <label class="field">入口函数<input name="entry" value="handler.run" maxlength="100" required></label>
          </div>
          <label class="field">依赖声明（选填）<input name="deps" placeholder="随包提交 requirements.txt 或 package.json，平台自动安装"></label>
          <div class="note"><b>打包规范</b><p>入口函数接收并返回 JSON，单次运行不超过 60 秒。数据不落盘，如需访问外部服务，请先申请白名单。</p></div>
        </div>
        <div data-pane hidden>
          <p>请核对输入与输出的 JSON Schema，确保与代码包一致。${contract ? '输出已包含风险等级「中」。' : ''}</p>
          <label class="field">输入 Schema<textarea name="incoming" rows="5" spellcheck="false" required></textarea></label>
          <label class="field">输出 Schema<textarea name="outgoing" rows="6" spellcheck="false" required></textarea></label>
          <div class="fields">
            <label class="field">超时（秒）<input name="timeout" type="number" min="1" max="60" value="30" required></label>
            <label class="field">并发上限<input name="concurrency" type="number" min="1" value="20" required></label>
          </div>
          <label class="field">重复请求处理<select name="dedup"><option>按 request_id 去重</option><option>不去重</option></select></label>
        </div>
        <div data-pane hidden data-pricing>
          <fieldset class="up-methods">
            <legend>交易方式 <small>可多选</small></legend>
            <label><input name="share" type="checkbox" checked>按量分成</label>
            <label><input name="buyout" type="checkbox">买断授权 <small>限认证开发者</small></label>
          </fieldset>
          <div class="fields">
            <label class="field" data-share><span>计费单位</span><select name="unit" required><option>按次</option><option>按 Token</option><option>按秒</option><option>按张 / 页</option><option>按月</option></select></label>
            <label class="field" data-share><span>单价（元）</span><input name="price" type="number" min="0" step="0.01" value="0.50" required></label>
            <label class="field">结算账户<select name="account"><option>已实名账户</option></select></label>
            <label class="field" data-share>新用户免费额度<select name="trial"><option>100 次 / 人（平台补贴）</option><option>不提供</option></select></label>
            <label class="field">授权范围<select name="license"><option>调用权</option><option>调用权 + 私有化部署权</option><option>调用权 + 私有化部署权 + 改编权</option></select></label>
            <label class="field">接受议价<select name="offers"><option>是，接受议价</option><option>否，明码标价</option></select></label>
            <label class="field" data-buyout hidden>买断底价（元，选填）<input name="floorPrice" type="number" min="0" step="0.01" placeholder="例如，30000"></label>
          </div>
          <div class="up-tiers" data-share>
            <label><input type="checkbox" name="tiered" aria-controls="kit-rates">买方阶梯价 <small>按月成功调用量折扣计费</small></label>
            <table id="kit-rates" hidden>
              <thead><tr><th>月成功调用量</th><th>折扣</th><th>折后单价</th><th>预计实得</th></tr></thead>
              <tbody>
                <tr><th scope="row">不足 1 万次</th><td>原价</td><td></td><td></td></tr>
                <tr><th scope="row">1 万至不足 10 万次</th><td>9 折</td><td></td><td></td></tr>
                <tr><th scope="row">10 万次及以上</th><td>8 折</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <div class="note" data-share><b>开发者分成 80%<span data-income aria-live="polite"></span></b><p>平台收取 20% 服务费，失败和超时的调用不计费。实际收益以每月账单为准。</p></div>
          <div class="note" data-buyout hidden>买断可授权私有化部署或改编，按合同约定结算。</div>
        </div>
        <div data-pane hidden>
          <details class="up-summary"><summary><b data-summary></b><span>核对提交信息${ico('down',16)}</span></summary><dl class="up-review"></dl></details>
          <section class="up-standards">
            <h3>审核标准与时效</h3>
            <div><b>自动代码扫描</b><p>静态分析并比对依赖漏洞库，确认无恶意代码或未声明的外部调用。</p><small>约 10 分钟</small></div>
            <div><b>沙箱试运行</b><p>运行 20 组样例，成功率须达到 95%，输出符合声明的 JSON Schema。</p><small>约 2 小时</small></div>
            <div><b>人工审核</b><p>介绍与实际能力一致，价格明确，无隐藏收费。</p><small>1–2 个工作日</small></div>
          </section>
          <label class="field"><span>数据声明 <small>数据不出域，用后即删</small></span><select name="dataScope">
            <option value="">请选择处理的数据类型（选填）</option><option>不涉及个人信息或企业数据</option><option>个人信息</option><option>企业数据</option><option>个人信息与企业数据</option>
          </select></label>
          <div class="note"><b>开发者协议</b><p>协议约定分成比例、结算周期、返工与下架条款。新版本经拆包、审核和组装后上架。${item ? '原版本记录将保留。' : ''}</p></div>
          <label class="up-accept"><input name="accept" type="checkbox" required><span>${item ? '我已核对修复项和新版本，' : ''}我已阅读并同意《开发者协议》和《能力包上架规范》</span></label>
        </div>
        <p role="alert" hidden></p>
      </form>
      <footer class="kit-actions">
        <a href="#account/identity">${ico('cert',17)}查看身份认证进度</a>
        <button type="button" data-cancel>取消</button>
        <button type="button" data-save>保存草稿</button>
        <button type="button" data-prev>上一步</button>
        <button type="submit" form="ep-upload" data-next>下一步</button>
      </footer>`;

    const find = selector => dialog.querySelector(selector);
    const form = find('form');
    const fields = form.elements;
    const panes = form.querySelectorAll('[data-pane]');
    const progress = dialog.querySelectorAll('.kit-steps li');
    const alert = find('[role=alert]');
    const pick = find('[data-pick]');
    const help = pick.querySelector('small');
    const emptyFile = help.textContent;
    const prev = find('[data-prev]');
    const submit = find('[data-next]');
    find('[data-cancel]').onclick = find('[data-close]').onclick = close;
    let step, filename = '', done = false;
    if (item) {
      fields.packName.value = item.name;
      fields.packName.readOnly = true;
      fields.intro.value = intro || item.name;
      find('.up-fix b').textContent = item.name + ' · ' + item.ver;
      find('.up-fix p').textContent = item.why || '';
      find('.up-fix p + p').textContent = item.fix || '';
    }
    fields.ver.value = next;
    fields.incoming.value = schema(inputKey, {type:'string'});
    fields.outgoing.value = schema(outputKey, contract ? {
      type:'array', items:{type:'object', properties:{level:{type:'string', enum:['低','中','高']}}, required:['level']}
    } : {type:'object'});

    // Drafts exclude files, repository addresses and consent.
    const draftKey = 'pw2-capability' + (item ? '-' + item.key : '') + (window.PWA.newAccount ? '-new' : '');
    const draftFields = ['packName','intro','category','tags','description','ver','env','entry','deps',
      'incoming','outgoing','timeout','concurrency','dedup','unit','price','share','tiered','buyout',
      'floorPrice','trial','license','offers','dataScope'];
    try {
      const draft = JSON.parse(localStorage.getItem(draftKey));
      if (draft) {
        draft.packName ??= draft.name;
        for (const key of draftFields) {
          const field = fields[key];
          if (field.type === 'checkbox') {
            if (typeof draft[key] === 'boolean') field.checked = draft[key];
          } else if (typeof draft[key] === 'string' && !field.readOnly) field.value = draft[key];
        }
      }
    } catch { /* The form is still usable when browser storage is unavailable. */ }
    find('[data-save]').onclick = () => {
      const draft = {};
      for (const key of draftFields) {
        const field = fields[key];
        if (!field.disabled) draft[key] = field.type === 'checkbox' ? field.checked : field.value;
      }
      try { localStorage.setItem(draftKey, JSON.stringify(draft)); }
      catch { return report('无法保存草稿，请检查浏览器存储空间。', find('[data-save]')); }
      close();
      window.PWA.tip(filename || fields.address.value ? '草稿已保存，代码来源需重新选择' : '草稿已保存');
    };

    function report(message='', field) {
      alert.hidden = !message;
      alert.textContent = message;
      form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
      if (field) {
        field.setAttribute('aria-invalid','true');
        const group = field.closest('.fields, .up-file, .up-methods') || field.closest('label');
        if (group) group.after(alert);
        else form.append(alert);
        field.focus();
        alert.scrollIntoView({block:'nearest'});
      }
    }
    const rates = find('#kit-rates');
    const income = find('[data-income]');
    const money = cents => '¥' + (cents / 100).toFixed(2);
    function pricing() {
      const share = fields.share.checked, buyout = fields.buyout.checked;
      for (const group of form.querySelectorAll('[data-share],[data-buyout]')) {
        group.hidden = group.hasAttribute('data-share') ? !share : !buyout;
        for (const field of group.querySelectorAll('input,select')) field.disabled = group.hidden;
      }
      rates.hidden = !fields.tiered.checked;
      const cents = fields.price.validity.valid ? Math.round(fields.price.valueAsNumber * 100) : NaN;
      const unit = fields.unit.value.slice(1).trim();
      income.textContent = Number.isFinite(cents) ? ' · 原价预计实得 ' + money(Math.round(cents * 8 / 10)) + ' / ' + unit : '';
      if (rates.hidden) return;
      [10, 9, 8].forEach((rate, i) => {
        const cells = rates.tBodies[0].rows[i].cells;
        const discounted = Math.round(cents * rate / 10);
        cells[2].textContent = Number.isFinite(cents) ? money(discounted) : '—';
        cells[3].textContent = Number.isFinite(cents) ? money(Math.round(discounted * 8 / 10)) : '—';
      });
    }
    find('[data-pricing]').oninput = pricing;
    pricing();
    function review() {
      const rows = [
        ['能力包', fields.packName.value.trim()],
        ['版本', fields.ver.value],
        ['代码来源', fields.source.value === 'file' ? filename : fields.source.selectedOptions[0].text],
        ['运行环境', fields.env.value],
        ['入口函数', fields.entry.value.trim()]
      ];
      if (fields.share.checked) {
        rows.push(['按量分成', fields.unit.value + ' · ¥' + fields.price.valueAsNumber.toFixed(2) + (fields.tiered.checked ? ' · 阶梯价' : '')],
          ['新用户免费额度', fields.trial.value]);
      }
      if (fields.buyout.checked) rows.push(['买断底价', fields.floorPrice.value ? '¥' + fields.floorPrice.valueAsNumber.toFixed(2) : '未设置']);
      rows.push(['授权范围', fields.license.value], ['接受议价', fields.offers.value], ['结算账户', fields.account.value]);
      find('[data-summary]').textContent = fields.packName.value.trim() + ' · ' + fields.ver.value;
      const summary = find('.up-review');
      summary.replaceChildren();
      for (const [title, value] of rows) {
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = title;
        dd.textContent = value;
        summary.append(dt,dd);
      }
      fields.accept.checked = false;
    }
    function show(index) {
      step = index;
      report();
      panes.forEach((pane,i) => pane.hidden = i !== step);
      progress.forEach((li,i) => {
        li.classList.toggle('up-past', i < step);
        li.firstElementChild.innerHTML = i < step ? ico('check',15) : String(i+1);
        if (i === step) li.setAttribute('aria-current','step');
        else li.removeAttribute('aria-current');
      });
      form.setAttribute('aria-label', steps[step]);
      prev.hidden = step === 0;
      submit.textContent = step === 4 ? '提交审核' : '下一步';
      if (step === 4) review();
      form.scrollTop = 0;
      form.tabIndex = -1;
      form.focus({preventScroll:true});
    }
    function useFile(name) {
      filename = name;
      help.textContent = name || emptyFile;
      pick.querySelector('b').textContent = name ? '重新选择代码包' : item ? '选择修改后的代码包' : '选择代码包';
      report();
    }
    fields.source.onchange = () => {
      const mode = fields.source.value;
      report();
      find('.up-file').hidden = mode !== 'file';
      find('[data-address]').hidden = mode === 'file';
      find('[data-address] span').textContent = mode === 'git' ? 'Git 仓库地址' : '容器镜像地址';
      fields.address.placeholder = mode === 'git' ? 'https://example.com/team/package.git' : 'registry.example.com/team/package:latest';
      fields.address.value = '';
      fields.env.disabled = mode === 'image';
      fields.env.selectedIndex = mode === 'image' ? 2 : 0;
    };
    pick.onclick = () => fields.archive.click();
    find('[data-sample]').onclick = () => {
      fields.archive.value = '';
      useFile((item?.key || 'package') + '-template.zip');
    };
    function selectFile(file) {
      useFile('');
      if (!file) return;
      if (!/\.(zip|tar\.gz)$/i.test(file.name) || !file.size || file.size > 500*1024**2) {
        fields.archive.value = '';
        return report('请选择不超过 500 MB 的非空 .zip 或 .tar.gz 文件。', pick);
      }
      useFile(file.name);
    }
    fields.archive.onchange = () => selectFile(fields.archive.files[0]);
    const drop = find('.up-file');
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('dragging'); };
    drop.ondragleave = e => { if (!drop.contains(e.relatedTarget)) drop.classList.remove('dragging'); };
    drop.ondrop = e => {
      e.preventDefault();
      drop.classList.remove('dragging');
      fields.archive.value = '';
      if (e.dataTransfer.files.length !== 1) {
        useFile('');
        return report('一次请选择一个代码包。', pick);
      }
      fields.archive.files = e.dataTransfer.files;
      selectFile(fields.archive.files[0]);
    };

    function validate() {
      for (const field of panes[step].querySelectorAll('input,textarea,select')) {
        if (field.required && !field.value.trim()) return report('请填写完整信息。',field);
        if (!field.validity.valid) return report(field.type === 'checkbox' ? '请先勾选协议确认。' : field.validationMessage, field);
      }
      if (step === 0) {
        const name = fields.packName.value.trim();
        if (!item && existsName?.(name)) return report('已有同名能力包，请换个名称或返回列表查看。', fields.packName);
      }
      if (step === 1) {
        const v = parseVersion(fields.ver.value);
        if (!v || (item && (!old || !newer(v,old)))) {
          return report(item ? '请输入高于 ' + item.ver + ' 的新版本号，例如 ' + next + '。' : '请输入有效版本号，例如 v1.0.0。', fields.ver);
        }
        fields.ver.value = 'v' + v.join('.');
        if (fields.source.value === 'file' && !filename) return report('请选择代码包或使用模板包。',pick);
        const address = fields.address.value.trim();
        if (fields.source.value === 'git' && !/^https:\/\/[^\s@/?#]+\/[^\s@?#]+$/i.test(address)) return report('请填写不含访问凭据的 HTTPS 仓库地址。',fields.address);
        if (fields.source.value === 'image' && !/^[\w.-]+(?::\d+)?\/[\w./-]+(?::[\w.-]+)?$/.test(address)) return report('请填写有效的容器镜像地址。',fields.address);
      }
      if (step === 2) {
        for (const field of [fields.incoming, fields.outgoing]) {
          let parsed;
          try { parsed = JSON.parse(field.value) }
          catch { return report('JSON 格式不正确，请检查括号和逗号。',field) }
          if (!parsed || typeof parsed.type !== 'string' || !parsed.type.trim()) return report('请填写包含 type 的 JSON Schema。',field);
          if (contract && field === fields.outgoing) {
            const levels = parsed.properties?.risks?.items?.properties?.level?.enum;
            if (!Array.isArray(levels) || !levels.includes('中')) return report('risks[].level 仍缺少枚举值「中」。',field);
          }
        }
      }
      if (step === 3 && !fields.share.checked && !fields.buyout.checked) {
        return report('请至少选择一种交易方式。', fields.share);
      }
      return true;
    }
    form.oninput = () => { if (!alert.hidden) report() };
    form.onsubmit = event => {
      event.preventDefault();
      if (done || !validate()) return;
      if (step < 4) return show(step+1);
      done = true;
      submit.disabled = true;
      try { localStorage.removeItem(draftKey); } catch {}
      close();
      onSubmit({key:item?.key || '', name:fields.packName.value.trim(), ver:fields.ver.value});
    };
    prev.onclick = () => { if (step > 0) show(step-1) };
    dialog.showModal();
    show(item ? 1 : 0);
  };
})();
