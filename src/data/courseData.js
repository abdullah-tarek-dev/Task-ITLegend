import { Clock, BookOpen, Users, Globe } from "lucide-react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export const breadcrumb = ["Home", "Courses", "Course Details"];

export const course = {
  title: "Starting SEO as your Home",
  videoThumbnail: "https://picsum.photos/seed/seo-course/1200/675",
  socials: [
    { name: "Facebook", icon: FaFacebook, href: "#" },
    { name: "Twitter", icon: FaTwitter, href: "#" },
    { name: "LinkedIn", icon: FaLinkedin, href: "#" },
    { name: "YouTube", icon: FaYoutube, href: "#" },
  ],
};

export const materials = [
  { icon: Clock, label: "Duration", value: "3 weeks" },
  { icon: BookOpen, label: "Lessons", value: "8" },
  { icon: Users, label: "Enrolled", value: "65 students" },
  { icon: Globe, label: "Language", value: "English" },
];

export const comments = [
  {
    id: "c1",
    name: "Student Name Goes Here",
    date: "Oct 10, 2021",
    avatar: "https://i.pravatar.cc/100?img=12",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "c2",
    name: "Student Name Goes Here",
    date: "Oct 15, 2021",
    avatar: "https://i.pravatar.cc/100?img=32",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "c3",
    name: "Student Name Goes Here",
    date: "Oct 19, 2021",
    avatar: "https://i.pravatar.cc/100?img=51",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

// Overall progress shown on the sidebar tracker (0-100)
export const progress = 63;

export const weeks = [
  {
    id: "w1",
    title: "Week 1-4",
    subtitle:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      { id: "l1", title: "Introduction", locked: true },
      { id: "l2", title: "Course Overview", locked: true },
      {
        id: "l3",
        title: "Course Overview",
        locked: false,
        questionCount: 0,
        minutes: 10,
      },
      { id: "l4", title: "Course Exercise / Reference Files", locked: true },
      {
        id: "l5",
        title: "Code Editor Installation (Optional if you have one)",
        locked: true,
      },
      { id: "l6", title: "Embedding PHP in HTML", locked: true },
    ],
  },
  {
    id: "w2",
    title: "Week 5-8",
    subtitle:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      { id: "l7", title: "Defining Functions", locked: true },
      { id: "l8", title: "Function Parameters", locked: true },
      {
        id: "l9",
        title: "Return Values From Functions",
        locked: false,
        questionCount: 2,
        minutes: 15,
      },
      { id: "l10", title: "Global Variable and Scope", locked: true },
      { id: "l11", title: "Newer Way of creating a Constant", locked: true },
      { id: "l12", title: "Constants", locked: true },
    ],
  },
];