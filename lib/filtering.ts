import { FoodItem } from "./types";
import { getStatus, FoodStatus } from "./status";

export type FilterType = "All" | "Fresh" | "Use Soon" | "Use Today" | "Expired";

export function filterFoodItems(items: FoodItem[], filter: FilterType): FoodItem[] {
  if (filter === "All") {
    return items;
  }

  return items.filter((item) => {
    const status = getStatus(item.expiryDate);
    return status === filter;
  });
}

export function filterByStatus(items: FoodItem[], status: FoodStatus): FoodItem[] {
  return items.filter((item) => getStatus(item.expiryDate) === status);
}
