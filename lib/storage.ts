import { FoodItem } from "./types";

const STORAGE_KEY = "freshfirst-foods";

// Check if we're in a browser environment
function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

// Save all food items
export function saveFoodItems(items: FoodItem[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Load all food items
export function loadFoodItems(): FoodItem[] {
  if (!isBrowser()) return [];
  
  const storedItems = localStorage.getItem(STORAGE_KEY);

  if (!storedItems) {
    return [];
  }

  try {
    return JSON.parse(storedItems);
  } catch {
    return [];
  }
}

// Update an existing food item
export function updateFoodItem(updatedItem: FoodItem): void {
  const items = loadFoodItems();

  const updatedItems = items.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );

  saveFoodItems(updatedItems);
}

// Delete one food item
export function deleteFoodItem(id: string): void {
  const items = loadFoodItems();

  const updatedItems = items.filter((item) => item.id !== id);

  saveFoodItems(updatedItems);
}