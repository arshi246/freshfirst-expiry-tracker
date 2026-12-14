import { FoodItem } from "./types";
import { getStatus } from "./status";

export function getUseFirstItem(items: FoodItem[]): FoodItem | null {
  const usableItems = items.filter((item) => {
    const status = getStatus(item.expiryDate);

    return status === "Use Today" || status === "Use Soon";
  });

  if (usableItems.length === 0) {
    return null;
  }

  return usableItems.sort(
    (a, b) =>
      new Date(a.expiryDate).getTime() -
      new Date(b.expiryDate).getTime()
  )[0];
}
