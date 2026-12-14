import { describe, it, expect } from "@jest/globals";
import { sortByExpiry } from "../lib/sorting";
import { FoodItem } from "../lib/types";

describe("Sorting", () => {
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
    return {
      id: crypto.randomUUID(),
      name,
      expiryDate: getDateString(daysUntilExpiry),
      createdAt: new Date().toISOString(),
    };
  }

  describe("sortByExpiry", () => {
    it("should sort items by expiry date, closest first", () => {
      const items: FoodItem[] = [
        createFoodItem("Tomato", 7),
        createFoodItem("Banana", 0),
        createFoodItem("Milk", 1),
      ];

      const sorted = sortByExpiry(items);

      expect(sorted[0].name).toBe("Banana"); // today
      expect(sorted[1].name).toBe("Milk"); // tomorrow
      expect(sorted[2].name).toBe("Tomato"); // 7 days
    });

    it("should handle expired items correctly", () => {
      const items: FoodItem[] = [
        createFoodItem("Fresh Item", 5),
        createFoodItem("Expired Item", -2),
        createFoodItem("Today Item", 0),
      ];

      const sorted = sortByExpiry(items);

      expect(sorted[0].name).toBe("Expired Item"); // -2 days
      expect(sorted[1].name).toBe("Today Item"); // today
      expect(sorted[2].name).toBe("Fresh Item"); // 5 days
    });

    it("should not mutate the original array", () => {
      const items: FoodItem[] = [
        createFoodItem("C", 3),
        createFoodItem("A", 1),
        createFoodItem("B", 2),
      ];

      const originalOrder = items.map((item) => item.name);
      sortByExpiry(items);

      expect(items.map((item) => item.name)).toEqual(originalOrder);
    });

    it("should handle empty array", () => {
      const items: FoodItem[] = [];
      const sorted = sortByExpiry(items);

      expect(sorted).toEqual([]);
    });

    it("should handle single item", () => {
      const items: FoodItem[] = [createFoodItem("Single", 5)];
      const sorted = sortByExpiry(items);

      expect(sorted).toHaveLength(1);
      expect(sorted[0].name).toBe("Single");
    });

    it("should handle items with same expiry date", () => {
      const items: FoodItem[] = [
        createFoodItem("Item1", 2),
        createFoodItem("Item2", 2),
        createFoodItem("Item3", 2),
      ];

      const sorted = sortByExpiry(items);

      expect(sorted).toHaveLength(3);
      // All should have same expiry, order among them doesn't matter
      expect(sorted.every((item) => item.expiryDate === items[0].expiryDate)).toBe(
        true
      );
    });

    it("should sort correctly with mix of past, present, and future dates", () => {
      const items: FoodItem[] = [
        createFoodItem("Future", 10),
        createFoodItem("Past", -3),
        createFoodItem("Today", 0),
        createFoodItem("Soon", 2),
      ];

      const sorted = sortByExpiry(items);

      expect(sorted[0].name).toBe("Past");
      expect(sorted[1].name).toBe("Today");
      expect(sorted[2].name).toBe("Soon");
      expect(sorted[3].name).toBe("Future");
    });
  });
});
