import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import CourseHeader from "../components/CourseHeader";
import VideoPlayer from "../components/VideoPlayer";
import SocialLinks from "../components/SocialLinks";
import CourseMaterials from "../components/CourseMaterials";
import CommentsSection from "../components/Comments/CommentsSection";
import TopicsSidebar from "../components/Sidebar/TopicsSidebar";

import {
  breadcrumb,
  course,
  materials,
  comments,
  progress,
  weeks,
} from "../data/courseData";

export default function CoursePlayerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <div className="bg-slate-50 px-6 py-8 md:px-10">
        <Breadcrumb items={breadcrumb} />
        <CourseHeader title={course.title} />
      </div>

      {/* Main two-column layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 md:px-10 lg:grid-cols-[1fr_380px]">
        <main className="min-w-0 space-y-10">
          <div>
            <VideoPlayer thumbnail={course.videoThumbnail} title={course.title} />
            <SocialLinks socials={course.socials} />
          </div>

          <CourseMaterials materials={materials} />

          <CommentsSection initialComments={comments} />
        </main>

        <TopicsSidebar progress={progress} weeks={weeks} />
      </div>
    </div>
  );
}
