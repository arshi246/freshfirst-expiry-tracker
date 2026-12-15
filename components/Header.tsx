
import Link from "next/link";
import { Leaf, LayoutDashboard, Package, Plus } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-white/90 shadow-[0_8px_24px_rgb(15_23_42/0.06)] backdrop-blur dark:border-white/10 dark:bg-gray-950/90 dark:shadow-[0_8px_24px_rgb(0_0_0/0.2)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-green-600 to-green-800 p-2.5 text-white shadow-[0_6px_14px_rgb(21_128_61/0.25)] dark:from-green-500 dark:to-green-700">
            <Leaf className="h-6 w-6" />
          </div>

          <div className="min-w-0">
            <span className="block text-xl font-bold leading-tight tracking-tight text-green-950 dark:text-green-200">
              FreshFirst
            </span>
            <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gray-500 sm:block dark:text-gray-400">
              Food expiry tracker
            </span>
          </div>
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
            className="flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 active:scale-[0.98] dark:bg-green-600 dark:hover:bg-green-500"
          >
            <Plus size={18} />
            Add Food
          </a>
        </div>

      </div>
    </header>
  );
}
