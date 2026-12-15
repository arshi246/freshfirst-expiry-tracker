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
  onLoadExample: (foods: Food[]) => number;
};

const buttonStyles =
  "flex items-center gap-2 rounded-xl border border-gray-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition hover:-translate-y-0.5 hover:border-green-500 hover:bg-green-50 hover:text-green-700 active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-gray-900/70 dark:text-gray-300 dark:hover:border-green-500 dark:hover:bg-green-950/40 dark:hover:text-green-400";

export default function DataActions({ foods, onImport, onLoadExample }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function showMessage(nextMessage: string) {
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);

    setMessage(nextMessage);
    messageTimerRef.current = setTimeout(() => {
      setMessage("");
      messageTimerRef.current = null;
    }, 4000);
  }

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
    const addedCount = onLoadExample(foodItemsToFoods(getExampleData()));
    setError("");
    showMessage(
      addedCount > 0
        ? `${addedCount} example items added`
        : "Example data is already in your list"
    );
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

      {message && (
        <p role="status" aria-live="polite" className="mt-2 text-sm text-green-700 dark:text-green-400">
          {message}
        </p>
      )}
    </section>
  );
}
