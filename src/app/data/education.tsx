import { GraduationCap, Cpu, Rocket, Brain, Target, Calendar } from "lucide-react";
import type { TimelineItem } from "./types";

export const EDUCATION_TIMELINE: TimelineItem[] = [
  {
    year: "2024",
    title: "Started B.Tech in Electronics & Communication Engineering",
    org: "ECE Department",
    detail:
      "Enrolled in B.Tech ECE — studying signals, circuits, communication systems, and bridging hardware knowledge with software engineering.",
    color: "#818cf8",
    icon: <GraduationCap size={18} />,
    status: "ongoing",
  },
  {
    year: "2024",
    title: "Joined NextWave CCBP 4.0 Academy",
    org: "NextWave CCBP 4.0",
    detail:
      "Enrolled in an intensive industry-led program covering Python, JavaScript, Flask, SQL, React, and Generative AI with real project-based learning.",
    color: "#06b6d4",
    icon: <Cpu size={18} />,
    status: "ongoing",
  },
  {
    year: "2025",
    title: "Built AI & Full Stack Projects",
    org: "Self-Built Portfolio",
    detail:
      "Shipped 6 real-world projects including an AI Text Summarizer, Generative AI Chatbot (Gemini + LangChain), full-stack Flask applications, and AI platforms deployed to cloud.",
    color: "#22c55e",
    icon: <Rocket size={18} />,
    status: "done",
  },
  {
    year: "2025",
    title: "Learning Generative AI, Python, DSA & Cloud Deployment",
    org: "Self-directed · NextWave · Online",
    detail:
      "Deep-diving into LangChain, Google Gemini API, Hugging Face Spaces, DSA fundamentals, and cloud deployment strategies for production AI apps.",
    color: "#a78bfa",
    icon: <Brain size={18} />,
    status: "ongoing",
  },
  {
    year: "2026+",
    title: "Preparing for Software Engineering & AI Career",
    org: "Goal",
    detail:
      "Targeting top-tier software engineering and AI roles — building strong DSA, system design, and real-world AI application skills to stand out.",
    color: "#f59e0b",
    icon: <Target size={18} />,
    status: "future",
  },
  {
    year: "2028",
    title: "Expected Graduation in B.Tech ECE",
    org: "ECE Department",
    detail:
      "Expected graduation as a B.Tech Electronics & Communication Engineering graduate with strong software and AI specialisation.",
    color: "#ec4899",
    icon: <Calendar size={18} />,
    status: "future",
  },
];
