const test = require('node:test');
const assert = require('node:assert/strict');
const { getDiscount } = require('./discount');

test('Скидка 5%', () => {
  assert.equal(getDiscount({}, 4000), 200);
});

test('Граница скидки 10%', () => {
  assert.equal(getDiscount({}, 5000), 500);
});

test('Скидка 10%', () => {
  assert.equal(getDiscount({}, 6000), 600);
});

test('Граница скидки 15%', () => {
  assert.equal(getDiscount({}, 10000), 1500);
});

test('Скидка 15%', () => {
  assert.equal(getDiscount({}, 12000), 1800);
});

test('Отрицательная сумма', () => {
  assert.throws(() => getDiscount({}, -100));
});
