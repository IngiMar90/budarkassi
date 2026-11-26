import { PRODUCTS, money, formatNumber, validAmount, total, addItem, setQuantity, payment, changeBreakdown, catalogPage } from './pos.mjs';
import { illustration } from './product-art.mjs';

const $ = id => document.getElementById(id);
const safeRead = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
const safeWrite = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The register also works without browser storage. */ } };
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const savedSerial = safeRead('budarkassi-serial', 1);
let serial = Number.isSafeInteger(savedSerial) && savedSerial > 0 ? savedSerial : 1;
let easy = safeRead('budarkassi-easy', false) === true;
let sound = safeRead('budarkassi-sound', true) !== false;
let cart = [], selected = null, category = 'Allt', entry = '', nextQty = 1, entryMode = 'price';
let confirmAction = null, toastTimer, audioContext;
let productPage = 0;
let lastReceipt = safeRead('budarkassi-last-receipt', null);
if (lastReceipt) {
  try {
    if (!Array.isArray(lastReceipt.items) || lastReceipt.items.length > 200 || !Number.isSafeInteger(lastReceipt.serial) || !Number.isFinite(new Date(lastReceipt.date).getTime())) throw new Error();
    lastReceipt.items.forEach(item => { if (typeof item.name !== 'string' || !validAmount(item.price) || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99) throw new Error(); });
    const validated = payment(lastReceipt.items, lastReceipt.method, lastReceipt.received);
    lastReceipt = { ...validated, date: lastReceipt.date, serial: lastReceipt.serial };
  } catch { lastReceipt = null; }
}

const productPrice = product => easy ? product.easy : product.price;
const catalog = () => PRODUCTS.map(product => ({ ...product, price: productPrice(product) }));

function beep(kind = 'scan') {
  if (!sound) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    const playTone = (frequency, at, length) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.045, at + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(at); oscillator.stop(at + length);
    };
    playTone(kind === 'paid' ? 784 : 1047, audioContext.currentTime, .085);
    if (kind === 'paid') playTone(1047, audioContext.currentTime + .1, .16);
  } catch { /* Muted or unavailable audio never blocks a transaction. */ }
}
function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('visible'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 3400);
}
function status(message) { $('status').textContent = message; }
function renderProducts() {
  const result = catalogPage(catalog(), { category, query: $('search').value, page: productPage });
  productPage = result.page;
  $('product-count').textContent = `${result.count} ${result.count === 1 ? 'vara' : 'vörur'}`;
  $('products').innerHTML = result.items.length ? result.items.map(product => `<button class="product" data-product="${product.id}" title="${product.name}" aria-label="${product.name}, ${money(product.price)}" style="--product-bg:${product.color}"><span class="product-art">${illustration(product)}</span><span class="product-code">${product.id}</span><span class="product-name">${product.name}</span><span class="product-bottom"><span class="product-detail">${product.detail}</span><span class="product-price">${money(product.price)}</span></span></button>`).join('') : '<p class="empty-search">Engin vara fannst.<br>Prófaðu annað heiti eða vörunúmer.</p>';
  $('page-info').textContent = `Síða ${result.page + 1} af ${result.pages}`;
  $('page-range').textContent = `${result.start}–${result.end} af ${result.count}`;
  $('previous-products').disabled = result.page === 0;
  $('next-products').disabled = result.page >= result.pages - 1;
  $('products').scrollTop = 0;
  $('normal-prices').setAttribute('aria-pressed', String(!easy));
  $('easy-prices').setAttribute('aria-pressed', String(easy));
}
function renderCategories() {
  $('categories').innerHTML = ['Allt', ...new Set(PRODUCTS.map(product => product.category))].map(name => `<button data-category="${name}" aria-pressed="${category === name}">${name}</button>`).join('');
}
function renderCart() {
  if (!cart.some(item => item.id === selected)) selected = cart.at(-1)?.id ?? null;
  $('cart').innerHTML = cart.length ? cart.map(item => `<button class="cart-row" data-cart-id="${item.id}" aria-pressed="${item.id === selected}" aria-label="${escape(item.name)}, ${item.qty} stykki, ${money(item.qty * item.price)}"><span><strong>${escape(item.name)}</strong><small>${item.qty} × ${money(item.price)}</small></span><span>${money(item.qty * item.price)}</span></button>`).join('') : '<div class="empty-cart"><svg viewBox="0 0 64 70" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 6h34v57l-6-4-6 4-5-4-5 4-6-4-6 4z"/><path d="M23 20h18M23 28h18M23 36h10M23 48h18"/></svg><strong>Engar vörur enn</strong><p>Veldu vöru vinstra megin til að hefja viðskipti.</p></div>';
  $('total').textContent = money(total(cart));
  $('item-count').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  $('sale-number').textContent = `Kvittun #${String(serial).padStart(4, '0')}`;
  const item = cart.find(item => item.id === selected);
  $('selection-label').textContent = item ? `${item.qty} × ${item.name}` : 'Veldu línu til að breyta';
  for (const id of ['decrease', 'increase', 'remove']) $(id).disabled = !item;
  $('increase').disabled = !item || item.qty >= 99;
  $('pay-cash').disabled = !cart.length;
  $('pay-card').disabled = !cart.length;
  $('new-sale').disabled = !cart.length;
  $('last-receipt').disabled = !lastReceipt;
}
function renderEntry() {
  $('entry').textContent = entry ? formatNumber(Number(entry)) : '0';
  $('entry-label').textContent = entryMode === 'quantity' ? 'INNSLÁTTUR · FJÖLDI' : 'INNSLÁTTUR · VERÐ';
  $('quantity-status').textContent = `${nextQty} × næsta vara`;
  $('quantity').setAttribute('aria-pressed', String(entryMode === 'quantity'));
  $('keypad-hint').textContent = entryMode === 'quantity' ? 'Sláðu inn fjölda og ýttu á OK.' : 'Sláðu inn verð og ýttu á OK.';
}
function addProduct(product) {
  try {
    cart = addItem(cart, product, nextQty); selected = product.id;
    status(`${nextQty} × ${product.name} skráð`);
    nextQty = 1; entry = ''; entryMode = 'price';
    renderCart(); renderEntry(); beep();
    $('cart').scrollTop = $('cart').scrollHeight;
  } catch (error) { toast(error.message); }
}
function editQuantity(delta) {
  const item = cart.find(item => item.id === selected);
  if (!item) return;
  try { cart = setQuantity(cart, selected, item.qty + delta); renderCart(); status('Fjöldi uppfærður'); } catch (error) { toast(error.message); }
}
function appendDigit(digit) {
  const maxLength = entryMode === 'quantity' ? 2 : 6;
  const candidate = (entry + digit).replace(/^0+/, '');
  if (candidate.length > maxLength) { toast(entryMode === 'quantity' ? 'Mest 99 stykki.' : 'Mest 999.999 kr. í innslætti.'); return; }
  entry = candidate; renderEntry();
}
function applyEntry() {
  const value = Number(entry);
  if (entryMode === 'quantity') {
    if (!Number.isInteger(value) || value < 1 || value > 99) { toast('Sláðu inn fjölda frá 1 til 99.'); return; }
    nextQty = value; entryMode = 'price'; entry = ''; renderEntry();
    status(`Næsta vara verður skráð ${nextQty} sinnum`); return;
  }
  if (!validAmount(value)) { toast('Sláðu inn verð sem er hærra en 0 kr.'); return; }
  addProduct({ id: `manual-${value}`, name: 'Innslegin vara', price: value, icon: 'cereal' });
}
function askConfirmation(title, message, button, action) {
  $('confirm-title').textContent = title; $('confirm-message').textContent = message;
  $('confirm-yes').textContent = button; confirmAction = action;
  $('confirm-dialog').showModal(); $('confirm-no').focus();
}
function resetSale() {
  cart = []; selected = null; entry = ''; nextQty = 1; entryMode = 'price';
  renderCart(); renderEntry(); status('Tilbúið fyrir næsta viðskiptavin');
}
function changePrices(value) {
  if (easy === value) return;
  const change = () => { resetSale(); easy = value; safeWrite('budarkassi-easy', easy); renderProducts(); status(easy ? 'Lág verð · 10, 20, 50 og 100 kr.' : 'Venjuleg æfingaverð'); };
  if (cart.length) askConfirmation('Breyta verðstillingu?', 'Núverandi vörur verða teknar af kvittuninni svo verðstillingar blandist ekki saman.', 'Breyta verði', change);
  else change();
}
function cashFeedback() {
  const input = $('received').value;
  const received = /^\d{1,8}$/.test(input) ? Number(input) : 0;
  const remaining = total(cart) - received;
  const sufficient = received >= total(cart) && cart.length > 0;
  $('finish-cash').disabled = !sufficient;
  $('cash-feedback').classList.toggle('insufficient', !sufficient);
  if (!input || received === 0) $('cash-feedback').textContent = 'Skráðu upphæðina sem viðskiptavinurinn greiðir.';
  else if (!sufficient) $('cash-feedback').textContent = `Það vantar ${money(remaining)}`;
  else $('cash-feedback').innerHTML = `<span>Til baka</span><strong>${money(-remaining)}</strong>`;
}
function startPayment(method) {
  if (!cart.length) { toast('Veldu vöru fyrst.'); return; }
  if (method === 'cash') {
    $('cash-total').textContent = money(total(cart)); $('received').value = ''; $('received').dataset.previous = '';
    cashFeedback(); $('cash-dialog').showModal(); $('received').focus();
  } else {
    $('card-total').textContent = money(total(cart)); $('card-dialog').showModal(); $('finish-card').focus();
  }
}
function completePayment(method) {
  try {
    const receipt = { ...payment(cart, method, Number($('received').value)), serial, date: new Date().toISOString() };
    if (method === 'cash') $('cash-dialog').close(); else $('card-dialog').close();
    lastReceipt = receipt; safeWrite('budarkassi-last-receipt', lastReceipt);
    serial += 1; safeWrite('budarkassi-serial', serial);
    resetSale(); beep('paid'); showReceipt(receipt);
    status(method === 'cash' ? `Greitt með reiðufé · Til baka ${money(receipt.change)}` : 'Kortagreiðsla samþykkt');
    if (method === 'cash') { const drawer = document.querySelector('.drawer-front'); drawer.classList.remove('drawer-open'); void drawer.offsetWidth; drawer.classList.add('drawer-open'); }
  } catch (error) { toast(error.message); }
}
function showReceipt(receipt) {
  const date = new Date(receipt.date);
  $('printed-receipt').innerHTML = `<h2 id="receipt-title">BÚÐARKASSINN</h2><p class="receipt-subtitle">Litla búðin okkar · Æfingakassi</p><div class="receipt-meta"><span>#${String(receipt.serial).padStart(4, '0')}</span><span>${formatDate(date)} ${formatTime(date)}</span></div>${receipt.items.map(item => `<div class="print-row"><span>${escape(item.name)}<small>${item.qty} × ${money(item.price)}</small></span><span>${money(item.price * item.qty)}</span></div>`).join('')}<div class="print-row print-total"><span>SAMTALS</span><span>${money(receipt.total)}</span></div><div class="print-row"><span>${receipt.method === 'cash' ? 'Móttekið reiðufé' : 'Greitt með korti'}</span><span>${money(receipt.received)}</span></div>${receipt.method === 'cash' ? `<div class="print-row"><strong>TIL BAKA</strong><strong>${money(receipt.change)}</strong></div>` : ''}<p class="receipt-thanks">Takk fyrir komuna!<br>Æfingakvittun · Ekki gild til greiðslu</p><div class="barcode" aria-hidden="true"></div>`;
  const parts = receipt.method === 'cash' ? changeBreakdown(receipt.change) : [];
  $('change-coins').innerHTML = parts.length ? `<p>Þú getur gefið til baka:</p><div>${parts.map(part => `<span class="change-piece">${part.count} × ${money(part.denomination)}</span>`).join('')}</div>` : '';
  $('receipt-dialog').showModal(); $('next-customer').focus();
}

$('products').addEventListener('click', event => {
  const button = event.target.closest('[data-product]');
  if (!button) return;
  const product = catalog().find(product => product.id === button.dataset.product);
  addProduct(product);
  button.classList.remove('product-added'); void button.offsetWidth; button.classList.add('product-added');
});
$('categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]'); if (!button) return;
  category = button.dataset.category; productPage = 0; renderCategories(); renderProducts();
});
$('search').addEventListener('input', () => { productPage = 0; renderProducts(); });
$('previous-products').addEventListener('click', () => { productPage -= 1; renderProducts(); });
$('next-products').addEventListener('click', () => { productPage += 1; renderProducts(); });
$('search').addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const query = $('search').value.trim().toLocaleLowerCase('is');
  const product = catalog().find(product => product.id === query || product.name.toLocaleLowerCase('is') === query);
  if (product) { addProduct(product); $('search').value = ''; productPage = 0; renderProducts(); }
  else toast('Veldu vöru eða sláðu inn nákvæmt vörunúmer.');
});
$('cart').addEventListener('click', event => { const row = event.target.closest('[data-cart-id]'); if (row) { selected = row.dataset.cartId; renderCart(); $('cart').querySelector(`[data-cart-id="${selected}"]`)?.focus({ preventScroll: true }); } });
$('decrease').addEventListener('click', () => editQuantity(-1));
$('increase').addEventListener('click', () => editQuantity(1));
$('remove').addEventListener('click', () => { cart = cart.filter(item => item.id !== selected); renderCart(); status('Vara tekin af kvittun'); });
$('keypad').addEventListener('click', event => { const button = event.target.closest('[data-digit]'); if (button) appendDigit(button.dataset.digit); });
$('add-price').addEventListener('click', applyEntry);
$('clear-entry').addEventListener('click', () => { entry = ''; nextQty = 1; entryMode = 'price'; renderEntry(); });
$('backspace').addEventListener('click', () => { entry = entry.slice(0, -1); renderEntry(); });
$('quantity').addEventListener('click', () => {
  if (entry && entryMode === 'price') { entryMode = 'quantity'; applyEntry(); }
  else { entryMode = entryMode === 'price' ? 'quantity' : 'price'; entry = ''; renderEntry(); }
});
$('normal-prices').addEventListener('click', () => changePrices(false));
$('easy-prices').addEventListener('click', () => changePrices(true));
$('new-sale').addEventListener('click', () => askConfirmation('Hætta við kaupin?', 'Allar vörur verða teknar af núverandi kvittun.', 'Hætta við kaup', resetSale));
$('confirm-yes').addEventListener('click', () => { const action = confirmAction; confirmAction = null; $('confirm-dialog').close(); action?.(); });
$('confirm-no').addEventListener('click', () => { confirmAction = null; $('confirm-dialog').close(); });
$('confirm-dialog').addEventListener('cancel', () => { confirmAction = null; });
$('pay-cash').addEventListener('click', () => startPayment('cash'));
$('pay-card').addEventListener('click', () => startPayment('card'));
$('received').addEventListener('input', () => {
  if (!/^\d{0,8}$/.test($('received').value)) { $('received').value = $('received').dataset.previous || ''; toast('Notaðu aðeins heilar krónur.'); }
  $('received').dataset.previous = $('received').value; cashFeedback();
});
$('received').addEventListener('keydown', event => { if (event.key === 'Enter' && !$('finish-cash').disabled) { event.preventDefault(); completePayment('cash'); } });
function setReceived(value) { $('received').value = value; $('received').dataset.previous = String(value); cashFeedback(); }
$('cash-chips').innerHTML = [10, 50, 100, 500, 1000, 2000, 5000, 10000].map(amount => `<button data-cash="${amount}" class="${amount >= 500 ? 'banknote' : ''}">+ ${money(amount)}</button>`).join('');
$('cash-chips').addEventListener('click', event => { const button = event.target.closest('[data-cash]'); if (!button) return; const next = Number($('received').value) + Number(button.dataset.cash); if (next > 99999999) { toast('Móttekin upphæð er of há.'); return; } setReceived(next); });
$('exact-cash').addEventListener('click', () => setReceived(total(cart)));
$('clear-cash').addEventListener('click', () => { setReceived(''); $('received').focus(); });
$('finish-cash').addEventListener('click', () => completePayment('cash'));
$('finish-card').addEventListener('click', () => completePayment('card'));
$('last-receipt').addEventListener('click', () => { if (lastReceipt) showReceipt(lastReceipt); });
$('next-customer').addEventListener('click', () => { $('receipt-dialog').close(); if (!cart.length) status('Tilbúið fyrir næsta viðskiptavin'); });
$('print-receipt').addEventListener('click', () => window.print());
$('help').addEventListener('click', () => $('help-dialog').showModal());
document.querySelectorAll('.close-dialog').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
function renderSound() { $('sound').textContent = sound ? '♪' : '♪̸'; $('sound').setAttribute('aria-label', sound ? 'Slökkva á hljóði' : 'Kveikja á hljóði'); $('sound').setAttribute('aria-pressed', String(sound)); }
$('sound').addEventListener('click', () => { sound = !sound; safeWrite('budarkassi-sound', sound); renderSound(); if (sound) beep(); });
function setRegisterMode(enabled) {
  document.documentElement.classList.toggle('kiosk', enabled);
  if (!enabled) $('fullscreen').focus({ preventScroll: true });
}
$('fullscreen').addEventListener('click', async () => {
  // Native fullscreen requires a click. Keep a clean register layout as a fallback.
  setRegisterMode(true);
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
  } catch { toast('Kassahamur virkur. Notaðu F11 til að fela einnig vafrastikuna.'); }
});
$('exit-fullscreen').addEventListener('click', async () => {
  if (document.fullscreenElement) {
    try { await document.exitFullscreen(); } catch { toast('Ýttu á Esc til að loka fullum skjá.'); }
  } else setRegisterMode(false);
});
document.addEventListener('fullscreenchange', () => setRegisterMode(Boolean(document.fullscreenElement)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.fullscreenElement && !document.querySelector('dialog[open]') && document.documentElement.classList.contains('kiosk')) setRegisterMode(false);
});
document.addEventListener('keydown', event => {
  if (document.querySelector('dialog[open]') || event.ctrlKey || event.altKey || event.metaKey || event.target.matches('input,textarea,select')) return;
  if (/^\d$/.test(event.key)) { event.preventDefault(); appendDigit(event.key); }
  else if (event.key === 'Enter' && (entry || !event.target.closest('button'))) { event.preventDefault(); applyEntry(); }
  else if (event.key === 'Backspace') { event.preventDefault(); entry = entry.slice(0, -1); renderEntry(); }
  else if (event.key === 'Escape') { entry = ''; entryMode = 'price'; nextQty = 1; renderEntry(); }
  else if (event.key === 'F2') { event.preventDefault(); startPayment('cash'); }
  else if (event.key === 'F3') { event.preventDefault(); startPayment('card'); }
  else if (event.key === '/') { event.preventDefault(); $('search').focus(); }
  else if (event.key === '*' || event.key.toLowerCase() === 'x') { event.preventDefault(); $('quantity').click(); }
});
const pad = value => String(value).padStart(2, '0');
const formatDate = date => `${pad(date.getUTCDate())}.${pad(date.getUTCMonth() + 1)}.${date.getUTCFullYear()}`;
const formatTime = date => `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
function clock() { const now = new Date(); const months = ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember']; $('date').textContent = `${now.getUTCDate()}. ${months[now.getUTCMonth()]}`; $('clock').textContent = formatTime(now); $('clock').dateTime = now.toISOString(); }
clock(); setInterval(clock, 10000); renderCategories(); renderProducts(); renderCart(); renderEntry(); renderSound();
