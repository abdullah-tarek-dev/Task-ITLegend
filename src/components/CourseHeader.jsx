import React from "react";

/**
 * Course title heading.
 * @param {{ title: string }} props
 */
export default function CourseHeader({ title }) {
  return (
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
      {title}
    </h1>
  );
}
