import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * Textarea + submit button for posting a new comment.
 * @param {{ onSubmit: (text: string) => void }} props
 */
export default function CommentForm({ onSubmit }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    onSubmit(text);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Write a comment"
        rows={4}
        className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
      />
      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-600"
      >
        Submit Review
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
