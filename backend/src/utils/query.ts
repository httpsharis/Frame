// utils/query.ts
export function getQueryString(value: unknown, fallback = ''): string {
  if (Array.isArray(value)) {
    return typeof value[0] === 'string' ? value[0] : fallback;
  }
  return typeof value === 'string' ? value : fallback;
}