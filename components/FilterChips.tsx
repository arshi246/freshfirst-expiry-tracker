
"use client";

type Filter = "all" | "fresh" | "expiring" | "expired";

type Props = {
  activeFilter: Filter;
  onFilterChange: (filter: Filter) => void;
};

const filters: { label: string; value: Filter }[] = [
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
              : "border border-gray-200 bg-white text-gray-600 hover:border-green-500 hover:text-green-700"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
