// calculator.test.js
const { add, subtract, multiply, divide } = require('./calculator');

test('add: 2 + 3 = 5', () => {
  expect(add(2, 3)).toBe(5);
});

test('subtract: 5 - 3 = 2', () => {
  expect(subtract(5, 3)).toBe(2);
});

test('multiply: 4 * 6 = 24', () => {
  expect(multiply(4, 6)).toBe(24);
});

test('divide: 10 / 2 = 5', () => {
  expect(divide(10, 2)).toBe(5);
});

test('divide: divide by zero throws', () => {
  expect(() => divide(5, 0)).toThrow('Divide by zero');
});
