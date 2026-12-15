
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Food } from "@/types/food";
import { getStatus, mapBackendStatusToUI } from "@/lib/status";

type Props = {
  onAdd: (food: Food) => void;
};

function getTodayString(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function AddFoodForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Vegetables");
  const [quantity, setQuantity] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    quantity: "",
    expiryDate: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      name: "",
      quantity: "",
      expiryDate: "",
    };

    if (!name.trim()) {
      newErrors.name = "Please enter a food name.";
    }

    if (!quantity.trim()) {
      newErrors.quantity = "Please enter the food quantity.";
    }

    if (!expiryDate) {
      newErrors.expiryDate = "Please select an expiry date.";
    } else if (expiryDate < getTodayString()) {
      newErrors.expiryDate = "Expiry date cannot be in the past.";
    }

    setErrors(newErrors);

    if (
      newErrors.name ||
      newErrors.quantity ||
      newErrors.expiryDate
    ) {
      return;
    }

    // Calculate status automatically from expiry date
    const backendStatus = getStatus(expiryDate);
    const uiStatus = mapBackendStatusToUI(backendStatus);

    onAdd({
      id: Date.now(),
      name: name.trim(),
      category,
      quantity: quantity.trim(),
      expiryDate,
      status: uiStatus,
    });

    setName("");
    setCategory("Vegetables");
    setQuantity("");
    setExpiryDate("");

    setErrors({
      name: "",
      quantity: "",
      expiryDate: "",
    });
  }

  return (
    <section
      id="add-food"
      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Add New Food
        </h2>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Enter food details to track its freshness.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {/* Food Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Food Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="e.g. Milk"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:bg-gray-900 dark:text-gray-100 ${
              errors.name
                ? "border-red-500"
                : "border-gray-200 dark:border-gray-700"
            }`}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />

          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Dairy</option>
            <option>Meat</option>
            <option>Bakery</option>
            <option>Other</option>
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Quantity
          </label>

          <input
            type="text"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              setErrors((prev) => ({ ...prev, quantity: "" }));
            }}
            placeholder="e.g. 2 packs"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:bg-gray-900 dark:text-gray-100 ${
              errors.quantity
                ? "border-red-500"
                : "border-gray-200 dark:border-gray-700"
            }`}
            required
            aria-invalid={!!errors.quantity}
            aria-describedby={
              errors.quantity ? "quantity-error" : undefined
            }
          />

          {errors.quantity && (
            <p
              id="quantity-error"
              className="mt-1 text-sm text-red-600"
            >
              {errors.quantity}
            </p>
          )}
        </div>

        {/* Expiry Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Expiry Date
          </label>

          <input
            type="date"
            value={expiryDate}
            onChange={(e) => {
              setExpiryDate(e.target.value);
              setErrors((prev) => ({ ...prev, expiryDate: "" }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:bg-gray-900 dark:text-gray-100 ${
              errors.expiryDate
                ? "border-red-500"
                : "border-gray-200 dark:border-gray-700"
            }`}
            required
            aria-invalid={!!errors.expiryDate}
            aria-describedby={
              errors.expiryDate ? "expiry-error" : undefined
            }
          />

          {errors.expiryDate && (
            <p
              id="expiry-error"
              className="mt-1 text-sm text-red-600"
            >
              {errors.expiryDate}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 md:col-span-2"
        >
          <Plus size={18} />
          Add Food Item
        </button>
      </form>
    </section>
  );
}
