"use client";

import { useRef, useState } from "react";
import { Download, FlaskConical, Upload } from "lucide-react";
import type { Food } from "@/types/food";
import { downloadJSON, importFromFile } from "@/lib/exportImport";
import { foodItemsToFoods, foodsToFoodItems } from "@/lib/adapter";
import { getExampleData } from "@/lib/exampleData";

type Props = {
  foods: Food[];
  onImport: (foods: Food[]) => void;
  onLoadExample: (foods: Food[]) => void;
};

const buttonStyles =
  "flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-green-500 hover:text-green-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-green-500 dark:hover:text-green-400";

export default function DataActions({ foods, onImport, onLoadExample }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function handleExport() {
    downloadJSON(foodsToFoodItems(foods));
    setError("");
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    try {
      const items = await importFromFile(file);
      onImport(foodItemsToFoods(items));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Import failed.");
    }
  }

  function handleLoadExample() {
    onLoadExample(foodItemsToFoods(getExampleData()));
    setError("");
  }

  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={handleExport} className={buttonStyles}>
          <Download size={16} />
          Export JSON
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={buttonStyles}
        >
          <Upload size={16} />
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Import food items from a JSON file"
        />

        <button
          type="button"
          onClick={handleLoadExample}
          className={buttonStyles}
        >
          <FlaskConical size={16} />
          Load Example Data
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </section>
  );
}
