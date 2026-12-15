
import {
  Package,
  Clock,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import type { Food } from "@/types/food";

type Props = {
  foods: Food[];
};

export default function StatsCards({ foods }: Props) {
  const stats = [
    {
      title: "Total Foods",
      value: foods.length,
      subtitle: "Items stored",
      icon: Package,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
      valueColor: "text-gray-950 dark:text-gray-50",
    },
    {
      title: "Fresh Foods",
      value: foods.filter((food) => food.status === "fresh").length,
      subtitle: "Good to consume",
      icon: CheckCircle,
      color: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
      valueColor: "text-green-700 dark:text-green-400",
    },
    {
      title: "Expiring Soon",
      value: foods.filter((food) => food.status === "expiring").length,
      subtitle: "Use them soon",
      icon: Clock,
      color: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
      valueColor: "text-orange-600 dark:text-orange-400",
    },
    {
      title: "Expired",
      value: foods.filter((food) => food.status === "expired").length,
      subtitle: "Check these items",
      icon: AlertTriangle,
      color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
      valueColor: "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_10px_30px_rgb(15_23_42/0.06)] transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-gray-900/80 dark:shadow-none dark:hover:border-white/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>

                <h2 className={`mt-2 text-3xl font-bold tracking-tight ${stat.valueColor}`}>
                  {stat.value}
                </h2>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {stat.subtitle}
                </p>
              </div>

              <div className={`rounded-2xl p-3.5 ${stat.color}`}>
                <Icon size={24} strokeWidth={2.25} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
