"use client";

import { useEffect } from "react";
import { RotateCcw, X } from "lucide-react";

type Props = {
  message: string;
  onUndo: () => void;
  onDismiss: () => void;
  duration?: number;
};

export default function UndoBar({
  message,
  onUndo,
  onDismiss,
  duration = 5000,
}: Props) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [onDismiss, duration]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md overflow-hidden rounded-xl bg-gray-900 text-white shadow-lg motion-safe:animate-[undo-bar-in_0.2s_ease-out] dark:bg-gray-100 dark:text-gray-900"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <span className="truncate text-sm">{message}</span>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onUndo}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-green-300 transition hover:bg-white/10 dark:text-green-700 dark:hover:bg-black/5"
          >
            <RotateCcw size={15} />
            Undo
          </button>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss undo"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white dark:hover:bg-black/5 dark:hover:text-gray-900"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Countdown line: shrinks until the undo window closes */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-white/10 dark:bg-black/10"
      >
        <div
          className="h-full w-full origin-left bg-green-400 dark:bg-green-600"
          style={{ animation: `undo-countdown ${duration}ms linear forwards` }}
        />
      </div>
    </div>
  );
}
