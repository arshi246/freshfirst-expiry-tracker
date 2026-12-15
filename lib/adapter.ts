/**
 * Adapter to bridge Person 1's Food type with Person 2's FoodItem type
 * This allows both systems to work together without breaking changes
 */

import type { Food, FoodStatus as UIFoodStatus } from "@/types/food";
import type { FoodItem } from "@/lib/types";
import {
  getStatus,
  mapBackendStatusToUI,
  type FoodStatus as BackendStatus,
} from "@/lib/status";

/**
 * Convert a FoodItem id (numeric string or UUID) to a stable numeric UI id
 */
function toNumericId(id: string): number {
  if (/^\d+$/.test(id)) {
    return Number(id);
  }

  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }

  return Math.abs(hash);
}

/**
 * Convert Person 2's backend FoodItem to Person 1's UI Food type
 */
export function foodItemToFood(item: FoodItem): Food {
  return {
    id: toNumericId(item.id),
    name: item.name,
    category: item.category ?? "General",
    quantity: item.quantity ?? "1",
    expiryDate: item.expiryDate,
    status: mapBackendStatusToUI(getStatus(item.expiryDate)),
  };
}

/**
 * Convert Person 1's UI Food to Person 2's backend FoodItem type
 */
export function foodToFoodItem(food: Food): FoodItem {
  return {
    id: food.id.toString(),
    name: food.name,
    expiryDate: food.expiryDate,
    createdAt: new Date().toISOString(),
    category: food.category,
    quantity: food.quantity,
  };
}

/**
 * Map UI status to backend status (best effort)
 * Note: Exported for future use if UI needs to send status to backend
 */
export function mapUIStatusToBackend(uiStatus: UIFoodStatus): BackendStatus {
  switch (uiStatus) {
    case "expired":
      return "Expired";
    case "expiring":
      return "Use Soon"; // Default to Use Soon for expiring
    case "fresh":
      return "Fresh";
    default:
      return "Fresh";
  }
}

/**
 * Convert array of FoodItems to Foods
 */
export function foodItemsToFoods(items: FoodItem[]): Food[] {
  return items.map(foodItemToFood);
}

/**
 * Convert array of Foods to FoodItems
 */
export function foodsToFoodItems(foods: Food[]): FoodItem[] {
  return foods.map(foodToFoodItem);
}
