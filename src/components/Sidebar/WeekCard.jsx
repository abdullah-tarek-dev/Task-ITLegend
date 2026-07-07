import React from "react";
import LessonRow from "./LessonRow";

/**
 * A card for one week/module of the curriculum.
 * @param {{ title: string, subtitle: string, lessons: object[] }} props
 */
export default function WeekCard({ title, subtitle, lessons }) {
  return (
    <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-1 mb-1 text-sm text-gray-500">{subtitle}</p>
      <div>
        {lessons.map((lesson) => (
          <LessonRow key={lesson.id} {...lesson} />
        ))}
      </div>
    </div>
  );
}
