// Each scene is an illustrative crop of the tool in use. Keep the UI at reading size.
const scenes = [
  {
    file: 'reconciliation', description: '财务人员核对订单。账单与流水相差 80 元，差异进入复核。',
    view: `<div class="sm23-ledger sm23-surface">
      <div class="sm23-bar"><b>账单核对</b><span>单号 0821</span></div>
      <div class="sm23-amounts"><span>账单<strong>2,680</strong></span><i aria-hidden="true"></i><span>流水<strong>2,600</strong></span></div>
      <div class="sm23-difference"><span>待复核差异</span><b>¥80.00</b></div>
    </div>`
  },
  {
    file: 'knowledge', description: '客服核查退货条件。答复草稿展示售后政策的章节出处。',
    view: `<div class="sm23-chat">
      <div class="sm23-question">拆封后还能退货吗？</div>
      <div class="sm23-reply sm23-surface"><b>答复草稿</b><p>需核对商品类别与签收时间。</p>
      <div class="sm23-source"><i>1</i> 售后政策 <span>§ 2.1</span></div></div>
    </div>`
  },
  {
    file: 'inspection', description: '系统在门店照片上圈出待检查的货架区域，生成待复查项。',
    view: `<div class="sm23-detection"><span class="sm23-target-label">区域 03</span><i></i></div>
    <div class="sm23-inspection sm23-surface">
      <i class="sm23-frame-icon"></i><div><b>巡检照片复核</b><span>货架陈列 · 需现场确认</span></div><em>待复查</em>
    </div>`
  },
  {
    file: 'contract', description: '团队审阅合同。付款条款中的“尽快支付”被标记为需要明确的期限。',
    view: `<div class="sm23-contract sm23-surface">
      <div class="sm23-bar"><b>服务合同</b><span>4.2</span></div><div class="sm23-ruling"></div>
      <p>交付完成后，甲方应<br><mark>尽快支付</mark>服务费用。</p>
      <div class="sm23-review"><i></i> 付款期限待明确</div>
    </div>`
  },
  {
    file: 'equipment', description: '工程师查看轴承温度的采样波形，三个点超出阈值，等待排查。',
    view: `<div class="sm23-telemetry">
      <div class="sm23-bar"><b>轴承温度</b><span>A-03</span></div>
      <svg class="sm23-chart" viewBox="0 0 210 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 11H210 M0 25H210 M0 40H210" stroke="#8ea6d4" opacity=".25"/>
        <path d="M0 15H210" stroke="#d0a7ff" stroke-dasharray="3 4"/>
        <path class="sm23-line" pathLength="100" d="M0 38 15 34 30 36 44 29 58 30 72 24 87 28 102 25 115 30 130 24 146 24 162 17 176 12 191 10 205 4" fill="none" stroke="#90dcff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="sm23-ticks" fill="#e3c4ff"><circle cx="176" cy="12" r="2.7"/><circle cx="191" cy="10" r="2.7"/><circle cx="205" cy="4" r="2.7"/></g>
      </svg><div class="sm23-alarm"><i></i> 连续 3 点超过阈值</div>
    </div>`
  },
  {
    file: 'marketing', description: '团队整理品牌资料，营销初稿按图文版式排入审核队列。',
    view: `<div class="sm23-draft-stack"><div class="sm23-draft-back"></div>
      <div class="sm23-draft sm23-surface"><div class="sm23-bar"><b>图文初稿</b><span>待品牌审核</span></div>
      <div class="sm23-proof"><div class="sm23-cover"><i></i><i></i><i></i></div>
      <div class="sm23-typeset"><strong>门店上新指南</strong><em></em><em></em><em></em></div></div></div>
    </div>`
  }
];

export function renderSceneMedia(index) {
  const scene = scenes[index] || scenes[0];
  return `<div class="sm23 sm23-${scene.file}" role="img" aria-label="${scene.description}">
    <img class="sm23-photo" src="assets/a23-scenes/${scene.file}.jpg?v=restored-1" loading="lazy" decoding="async" draggable="false" alt="">
    <div class="sm23-content" aria-hidden="true">${scene.view}</div>
  </div>`;
}
