
import { Clock, Lightbulb } from "lucide-react";
import type { Food } from "@/types/food";

type Props = {
  foods: Food[];
};

export default function UseFirstCard({ foods }: Props) {
  const priorityFoods = foods.filter(
    (food) => food.status === "expiring"
  );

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
            Prioritize these items.
          </p>
        </div>
      </div>

      {/* Priority Foods */}
      {priorityFoods.length > 0 ? (
        <div className="mt-4 space-y-2">
          {priorityFoods.map((food) => (
            <div
              key={food.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-white p-3"
            >
              <span className="font-medium text-gray-800">
                {food.name}
              </span>

              <span className="flex items-center gap-1 text-xs text-orange-700">
                <Clock size={14} />
                {food.expiryDate}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-600">
          No items marked as expiring soon.
        </p>
      )}

    </section>
  );
}
