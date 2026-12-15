import { FoodItem } from "./types";

export function getExampleData(): FoodItem[] {
  const now = new Date();
  
  // Helper to format date as YYYY-MM-DD
  function formatDate(date: Date): string {
    return date.toISOString().split("T")[0];
  }

  // Helper to add days to current date
  function addDays(days: number): string {
    const date = new Date(now);
    date.setDate(date.getDate() + days);
    return formatDate(date);
  }

  return [
    {
      id: crypto.randomUUID(),
      name: "Bread",
      expiryDate: addDays(1),
      createdAt: formatDate(now),
      category: "Bakery",
      quantity: "1 loaf",
    },
    {
      id: crypto.randomUUID(),
      name: "Milk",
      expiryDate: addDays(0),
      createdAt: formatDate(now),
      category: "Dairy",
      quantity: "1 litre",
    },
    {
      id: crypto.randomUUID(),
      name: "Banana",
      expiryDate: addDays(2),
      createdAt: formatDate(now),
      category: "Fruits",
      quantity: "3 pieces",
    },
    {
      id: crypto.randomUUID(),
      name: "Tomato",
      expiryDate: addDays(7),
      createdAt: formatDate(now),
      category: "Vegetables",
      quantity: "4 pieces",
    },
  ];
}

export function loadExampleData(): FoodItem[] {
  return getExampleData();
}
