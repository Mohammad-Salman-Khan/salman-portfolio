import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI Text Summarizer",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1779587588/text-summerizer_grpofw.mp4",
    shortDesc:
      "Built a Text Summarizer Web Application using Python and NLP without external APIs — pure algorithmic intelligence.",
    techStack: ["Python", "Flask", "NLTK", "HTML", "CSS"],
    features: [
      "Summarizes long-form text",
      "NLP-based frequency analysis",
      "No external API dependency",
      "Clean responsive UI",
    ],
    liveUrl: "#",
    githubUrl:
      "https://github.com/Mohammad-Salman-Khan/text-summarizer",
    glowColor: "rgba(6,182,212,0.35)",
    gradientFrom: "#06b6d4",
    gradientTo: "#3b82f6",
  },
  {
    id: 2,
    title: "Guess The Number Game",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1779587141/Screen_Recording_2026-03-03_152001_wvgmft.mp4",
    shortDesc:
      "Interactive JavaScript game focused on frontend logic, DOM manipulation, and dynamic game state handling. Built at NextWave CCBP 4.0.",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Dynamic DOM updates",
      "User input validation",
      "Interactive gameplay loop",
      "Fully responsive UI",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohammad-Salman-Khan",
    glowColor: "rgba(234,179,8,0.35)",
    gradientFrom: "#eab308",
    gradientTo: "#f97316",
  },
  {
    id: 3,
    title: "Generative AI Chatbot",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1779587729/Screen_Recording_2026-03-01_151321_pizmem.mp4",
    shortDesc:
      "Fully interactive conversational AI chatbot deployed to cloud using Google Gemini 2.5 Flash, LangChain, and Hugging Face Spaces.",
    techStack: [
      "Gemini 2.5 Flash",
      "LangChain",
      "Gradio",
      "Hugging Face",
      "Python",
    ],
    features: [
      "Conversational AI with memory",
      "Prompt chaining via LangChain",
      "Live cloud deployment",
      "Interactive Gradio UI",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohammad-Salman-Khan",
    glowColor: "rgba(139,92,246,0.45)",
    gradientFrom: "#8b5cf6",
    gradientTo: "#ec4899",
  },
  {
    id: 4,
    title: "Student Name Changer",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1779587980/Screen_Recording_2026-02-18_163510_pg1uws.mp4",
    shortDesc:
      "Mini full-stack web app integrating frontend, backend, SQLite database, and dynamic JavaScript for real-time data updates.",
    techStack: [
      "Python",
      "Flask",
      "SQLite",
      "Bootstrap",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    features: [
      "Database CRUD operations",
      "REST API with Flask",
      "Dynamic UI updates",
      "Next / Previous navigation",
    ],
    liveUrl: "#",
    githubUrl:
      "https://github.com/Mohammad-Salman-Khan/student-names-fullstack-app",
    glowColor: "rgba(34,197,94,0.35)",
    gradientFrom: "#22c55e",
    gradientTo: "#06b6d4",
  },
  {
    id: 5,
    title: "AI Podcast Generator",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1786044095/AI_Podcast_Recorded_Vedio._xinrun.mp4",
    shortDesc:
      "An AI-powered podcast generation platform that converts ideas into complete podcast scripts and audio through an intelligent automation workflow. Built with modern AI tools and a clean, responsive interface.",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lovable",
      "n8n",
      "AI APIs",
    ],
    features: [
      "Idea-to-podcast automation workflow",
      "AI-generated podcast scripts and audio",
      "n8n-powered intelligent automation",
      "Clean, responsive interface",
    ],
    liveUrl: "https://airy-podcast-creator.lovable.app/",
    githubUrl: "#",
    githubDisabled: true,
    glowColor: "rgba(99,102,241,0.35)",
    gradientFrom: "#6366f1",
    gradientTo: "#8b5cf6",
  },
  {
    id: 6,
    title: "SkillBridge AI",
    video:
      "https://res.cloudinary.com/dziz5xqz2/video/upload/v1784456318/Screen_Recording_2026-07-19_150550_rf3ref.mp4",
    shortDesc:
      "An AI-powered career guidance platform that analyzes students' skills, identifies learning gaps, and generates personalized learning roadmaps and project recommendations.",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Gemini AI",
    ],
    features: [
      "AI-powered skill analysis",
      "Learning gap detection",
      "Personalized learning roadmaps",
      "Smart project recommendations",
    ],
    liveUrl: "https://skillbridge-ai-platform.vercel.app/",
    githubUrl: "https://github.com/Mohammad-Salman-Khan/skillbridge-ai-platform",
    glowColor: "rgba(6,182,212,0.35)",
    gradientFrom: "#06b6d4",
    gradientTo: "#6366f1",
  },
];

export const TYPING_TEXTS = [
  "Python Developer",
  "AI Enthusiast",
  "Web Developer",
  "DSA Learner",
  "Future Engineer",
];
