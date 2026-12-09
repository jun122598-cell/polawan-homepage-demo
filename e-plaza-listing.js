/* Both directories use the same text-only card, including filtered results. */
window.createPlazaListing = function createPlazaListing({
  label, title, heading = 'h3', description, fieldLabel, fieldValue, priceLabel, price, onOpen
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
  append(card, heading, 'listing-title', title);
  append(card, 'p', 'listing-description', description);

  const fields = document.createElement('dl');
  fields.className = 'listing-facts';
  card.append(fields);
  function field(name, value, className) {
    const group = document.createElement('div');
    append(group, 'dt', '', name);
    append(group, 'dd', className, value);
    fields.append(group);
  }
  field(fieldLabel, fieldValue, '');
  field(priceLabel, price || '未标价', /\d/.test(price || '') ? 'listing-price' : '');

  const action = append(card, 'button', 'listing-details', '查看详情');
  action.type = 'button';
  action.setAttribute('aria-label', '查看详情：' + title);
  action.addEventListener('click', onOpen);
  return card;
};
