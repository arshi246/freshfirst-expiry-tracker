export function sortByExpiry<T extends { expiryDate: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    return (
      new Date(a.expiryDate).getTime() -
      new Date(b.expiryDate).getTime()
    );
  });
}