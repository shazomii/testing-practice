import analyzeArray from './analyzeArray.js';

describe('analyzeArray', () => {
  it('returns correct stats for numeric array', () => {
    expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
      average: 3,
      min: 1,
      max: 5,
      length: 5,
    });
  });

  it('handles negative and positive numbers', () => {
    expect(analyzeArray([-10, 0, 10])).toEqual({
      average: 0,
      min: -10,
      max: 10,
      length: 3,
    });
  });

  it('handles single-element arrays', () => {
    expect(analyzeArray([42])).toEqual({
      average: 42,
      min: 42,
      max: 42,
      length: 1,
    });
  });

  it('handles empty array', () => {
    expect(analyzeArray([])).toEqual({
      average: 0,
      min: null,
      max: null,
      length: 0,
    });
  });

  it('throws for non-array input', () => {
    expect(() => analyzeArray('not-an-array')).toThrow(TypeError);
  });

  it('throws for non-number elements', () => {
    expect(() => analyzeArray([1, 'a', 3])).toThrow(TypeError);
  });
});
