// Array utility functions
export const unique = <T>(array: T[], key?: (item: T) => any): T[] => {
  if (!key) {
    return Array.from(new Set(array));
  }

  const seen = new Set();
  return array.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

export const flatten = <T>(array: (T | T[])[]): T[] => {
  return array.reduce<T[]>((acc, item) => {
    return Array.isArray(item) ? [...acc, ...flatten(item as (T | T[])[])] : [...acc, item as T];
  }, [] as T[]);
};

export const grouped = <T>(array: T[], size: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
};

export const sortBy = <T>(
  array: T[],
  key: (item: T) => any,
  order: "asc" | "desc" = "asc"
): T[] => {
  return [...array].sort((a, b) => {
    const aValue = key(a);
    const bValue = key(b);

    if (aValue < bValue) return order === "asc" ? -1 : 1;
    if (aValue > bValue) return order === "asc" ? 1 : -1;
    return 0;
  });
};

export const findIndex = <T>(
  array: T[],
  predicate: (item: T, index: number) => boolean
): number => {
  return array.findIndex(predicate);
};
