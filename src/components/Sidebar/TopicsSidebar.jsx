import React from "react";
import ProgressTracker from "./ProgressTracker";
import WeekCard from "./WeekCard";

/**
 * "Topics for This Course" sidebar: progress tracker + curriculum week cards.
 * @param {{ progress: number, weeks: object[] }} props
 */
export default function TopicsSidebar({ progress, weeks }) {
  return (
    <aside>
      <h2 className="text-xl font-bold text-gray-900">
        Topics for This Course
      </h2>
      <ProgressTracker percent={progress} />
      {weeks.map((week) => (
        <WeekCard key={week.id} {...week} />
      ))}
    </aside>
  );
}
