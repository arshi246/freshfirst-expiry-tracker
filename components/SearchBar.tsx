
"use client";

import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative w-full">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        size={19}
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search your foods..."
        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-gray-900 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-500/10 dark:border-white/10 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-green-400 dark:focus:ring-green-900"
      />
    </div>
  );
}
