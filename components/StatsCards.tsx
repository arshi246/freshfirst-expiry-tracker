import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { Food } from "@/types/food";

type Props = {
  foods: Food[];
};

type StatCard =
  | {
      title: string;
      value: number;
      subtitle: string;
      icon: LucideIcon;
      iconChip: string;
      number: string;
      total: true;
    }
  | {
      title: string;
      value: number;
      subtitle: string;
      percentage: number;
      icon: LucideIcon;
      iconChip: string;
      number: string;
      fill: string;
      total: false;
    };

const statusStyles = {
  fresh: {
    icon: CheckCircle2,
    iconChip: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    number: "text-green-700 dark:text-green-400",
    fill: "bg-green-600 dark:bg-green-500",
    dot: "bg-green-600 dark:bg-green-500",
  },
  expiring: {
    icon: Clock,
    iconChip: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    number: "text-amber-600 dark:text-amber-400",
    fill: "bg-amber-500 dark:bg-amber-400",
    dot: "bg-amber-500 dark:bg-amber-400",
  },
  expired: {
    icon: AlertTriangle,
    iconChip: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    number: "text-red-600 dark:text-red-400",
    fill: "bg-red-500 dark:bg-red-400",
    dot: "bg-red-500 dark:bg-red-400",
  },
} as const;

export default function StatsCards({ foods }: Props) {
  const total = foods.length;
  const counts = {
    fresh: foods.filter((food) => food.status === "fresh").length,
    expiring: foods.filter((food) => food.status === "expiring").length,
    expired: foods.filter((food) => food.status === "expired").length,
  };
  const statuses = ["fresh", "expiring", "expired"] as const;
  const roundedPercentages = statuses.map((status) =>
    total === 0 ? 0 : Math.round((counts[status] / total) * 100)
  );

  if (total > 0) {
    const remainder = 100 - roundedPercentages.reduce((sum, value) => sum + value, 0);
    const largestStatusIndex = statuses.reduce(
      (largestIndex, status, index) =>
        counts[status] > counts[statuses[largestIndex]] ? index : largestIndex,
      0
    );
    roundedPercentages[largestStatusIndex] += remainder;
  }

  const stats: StatCard[] = [
    {
      title: "Total Foods",
      value: total,
      subtitle: "Items stored",
      icon: Package,
      iconChip: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
      number: "text-green-700 dark:text-green-400",
      total: true,
    },
    ...statuses.map((status, index) => ({
      title:
        status === "fresh"
          ? "Fresh Foods"
          : status === "expiring"
            ? "Expiring Soon"
            : "Expired",
      subtitle:
        status === "fresh"
          ? "Good to consume"
          : status === "expiring"
            ? "Use them soon"
            : "Check these items",
      value: counts[status],
      percentage: roundedPercentages[index],
      ...statusStyles[status],
      total: false as const,
    })),
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className={`rounded-2xl border p-5 shadow-[0_10px_30px_rgb(15_23_42/0.06)] transition duration-150 hover:-translate-y-1 hover:shadow-xl dark:shadow-none dark:hover:border-white/20 ${
                stat.total
                  ? "border-green-200/80 bg-gradient-to-br from-green-50 to-white dark:border-green-900/70 dark:from-green-950/30 dark:to-gray-900"
                  : "border-gray-200/80 bg-white dark:border-white/10 dark:bg-gray-900/80"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>

                <div className={`rounded-lg p-2.5 ${stat.iconChip}`}>
                  <Icon size={20} strokeWidth={2.25} />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <h2 className={`text-4xl font-extrabold tabular-nums tracking-tight ${stat.number}`}>
                  {stat.value}
                </h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  items
                </span>
              </div>

              {stat.total ? (
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  {stat.subtitle}
                </p>
              ) : (
                <>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {stat.subtitle}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {stat.percentage}% of items
                    </p>
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full ${stat.fill}`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <section className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_10px_30px_rgb(15_23_42/0.06)] dark:border-white/10 dark:bg-gray-900/80 dark:shadow-none">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          <BarChart3 size={16} />
          Freshness distribution
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
          {total > 0 && (
            <div className="flex h-full w-full">
              {statuses.map((status, index) => (
                <div
                  key={status}
                  className={`h-full ${statusStyles[status].fill} border-r border-white/70 last:border-r-0 dark:border-white/20`}
                  style={{ width: `${roundedPercentages[index]}%` }}
                />
              ))}
            </div>
          )}
        </div>

        {total > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
            {statuses.map((status, index) => (
              <div key={status} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <span className={`h-2.5 w-2.5 rounded-full ${statusStyles[status].dot}`} />
                <span className="capitalize">{status === "expiring" ? "Expiring Soon" : status}</span>
                <span className="text-gray-400 dark:text-gray-500">—</span>
                <span className="tabular-nums">
                  {counts[status]} ({roundedPercentages[index]}%)
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">No items yet</p>
        )}
      </section>
    </div>
  );
}
