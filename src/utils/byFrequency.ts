/** Unique values, most frequent first (ties keep first-seen order). */
export function byFrequency<T>(values: T[]): T[] {
  const counts = new Map<T, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)!);
}
