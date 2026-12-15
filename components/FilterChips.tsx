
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
          className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
            activeFilter === filter.value
              ? "border-green-700 bg-green-700 text-white shadow-sm dark:border-green-600 dark:bg-green-600"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:-translate-y-0.5 hover:border-green-500 hover:bg-green-50 hover:text-green-700 dark:border-white/10 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-green-500 dark:hover:bg-green-950/40 dark:hover:text-green-400"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
