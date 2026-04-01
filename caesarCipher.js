function shiftLetter(char, shift) {
  const aCode = 'a'.charCodeAt(0);
  const ACode = 'A'.charCodeAt(0);

  if (char >= 'a' && char <= 'z') {
    const normalized = (char.charCodeAt(0) - aCode + shift) % 26;
    const wrapped = normalized < 0 ? normalized + 26 : normalized;
    return String.fromCharCode(aCode + wrapped);
  }

  if (char >= 'A' && char <= 'Z') {
    const normalized = (char.charCodeAt(0) - ACode + shift) % 26;
    const wrapped = normalized < 0 ? normalized + 26 : normalized;
    return String.fromCharCode(ACode + wrapped);
  }

  return char;
}

export default function caesarCipher(str, shift) {
  if (typeof str !== 'string') {
    throw new TypeError('First argument must be a string');
  }

  if (typeof shift !== 'number' || !Number.isFinite(shift)) {
    throw new TypeError('Shift factor must be a finite number');
  }

  const normalizedShift = ((shift % 26) + 26) % 26;

  return Array.from(str)
    .map((char) => shiftLetter(char, normalizedShift))
    .join('');
}
