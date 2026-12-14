
"use client";

import { useMemo, useState } from "react";

import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";
import AddFoodForm from "@/components/AddFoodForm";
import SearchBar from "@/components/SearchBar";
import FilterChips from "@/components/FilterChips";
import UseFirstCard from "@/components/UseFirstCard";
import FoodList from "@/components/FoodList";
import SafetyNote from "@/components/SafetyNote";

import type { Food } from "@/types/food";

type Filter = "all" | "fresh" | "expiring" | "expired";

// Sample food data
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

export default function Home() {
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  // Add food
  function handleAddFood(food: Food) {
    setFoods((previous) => [food, ...previous]);
  }

  // Edit food
  function handleEditFood(updatedFood: Food) {
    setFoods((previous) =>
      previous.map((food) =>
        food.id === updatedFood.id ? updatedFood : food
      )
    );
  }

  // Delete food
  function handleDeleteFood(id: number) {
    setFoods((previous) =>
      previous.filter((food) => food.id !== id)
    );
  }

  // Search and filter foods
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesSearch =
        food.name.toLowerCase().includes(search.toLowerCase()) ||
        food.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "all" ||
        food.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [foods, search, activeFilter]);

  // Expiring foods
  const expiringFoods = foods.filter(
    (food) => food.status === "expiring"
  );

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

            <UseFirstCard foods={expiringFoods} />

            <SafetyNote />

          </aside>

        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          © 2026 FreshFirst. Keep food fresh, reduce food waste.
        </footer>

      </div>
    </main>
  );
}
