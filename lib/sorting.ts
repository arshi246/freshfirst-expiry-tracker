import { FoodItem } from "./types";

export function sortByExpiry(items: FoodItem[]): FoodItem[] {
  return [...items].sort((a, b) => {
    return (
      new Date(a.expiryDate).getTime() -
      new Date(b.expiryDate).getTime()
    );
  });
}