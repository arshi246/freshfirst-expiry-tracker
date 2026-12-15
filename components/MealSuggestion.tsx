"use client";

import { useState } from "react";
import {
  ChefHat,
  Sparkles,
  LoaderCircle,
  CircleExclamationPoint,
  RefreshCw,
} from "lucide-react";
import type { Food } from "@/types/food";
import { getMealSuggestion } from "@/lib/meals";

type Props = {
  foods: Food[];
};

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; suggestion: string }
  | { status: "error"; message: string };

export default function MealSuggestion({ foods }: Props) {
  const [state, setState] = useState<State>({ status: "idle" });

  async function handleSuggest() {
    if (state.status === "loading") return;

    setState({ status: "loading" });

    try {
      const foodItems = foods.map((food) => ({
        id: food.id.toString(),
        name: food.name,
        expiryDate: food.expiryDate,
        createdAt: food.expiryDate,
      }));

      const suggestion = await getMealSuggestion(foodItems);
      setState({ status: "success", suggestion });
    } catch {
      setState({
        status: "error",
        message: "Could not get a meal suggestion. Please try again.",
      });
    }
  }

  const isLoading = state.status === "loading";
  const hasFoods = foods.length > 0;

  return (
    <section className="rounded-2xl border border-green-200/80 bg-green-50 p-5 shadow-sm dark:border-green-900 dark:bg-green-950/40 dark:shadow-none">

      {/* Heading */}
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-green-100 p-2 text-green-700 dark:bg-green-900/50 dark:text-green-300">
          <ChefHat size={20} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900 dark:text-gray-100">
            AI Meal Idea
          </h2>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            A quick meal from what you have.
          </p>
        </div>
      </div>

      {/* Result */}
      <div className="mt-4">
        {state.status === "idle" && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {hasFoods
              ? "Tap the button for a short AI meal suggestion."
              : "Add some food items to get a meal suggestion."}
          </p>
        )}

        {state.status === "loading" && (
          <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <LoaderCircle className="animate-spin text-green-700 dark:text-green-400" size={16} />
            Thinking of a meal idea...
          </p>
        )}

        {state.status === "success" && (
          <div className="flex items-start gap-2 rounded-xl bg-white p-3 dark:bg-gray-900">
            <Sparkles className="mt-0.5 shrink-0 text-green-700 dark:text-green-400" size={16} />
            <p className="text-sm text-gray-800 dark:text-gray-200">{state.suggestion}</p>
          </div>
        )}

        {state.status === "error" && (
          <p className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm text-red-700 dark:bg-gray-900 dark:text-red-400">
            <CircleExclamationPoint className="mt-0.5 shrink-0" size={16} />
            {state.message}
          </p>
        )}
      </div>

      {/* Button */}
      <button
        type="button"
        onClick={handleSuggest}
        disabled={!hasFoods || isLoading}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none dark:bg-green-600 dark:hover:bg-green-500 dark:disabled:bg-gray-800 dark:disabled:text-gray-500"
      >
        {isLoading ? (
          <>
            <LoaderCircle className="animate-spin" size={16} />
            Suggesting...
          </>
        ) : state.status === "success" || state.status === "error" ? (
          <>
            <RefreshCw size={16} />
            Suggest Another Meal
          </>
        ) : (
          <>
            <Sparkles size={16} />
            Suggest a Meal
          </>
        )}
      </button>

    </section>
  );
}
