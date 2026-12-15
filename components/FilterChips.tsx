
"use client";

import type { FoodFilter } from "@/types/food";

type Props = {
  activeFilter: FoodFilter;
  onFilterChange: (filter: FoodFilter) => void;
};

const filters: { label: string; value: FoodFilter }[] = [
  { label: "All Foods", value: "all" },
  { label: "Fresh", value: "fresh" },
  { label: "Expiring Soon", value: "expiring" },
  { label: "Expired", value: "expired" },
];

export default function FilterChips({
  activeFilter,
  onFilterChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          onClick={() => onFilterChange(filter.value)}
          aria-pressed={activeFilter === filter.value}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeFilter === filter.value
              ? "bg-green-700 text-white"
              : "border border-gray-200 bg-white text-gray-600 hover:border-green-500 hover:text-green-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-green-500 dark:hover:text-green-400"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
