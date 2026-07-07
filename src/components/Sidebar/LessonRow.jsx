import React from "react";
import { FileText, Lock } from "lucide-react";

/**
 * One lesson row. Shows quiz badges when questionCount is a number,
 * and a lock icon when the lesson isn't accessible yet.
 * @param {{ title: string, locked?: boolean, questionCount?: number, minutes?: number, onClick?: () => void }} props
 */
export default function LessonRow({
  title,
  locked = true,
  questionCount,
  minutes,
  onClick,
}) {
  const hasQuiz = typeof questionCount === "number";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={locked}
      className="flex w-full items-start justify-between gap-3 border-t border-gray-100 py-3 text-left first:border-t-0 disabled:cursor-default"
    >
      <span className="flex items-start gap-2 text-sm text-gray-700">
        <FileText size={15} className="mt-0.5 flex-shrink-0 text-gray-400" />
        {title}
      </span>

      <span className="flex flex-shrink-0 items-center gap-2">
        {hasQuiz && (
          <>
            <span className="rounded bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
              {questionCount} question
            </span>
            <span className="rounded bg-rose-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-rose-500">
              {minutes} minutes
            </span>
          </>
        )}
        {locked && <Lock size={14} className="text-gray-400" />}
      </span>
    </button>
  );
}
