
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
    <section className="relative overflow-hidden rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 via-emerald-50 to-white p-5 shadow-[0_14px_34px_rgb(21_128_61/0.1)] dark:border-green-800/70 dark:from-green-950/70 dark:via-emerald-950/50 dark:to-gray-900 dark:shadow-none">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-200/50 blur-2xl dark:bg-green-700/10" />

      {/* Heading */}
      <div className="relative flex items-center gap-3">
        <div className="rounded-xl bg-green-600 p-2.5 text-white shadow-sm dark:bg-green-500">
          <Lightbulb size={20} />
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
            Use First
          </h2>

          <p className="mt-1 text-sm text-green-900/70 dark:text-green-100/70">
            Prioritize this item.
          </p>
        </div>
      </div>

      {/* Priority Food */}
      {priorityFood ? (
        <div className="relative mt-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-white/90 p-4 shadow-sm dark:border-green-900/60 dark:bg-gray-900/80">
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
              {priorityFood.name}
            </span>

            <span className="flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-400">
              <Clock size={14} />
              {priorityFood.expiryDate}
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          No items need urgent attention.
        </p>
      )}

    </section>
  );
}
