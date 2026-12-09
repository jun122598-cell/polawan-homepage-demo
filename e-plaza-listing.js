/* Both directories use the same text-only card, including filtered results. */
window.createPlazaListing = function createPlazaListing({
  label, title, heading = 'h3', description, fieldLabel, fieldValue, priceLabel, price, priceNote, verified = false, onOpen
}) {
  const card = document.createElement('article');
  card.className = 'plaza-listing';

  function append(parent, tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  append(card, 'span', 'listing-tag', label);
  const titleNode = append(card, heading, 'listing-title', title);
  if (verified) append(titleNode, 'span', 'listing-reviewed', '平台已核');
  append(card, 'p', 'listing-description', description);

  const facts = append(card, 'dl', 'listing-facts', '');
  const statusGroup = append(facts, 'div', '', '');
  append(statusGroup, 'dt', '', fieldLabel);
  append(statusGroup, 'dd', 'listing-value', fieldValue);
  const priceGroup = append(facts, 'div', '', '');
  append(priceGroup, 'dt', '', priceLabel);
  const amount = append(priceGroup, 'dd', 'listing-amount', '');
  let display = (price || '未标价').trim().replace(/(\d)w\b/gi, '$1万');
  display = display.replace(/[¥￥]([\d,]+)/g, (original, digits) => {
    const value = Number(digits.replaceAll(',', ''));
    return value >= 10000 && value % 10000 === 0 ? '¥' + value / 10000 + '万' : original;
  });
  const numeric = display.match(/^(≤\s*|≥\s*)?([¥￥])?([\d,.]+万?(?:\s*[-–~至]\s*[¥￥]?[\d,.]+万?)?)(元?(?:每月起|每年|\/月|\/年|\/件|\/份|起))?(?:[，；](.+))?$/);
  if (numeric) {
    amount.classList.add('listing-quote');
    if (numeric[1] || numeric[2]) append(amount,'span','listing-currency',(numeric[1] || '') + (numeric[2] || ''));
    const number = numeric[3].replace(/\s*[-–~至]\s*[¥￥]?/, '–');
    append(amount,'strong',number.includes('–') ? 'listing-range' : '',number);
    if (numeric[4]) append(amount,'small','listing-unit',numeric[4]);
    if (numeric[5]) append(amount,'small','listing-note',numeric[5]);
  } else {
    amount.textContent = display;
  }
  if (priceNote) append(amount,'small','listing-note',priceNote);

  const action = append(card, 'button', 'listing-details', '查看详情');
  action.type = 'button';
  action.setAttribute('aria-label', '查看详情：' + title);
  action.addEventListener('click', onOpen);
  return card;
};
