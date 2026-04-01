import reverseString from './reverseString.js';

describe('reverseString', () => {
  it('reverses a normal string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  it('works with single character', () => {
    expect(reverseString('a')).toBe('a');
  });

  it('returns empty string for empty input', () => {
    expect(reverseString('')).toBe('');
  });

  it('preserves spaces and punctuation', () => {
    expect(reverseString('hello world!')).toBe('!dlrow olleh');
  });

  it('handles unicode characters', () => {
    expect(reverseString('ñä')).toBe('äñ');
  });
});
