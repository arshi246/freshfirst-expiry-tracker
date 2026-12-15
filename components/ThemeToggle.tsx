"use client";

import { Moon, Sun } from "lucide-react";

const THEME_KEY = "freshfirst-theme";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");

    root.classList.toggle("dark", nextIsDark);

    try {
      localStorage.setItem(THEME_KEY, nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage failures (e.g. private mode)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="rounded-xl border border-gray-200 bg-white p-2.5 text-green-800 shadow-sm transition hover:border-green-300 hover:bg-green-50 dark:border-white/10 dark:bg-gray-900 dark:text-green-300 dark:hover:border-green-700 dark:hover:bg-gray-800"
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
}
