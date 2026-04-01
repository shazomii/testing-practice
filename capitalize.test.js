import capitalize from './capitalize.js';

describe('capitalize', () => {
  it('should capitalize the first character of a lowercase string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('should return the string unchanged if it is already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  it('should handle a single character string', () => {
    expect(capitalize('a')).toBe('A');
  });

  it('should return an empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });

  it('should handle strings with numbers or special characters', () => {
    expect(capitalize('123abc')).toBe('123abc');
    expect(capitalize('!hello')).toBe('!hello');
  });
});