
import { Sparkles } from "lucide-react";
import StatsCards from "./StatsCards";
import type { Food } from "@/types/food";

type Props = {
  foods: Food[];
};

export default function Dashboard({ foods }: Props) {
  return (
    <>
      <section className="mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-400">
          <Sparkles size={16} />
          Your smart food companion
        </div>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
          Welcome to FreshFirst!
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Keep your food fresh, organized, and reduce food waste.
        </p>
      </section>

      <StatsCards foods={foods} />
    </>
  );
}
