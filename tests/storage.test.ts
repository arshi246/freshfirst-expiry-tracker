import { describe, it, expect, beforeEach } from "@jest/globals";
import {
  saveFoodItems,
  loadFoodItems,
  updateFoodItem,
  deleteFoodItem,
} from "../lib/storage";
import { FoodItem } from "../lib/types";

describe("Storage", () => {
  // Helper to create date strings in local timezone
  function getDateString(daysFromNow: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    
    // Format as YYYY-MM-DD in local timezone
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    
    return `${year}-${month}-${day}`;
  }

  // Helper to create a food item
  function createFoodItem(name: string, daysUntilExpiry: number): FoodItem {
    const expiryDate = getDateString(daysUntilExpiry);

    return {
      id: crypto.randomUUID(),
      name,
      expiryDate,
      createdAt: new Date().toISOString(),
    };
  }

  beforeEach(() => {
    localStorage.clear();
  });

  describe("saveFoodItems and loadFoodItems", () => {
    it("should save and load food items", () => {
      const items: FoodItem[] = [
        createFoodItem("Bread", 1),
        createFoodItem("Milk", 3),
      ];

      saveFoodItems(items);
      const loaded = loadFoodItems();

      expect(loaded).toHaveLength(2);
      expect(loaded[0].name).toBe("Bread");
      expect(loaded[1].name).toBe("Milk");
    });

    it("should return empty array when no items are stored", () => {
      const loaded = loadFoodItems();
      expect(loaded).toEqual([]);
    });

    it("should overwrite existing items when saving", () => {
      const items1: FoodItem[] = [createFoodItem("Item1", 1)];
      const items2: FoodItem[] = [createFoodItem("Item2", 2)];

      saveFoodItems(items1);
      saveFoodItems(items2);

      const loaded = loadFoodItems();
      expect(loaded).toHaveLength(1);
      expect(loaded[0].name).toBe("Item2");
    });

    it("should handle empty array", () => {
      saveFoodItems([]);
      const loaded = loadFoodItems();
      expect(loaded).toEqual([]);
    });

    it("should handle corrupted data gracefully", () => {
      localStorage.setItem("freshfirst-foods", "invalid json");
      const loaded = loadFoodItems();
      expect(loaded).toEqual([]);
    });
  });

  describe("updateFoodItem", () => {
    it("should update an existing food item", () => {
      const items: FoodItem[] = [
        createFoodItem("Bread", 1),
        createFoodItem("Milk", 3),
      ];

      saveFoodItems(items);

      const updatedItem: FoodItem = {
        ...items[0],
        name: "Updated Bread",
      };

      updateFoodItem(updatedItem);

      const loaded = loadFoodItems();
      expect(loaded).toHaveLength(2);
      expect(loaded[0].name).toBe("Updated Bread");
      expect(loaded[1].name).toBe("Milk");
    });

    it("should not change items if ID doesn't match", () => {
      const items: FoodItem[] = [createFoodItem("Bread", 1)];
      saveFoodItems(items);

      const nonExistentItem: FoodItem = createFoodItem("Ghost Item", 5);
      updateFoodItem(nonExistentItem);

      const loaded = loadFoodItems();
      expect(loaded).toHaveLength(1);
      expect(loaded[0].name).toBe("Bread");
    });
  });

  describe("deleteFoodItem", () => {
    it("should delete a food item by ID", () => {
      const items: FoodItem[] = [
        createFoodItem("Bread", 1),
        createFoodItem("Milk", 3),
        createFoodItem("Banana", 2),
      ];

      saveFoodItems(items);
      deleteFoodItem(items[1].id);

      const loaded = loadFoodItems();
      expect(loaded).toHaveLength(2);
      expect(loaded.find((item) => item.name === "Milk")).toBeUndefined();
      expect(loaded.find((item) => item.name === "Bread")).toBeDefined();
      expect(loaded.find((item) => item.name === "Banana")).toBeDefined();
    });

    it("should handle deleting non-existent item", () => {
      const items: FoodItem[] = [createFoodItem("Bread", 1)];
      saveFoodItems(items);

      deleteFoodItem("non-existent-id");

      const loaded = loadFoodItems();
      expect(loaded).toHaveLength(1);
      expect(loaded[0].name).toBe("Bread");
    });

    it("should handle deleting from empty storage", () => {
      deleteFoodItem("some-id");
      const loaded = loadFoodItems();
      expect(loaded).toEqual([]);
    });
  });
});
