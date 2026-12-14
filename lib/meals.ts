import { FoodItem } from "./types";

// Built-in fallback meal suggestions based on common food combinations
export function getFallbackMealSuggestion(foodNames: string[]): string {
  const foods = foodNames.map((name) => name.toLowerCase());

  // Simple pattern matching for common food combinations
  if (foods.includes("banana") && foods.includes("milk")) {
    return "Make a quick banana smoothie with milk.";
  }

  if (foods.includes("bread") && foods.includes("tomato")) {
    return "Make a simple tomato sandwich with fresh bread.";
  }

  if (foods.includes("bread") && (foods.includes("cheese") || foods.includes("butter"))) {
    return "Toast the bread and add your favorite spread.";
  }

  if (foods.includes("egg") && foods.includes("bread")) {
    return "Make scrambled eggs with toast.";
  }

  if (foods.includes("pasta") || foods.includes("spaghetti")) {
    return "Cook pasta with whatever sauce or toppings you have.";
  }

  if (foods.includes("rice")) {
    return "Cook rice and pair it with any protein or vegetables.";
  }

  if (foods.includes("potato") || foods.includes("potatoes")) {
    return "Bake or fry potatoes as a simple side dish.";
  }

  if (foods.includes("chicken")) {
    return "Grill or pan-fry chicken with simple seasoning.";
  }

  // Generic suggestions based on what's available
  if (foods.length === 1) {
    return `Prepare ${foodNames[0]} in your favorite way.`;
  }

  if (foods.length === 2) {
    return `Combine ${foodNames[0]} and ${foodNames[1]} for a simple meal.`;
  }

  // Default fallback
  return `Create a simple meal using: ${foodNames.slice(0, 3).join(", ")}${
    foodNames.length > 3 ? ` and ${foodNames.length - 3} more` : ""
  }.`;
}

// Get meal suggestion from API
export async function getMealSuggestion(foods: FoodItem[]): Promise<string> {
  if (foods.length === 0) {
    return "Add some food items to get meal suggestions!";
  }

  const foodNames = foods.map((food) => food.name);

  try {
    const response = await fetch("/api/meal-idea", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ foods: foodNames }),
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();
    return data.suggestion || getFallbackMealSuggestion(foodNames);
  } catch (error) {
    // Fallback to built-in suggestions if API fails
    console.error("Failed to get AI meal suggestion:", error);
    return getFallbackMealSuggestion(foodNames);
  }
}
