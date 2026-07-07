import React from "react";
import MaterialItem from "./MaterialItem";

/**
 * "Course Materials" card: a light panel listing key facts about the course.
 * @param {{ materials: { icon: React.ElementType, label: string, value: string | number }[] }} props
 */
export default function CourseMaterials({ materials }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900">Course Materials</h2>
      <div className="mt-4 grid grid-cols-1 gap-x-12 divide-y divide-gray-100 rounded-2xl bg-gray-50 px-6 sm:grid-cols-2 sm:divide-y-0">
        {materials.map((item) => (
          <MaterialItem key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
