
import { ShieldCheck } from "lucide-react";

export default function SafetyNote() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 shadow-sm dark:border-blue-900 dark:bg-blue-950/40 dark:shadow-none">

      {/* Safety Icon */}
      <ShieldCheck
        className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
        size={22}
      />

      {/* Safety Information */}
      <div>
        <h3 className="font-semibold text-blue-900 dark:text-blue-200">
          Food Safety Reminder
        </h3>

        <p className="mt-1 text-sm leading-6 text-blue-800 dark:text-blue-300">
          Always check food appearance, smell, storage conditions and
          package instructions. An expiry date tracker cannot guarantee
          that food is safe to eat.
        </p>
      </div>

    </div>
  );
}
