export function cari<T extends { id: number }>(
  data: readonly T[],
  id: number,
): T | undefined {
  return data.find((item) => item.id === id);
}