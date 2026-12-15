
"use client";

import { useState } from "react";
import { CalendarDays, Trash2, Pencil, X, Save } from "lucide-react";
import type { Food } from "@/types/food";

type Props = {
  food: Food;
  onDelete: (id: number) => void;
  onEdit: (updatedFood: Food) => void;
};

const statusPillStyles = {
  fresh: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300",
  expiring: "bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300",
  expired: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300",
};

const statusDotStyles = {
  fresh: "bg-green-600 dark:bg-green-400",
  expiring: "bg-orange-600 dark:bg-orange-400",
  expired: "bg-red-600 dark:bg-red-400",
};

const statusAccentStyles = {
  fresh: "border-l-green-600 dark:border-l-green-400",
  expiring: "border-l-orange-600 dark:border-l-orange-400",
  expired: "border-l-red-600 dark:border-l-red-400",
};

export default function FoodItem({ food, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(food.name);
  const [category, setCategory] = useState(food.category);
  const [quantity, setQuantity] = useState(food.quantity);
  const [expiryDate, setExpiryDate] = useState(food.expiryDate);
  const [error, setError] = useState("");

  function handleEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !quantity.trim() || !expiryDate) {
      setError("Please fill in all fields.");
      return;
    }

    onEdit({
      ...food,
      name: name.trim(),
      category,
      quantity: quantity.trim(),
      expiryDate,
    });

    setError("");
    setIsEditing(false);
  }

  function handleDelete() {
    onDelete(food.id);
  }

  function handleCancel() {
    setName(food.name);
    setCategory(food.category);
    setQuantity(food.quantity);
    setExpiryDate(food.expiryDate);
    setError("");
    setIsEditing(false);
  }

  return (
    <div className={`rounded-2xl border border-l-4 border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(15_23_42/0.04)] transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-gray-900/80 dark:shadow-none dark:hover:border-white/20 ${statusAccentStyles[food.status]}`}>

      {isEditing ? (
        <form
          onSubmit={handleEdit}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Edit Food Item
            </h3>

            <button
              type="button"
              onClick={handleCancel}
              aria-label="Cancel editing"
              className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X size={19} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Food Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-green-400"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-green-400"
              >
                <option>Vegetables</option>
                <option>Fruits</option>
                <option>Dairy</option>
                <option>Meat</option>
                <option>Bakery</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Quantity
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-green-400"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Expiry Date
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-green-400"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 font-semibold text-white transition hover:bg-green-800 active:scale-[0.98] dark:bg-green-600 dark:hover:bg-green-500"
            >
              <Save size={17} />
              Save Changes
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="rounded-xl border border-gray-200 px-4 py-2.5 font-semibold text-gray-600 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          {/* Food Information */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {food.name}
              </h3>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${statusPillStyles[food.status]}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[food.status]}`} />
                {food.status === "expiring"
                  ? "Expiring Soon"
                  : food.status}
              </span>
            </div>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {food.category} · {food.quantity}
            </p>

            <div className="mt-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <CalendarDays size={16} />
              Expiry: {food.expiryDate}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit ${food.name}`}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-900/30 dark:hover:text-green-400"
            >
              <Pencil size={19} />
            </button>

            <button
              type="button"
              onClick={handleDelete}
              aria-label={`Delete ${food.name}`}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
            >
              <Trash2 size={19} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
