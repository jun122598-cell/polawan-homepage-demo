/* Both plaza layouts use the same card for local and public listings. */
window.createDemandCard = (() => {
  const scenes = [
    [/库存盘点|食安巡检/, 'assets/a23-scenes/inspection.jpg'],
    [/要货|补货/, 'assets/demand-scenes/replenishment.webp'],
    [/租赁|二手车|车辆匹配/, 'assets/demand-scenes/rental.webp'],
    [/养老房间/, 'assets/demand-scenes/care.webp'],
    [/健康设备|红外/, 'assets/demand-scenes/health.webp'],
    [/玻璃管/, 'assets/demand-scenes/inspection.webp'],
    [/油纸伞/, 'assets/demand-scenes/umbrella.webp'],
    [/碳纤维|锥孔|排产/, 'assets/a23-scenes/equipment.jpg'],
    [/客服|对话系统|群组/, 'assets/a23-scenes/knowledge.jpg'],
    [/库存|多仓|运输/, 'assets/a-case-cold.jpg'],
    [/SKU|导购/, 'assets/a23-scenes/marketing.jpg'],
    [/合同|签署/, 'assets/a-case-contract.jpg'],
    [/单据|采购|审批/, 'assets/a23-scenes/reconciliation.jpg']
  ];
  const industryImages = {
    '零售服务': 'assets/a-case-store.jpg',
    '门店运营': 'assets/a-case-store.jpg',
    '仓储物流': 'assets/warehouse.jpg',
    '工业制造': 'assets/a23-scenes/equipment.jpg',
    '健康养老': 'assets/demand-scenes/health.webp'
  };
  const template = document.createElement('template');
  template.innerHTML = `
    <article class="card">
      <div class="card-cover"><img alt="" loading="lazy" decoding="async" width="840" height="384"><span class="state"></span></div>
      <div class="card-copy"><span class="card-industry"></span><h4></h4><p></p></div>
      <div class="card-foot"><div><small>项目预算</small><strong></strong></div>
        <button type="button" class="card-detail">查看详情 <span aria-hidden="true">↗</span></button>
      </div>
    </article>`;

  return function createDemandCard(item, showDetail) {
    const article = template.content.firstElementChild.cloneNode(true);
    const image = article.querySelector('img');
    const scene = scenes.find(([pattern]) => pattern.test(item.title));
    image.src = scene?.[1] || industryImages[item.industry] || 'assets/a-opc.jpg';
    const status = article.querySelector('.state');
    status.textContent = item.status;
    status.classList.toggle('open', item.status === '征集中');
    article.querySelector('.card-industry').textContent = item.industry;
    article.querySelector('h4').textContent = item.title;
    article.querySelector('p').textContent = item.summary;
    article.querySelector('strong').textContent = item.budget;
    const button = article.querySelector('.card-detail');
    button.setAttribute('aria-label', '查看详情：' + item.title);
    button.addEventListener('click', () => showDetail(item));
    return article;
  };
})();
