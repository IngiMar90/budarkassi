import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, catalogPage, validAmount, addItem, total } from '../pos.mjs';
import { illustration } from '../product-art.mjs';

test('The 100 products have unique codes, valid prices and working illustrations', () => {
  assert.equal(PRODUCTS.length, 100);
  assert.equal(new Set(PRODUCTS.map(product => product.id)).size, 100);
  assert.equal(new Set(PRODUCTS.map(product => product.name)).size, 100);
  for (const product of PRODUCTS) {
    assert.ok(validAmount(product.price), product.name);
    assert.ok([10, 20, 50, 100].includes(product.easy), product.name);
    const svg = illustration(product);
    assert.ok(svg.startsWith('<svg '), product.name);
    assert.ok(!svg.includes('undefined'), product.name);
  }
});
test('Seven pages expose every product once, including the last four products', () => {
  const ids = [];
  for (let page = 0; page < 7; page++) {
    const result = catalogPage(PRODUCTS, { page });
    assert.equal(result.pages, 7);
    assert.ok(result.items.length <= 16);
    ids.push(...result.items.map(product => product.id));
  }
  assert.deepEqual(ids, PRODUCTS.map(product => product.id));
  assert.equal(catalogPage(PRODUCTS, { page: 6 }).items.length, 4);
  assert.equal(catalogPage(PRODUCTS, { page: 100 }).page, 6);
});
test('Search and category filters reach products outside the first page', () => {
  assert.equal(catalogPage(PRODUCTS, { query: '1100', page: 6 }).items[0].name, 'Tuska');
  assert.equal(catalogPage(PRODUCTS, { query: 'SÚKKULAÐI' }).count, 1);
  assert.equal(catalogPage(PRODUCTS, { query: 'sukkuladi' }).count, 1);
  const vegetables = catalogPage(PRODUCTS, { category: 'Ávextir og grænmeti' });
  assert.equal(vegetables.count, 20); assert.equal(vegetables.pages, 2);
  assert.ok(vegetables.items.every(product => product.category === 'Ávextir og grænmeti'));
  assert.equal(catalogPage(PRODUCTS, { category: 'Ávextir og grænmeti', query: 'tannkrem' }).count, 0);
  assert.equal(catalogPage(PRODUCTS, { query: 'no-such-product', page: 6 }).page, 0);
});
test('Products selected from different pages retain independent quantities and totals', () => {
  const first = catalogPage(PRODUCTS).items[0];
  const last = catalogPage(PRODUCTS, { page: 6 }).items.at(-1);
  const cart = addItem(addItem([], first, 2), last, 3);
  assert.equal(cart.length, 2);
  assert.equal(total(cart), first.price * 2 + last.price * 3);
});
