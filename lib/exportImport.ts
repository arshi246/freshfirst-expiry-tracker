import { FoodItem } from "./types";

// Export food items as JSON
export function exportToJSON(items: FoodItem[]): string {
  return JSON.stringify(items, null, 2);
}

// Download food items as JSON file
export function downloadJSON(items: FoodItem[], filename = "freshfirst-export.json"): void {
  const json = exportToJSON(items);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 0);
}

// Validate imported food items
export function validateFoodItems(data: unknown): FoodItem[] {
  if (!Array.isArray(data)) {
    throw new Error("Invalid data format: expected an array");
  }

  return data.map((item, index) => {
    if (typeof item !== "object" || item === null) {
      throw new Error(`Invalid item at index ${index}: expected an object`);
    }

    const { id, name, expiryDate, createdAt, category, quantity } =
      item as Record<string, unknown>;

    if (typeof id !== "string" || !id) {
      throw new Error(`Invalid item at index ${index}: missing or invalid id`);
    }

    if (typeof name !== "string" || !name) {
      throw new Error(`Invalid item at index ${index}: missing or invalid name`);
    }

    if (typeof expiryDate !== "string" || !expiryDate) {
      throw new Error(`Invalid item at index ${index}: missing or invalid expiryDate`);
    }

    if (typeof createdAt !== "string" || !createdAt) {
      throw new Error(`Invalid item at index ${index}: missing or invalid createdAt`);
    }

    const foodItem: FoodItem = { id, name, expiryDate, createdAt };

    if (typeof category === "string") {
      foodItem.category = category;
    }

    if (typeof quantity === "string") {
      foodItem.quantity = quantity;
    }

    return foodItem;
  });
}

// Import food items from JSON string
export function importFromJSON(json: string): FoodItem[] {
  try {
    const data = JSON.parse(json);
    return validateFoodItems(data);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Invalid JSON format");
    }
    throw error;
  }
}

// Import food items from file
export function importFromFile(file: File): Promise<FoodItem[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const items = importFromJSON(json);
        resolve(items);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read file"));
    };

    reader.readAsText(file);
  });
}
