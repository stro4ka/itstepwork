'use strict';
// Заміни ID фото на власні (або повні URL) у масиві PRODUCTS — img
const ph = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=70`;
const L = ['S', 'M', 'L', 'XL'], P = ['S', 'M', 'L', 'XL'], SH = ['M', 'L', 'XL'];
const PRODUCTS = [
  { id: 1, name: 'Футболка Oversize Basic', cat: 'Футболки', price: 799, sizes: L, img: ph('1521572163474-6864f9cf17ab'), pop: 1, desc: 'Щільна бавовна 220 г/м², вільний крій, мінімалістичний принт на спині.' },
  { id: 2, name: 'Футболка Graphic Street', cat: 'Футболки', price: 899, sizes: L, img: ph('1503342217505-b0a15ec3261c'), new: 1, desc: 'Футболка з великим графічним принтом. М’яка тканина, що не сідає після прання.' },
  { id: 3, name: 'Футболка Boxy Fit', cat: 'Футболки', price: 849, sizes: L, img: ph('1576566588028-4147f3842f27'), desc: 'Укорочений боксі-крій з опущеною лінією плеча.' },
  { id: 4, name: 'Худі Heavy Black', cat: 'Худі', price: 1899, sizes: L, img: ph('1556821840-3a63f95609a7'), pop: 1, desc: 'Щільне худі з начосом, капюшон на два шари, кишеня-кенгуру.' },
  { id: 5, name: 'Худі Concrete Grey', cat: 'Худі', price: 1999, sizes: L, img: ph('1620799140408-edc6dcb6d633'), new: 1, desc: 'Сірий меланж, оверсайз силует, вишите лого DISTRICT.' },
  { id: 6, name: 'Худі Zip Urban', cat: 'Худі', price: 2199, sizes: L, img: ph('1578587018452-892bacefd3f2'), desc: 'Худі на блискавці з металевою фурнітурою та боковими кишенями.' },
  { id: 7, name: 'Штани Cargo Wide', cat: 'Штани', price: 1799, sizes: P, img: ph('1624378439575-d8705ad7ae80'), pop: 1, desc: 'Широкі карго з накладними кишенями та регульованими манжетами.' },
  { id: 8, name: 'Джинси Baggy Washed', cat: 'Штани', price: 2099, sizes: P, img: ph('1542272604-787c3835535d'), new: 1, desc: 'Вільні джинси з ефектом вареного денiму.' },
  { id: 9, name: 'Джогери Essential', cat: 'Штани', price: 1299, sizes: P, img: ph('1552902865-b72c031ac5ea'), desc: 'Трикотажні джогери для щоденного носіння.' },
  { id: 10, name: 'Куртка Puffer Night', cat: 'Куртки', price: 3999, sizes: L, img: ph('1551028719-00167b16eac5'), pop: 1, desc: 'Зимовий пуховик з високим коміром та водовідштовхувальним покриттям.' },
  { id: 11, name: 'Куртка Bomber Core', cat: 'Куртки', price: 2999, sizes: L, img: ph('1591047139829-d91aecb6caea'), new: 1, desc: 'Класичний бомбер з трикотажними манжетами.' },
  { id: 12, name: 'Вітровка Tech Shell', cat: 'Куртки', price: 2599, sizes: L, img: ph('1544923246-77307dd654cb'), desc: 'Легка вітровка з мембраною та капюшоном.' },
  { id: 13, name: 'Кепка District Logo', cat: 'Аксесуари', price: 599, sizes: [], img: ph('1588850561407-ed78c282e89b'), pop: 1, desc: 'Шестипанельна кепка з вишитим логотипом, регульований ремінець.' },
  { id: 14, name: 'Рюкзак Urban Pack', cat: 'Аксесуари', price: 1499, sizes: [], img: ph('1553062407-98eeb64c6a62'), new: 1, desc: 'Місткий рюкзак 22 л з відділенням для ноутбука.' },
  { id: 15, name: 'Шапка Beanie Rib', cat: 'Аксесуари', price: 499, sizes: [], img: ph('1576871337632-b9aef4c17ab9'), desc: 'Тепла шапка в рубчик, універсальний розмір.' },
  { id: 16, name: 'Шарф Knit Mono', cat: 'Аксесуари', price: 699, sizes: [], img: ph('1520903920243-00d872a2d1c9'), new: 1, desc: 'В’язаний шарф у монохромній гамі.' }
];
const $ = s => document.querySelector(s);
const money = n => n.toLocaleString('uk-UA') + ' ₴';
const fallback = n => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="100%" height="100%" fill="#e5e5e5"/><text x="50%" y="50%" font-family="Arial" font-size="28" font-weight="700" fill="#777" text-anchor="middle">${n}</text></svg>`);
let cart = [];
try { cart = JSON.parse(localStorage.getItem('district_cart')) || []; } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem('district_cart', JSON.stringify(cart)); } catch (e) {} };
const byId = id => PRODUCTS.find(p => p.id === id);
cart = cart.filter(c => c && byId(c.id) && c.qty > 0);

function img(p) { return `<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback(p.name)}'">`; }
function card(p) {
  return `<article class="card" data-id="${p.id}"><div class="im">${img(p)}</div>
  <div class="cat">${p.cat}</div><h3>${p.name}</h3>
  <div class="sz">${p.sizes.length ? p.sizes.join(' · ') : 'Універсальний розмір'}</div>
  <div class="row"><span class="pr">${money(p.price)}</span><button class="add" data-add="${p.id}">У кошик</button></div></article>`;
}

// Каталог і фільтри
const state = { q: '', cat: '', size: '', price: 0, sort: '' };
function initFilters() {
  $('#cat').innerHTML = '<option value="">Усі категорії</option>' + [...new Set(PRODUCTS.map(p => p.cat))].map(c => `<option>${c}</option>`).join('');
  $('#size').innerHTML = '<option value="">Усі розміри</option>' + ['S', 'M', 'L', 'XL'].map(s => `<option>${s}</option>`).join('');
  ['q', 'cat', 'size', 'price', 'sort'].forEach(k => $('#' + k).addEventListener('input', e => { state[k] = k === 'price' ? +e.target.value : e.target.value; renderCatalog(); }));
  $('#reset').onclick = () => { Object.assign(state, { q: '', cat: '', size: '', price: 0, sort: '' }); ['q', 'cat', 'size', 'price', 'sort'].forEach(k => $('#' + k).value = k === 'price' ? '0' : ''); renderCatalog(); };
}
function renderCatalog() {
  let list = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(state.q.trim().toLowerCase()) &&
    (!state.cat || p.cat === state.cat) &&
    (!state.size || p.sizes.includes(state.size)) &&
    (!state.price || p.price <= state.price));
  if (state.sort) list.sort((a, b) => state.sort === 'asc' ? a.price - b.price : b.price - a.price);
  $('#catalogGrid').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
}

// Кошик
function addToCart(id, size, qty) {
  const it = cart.find(c => c.id === id && c.size === size);
  it ? it.qty += qty : cart.push({ id, size, qty });
  save(); renderCart(); toast(`«${byId(id).name}» додано до кошика`);
}
function renderCart() {
  const n = cart.reduce((s, c) => s + c.qty, 0);
  $('#cartCount').textContent = n;
  $('#cartItems').innerHTML = cart.length ? cart.map((c, i) => {
    const p = byId(c.id);
    return `<div class="ci">${img(p)}<div><h4>${p.name}</h4><small>${c.size ? 'Розмір: ' + c.size + ' · ' : ''}${money(p.price)}</small>
    <div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${c.qty}</span><button data-q="${i}" data-d="1">+</button></div></div>
    <div><b>${money(p.price * c.qty)}</b><br><button class="rm" data-rm="${i}">Видалити</button></div></div>`;
  }).join('') : '<p class="empty">Ваш кошик порожній</p>';
  $('#total').textContent = money(cart.reduce((s, c) => s + byId(c.id).price * c.qty, 0));
  if (typeof renderCheckout === 'function' && coEl.classList.contains('on')) renderCheckout();
}
function openCart(on) { $('#drawer').classList.toggle('on', on); $('#overlay').classList.toggle('on', on); }

// Сторінка товару (модальне вікно)
function openProduct(id) {
  const p = byId(id); let size = '', qty = 1;
  $('#mbox').innerHTML = `<button class="x" id="mx">✕</button>${img(p)}<div class="mi"><div class="cat">${p.cat}</div><h2>${p.name}</h2><div class="pr">${money(p.price)}</div><p>${p.desc}</p>
  ${p.sizes.length ? `<div><b>Розмір</b><div class="sizes">${p.sizes.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div></div>` : ''}
  <div class="qty"><b>Кількість</b><button id="mminus">−</button><span id="mq">1</span><button id="mplus">+</button></div>
  <div class="err" id="err"></div><button class="btn" id="madd">Додати в кошик</button></div>`;
  $('#modal').classList.add('on');
  $('#mx').onclick = closeModal;
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { size = b.dataset.s; document.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('sel', x === b)); $('#err').textContent = ''; });
  $('#mminus').onclick = () => { qty = Math.max(1, qty - 1); $('#mq').textContent = qty; };
  $('#mplus').onclick = () => { qty = Math.min(10, qty + 1); $('#mq').textContent = qty; };
  $('#madd').onclick = () => {
    if (p.sizes.length && !size) { $('#err').textContent = 'Оберіть розмір перед додаванням'; return; }
    addToCart(p.id, size, qty); closeModal();
  };
}
const closeModal = () => $('#modal').classList.remove('on');
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

// Події
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.stopPropagation(); const p = byId(+add.dataset.add); p.sizes.length ? openProduct(p.id) : addToCart(p.id, '', 1); return; }
  const c = e.target.closest('.card'); if (c) openProduct(+c.dataset.id);
  const q = e.target.closest('[data-q]');
  if (q) { const it = cart[+q.dataset.q]; it.qty += +q.dataset.d; if (it.qty < 1) cart.splice(+q.dataset.q, 1); save(); renderCart(); }
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart.splice(+rm.dataset.rm, 1); save(); renderCart(); }
});
$('#cartBtn').onclick = () => openCart(true);
$('#closeCart').onclick = $('#overlay').onclick = () => openCart(false);
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); openCart(false); } });
$('#burger').onclick = () => $('#nav').classList.toggle('on');
$('#nav').onclick = () => $('#nav').classList.remove('on');
$('#searchBtn').onclick = () => { location.hash = '#catalog'; setTimeout(() => $('#q').focus(), 400); };
// Оформлення замовлення
const coEl = $('#coModal'), coForm = $('#coForm');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DELIVERY = {
  np_branch: { label: 'Нова пошта — відділення', field: 'Номер відділення', ph: 'Напр.: Відділення №12' },
  np_locker: { label: 'Нова пошта — поштомат', field: 'Номер поштомата', ph: 'Напр.: Поштомат №4501' },
  courier: { label: 'Кур’єр Нова пошта', field: 'Адреса доставки', ph: 'Вулиця, будинок, квартира' }
};
const PAYMENT = { online: 'Онлайн (карткою)', cod: 'При отриманні' };
const cartTotal = () => cart.reduce((s, c) => s + byId(c.id).price * c.qty, 0);
const radio = n => coForm.querySelector(`input[name="${n}"]:checked`).value;

function normPhone(v) {
  if (!/^[+\d\s()\-]+$/.test(v)) return null;
  let d = v.replace(/\D/g, '');
  if (d.length === 10 && d[0] === '0') d = '38' + d;
  return /^380\d{9}$/.test(d) ? '+' + d : null;
}
const NAME = String.raw`\p{L}[\p{L}'’ʼ\-]+`;
const validators = {
  name: v => !v ? 'Вкажіть ім’я та прізвище' : new RegExp(`^${NAME}(?:\\s+${NAME})+$`, 'u').test(v) ? '' : 'Введіть ім’я та прізвище через пробіл (лише літери)',
  phone: v => !v ? 'Вкажіть номер телефону' : normPhone(v) ? '' : 'Невірний номер. Приклад: +380501234567 або 0501234567',
  email: v => !v ? 'Вкажіть email' : /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(v) ? '' : 'Невірний email. Приклад: name@example.com',
  city: v => !v ? 'Вкажіть місто' : /^\p{L}[\p{L}\s.'’ʼ\-]+$/u.test(v) ? '' : 'Назва міста має містити лише літери (мінімум 2)',
  point: v => {
    const d = radio('delivery');
    if (!v) return d === 'courier' ? 'Вкажіть адресу доставки' : d === 'np_locker' ? 'Вкажіть номер поштомата' : 'Вкажіть номер відділення';
    if (d === 'courier') return v.length >= 5 && /\d/.test(v) ? '' : 'Вкажіть повну адресу: вулиця та номер будинку';
    return /\d/.test(v) ? '' : 'Вкажіть номер (цифрами)';
  }
};
const FIELDS = Object.keys(validators);
function checkField(k) {
  const input = $('#' + k), msg = validators[k](input.value.trim());
  $('#f-' + k).classList.toggle('bad', !!msg);
  $('#e-' + k).textContent = msg;
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return msg;
}
function syncDelivery() {
  const d = DELIVERY[radio('delivery')];
  $('#pointLbl').textContent = d.field; $('#point').placeholder = d.ph;
}

function renderCheckout() {
  const empty = !cart.length;
  $('#coWarn').hidden = !empty;
  $('#coSubmit').disabled = empty;
  $('#coItems').innerHTML = cart.map((c, i) => {
    const p = byId(c.id);
    return `<div class="co-it">${img(p)}<div><h4>${p.name}</h4><small>${c.size ? 'Розмір: ' + c.size : 'Універсальний розмір'}</small><small>${money(p.price)} × ${c.qty}</small>
    <div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Менше">−</button><span>${c.qty}</span><button type="button" data-q="${i}" data-d="1" aria-label="Більше">+</button></div></div>
    <div class="co-lt"><b>${money(p.price * c.qty)}</b><br><button type="button" class="rm" data-rm="${i}">Видалити</button></div></div>`;
  }).join('');
  $('#coTotal').textContent = money(cartTotal());
}
function openCo() {
  $('#coFormView').hidden = false; $('#coDone').hidden = true;
  renderCheckout(); syncDelivery();
  coEl.classList.add('on');
  setTimeout(() => $('#name').focus(), 300);
}
const closeCo = () => coEl.classList.remove('on');
function goCatalog() { closeCo(); $('#catalog').scrollIntoView({ behavior: 'smooth' }); }

function saveOrder(o) {
  try {
    let list = JSON.parse(localStorage.getItem('district_orders')) || [];
    if (!Array.isArray(list)) list = [];
    list.push(o); localStorage.setItem('district_orders', JSON.stringify(list));
    return true;
  } catch (e) { return false; }
}
function showDone(o) {
  $('#coFormView').hidden = true; $('#coDone').hidden = false;
  $('#coDoneMsg').innerHTML = `Номер замовлення: <b>${esc(o.id)}</b>. Підтвердження надійде на ${esc(o.customer.email)}.`;
  $('#coRecap').innerHTML = o.items.map(i => `<div><span>${esc(i.name)}${i.size ? ' · ' + esc(i.size) : ''} × ${i.qty}</span><b>${money(i.price * i.qty)}</b></div>`).join('') +
    `<div class="tot"><span>Разом</span><b>${money(o.total)}</b></div>` +
    `<p>${esc(o.delivery.label)}: ${esc(o.customer.city)}, ${esc(o.delivery.point)}<br>Оплата: ${esc(o.payment)}</p>`;
  coEl.querySelector('.cbox').scrollTop = 0;
}
coForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!cart.length) { renderCheckout(); return toast('Кошик порожній'); }
  const bad = FIELDS.filter(k => checkField(k));
  if (bad.length) { $('#' + bad[0]).focus(); return toast('Перевірте виділені поля'); }
  const d = radio('delivery'), now = new Date();
  const order = {
    id: 'DS-' + now.toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000),
    date: now.toISOString(),
    customer: { name: $('#name').value.trim(), phone: normPhone($('#phone').value.trim()), email: $('#email').value.trim(), city: $('#city').value.trim() },
    delivery: { type: d, label: DELIVERY[d].label, point: $('#point').value.trim() },
    payment: PAYMENT[radio('payment')], comment: $('#comment').value.trim(),
    items: cart.map(c => { const p = byId(c.id); return { id: p.id, name: p.name, size: c.size, qty: c.qty, price: p.price }; }),
    total: cartTotal()
  };
  saveOrder(order);
  cart = []; save(); renderCart();      // кошик очищується лише після успішного оформлення
  coForm.reset(); FIELDS.forEach(k => { $('#f-' + k).classList.remove('bad'); $('#e-' + k).textContent = ''; $('#' + k).removeAttribute('aria-invalid'); }); syncDelivery();
  showDone(order);
});
FIELDS.forEach(k => {
  $('#' + k).addEventListener('blur', () => { if ($('#' + k).value.trim() || $('#f-' + k).classList.contains('bad')) checkField(k); });
  $('#' + k).addEventListener('input', () => { if ($('#f-' + k).classList.contains('bad')) checkField(k); });
});
coForm.querySelectorAll('input[name="delivery"]').forEach(r => r.addEventListener('change', () => { syncDelivery(); if ($('#f-point').classList.contains('bad') || $('#point').value.trim()) checkField('point'); }));
$('#coClose').onclick = closeCo;
$('#coBack').onclick = goCatalog;
$('#coToCatalog').onclick = goCatalog;
coEl.onclick = e => { if (e.target === coEl) closeCo(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCo(); });
$('#checkout').onclick = () => {
  if (!cart.length) return toast('Кошик порожній');
  openCart(false); openCo();
};

// Старт
initFilters();
$('#popular').innerHTML = PRODUCTS.filter(p => p.pop).slice(0, 4).map(card).join('');
$('#newest').innerHTML = PRODUCTS.filter(p => p.new).slice(0, 4).map(card).join('');
renderCatalog(); renderCart();
const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add('vis'), io.unobserve(x.target))), { threshold: .08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Тема: світла / темна
const themeBtn = $('#themeBtn');
const syncThemeIcon = () => { themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾'; };
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('district_theme', t); } catch (e) {}
  syncThemeIcon();
};
syncThemeIcon();
