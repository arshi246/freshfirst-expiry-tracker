
"use client";

import { useState, useEffect } from "react";
import { Clock, Lightbulb } from "lucide-react";
import type { Food } from "@/types/food";
import { getUseFirstItem } from "@/lib/useFirst";

type Props = {
  foods: Food[];
};

export default function UseFirstCard({ foods }: Props) {
  const [priorityFood, setPriorityFood] = useState<Food | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Ensure we're on the client before calling date-dependent functions
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    // Convert Food[] to FoodItem[] format for backend logic
    const foodItems = foods.map((food) => ({
      id: food.id.toString(),
      name: food.name,
      expiryDate: food.expiryDate,
      createdAt: food.expiryDate,
    }));

    // Use backend logic to find the most urgent item
    const priorityItem = getUseFirstItem(foodItems);

    // Find the corresponding Food object
    const foundFood = priorityItem
      ? foods.find((f) => f.id.toString() === priorityItem.id)
      : null;

    setPriorityFood(foundFood || null);
  }, [foods, isClient]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <section className="rounded-2xl border border-orange-200 bg-orange-50 p-5">

      {/* Heading */}
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-orange-100 p-2 text-orange-700">
          <Lightbulb size={20} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900">
            Use First
          </h2>

          <p className="text-sm text-gray-600">
            Prioritize this item.
          </p>
        </div>
      </div>

      {/* Priority Food */}
      {priorityFood ? (
        <div className="mt-4">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
            <span className="font-medium text-gray-800">
              {priorityFood.name}
            </span>

            <span className="flex items-center gap-1 text-xs text-orange-700">
              <Clock size={14} />
              {priorityFood.expiryDate}
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-600">
          No items need urgent attention.
        </p>
      )}

    </section>
  );
}
