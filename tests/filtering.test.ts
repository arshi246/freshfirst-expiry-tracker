import { describe, it, expect } from "@jest/globals";
import {
  filterFoodItems,
  filterByStatus,
  filterByUIStatus,
} from "../lib/filtering";
import { FoodItem } from "../lib/types";

describe("Filtering", () => {
  function getDateString(daysFromNow: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function createFoodItem(name: string, daysUntilExpiry: number): FoodItem {
    return {
      id: crypto.randomUUID(),
      name,
      expiryDate: getDateString(daysUntilExpiry),
      createdAt: new Date().toISOString(),
    };
  }

  const items: FoodItem[] = [
    createFoodItem("Expired", -2),
    createFoodItem("Today", 0),
    createFoodItem("Soon", 2),
    createFoodItem("Fresh", 10),
  ];

  describe("filterFoodItems", () => {
    it("should return all items for the All filter", () => {
      expect(filterFoodItems(items, "All")).toHaveLength(4);
    });

    it("should filter by backend status", () => {
      expect(filterFoodItems(items, "Expired").map((item) => item.name)).toEqual([
        "Expired",
      ]);
      expect(filterFoodItems(items, "Use Today").map((item) => item.name)).toEqual([
        "Today",
      ]);
      expect(filterFoodItems(items, "Use Soon").map((item) => item.name)).toEqual([
        "Soon",
      ]);
      expect(filterFoodItems(items, "Fresh").map((item) => item.name)).toEqual([
        "Fresh",
      ]);
    });
  });

  describe("filterByStatus", () => {
    it("should filter by a specific status", () => {
      expect(filterByStatus(items, "Use Soon").map((item) => item.name)).toEqual([
        "Soon",
      ]);
    });
  });

  describe("filterByUIStatus", () => {
    it("should return all items for the all filter", () => {
      expect(filterByUIStatus(items, "all")).toHaveLength(4);
    });

    it("should group backend statuses into UI statuses", () => {
      expect(
        filterByUIStatus(items, "expiring").map((item) => item.name)
      ).toEqual(["Today", "Soon"]);
      expect(
        filterByUIStatus(items, "expired").map((item) => item.name)
      ).toEqual(["Expired"]);
      expect(
        filterByUIStatus(items, "fresh").map((item) => item.name)
      ).toEqual(["Fresh"]);
    });

    it("should work with items that only have an expiry date", () => {
      const minimal = [{ expiryDate: getDateString(-1) }];
      expect(filterByUIStatus(minimal, "expired")).toHaveLength(1);
    });
  });
});
