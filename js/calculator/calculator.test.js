const calculator = require('./calculator');


test('multiply 5 * 3 to equal 15', () => {
  expect(calculator.multiply(5, 3)).toBe(15);
});

test('multiply -2 * 4 to equal -8', () => {
  expect(calculator.multiply(-2, 4)).toBe(-8);
});

test('divide 10 / 2 to equal 5', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('divide 9 / 3 to equal 3', () => {
  expect(calculator.divide(9, 3)).toBe(3);
});

test('divide() by 0 should handle the error and return a message', () => {
    expect(calculator.divide(10, 0)).toBe("Cannot divide by zero");
});