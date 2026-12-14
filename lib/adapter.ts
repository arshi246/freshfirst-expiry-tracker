/**
 * Adapter to bridge Person 1's Food type with Person 2's FoodItem type
 * This allows both systems to work together without breaking changes
 */

import type { Food, FoodStatus as UIFoodStatus } from "@/types/food";
import type { FoodItem } from "@/lib/types";
import { getStatus, type FoodStatus as BackendStatus } from "@/lib/status";

/**
 * Convert Person 2's backend FoodItem to Person 1's UI Food type
 */
export function foodItemToFood(item: FoodItem): Food {
  // Map backend status to UI status
  const backendStatus = getStatus(item.expiryDate);
  const uiStatus: UIFoodStatus = mapBackendStatusToUI(backendStatus);

  return {
    id: parseInt(item.id.replace(/\D/g, "")) || Date.now(), // Extract number from UUID or use timestamp
    name: item.name,
    category: "General", // Default category since FoodItem doesn't have this
    quantity: "1", // Default quantity since FoodItem doesn't have this
    expiryDate: item.expiryDate,
    status: uiStatus,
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
  };
}

/**
 * Map backend status to UI status
 * Backend: "Expired" | "Use Today" | "Use Soon" | "Fresh"
 * UI: "expired" | "expiring" | "fresh"
 */
function mapBackendStatusToUI(backendStatus: BackendStatus): UIFoodStatus {
  switch (backendStatus) {
    case "Expired":
      return "expired";
    case "Use Today":
    case "Use Soon":
      return "expiring";
    case "Fresh":
      return "fresh";
    default:
      return "fresh";
  }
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
