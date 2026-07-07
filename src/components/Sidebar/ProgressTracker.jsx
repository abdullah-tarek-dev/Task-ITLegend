import React from "react";

/**
 * Horizontal progress line with a floating "You" marker at the current percent.
 * @param {{ percent: number, label?: string }} props
 */
export default function ProgressTracker({ percent, label = "You" }) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="mt-6 mb-8">
      <div className="relative h-1.5 rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-green-500"
          style={{ width: `${clamped}%` }}
        />
        <div
          className="absolute -top-[22px] -translate-x-1/2"
          style={{ left: `${clamped}%` }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-green-500 bg-white text-[11px] font-semibold text-gray-700 shadow-sm">
            {label}
          </span>
        </div>
      </div>
      <p className="mt-2 text-right text-xs text-gray-400">{clamped}%</p>
    </div>
  );
}
