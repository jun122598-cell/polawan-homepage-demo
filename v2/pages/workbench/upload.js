/* Shared by the overview and package list. All inputs stay in this dialog. */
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

  window.pwUpload = function({tree, panel, close, ico, onSubmit, existsName}, item) {
    const old = item && parseVersion(item.ver);
    const next = old ? 'v' + [old[0], old[1], (old[2] || 0)+1].join('.') : 'v1.0.0';
    const contract = item?.key === 'contract';
    const [intro, inputKey, outputKey] = examples[item?.key] || ['', 'input', 'output'];
    const body = `
      <form data-upload method="dialog" autocomplete="off" novalidate>
        <div class="up-head">
          <div class="pair"><h3 aria-live="polite" tabindex="-1"></h3><span data-counter></span></div>
          <ol aria-label="提交流程">${steps.map(name=>`<li>${name}</li>`).join('')}</ol>
        </div>
        <div data-pane hidden>
          <label class="field">能力包名称<input name="packName" maxlength="64" placeholder="例如，会议纪要助手" required></label>
          <label class="field">一句话介绍<input name="intro" maxlength="160" required placeholder="说明使用场景、输入和输出"></label>
          <div class="fields">
            <label class="field">分类<select name="category"><option>数据分析</option><option>AI 生成</option><option>需求与交付</option><option>智能体</option><option>企业连接器</option></select></label>
            <label class="field">标签（选填）<input name="tags" placeholder="多个标签用逗号分隔" maxlength="100"></label>
          </div>
          <label class="field">能力详情（选填）<textarea name="description" rows="4" placeholder="适用场景、输入输出示例和使用限制"></textarea></label>
          <div class="note"><b>提交前准备</b><p>请准备代码包、接口定义和定价信息。提交后，平台将依次拆包、审核和组装。</p></div>
        </div>
        <div data-pane hidden>
          ${item ? '<div class="up-fix"><b></b><p></p><p></p></div>' : ''}
          <div class="fields">
            <label class="field">提交方式<select name="source"><option value="file">本地代码包</option><option value="git">Git 仓库</option><option value="image">容器镜像</option></select></label>
            <label class="field">${item ? '新版本号' : '版本号'}<input name="ver" maxlength="22" required></label>
          </div>
          <div class="up-file">
            <input type="file" name="archive" hidden accept=".zip,.tar.gz" aria-label="本地代码包">
            <button data-pick type="button">${ico('upload',26)}<b>选择${item ? '修改后的' : ''}代码包</b><small aria-live="polite">支持 .zip 和 .tar.gz，最大 500 MB</small></button>
            <button data-sample type="button">使用示例包</button>
          </div>
          <label class="field" data-address hidden><span></span><input name="address" maxlength="256" autocomplete="off" spellcheck="false"><small>只填写示例地址，请勿输入账号、密码或令牌。</small></label>
          <div class="fields">
            <label class="field">运行环境<select name="env"><option>Python 3.11</option><option>Node 20</option><option disabled>自定义镜像</option></select></label>
            <label class="field">入口函数<input name="entry" value="handler.run" maxlength="100" required></label>
          </div>
          <label class="field">依赖声明（选填）<input name="deps" placeholder="例如，requirements.txt 随包提交"></label>
        </div>
        <div data-pane hidden>
          <p>请核对输入与输出的 JSON Schema，确保与代码包一致。${contract ? '输出示例已包含风险等级「中」。' : ''}</p>
          <label class="field">输入 Schema<textarea name="incoming" rows="5" spellcheck="false" required></textarea></label>
          <label class="field">输出 Schema<textarea name="outgoing" rows="6" spellcheck="false" required></textarea></label>
          <div class="fields">
            <label class="field">超时（秒）<input name="timeout" type="number" min="1" max="60" value="30" required></label>
            <label class="field">并发上限<input name="concurrency" type="number" min="1" value="20" required></label>
          </div>
          <label class="field">重复请求处理<select name="dedup"><option>按 request_id 去重</option><option>不去重</option></select></label>
        </div>
        <div data-pane hidden>
          <div class="fields">
            <label class="field">计费单位<select name="unit"><option>按次</option><option>按 Token</option><option>按秒</option><option>按张 / 页</option><option>按月</option></select></label>
            <label class="field">单价（元）<input name="price" type="number" min="0" step="0.01" value="0.50" required></label>
          </div>
          <label class="field">结算账户<select name="account"><option>已实名账户 · 示例</option></select></label>
          <div class="note"><b>开发者分成 80%</b><p>平台收取 20% 服务费，失败和超时的调用不计费。实际收益以每月账单为准。</p></div>
        </div>
        <div data-pane hidden>
          <dl class="up-review"></dl>
          <div class="note"><b>提交后会发生什么？</b><p>新版本依次经过拆包、审核和组装，全部通过后才会上架。${item ? '原版本记录将保留。' : ''}</p></div>
          <label class="up-accept"><input name="accept" type="checkbox" required><span>${item ? '我已核对修复项和新版本，' : ''}我已阅读并同意《开发者协议》和《能力包上架规范》（演示）</span></label>
        </div>
        <small>仅供演示。不会上传文件、连接仓库或产生费用。</small>
        <p role="alert" hidden></p>
      </form>`;
    const actions = '<button type="button" class="outline" data-prev>上一步</button><button type="button" class="primary" data-next>下一步</button>';
    panel(item ? '修改并重新上传' : '提交能力包', body, actions);

    // Each instance owns only newly mounted elements, no global event handlers.
    const form = tree.querySelector('#drawer form[data-upload]');
    const sheet = form.closest('.sheet');
    const find = selector => sheet.querySelector(selector);
    const fields = form.elements;
    const panes = form.querySelectorAll('[data-pane]');
    const progress = form.querySelectorAll('li');
    const alert = find('[role=alert]');
    const pick = find('[data-pick]');
    const help = pick.querySelector('small');
    const emptyFile = help.textContent;
    const prev = find('[data-prev]');
    const submit = find('[data-next]');
    const cancel = find('.bottom [data-act="close"]');
    if (cancel) {
      cancel.removeAttribute('data-act');
      cancel.textContent = '取消';
      cancel.onclick = () => close();
    }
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

    function report(message='', field) {
      alert.hidden = !message;
      alert.textContent = message;
      form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
      if (field) {
        field.setAttribute('aria-invalid','true');
        const group = field.closest('.fields, .up-file') || field.closest('label');
        group.after(alert);
        field.focus();
        alert.scrollIntoView({block:'nearest'});
      }
    }
    function review() {
      const rows = [
        ['能力包', fields.packName.value.trim()],
        ['版本', fields.ver.value],
        ['代码来源', fields.source.value === 'file' ? filename : fields.source.selectedOptions[0].text],
        ['运行环境', fields.env.value],
        ['入口函数', fields.entry.value.trim()],
        ['定价', fields.unit.value + ' · ¥' + fields.price.valueAsNumber.toFixed(2)],
        ['结算账户', fields.account.value]
      ];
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
        if (i === step) li.setAttribute('aria-current','step');
        else li.removeAttribute('aria-current');
      });
      find('[data-counter]').textContent = '0' + (step+1) + ' / 05';
      find('.up-head h3').textContent = steps[step];
      prev.hidden = step === 0;
      submit.textContent = step === 4 ? '提交审核' : '下一步';
      if (step === 4) review();
      sheet.closest('dialog').scrollTop = 0;
      find('.up-head h3').focus({preventScroll:true});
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
      useFile((item?.key || 'package') + '-demo.zip');
    };
    fields.archive.onchange = () => {
      const file = fields.archive.files[0];
      useFile('');
      if (!file) return;
      if (!/\.(zip|tar\.gz)$/i.test(file.name) || !file.size || file.size > 500*1024**2) {
        fields.archive.value = '';
        return report('请选择不超过 500 MB 的非空 .zip 或 .tar.gz 文件。', pick);
      }
      useFile(file.name);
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
        if (fields.source.value === 'file' && !filename) return report('请选择代码包或使用示例包。',pick);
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
      return true;
    }
    form.oninput = () => { if (!alert.hidden) report() };
    form.onsubmit = event => {
      event.preventDefault();
      if (done || !validate()) return;
      if (step < 4) return show(step+1);
      done = true;
      submit.disabled = true;
      onSubmit({key:item?.key || '', name:fields.packName.value.trim(), ver:fields.ver.value});
    };
    prev.onclick = () => { if (step > 0) show(step-1) };
    submit.onclick = () => form.requestSubmit();
    show(item ? 1 : 0);
  };
})();
