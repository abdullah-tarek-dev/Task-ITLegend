import React from "react";

/**
 * Row of circular social icon links.
 * @param {{ socials: { name: string, icon: React.ElementType, href: string }[] }} props
 */
export default function SocialLinks({ socials }) {
  return (
    <div className="mt-4 flex items-center gap-3">
      {socials.map(({ name, icon: Icon, href }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-teal-300 hover:text-teal-600"
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
}
