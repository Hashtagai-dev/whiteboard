// Reference: stacking order with fractional indexes (strings that sort between two others), so
// "bring to front" or inserting between two shapes changes ONE shape, not the whole list. This keeps
// concurrent reorders from overwriting each other. Digits are base-62, compared as plain strings.
const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/** Returns a key strictly between `before` and `after` (either may be null = start / end). */
export function keyBetween(before: string | null, after: string | null): string {
  if (before !== null && after !== null && before >= after) throw new Error(`${before} must sort before ${after}`);
  return midpoint(before ?? '', after);
}

function midpoint(a: string, b: string | null): string {
  // Shared prefix: the answer starts with it.
  let prefixLength = 0;
  if (b !== null) {
    while ((a[prefixLength] ?? '0') === b[prefixLength]) prefixLength++;
    if (prefixLength > 0) return b.slice(0, prefixLength) + midpoint(a.slice(prefixLength), b.slice(prefixLength));
  }
  const digitA = a ? DIGITS.indexOf(a[0]) : 0;
  const digitB = b !== null ? DIGITS.indexOf(b[0]) : DIGITS.length;
  if (digitB - digitA > 1) return DIGITS[Math.round((digitA + digitB) / 2)];
  // Adjacent digits: keep a's first digit and go one level deeper.
  if (b !== null && b.length > 1) return b[0];
  return DIGITS[digitA] + midpoint(a.slice(1), null);
}

/** n keys between two neighbours, e.g. when pasting several shapes at once. */
export function keysBetween(before: string | null, after: string | null, count: number): string[] {
  const keys: string[] = [];
  let previous = before;
  for (let i = 0; i < count; i++) {
    const key = keyBetween(previous, after);
    keys.push(key);
    previous = key;
  }
  return keys;
}
