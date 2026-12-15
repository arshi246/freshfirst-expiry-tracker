
import type { Food } from "@/types/food";
import { PackageOpen } from "lucide-react";
import FoodItem from "./FoodItem";

type Props = {
  foods: Food[];
  onDelete: (id: number) => void;
  onEdit: (updatedFood: Food) => void;
};

export default function FoodList({
  foods,
  onDelete,
  onEdit,
}: Props) {
  return (
    <section id="food-list">
      {/* List Heading */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          <span aria-hidden="true" className="h-5 w-1 rounded-full bg-green-600 dark:bg-green-400" />
          My Food Items
        </h2>

        <span className="text-sm text-gray-500 dark:text-gray-400">
          {foods.length} items
        </span>
      </div>

      {/* Food Items */}
      <div className="space-y-3">
        {foods.length > 0 ? (
          foods.map((food) => (
            <FoodItem
              key={food.id}
              food={food}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center shadow-sm dark:border-white/10 dark:bg-gray-900/80">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300">
              <PackageOpen size={32} />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              No food items found
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Add food or change your search and filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
