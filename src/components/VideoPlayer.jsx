import React from "react";
import { Play } from "lucide-react";

/**
 * Video thumbnail with a centered play button.
 * Swap the onPlay handler for real playback logic (e.g. opening a video modal).
 * @param {{ thumbnail: string, title: string, onPlay?: () => void }} props
 */
export default function VideoPlayer({ thumbnail, title, onPlay }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-900 shadow-sm">
      <img
        src={thumbnail}
        alt={title}
        className="h-full w-full object-cover opacity-90"
      />
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play ${title}`}
        className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform hover:scale-105"
      >
        <Play size={22} className="ml-1 text-red-500" fill="currentColor" />
      </button>
    </div>
  );
}
