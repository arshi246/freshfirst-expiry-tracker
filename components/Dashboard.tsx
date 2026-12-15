
import { Sparkles } from "lucide-react";
import StatsCards from "./StatsCards";
import type { Food } from "@/types/food";

type Props = {
  foods: Food[];
};

export default function Dashboard({ foods }: Props) {
  return (
    <>
      <section className="relative mb-9 overflow-hidden rounded-3xl border border-green-200/80 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-7 shadow-[0_14px_36px_rgb(21_128_61/0.08)] sm:p-9 dark:border-green-900/60 dark:from-green-950/60 dark:via-gray-950 dark:to-emerald-950/40 dark:shadow-none">
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-green-200/40 blur-3xl dark:bg-green-700/10" />

        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-green-700 dark:text-green-400">
            <Sparkles size={16} />
            Your smart food companion
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl dark:text-gray-50">
            Welcome to FreshFirst!
          </h1>

          <p className="mt-3 max-w-xl text-base leading-7 text-gray-600 dark:text-gray-400">
            Keep your food fresh, organized, and reduce food waste.
          </p>
        </div>
      </section>

      <StatsCards foods={foods} />
    </>
  );
}
