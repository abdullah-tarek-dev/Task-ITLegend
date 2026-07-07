import React from "react";

/**
 * One comment: avatar, name, date, and text.
 * @param {{ name: string, date: string, avatar: string, text: string }} props
 */
export default function CommentItem({ name, date, avatar, text }) {
  return (
    <div className="flex gap-4 border-b border-gray-100 py-5 last:border-b-0">
      <img
        src={avatar}
        alt={name}
        className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
      />
      <div>
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <p className="mb-2 text-xs text-gray-400">{date}</p>
        <p className="text-sm leading-relaxed text-gray-600">{text}</p>
      </div>
    </div>
  );
}
