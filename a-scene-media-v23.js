const scenes = [
  {
    file: 'reconciliation',
    description: '计算器与票据的俯拍图。账单金额 2,680 元，流水金额 2,600 元，相差 80 元。',
    view: `<div class="sm23-ledger sm23-paper">
      <div class="sm23-pair"><span>账单 <b>2,680</b></span><i aria-hidden="true">→</i><span>流水 <b>2,600</b></span></div>
      <div class="sm23-difference"><span>待核差额</span><strong>¥80.00</strong></div>
    </div>`
  },
  {
    file: 'knowledge',
    description: '薄荷色耳机和客服手册。客服根据售后政策核对拆封商品的退货条件。',
    view: `<div class="sm23-chat">
      <div class="sm23-question">拆封后能退吗？</div>
      <div class="sm23-answer sm23-paper"><b>需核对商品类别与签收时间。</b><span class="sm23-reference">售后政策 · § 2.1</span></div>
    </div>`
  },
  {
    file: 'inspection',
    description: '浅色货架的缩微场景。取景框标出需现场复核的陈列区域。',
    view: `<div class="sm23-finder"><span>区域 03</span><i></i></div>
      <div class="sm23-observation sm23-paper"><i></i><div><b>陈列复核</b><span>货架位置待确认</span></div></div>`
  },
  {
    file: 'contract',
    description: '金属笔与层叠的合同纸张。条款中的“尽快支付”标为待明确的付款期限。',
    view: `<div class="sm23-clause sm23-paper">
      <span>付款条款 · § 4.2</span>
      <p>甲方应<mark>尽快支付</mark>服务费用。</p>
      <small>付款期限待明确</small>
    </div>`
  },
  {
    file: 'equipment',
    description: '银色涡轮轴承。温度曲线显示末端三个采样点超过阈值。',
    view: `<div class="sm23-reading sm23-paper">
      <div class="sm23-reading-head"><b>轴承温度</b><span>A-03</span></div>
      <svg class="sm23-wave" viewBox="0 0 150 30" preserveAspectRatio="none" aria-hidden="true">
        <path class="sm23-grid" d="M0 25H150 M0 15H150"/>
        <path class="sm23-limit" d="M0 10H150"/>
        <path class="sm23-trace" pathLength="100" d="M1 24 12 22 20 24 29 19 39 21 48 18 58 20 69 15 79 18 90 14 98 16 107 12 117 13 128 8 138 7 148 3"/>
        <g class="sm23-peaks"><circle cx="128" cy="8" r="1.9"/><circle cx="138" cy="7" r="1.9"/><circle cx="148" cy="3" r="1.9"/></g>
      </svg>
      <span class="sm23-readout">连续 3 点超阈值</span>
    </div>`
  },
  {
    file: 'marketing',
    description: '珊瑚色新品摄影台。商品图和新品标题排成待校对的图文初稿。',
    view: `<div class="sm23-proof sm23-paper">
      <span class="sm23-proof-label">图文初稿</span><b>门店上新指南</b>
      <div class="sm23-lines"><i></i><i></i></div>
      <span class="sm23-proof-status">待品牌校对</span>
    </div>`
  }
];

export function renderSceneMedia(index) {
  const scene = scenes[index] || scenes[0];
  return `<div class="sm23 sm23-${scene.file}">
    <img class="sm23-photo" src="assets/a23-scenes/${scene.file}.jpg?v=studio-1" loading="lazy" decoding="async" draggable="false" alt="${scene.description}">
    <div class="sm23-content" aria-hidden="true">${scene.view}</div>
  </div>`;
}
