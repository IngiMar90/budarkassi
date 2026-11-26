export const DENOMINATIONS = [10000, 5000, 2000, 1000, 500, 100, 50, 10, 5, 1];
export const PRODUCTS = [
  { id: '1001', name: 'Mjólk', detail: '1 lítri', category: 'Mjólkurvörur', icon: 'milk', price: 250, easy: 20, color: '#e4effa' },
  { id: '1002', name: 'Brauð', detail: '1 pakki', category: 'Brauð og kex', icon: 'bread', price: 500, easy: 50, color: '#fbefdc' },
  { id: '1003', name: 'Epli', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'apple', price: 100, easy: 10, color: '#f9e5e1' },
  { id: '1004', name: 'Banani', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'banana', price: 150, easy: 10, color: '#fbf3cf' },
  { id: '1005', name: 'Ostur', detail: '1 pakki', category: 'Mjólkurvörur', icon: 'cheese', price: 700, easy: 50, color: '#fbf0cf' },
  { id: '1006', name: 'Egg', detail: '6 stykki', category: 'Annað', icon: 'eggs', price: 600, easy: 50, color: '#f1e9e0' },
  { id: '1007', name: 'Skyr', detail: '1 dós', category: 'Mjólkurvörur', icon: 'skyr', price: 300, easy: 20, color: '#e5eafa' },
  { id: '1008', name: 'Safi', detail: '1 lítri', category: 'Drykkir', icon: 'juice', price: 400, easy: 20, color: '#fff0d8' },
  { id: '1009', name: 'Gulrætur', detail: '1 poki', category: 'Ávextir og grænmeti', icon: 'carrot', price: 350, easy: 20, color: '#fae9d9' },
  { id: '1010', name: 'Kex', detail: '1 pakki', category: 'Brauð og kex', icon: 'cookies', price: 450, easy: 20, color: '#f1e6db' },
  { id: '1011', name: 'Vatn', detail: '1 flaska', category: 'Drykkir', icon: 'water', price: 200, easy: 10, color: '#e0f0f3' },
  { id: '1012', name: 'Morgunkorn', detail: '1 pakki', category: 'Annað', icon: 'cereal', price: 650, easy: 50, color: '#f9e3d8' },
  { id: '1013', name: 'Jógúrt', detail: '1 dós', category: 'Mjólkurvörur', icon: 'yogurt', price: 200, easy: 10, color: '#f7e1ea' },
  { id: '1014', name: 'Gúrka', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'cucumber', price: 300, easy: 20, color: '#e0eedc' },
  { id: '1015', name: 'Kaffi', detail: '1 pakki', category: 'Drykkir', icon: 'coffee', price: 1000, easy: 100, color: '#e8e2de' },
  { id: '1016', name: 'Smjör', detail: '1 pakki', category: 'Mjólkurvörur', icon: 'butter', price: 500, easy: 50, color: '#f9efd1' }
];
export const formatNumber = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const money = value => `${formatNumber(value)} kr.`;
export function validAmount(value) { return Number.isSafeInteger(value) && value > 0 && value <= 999999; }
export function total(cart) { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
export function addItem(cart, product, qty = 1) {
  if (!validAmount(product.price) || !Number.isInteger(qty) || qty < 1 || qty > 99) throw new Error('Ógild upphæð eða fjöldi.');
  const existing = cart.find(item => item.id === product.id && item.price === product.price);
  if (existing && existing.qty + qty > 99) throw new Error('Mest 99 af sömu vöru.');
  if (total(cart) + product.price * qty > 9999999) throw new Error('Heildarupphæð er of há.');
  return existing ? cart.map(item => item === existing ? { ...item, qty: item.qty + qty } : item) : [...cart, { ...product, qty }];
}
export function setQuantity(cart, id, qty) {
  if (!Number.isInteger(qty) || qty < 0 || qty > 99) throw new Error('Veldu fjölda frá 1 til 99.');
  if (qty === 0) return cart.filter(item => item.id !== id);
  const result = cart.map(item => item.id === id ? { ...item, qty } : item);
  if (total(result) > 9999999) throw new Error('Heildarupphæð er of há.');
  return result;
}
export function payment(cart, method, received) {
  const due = total(cart);
  if (!cart.length || due <= 0) throw new Error('Veldu vöru fyrst.');
  if (!['cash', 'card'].includes(method)) throw new Error('Óþekktur greiðslumáti.');
  if (method === 'cash' && (!Number.isSafeInteger(received) || received < due || received > 99999999)) throw new Error('Móttekin upphæð er of lág eða ógild.');
  return { items: cart.map(item => ({ ...item })), total: due, method, received: method === 'cash' ? received : due, change: method === 'cash' ? received - due : 0 };
}
export function changeBreakdown(amount) {
  if (!Number.isSafeInteger(amount) || amount < 0) throw new Error('Ógild upphæð.');
  const parts = [];
  for (const denomination of DENOMINATIONS) {
    const count = Math.floor(amount / denomination);
    if (count) parts.push({ denomination, count });
    amount %= denomination;
  }
  return parts;
}
