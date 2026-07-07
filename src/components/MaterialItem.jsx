import React from "react";

/**
 * One row inside the Course Materials panel, e.g. "Duration: 3 weeks".
 * @param {{ icon: React.ElementType, label: string, value: string | number }} props
 */
export default function MaterialItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Icon size={16} />
        <span>{label}:</span>
      </div>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}
