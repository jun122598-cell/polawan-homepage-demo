/* Both directories use the same text-only card, including filtered results. */
window.createPlazaListing = function createPlazaListing({
  label, title, heading = 'h3', description, fieldLabel, fieldValue, priceLabel, price, priceNote, onOpen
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

  const meta = append(card, 'div', 'listing-meta', '');
  append(meta, 'span', 'listing-tag', label);
  if (fieldValue && fieldValue !== label) {
    const secondary = append(meta, 'span', 'listing-context', fieldValue);
    secondary.setAttribute('aria-label', fieldLabel + '：' + fieldValue);
  }
  append(card, heading, 'listing-title', title);
  append(card, 'p', 'listing-description', description);

  const facts = append(card, 'dl', 'listing-facts', '');
  append(facts, 'dt', '', priceLabel);
  const amount = append(facts, 'dd', 'listing-amount', '');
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
