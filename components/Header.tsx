
import Link from "next/link";
import { Leaf, LayoutDashboard, Package, Plus } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-green-100 p-2 dark:bg-green-900/40">
            <Leaf className="h-6 w-6 text-green-700 dark:text-green-400" />
          </div>

          <span className="text-xl font-bold text-green-900 dark:text-green-300">
            FreshFirst
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-green-800 dark:text-green-300"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            href="#food-list"
            className="flex items-center gap-2 text-sm text-gray-600 transition hover:text-green-700 dark:text-gray-300 dark:hover:text-green-400"
          >
            <Package size={18} />
            My Foods
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="#add-food"
            className="flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <Plus size={18} />
            Add Food
          </a>
        </div>

      </div>
    </header>
  );
}
