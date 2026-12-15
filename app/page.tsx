
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";
import AddFoodForm from "@/components/AddFoodForm";
import SearchBar from "@/components/SearchBar";
import FilterChips from "@/components/FilterChips";
import UseFirstCard from "@/components/UseFirstCard";
import MealSuggestion from "@/components/MealSuggestion";
import FoodList from "@/components/FoodList";
import SafetyNote from "@/components/SafetyNote";
import DataActions from "@/components/DataActions";
import UndoBar from "@/components/UndoBar";

import type { Food, FoodFilter } from "@/types/food";
import { getStatus, mapBackendStatusToUI } from "@/lib/status";
import { sortByExpiry } from "@/lib/sorting";
import { filterByUIStatus } from "@/lib/filtering";
import { loadFoodItems, saveFoodItems } from "@/lib/storage";
import { foodItemsToFoods, foodsToFoodItems } from "@/lib/adapter";
import { createUndoManager } from "@/lib/undo";

// Sample food data (used only if storage is empty)
const initialFoods: Food[] = [
  {
    id: 1,
    name: "Fresh Milk",
    category: "Dairy",
    quantity: "2 Litres",
    expiryDate: "2026-12-16",
    status: "expiring",
  },
  {
    id: 2,
    name: "Apples",
    category: "Fruits",
    quantity: "6 Pieces",
    expiryDate: "2026-12-22",
    status: "fresh",
  },
  {
    id: 3,
    name: "Bread",
    category: "Bakery",
    quantity: "1 Pack",
    expiryDate: "2026-12-12",
    status: "expired",
  },
  {
    id: 4,
    name: "Tomatoes",
    category: "Vegetables",
    quantity: "1 Kg",
    expiryDate: "2026-12-17",
    status: "expiring",
  },
];

const LEGACY_STORAGE_KEY = "freshfirst-foods-ui";

// Helper to calculate status for a food item
function calculateFoodStatus(food: Food): Food {
  return {
    ...food,
    status: mapBackendStatusToUI(getStatus(food.expiryDate)),
  };
}

export default function Home() {
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FoodFilter>("all");
  const [deletedFood, setDeletedFood] = useState<Food | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  const undoManager = useRef(createUndoManager<Food>());

  // Load persisted foods once on mount (and migrate the old UI storage key)
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const storedItems = loadFoodItems();

    if (storedItems.length > 0) {
      setFoods(foodItemsToFoods(storedItems));
    } else {
      try {
        const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);

        if (legacy) {
          const migrated = (JSON.parse(legacy) as Food[]).map(
            calculateFoodStatus
          );

          saveFoodItems(foodsToFoodItems(migrated));
          localStorage.removeItem(LEGACY_STORAGE_KEY);
          setFoods(migrated);
        }
      } catch (error) {
        console.error("Failed to migrate legacy food storage:", error);
      }
    }

    setHasLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist foods whenever they change (after the initial load)
  useEffect(() => {
    if (!hasLoaded) return;

    saveFoodItems(foodsToFoodItems(foods));
  }, [foods, hasLoaded]);

  // Recalculate statuses on mount and once a day
  useEffect(() => {
    const updateStatuses = () => {
      setFoods((currentFoods) => currentFoods.map(calculateFoodStatus));
    };

    updateStatuses();

    const interval = setInterval(updateStatuses, 24 * 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // Add food
  function handleAddFood(food: Food) {
    setFoods((previous) => [calculateFoodStatus(food), ...previous]);
  }

  // Edit food
  function handleEditFood(updatedFood: Food) {
    const foodWithStatus = calculateFoodStatus(updatedFood);

    setFoods((previous) =>
      previous.map((food) =>
        food.id === foodWithStatus.id ? foodWithStatus : food
      )
    );
  }

  // Delete food (keeps it around so it can be undone)
  function handleDeleteFood(id: number) {
    const food = foods.find((item) => item.id === id);

    if (!food) return;

    undoManager.current.storeDeletedItem(food);
    setFoods((previous) => previous.filter((item) => item.id !== id));
    setDeletedFood(food);
  }

  const handleUndoDelete = useCallback(() => {
    const item = undoManager.current.getDeletedItem();

    if (!item) return;

    setFoods((previous) => [calculateFoodStatus(item), ...previous]);
    undoManager.current.clearDeletedItem();
    setDeletedFood(null);
  }, []);

  const handleDismissUndo = useCallback(() => {
    undoManager.current.clearDeletedItem();
    setDeletedFood(null);
  }, []);

  // Replace the list with imported data
  function handleImportFoods(importedFoods: Food[]) {
    setFoods(importedFoods.map(calculateFoodStatus));
  }

  // Merge example data, skipping items that already exist
  function handleLoadExample(exampleFoods: Food[]): number {
    const existing = new Set(
      foods.map((food) => `${food.name.toLowerCase()}|${food.expiryDate}`)
    );

    const additions = exampleFoods
      .filter(
        (food) => !existing.has(`${food.name.toLowerCase()}|${food.expiryDate}`)
      )
      .map(calculateFoodStatus);

    setFoods((previous) => {
      return [...previous, ...additions];
    });

    return additions.length;
  }

  // Search, filter, and sort foods
  const filteredFoods = useMemo(() => {
    const query = search.trim().toLowerCase();

    const searched = foods.filter(
      (food) =>
        food.name.toLowerCase().includes(query) ||
        food.category.toLowerCase().includes(query)
    );

    return sortByExpiry(filterByUIStatus(searched, activeFilter));
  }, [foods, search, activeFilter]);

  return (
    <main className="min-h-screen bg-[#f5f8f4] dark:bg-[#0d1511]">

      {/* Header */}
      <Header />

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-12">

        {/* Dashboard and Statistics */}
        <Dashboard foods={foods} />

        {/* Data actions (export/import/example data) */}
        <DataActions
          foods={foods}
          onImport={handleImportFoods}
          onLoadExample={handleLoadExample}
        />

        {/* Main Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Add Food Form */}
            <AddFoodForm onAdd={handleAddFood} />

            {/* Search and Filters */}
            <section className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(15_23_42/0.04)] dark:border-white/10 dark:bg-gray-900/80 dark:shadow-none">

              <div className="mb-4">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                  <span aria-hidden="true" className="h-5 w-1 rounded-full bg-green-600 dark:bg-green-400" />
                  Find Your Food
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Search and filter your stored food items.
                </p>
              </div>

              <div className="space-y-4">
                <SearchBar
                  value={search}
                  onChange={setSearch}
                />

                <FilterChips
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                />
              </div>
            </section>

            {/* Food List */}
            <FoodList
              foods={filteredFoods}
              onDelete={handleDeleteFood}
              onEdit={handleEditFood}
            />

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            <UseFirstCard foods={foods} />

            <MealSuggestion foods={foods} />

            <SafetyNote />

          </aside>

        </div>

        {/* Footer */}
        <footer className="mt-14 border-t border-gray-200/80 py-7 text-center text-sm text-gray-500 dark:border-white/10 dark:text-gray-400">
          © 2026 FreshFirst. Keep food fresh, reduce food waste.
        </footer>

      </div>

      {deletedFood && (
        <UndoBar
          key={deletedFood.id}
          message={`Deleted "${deletedFood.name}"`}
          onUndo={handleUndoDelete}
          onDismiss={handleDismissUndo}
        />
      )}
    </main>
  );
}
