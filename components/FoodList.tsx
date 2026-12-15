
import type { Food } from "@/types/food";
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
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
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
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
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
