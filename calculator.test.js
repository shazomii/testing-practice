import calculator from './calculator.js';

describe('calculator', () => {
  test('add adds two numbers', () => {
    expect(calculator.add(2, 3)).toBe(5);
    expect(calculator.add(-1, -4)).toBe(-5);
  });

  test('subtract subtracts two numbers', () => {
    expect(calculator.subtract(10, 4)).toBe(6);
    expect(calculator.subtract(2, 5)).toBe(-3);
  });

  test('multiply multiplies two numbers', () => {
    expect(calculator.multiply(3, 4)).toBe(12);
    expect(calculator.multiply(-2, 5)).toBe(-10);
  });

  test('divide divides two numbers', () => {
    expect(calculator.divide(10, 2)).toBe(5);
    expect(calculator.divide(-9, 3)).toBe(-3);
  });

  test('divide throws on division by zero', () => {
    expect(() => calculator.divide(4, 0)).toThrow('Cannot divide by zero');
  });
});
