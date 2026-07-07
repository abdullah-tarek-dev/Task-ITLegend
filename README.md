# Course Player

A React + Tailwind implementation of the Course Player page, split into small,
reusable components instead of one big file.

## Structure

```
src/
├── CoursePlayerPage.jsx        # top-level page, composes everything
├── data/
│   └── courseData.js           # all content lives here (swap for an API call later)
└── components/
    ├── Breadcrumb.jsx
    ├── CourseHeader.jsx
    ├── VideoPlayer.jsx
    ├── SocialLinks.jsx
    ├── MaterialItem.jsx
    ├── CourseMaterials.jsx
    ├── Comments/
    │   ├── CommentItem.jsx
    │   ├── CommentForm.jsx
    │   └── CommentsSection.jsx   # owns comment state, renders items + form
    └── Sidebar/
        ├── ProgressTracker.jsx
        ├── LessonRow.jsx
        ├── WeekCard.jsx
        └── TopicsSidebar.jsx
```

Every component takes plain props, so each one is reusable on its own
(e.g. `<WeekCard />` works anywhere you have a `{ title, subtitle, lessons }`
object, not just on this page).

## Install

This assumes an existing Vite/CRA/Next project with Tailwind already
configured.

```bash
npm install lucide-react
```

Copy the `src` folder's contents into your project, then render:

```jsx
import CoursePlayerPage from "./CoursePlayerPage";

export default function App() {
  return <CoursePlayerPage />;
}
```

## Notes on the source design

- The screenshot shows "Course Materials" and the last "Week 5-8" block
  repeated twice — that reads like a duplicate placeholder in the mock
  rather than an intentional design. This implementation keeps one clean
  set of materials (laid out in the same two-column grid) and two distinct
  weeks; add more entries to `weeks` in `courseData.js` any time.
- Avatars/thumbnail use placeholder image services (`pravatar.cc`,
  `picsum.photos`) — swap `course.videoThumbnail` and each comment's
  `avatar` for real assets.
- The lock icon, quiz badges ("N QUESTION" / "N MINUTES"), and progress
  tracker are all data-driven from `courseData.js`, so wiring in real
  progress/lesson-completion logic just means updating that data (or
  fetching it) rather than touching the components.
