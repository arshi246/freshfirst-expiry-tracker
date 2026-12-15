
"use client";

import { useMemo, useState, useEffect } from "react";

import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";
import AddFoodForm from "@/components/AddFoodForm";
import SearchBar from "@/components/SearchBar";
import FilterChips from "@/components/FilterChips";
import UseFirstCard from "@/components/UseFirstCard";
import MealSuggestion from "@/components/MealSuggestion";
import FoodList from "@/components/FoodList";
import SafetyNote from "@/components/SafetyNote";

import type { Food } from "@/types/food";
import { getStatus } from "@/lib/status";

type Filter = "all" | "fresh" | "expiring" | "expired";

// Sample food data (used only if localStorage is empty)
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

// Helper to map backend status to UI status
function mapBackendStatusToUI(backendStatus: string): "fresh" | "expiring" | "expired" {
  switch (backendStatus) {
    case "Expired":
      return "expired";
    case "Use Today":
    case "Use Soon":
      return "expiring";
    case "Fresh":
      return "fresh";
    default:
      return "fresh";
  }
}

// Helper to calculate status for a food item
function calculateFoodStatus(food: Food): Food {
  const backendStatus = getStatus(food.expiryDate);
  return {
    ...food,
    status: mapBackendStatusToUI(backendStatus),
  };
}

export default function Home() {
  // Load from localStorage on mount
  const [foods, setFoods] = useState<Food[]>(() => {
    if (typeof window === "undefined") return initialFoods;
    
    try {
      const stored = localStorage.getItem("freshfirst-foods-ui");
      if (stored) {
        const loadedFoods = JSON.parse(stored) as Food[];
        // Recalculate status for all loaded foods
        return loadedFoods.map(calculateFoodStatus);
      }
    } catch (error) {
      console.error("Failed to load foods from localStorage:", error);
    }
    return initialFoods;
  });

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  // Save to localStorage whenever foods change
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("freshfirst-foods-ui", JSON.stringify(foods));
      } catch (error) {
        console.error("Failed to save foods to localStorage:", error);
      }
    }
  }, [foods]);

  // Update status daily (recalculate when component mounts)
  useEffect(() => {
    const updateStatuses = () => {
      setFoods((currentFoods) =>
        currentFoods.map(calculateFoodStatus)
      );
    };

    // Update immediately
    updateStatuses();

    // Set up interval to check daily (every 24 hours)
    const interval = setInterval(updateStatuses, 24 * 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // Add food
  function handleAddFood(food: Food) {
    // Recalculate status when adding
    const foodWithStatus = calculateFoodStatus(food);
    setFoods((previous) => [foodWithStatus, ...previous]);
  }

  // Edit food
  function handleEditFood(updatedFood: Food) {
    // Recalculate status when editing
    const foodWithStatus = calculateFoodStatus(updatedFood);
    setFoods((previous) =>
      previous.map((food) =>
        food.id === foodWithStatus.id ? foodWithStatus : food
      )
    );
  }

  // Delete food
  function handleDeleteFood(id: number) {
    setFoods((previous) =>
      previous.filter((food) => food.id !== id)
    );
  }

  // Search, filter, and sort foods
  const filteredFoods = useMemo(() => {
    const filtered = foods.filter((food) => {
      const matchesSearch =
        food.name.toLowerCase().includes(search.toLowerCase()) ||
        food.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "all" ||
        food.status === activeFilter;

      return matchesSearch && matchesFilter;
    });

    // Sort by expiry date (closest first) - manual sort to work with Food type
    return [...filtered].sort((a, b) => {
      return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    });
  }, [foods, search, activeFilter]);

  return (
    <main className="min-h-screen bg-[#f8faf7]">

      {/* Header */}
      <Header />

      <div className="mx-auto max-w-7xl px-5 py-10">

        {/* Dashboard and Statistics */}
        <Dashboard foods={foods} />

        {/* Main Layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Add Food Form */}
            <AddFoodForm onAdd={handleAddFood} />

            {/* Search and Filters */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Find Your Food
                </h2>

                <p className="mt-1 text-sm text-gray-500">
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
        <footer className="mt-12 border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          ┬⌐ 2026 FreshFirst. Keep food fresh, reduce food waste.
        </footer>

      </div>
    </main>
  );
}
