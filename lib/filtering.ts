import type { FoodFilter } from "../types/food";
import { getStatus, mapBackendStatusToUI, FoodStatus } from "./status";

export type FilterType = "All" | FoodStatus;

export function filterFoodItems<T extends { expiryDate: string }>(
  items: T[],
  filter: FilterType
): T[] {
  if (filter === "All") {
    return items;
  }

  return items.filter((item) => getStatus(item.expiryDate) === filter);
}

export function filterByStatus<T extends { expiryDate: string }>(
  items: T[],
  status: FoodStatus
): T[] {
  return items.filter((item) => getStatus(item.expiryDate) === status);
}

// Filter using the UI statuses ("all" | "fresh" | "expiring" | "expired")
export function filterByUIStatus<T extends { expiryDate: string }>(
  items: T[],
  filter: FoodFilter
): T[] {
  if (filter === "all") {
    return items;
  }

  return items.filter(
    (item) => mapBackendStatusToUI(getStatus(item.expiryDate)) === filter
  );
}
