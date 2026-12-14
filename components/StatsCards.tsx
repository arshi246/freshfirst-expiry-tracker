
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
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Fresh Foods",
      value: foods.filter((food) => food.status === "fresh").length,
      subtitle: "Good to consume",
      icon: CheckCircle,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Expiring Soon",
      value: foods.filter((food) => food.status === "expiring").length,
      subtitle: "Use them soon",
      icon: Clock,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Expired",
      value: foods.filter((food) => food.status === "expired").length,
      subtitle: "Check these items",
      icon: AlertTriangle,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {stat.subtitle}
                </p>
              </div>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={23} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
