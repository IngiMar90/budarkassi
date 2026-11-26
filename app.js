import { PRODUCTS, money, formatNumber, validAmount, total, addItem, setQuantity, payment, changeBreakdown } from './pos.mjs';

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
let lastReceipt = safeRead('budarkassi-last-receipt', null);
if (lastReceipt) {
  try {
    if (!Array.isArray(lastReceipt.items) || lastReceipt.items.length > 200 || !Number.isSafeInteger(lastReceipt.serial) || !Number.isFinite(new Date(lastReceipt.date).getTime())) throw new Error();
    lastReceipt.items.forEach(item => { if (typeof item.name !== 'string' || !validAmount(item.price) || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99) throw new Error(); });
    const validated = payment(lastReceipt.items, lastReceipt.method, lastReceipt.received);
    lastReceipt = { ...validated, date: lastReceipt.date, serial: lastReceipt.serial };
  } catch { lastReceipt = null; }
}

// Small local vector illustrations keep the till fast and usable without external assets.
const art = {
  milk: '<path d="M35 15h29l9 16v66H27V31z" fill="#fffdf7"/><path d="M35 15h29l9 16H27z" fill="#9bbfe1"/><path d="M35 15l8 16h30L64 15z" fill="#c4dbef"/><path d="M27 47h46v30H27z" fill="#4e87b5"/><path d="M35 15V9h29v6" fill="#e8f2fa"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="10" font-family="sans-serif" font-weight="700">MJÓLK</text><path d="M46 84q-9 10 4 10t4-10l-4-6z" fill="#97bcd9"/>',
  bread: '<path d="M18 43q-4-27 18-25 13-18 29-2 22-1 20 26l-4 48H23z" fill="#b87939"/><path d="M25 41q-3-20 14-18 11-14 23-1 18-2 16 19l-3 40H29z" fill="#e2b475"/><path d="M32 46q18-8 36 0M33 59q17-8 34 0M34 72q16-7 32 0" stroke="#c28b4d" stroke-width="4" fill="none"/><path d="M20 59h62v28H20z" fill="#fff8e3" fill-opacity=".8"/><text x="51" y="77" text-anchor="middle" fill="#886338" font-size="10" font-family="sans-serif" font-weight="700">BRAUÐ</text>',
  apple: '<path d="M51 35q-22-17-34 6-9 24 13 48 10 9 20 3 14 7 24-4 19-23 11-46-10-21-34-7" fill="#cf4d43"/><path d="M51 36q1-15 8-24" stroke="#715332" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M55 23q10-22 27-11-7 18-27 11" fill="#5f8e50"/><path d="M29 46q-8 11-6 20" stroke="#ef9a84" stroke-width="5" fill="none" stroke-linecap="round"/>',
  banana: '<path d="M23 25q0 51 49 46l11-15q-10 40-40 35Q10 82 14 37z" fill="#d4a83b"/><path d="M27 24q-3 41 43 43l11-13Q66 92 39 81 16 71 20 36z" fill="#f3cf60"/><path d="M21 24l2-10 7 2-1 12zM77 54l8-7 5 5-8 9z" fill="#8d7943"/><path d="M27 42q3 28 30 32" stroke="#ffe697" stroke-width="4" fill="none" stroke-linecap="round"/>',
  cheese: '<path d="M15 51l49-27 23 22v41H15z" fill="#e0ab3e"/><path d="M15 51l49-27 23 22-49 21z" fill="#f8dc72"/><path d="M15 51l23 16v26L15 81z" fill="#ecc053"/><path d="M38 67l49-21v35L38 93z" fill="#f0c755"/><ellipse cx="61" cy="64" rx="7" ry="6" fill="#dca83a"/><ellipse cx="73" cy="77" rx="5" ry="4" fill="#dca83a"/><ellipse cx="49" cy="83" rx="4" ry="4" fill="#dca83a"/><ellipse cx="53" cy="44" rx="7" ry="4" fill="#dfb34a"/>',
  eggs: '<path d="M12 66h76l-7 29H20z" fill="#ad9c85"/><path d="M14 60h72l3 15H11z" fill="#c7b99e"/><ellipse cx="30" cy="54" rx="12" ry="20" fill="#f9eed6"/><ellipse cx="51" cy="51" rx="12" ry="21" fill="#efdfbe"/><ellipse cx="72" cy="54" rx="12" ry="20" fill="#fff5df"/><path d="M12 72h76v11H12z" fill="#b9a98e"/><path d="M25 85h50" stroke="#8f816b" stroke-width="2"/><text x="50" y="80" text-anchor="middle" fill="#665d4c" font-size="9" font-family="sans-serif" font-weight="700">6 EGG</text>',
  skyr: '<path d="M25 36h51L69 94H32z" fill="#fdfdf8"/><ellipse cx="50" cy="36" rx="29" ry="8" fill="#8998cc"/><path d="M28 49h46l-4 32H32z" fill="#536ca9"/><text x="51" y="69" text-anchor="middle" fill="white" font-size="14" font-family="sans-serif" font-weight="800">SKYR</text><ellipse cx="50" cy="34" rx="26" ry="5" fill="#b5bfe2"/><circle cx="46" cy="87" r="4" fill="#7988bb"/><circle cx="54" cy="88" r="4" fill="#929ac8"/>',
  juice: '<path d="M34 16h30l9 16v65H26V32z" fill="#f4b356"/><path d="M34 16h30l9 16H26z" fill="#f8d392"/><path d="M26 47h47v36H26z" fill="#fff9e3"/><circle cx="49" cy="64" r="13" fill="#e89034"/><path d="M49 52v24M38 64h23M41 56l17 17M41 73l17-17" stroke="#ffd796" stroke-width="2"/><path d="M50 50q3-12 13-10-2 9-13 10" fill="#678d4b"/><rect x="57" y="20" width="9" height="6" rx="2" fill="#fff6df"/>',
  carrot: '<path d="M45 35q15-6 24 7L33 98z" fill="#e99041"/><path d="M45 35l7-19M54 35l14-19M48 35L36 16" stroke="#669152" stroke-width="7" stroke-linecap="round"/><path d="M47 51l11 5M43 66l8 4M38 81l7 3" stroke="#c77532" stroke-width="3" stroke-linecap="round"/>',
  cookies: '<path d="M20 22h62v72H20z" fill="#c59162"/><path d="M20 22l9 4 8-4 8 4 8-4 9 4 10-4 10 4v-6H20z" fill="#99734e"/><path d="M20 42h62v40H20z" fill="#f5e7c8"/><circle cx="51" cy="62" r="17" fill="#c79355"/><circle cx="45" cy="56" r="3" fill="#705140"/><circle cx="57" cy="62" r="3" fill="#705140"/><circle cx="46" cy="69" r="3" fill="#705140"/><text x="51" y="36" text-anchor="middle" fill="#fff4dc" font-size="10" font-family="sans-serif" font-weight="700">KEX</text>',
  water: '<path d="M40 19h21v13l10 12v51H29V44l11-12z" fill="#c8e3ec"/><path d="M33 47h34v44H33z" fill="#a1d1e3" fill-opacity=".65"/><path d="M29 53h42v27H29z" fill="#5f9eac"/><text x="50" y="70" text-anchor="middle" fill="white" font-size="10" font-family="sans-serif" font-weight="700">VATN</text><rect x="38" y="13" width="25" height="11" rx="3" fill="#6797aa"/><path d="M37 39v9M37 85v7" stroke="#edfaff" stroke-width="4" stroke-linecap="round"/>',
  cereal: '<path d="M24 15h53v81H24z" fill="#d47b52"/><path d="M24 15l8-5h52l-7 5z" fill="#e5a77e"/><path d="M77 15l7-5v80l-7 6z" fill="#ac674b"/><path d="M29 29h43v23H29z" fill="#fff4dd"/><text x="50" y="39" text-anchor="middle" fill="#a35f40" font-size="7" font-family="sans-serif" font-weight="700">GÓÐAN</text><text x="50" y="48" text-anchor="middle" fill="#a35f40" font-size="7" font-family="sans-serif" font-weight="700">DAGINN</text><ellipse cx="50" cy="73" rx="19" ry="10" fill="#f8d9a5"/><path d="M31 73q2 18 19 18t19-18" fill="#fff9ed"/><path d="M38 71l5-5 5 6 5-7 9 7" fill="none" stroke="#c79342" stroke-width="5"/>',
  yogurt: '<path d="M27 35h47l-6 59H34z" fill="#fff9f4"/><ellipse cx="50" cy="35" rx="27" ry="7" fill="#d185a0"/><path d="M30 49h42l-3 30H33z" fill="#d080a0"/><text x="51" y="67" text-anchor="middle" fill="white" font-size="9" font-family="sans-serif" font-weight="700">JÓGÚRT</text><path d="M44 83q7-6 14 0l-7 10z" fill="#c9616a"/><path d="M45 82l5-4 7 4" fill="#7b9a5a"/>',
  cucumber: '<path d="M26 82Q23 65 56 23q12-12 22-1 8 10-3 24L43 88q-12 12-17-6" fill="#5b8950"/><path d="M34 82Q36 65 66 29" stroke="#85a96d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 76l4 3M50 60l4 3M59 45l4 3" stroke="#3f6f3d" stroke-width="2"/>',
  coffee: '<path d="M29 14h43l6 22-4 60H25l-3-60z" fill="#746253"/><path d="M29 14h43l-5 10H32z" fill="#9d8c75"/><path d="M25 42h50v38H25z" fill="#e1d1b7"/><text x="50" y="56" text-anchor="middle" fill="#685341" font-size="10" font-family="sans-serif" font-weight="700">KAFFI</text><ellipse cx="50" cy="68" rx="7" ry="10" transform="rotate(32 50 68)" fill="#7b5a42"/><path d="M49 61q5 7 1 14" fill="none" stroke="#c4a582" stroke-width="2"/>',
  butter: '<path d="M16 43l23-16h49v49L65 92H16z" fill="#d3b754"/><path d="M16 43h49v49H16z" fill="#f8e9a4"/><path d="M65 43l23-16v49L65 92z" fill="#dfc46a"/><path d="M16 43l23-16h49L65 43z" fill="#fff4c7"/><path d="M16 56h49v22H16z" fill="#698f5d"/><text x="41" y="71" text-anchor="middle" fill="white" font-size="9" font-family="sans-serif" font-weight="700">SMJÖR</text>'
};
const illustration = icon => `<svg viewBox="0 0 100 110" aria-hidden="true">${art[icon] || art.cereal}</svg>`;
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
  const query = $('search').value.trim().toLocaleLowerCase('is');
  const products = catalog().filter(product => (category === 'Allt' || product.category === category) && (!query || `${product.name} ${product.id}`.toLocaleLowerCase('is').includes(query)));
  $('product-count').textContent = `${products.length} ${products.length === 1 ? 'vara' : 'vörur'}`;
  $('products').innerHTML = products.length ? products.map(product => `<button class="product" data-product="${product.id}" aria-label="${product.name}, ${money(product.price)}" style="--product-bg:${product.color}"><span class="product-art">${illustration(product.icon)}</span><span class="product-code">${product.id}</span><span class="product-name">${product.name}</span><span class="product-bottom"><span class="product-detail">${product.detail}</span><span class="product-price">${money(product.price)}</span></span></button>`).join('') : '<p class="empty-search">Engin vara fannst.<br>Prófaðu annað heiti eða vörunúmer.</p>';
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
  category = button.dataset.category; renderCategories(); renderProducts();
});
$('search').addEventListener('input', renderProducts);
$('search').addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const query = $('search').value.trim().toLocaleLowerCase('is');
  const product = catalog().find(product => product.id === query || product.name.toLocaleLowerCase('is') === query);
  if (product) { addProduct(product); $('search').value = ''; renderProducts(); }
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
