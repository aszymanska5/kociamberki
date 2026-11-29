export function normalizePolishTypography<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/(^|[\s([{])([aiouwz])\s+(?=\p{L})/giu, "$1$2\u00a0").replace(/\s+([\u{1F000}-\u{1FAFF}\u2600-\u27BF])/gu, "\u00a0$1") as T;
  }

  if (Array.isArray(value)) {
    return value.map(item => normalizePolishTypography(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizePolishTypography(item)])) as T;
  }

  return value;
}
