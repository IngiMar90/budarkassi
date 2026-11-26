import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, total, addItem, setQuantity, payment, changeBreakdown } from '../pos.mjs';

test('Repeated scans combine the same product and keep different prices separate', () => {
  let cart = addItem([], PRODUCTS[0]);
  cart = addItem(cart, PRODUCTS[0], 2);
  assert.equal(cart.length, 1); assert.equal(cart[0].qty, 3); assert.equal(total(cart), 750);
  cart = addItem(cart, { ...PRODUCTS[0], id: 'custom-milk', price: 20 });
  assert.equal(cart.length, 2); assert.equal(total(cart), 770);
});
test('Quantity correction updates the sum and zero removes the line', () => {
  let cart = addItem(addItem([], PRODUCTS[0], 2), PRODUCTS[2]);
  cart = setQuantity(cart, PRODUCTS[0].id, 1);
  assert.equal(total(cart), 350);
  cart = setQuantity(cart, PRODUCTS[0].id, 0);
  assert.equal(total(cart), 100); assert.equal(cart.length, 1);
});
test('Cash requires sufficient whole kronur, produces exact change and snapshots the receipt', () => {
  const cart = addItem(addItem([], PRODUCTS[0]), PRODUCTS[1]);
  assert.throws(() => payment(cart, 'cash', 500));
  assert.throws(() => payment(cart, 'cash', 1000.5));
  const receipt = payment(cart, 'cash', 1000);
  assert.equal(receipt.total, 750); assert.equal(receipt.change, 250);
  cart[0].qty = 9; assert.equal(receipt.items[0].qty, 1);
});
test('Card and exact cash produce no change, empty transactions are rejected', () => {
  const cart = addItem([], PRODUCTS[0]);
  assert.equal(payment(cart, 'card', 0).received, 250);
  assert.equal(payment(cart, 'card', 0).change, 0);
  assert.equal(payment(cart, 'cash', 250).change, 0);
  assert.throws(() => payment([], 'card', 0));
  assert.throws(() => payment(cart, 'unknown', 250));
});
test('Low-price catalog contains only intended classroom denominations', () => {
  assert.ok(PRODUCTS.every(product => [10, 20, 50, 100].includes(product.easy)));
  const cart = PRODUCTS.slice(0, 3).reduce((cart, product) => addItem(cart, { ...product, price: product.easy }), []);
  assert.equal(total(cart), 80); assert.equal(payment(cart, 'cash', 100).change, 20);
});
test('Change breakdown reconstructs any whole-krona amount', () => {
  for (const amount of [0, 1, 5, 10, 250, 478, 12567]) {
    assert.equal(changeBreakdown(amount).reduce((sum, piece) => sum + piece.denomination * piece.count, 0), amount);
  }
  assert.deepEqual(changeBreakdown(250), [{ denomination: 100, count: 2 }, { denomination: 50, count: 1 }]);
  assert.throws(() => changeBreakdown(-1));
});
test('Quantity and manual-price boundaries cannot create invalid lines', () => {
  assert.throws(() => addItem([], { id: 'zero', price: 0 }));
  assert.throws(() => addItem([], { id: 'negative', price: -2 }));
  assert.throws(() => addItem([], PRODUCTS[0], 100));
  assert.throws(() => addItem(addItem([], PRODUCTS[0], 99), PRODUCTS[0]));
  assert.throws(() => setQuantity(addItem([], PRODUCTS[0]), PRODUCTS[0].id, -1));
});
