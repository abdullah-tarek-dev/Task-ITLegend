import React from "react";
import { ChevronRight } from "lucide-react";

/**
 * Simple breadcrumb trail. The last item is treated as the current page.
 * @param {{ items: string[] }} props
 */
export default function Breadcrumb({ items }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item} className="flex items-center gap-2">
            <span className={isLast ? "font-semibold text-gray-800" : ""}>
              {item}
            </span>
            {!isLast && <ChevronRight size={14} className="text-gray-400" />}
          </span>
        );
      })}
    </nav>
  );
}
