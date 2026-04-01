export default function analyzeArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  if (arr.length === 0) {
    return {
      average: 0,
      min: null,
      max: null,
      length: 0,
    };
  }

  const length = arr.length;
  let sum = 0;
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;

  for (const value of arr) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      throw new TypeError('Array must contain only numbers');
    }

    sum += value;
    if (value < min) min = value;
    if (value > max) max = value;
  }

  return {
    average: sum / length,
    min,
    max,
    length,
  };
}
