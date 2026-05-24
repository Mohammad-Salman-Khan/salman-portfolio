import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  X,
  Menu,
  ChevronDown,
  ChevronRight,
  Download,
  MessageCircle,
  Award,
  Code2,
  Brain,
  Layers,
  Zap,
  Play,
  GraduationCap,
  Cpu,
  Rocket,
  Target,
  Calendar,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  techStack: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  video: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
}

interface Certificate {
  id: number;
  title: string;
  org: string;
  skills: string[];
  description: string;
  color: string;
  image: string;
}

interface Skill {
  name: string;
  level: number;
  category: string;
  color: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const TYPING_TEXTS = [
  "Python Developer",
  "AI Enthusiast",
  "Web Developer",
  "DSA Learner",
  "Future Engineer",
];

const NAV_LINKS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Certificates",
  "Education",
  "Contact",
];

const SKILLS: Skill[] = [
  {
    name: "HTML",
    level: 92,
    category: "Frontend",
    color: "#f97316",
  },
  {
    name: "CSS",
    level: 88,
    category: "Frontend",
    color: "#3b82f6",
  },
  {
    name: "JavaScript",
    level: 80,
    category: "Frontend",
    color: "#eab308",
  },
  {
    name: "Python",
    level: 85,
    category: "Backend",
    color: "#22c55e",
  },
  {
    name: "SQL",
    level: 75,
    category: "Database",
    color: "#8b5cf6",
  },
  {
    name: "Flask",
    level: 72,
    category: "Backend",
    color: "#06b6d4",
  },
  {
    name: "NLTK",
    level: 68,
    category: "AI / ML",
    color: "#ec4899",
  },
  {
    name: "DSA",
    level: 40,
    category: "Learning",
    color: "#f59e0b",
  },
];

const PROJECTS: Project[] = [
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
];

const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "Programming Foundations with Python",
    org: "NextWave CCBP 4.0",
    skills: ["Python", "Programming Basics"],
    description: "Learned Python programming foundations.",
    color: "#eab308",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919482/3cab2dc6-8435-4560-99f6-6d3acd3cf64d_cj6ndj.png",
  },
  {
    id: 2,
    title: "Build Your Own Static Website",
    org: "NextWave CCBP 4.0",
    skills: ["HTML", "CSS", "Bootstrap"],
    description:
      "Created static websites using HTML, CSS, and Bootstrap.",
    color: "#f97316",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1779596495/static_snkyl8.jpg",
  },
  {
    id: 3,
    title: "Build Your Own Responsive Website",
    org: "NextWave CCBP 4.0",
    skills: ["Bootstrap", "Flexbox", "Responsive Design"],
    description:
      "Built responsive websites using Bootstrap and Flexbox.",
    color: "#3b82f6",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1779596602/responsiv_fphars.jpg",
  },
  {
    id: 4,
    title: "Introduction to Databases",
    org: "NextWave CCBP 4.0",
    skills: ["SQL", "Databases", "Queries"],
    description:
      "Learned database fundamentals and SQL basics.",
    color: "#06b6d4",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919594/f2e7979f-e2e8-4054-a349-0f50fded584d_xhkuvg.png",
  },
  {
    id: 5,
    title: "AI for Students: Generative AI Model",
    org: "NxtWave",
    skills: ["Generative AI", "AI Models"],
    description:
      "Workshop on building your own Generative AI model.",
    color: "#a855f7",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919533/8efeb49b-19e3-499d-8391-fc945ca7bd68_rboyqj.png",
  },
  {
    id: 6,
    title: "AI Workflows & Automation",
    org: "NxtWave Academy",
    skills: ["Automation", "Make.com", "AI Workflows"],
    description:
      "Workshop on AI workflows and automation using Make.com.",
    color: "#6366f1",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919550/424c216f-bcf5-4076-bd7a-6878eaae0515_xp4wm5.png",
  },
  {
    id: 7,
    title: "AI & Robotic Process Automation",
    org: "NxtWave",
    skills: ["Automation Anywhere", "RPA", "AI"],
    description:
      "Workshop on AI and Robotic Process Automation using Automation Anywhere.",
    color: "#f59e0b",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1775496982/wp_b4t6dc.jpg",
  },
  {
    id: 8,
    title: "Agentathon 2025",
    org: "GDG Hyderabad",
    skills: ["AI", "Hackathon", "Agentic AI"],
    description:
      "Participated in Agentathon 2025, a world-record AI hackathon.",
    color: "#14b8a6",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919566/11406db1-ffcf-47b5-9eb0-cd7002565a46_fyc8xe.png",
  },
  {
    id: 9,
    title: "UI/UX Mega Workshop",
    org: "NextWave",
    skills: ["UI Design", "UX", "Figma"],
    description:
      "Participated in UI/UX Mega Workshop conducted by Aman Maheshwari.",
    color: "#8b5cf6",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919607/ce5f6b49-dc90-480f-b7ea-a852a1d3a585_zokf0b.png",
  },
  {
    id: 10,
    title: "Google Tech Podcast Participation",
    org: "NextWave",
    skills: ["Product Thinking", "Real-world Skills"],
    description:
      "Participated in Google tech podcast session by Mrinal Ahlawat.",
    color: "#ec4899",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919580/bd133394-2e95-47b8-b547-ad3d280f54b0_i0i1e7.png",
  },
  {
    id: 11,
    title: "XPM 4.0 Fundamentals",
    org: "NextWave CCBP 4.0",
    skills: ["Personal Identity", "Integrity", "Goal Setting"],
    description:
      "Completed XPM 4.0 Fundamentals for achieving an exponential performance mindset.",
    color: "#22c55e",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1779551190/Screenshot_2026-05-23_201703_bmyzrc.png",
  },
  {
    id: 12,
    title: "Exponential Performance Mindset",
    org: "NextWave CCBP 4.0",
    skills: ["Mindset", "Growth", "Productivity"],
    description:
      "Focused on productivity, priorities, and personal growth.",
    color: "#10b981",
    image:
      "https://res.cloudinary.com/dziz5xqz2/image/upload/v1778919381/2dea9274-7a48-4855-85f8-0a9f8b9cd4d7_jklkwd.png",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.06 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function useTypingEffect(
  texts: string[],
  speed = 90,
  pause = 2200,
) {
  const [display, setDisplay] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (charIdx < current.length) {
        timer = setTimeout(
          () => setCharIdx((c) => c + 1),
          speed,
        );
      } else {
        timer = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (charIdx > 0) {
        timer = setTimeout(
          () => setCharIdx((c) => c - 1),
          speed / 2,
        );
      } else {
        setDeleting(false);
        setTextIdx((t) => (t + 1) % texts.length);
      }
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx, texts, speed, pause]);

  return display;
}

// ─── Particle Background ─────────────────────────────────────────────────────

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "#818cf8",
      "#06b6d4",
      "#a78bfa",
      "#38bdf8",
      "#e879f9",
    ];
    const particles = Array.from({ length: 75 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.55 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "#818cf8";
            ctx.globalAlpha = (1 - dist / 130) * 0.12;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

// ─── Mouse Glow ──────────────────────────────────────────────────────────────

function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
    };
    window.addEventListener("mousemove", handleMove);
    return () =>
      window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed z-0 w-[500px] h-[500px] rounded-full pointer-events-none"
      style={{
        background:
          "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
        willChange: "transform",
        transition:
          "transform 0.6s cubic-bezier(0.23,1,0.32,1)",
      }}
    />
  );
}

// ─── TiltCard ────────────────────────────────────────────────────────────────

function TiltCard({
  children,
  className,
  glowColor = "rgba(99,102,241,0.3)",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.02)`;
      card.style.boxShadow = `0 20px 50px ${glowColor}, 0 0 25px ${glowColor}`;
    },
    [glowColor],
  );

  const onLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    card.style.boxShadow = "";
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{
        transition:
          "transform 0.15s ease, box-shadow 0.3s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Section Heading ─────────────────────────────────────────────────────────

function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  sub?: string;
}) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 mb-4">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-indigo-500" />
        <p className="text-indigo-400 font-orbitron text-[10px] tracking-[0.3em] uppercase font-bold">
          {eyebrow}
        </p>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-indigo-500" />
      </div>
      <h2 className="font-orbitron text-4xl lg:text-5xl font-bold text-white">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          {accent}
        </span>
      </h2>
      {sub && (
        <p className="text-slate-500 mt-4 text-sm max-w-lg mx-auto leading-relaxed">
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map((l) =>
        document.getElementById(l.toLowerCase()),
      ).filter(Boolean);
      let current = "Home";
      for (const s of sections) {
        if (s && s.getBoundingClientRect().top <= 120) {
          current =
            s.id.charAt(0).toUpperCase() + s.id.slice(1);
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-50 h-[2px] transition-all duration-75"
        style={{
          width: `${scrollProgress}%`,
          background:
            "linear-gradient(90deg, #06b6d4, #6366f1, #a855f7)",
          boxShadow: "0 0 10px rgba(99,102,241,0.6)",
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#030712]/88 backdrop-blur-2xl border-b border-indigo-500/12 py-3 shadow-[0_2px_30px_rgba(0,0,0,0.5)]"
            : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="group flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all duration-300">
              <span className="font-orbitron text-white text-xs font-black">
                SK
              </span>
            </div>
            <span className="font-orbitron text-sm font-bold text-white hidden sm:block">
              Salman Khan
            </span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg relative group ${
                    active === link
                      ? "text-cyan-400 bg-cyan-400/8"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link}
                  {active === link && (
                    <span className="absolute -bottom-px left-3 right-3 h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400 to-cyan-400/0" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#030712]/95 backdrop-blur-2xl border-t border-slate-800 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium mb-1 last:mb-0 transition-all duration-200 ${
                  active === link
                    ? "text-cyan-400 bg-cyan-400/8 border border-cyan-400/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const typingText = useTypingEffect(TYPING_TEXTS);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Ambient blobs */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-indigo-700/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-700/6 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="space-y-7 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/8 text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Open to opportunities
          </div>

          <div>
            <p className="text-slate-500 text-sm font-mono mb-3 tracking-widest">
              // Hello, World!
            </p>
            <h1 className="font-orbitron font-black leading-none tracking-tight">
              <span className="text-white text-6xl lg:text-7xl xl:text-[88px] block">
                Salman
              </span>
              <span
                className="text-6xl lg:text-7xl xl:text-[88px] block mt-1"
                style={{
                  background:
                    "linear-gradient(135deg, #06b6d4 0%, #818cf8 50%, #a855f7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Khan
              </span>
            </h1>
          </div>

          <div className="text-slate-400 text-sm space-y-1 font-mono">
            <p className="flex items-center gap-2">
              <span className="text-indigo-500">▸</span>
              ECE B.Tech Student (2024–2028) &bull; NextWave
              CCBP 4.0
            </p>
            <p className="flex items-center gap-2">
              <span className="text-cyan-500">▸</span>
              Python &amp; AI Learner &bull; Future Software
              Engineer
            </p>
          </div>

          {/* Typing animation */}
          <div className="flex items-center gap-3 py-3 px-4 rounded-xl bg-slate-900/60 border border-slate-800 w-fit">
            <span className="text-slate-500 text-sm font-mono">
              const role =
            </span>
            <span
              className="text-cyan-400 font-orbitron text-sm font-bold border-r-2 border-cyan-400 pr-1 min-w-44 inline-block"
              style={{
                animation: "blink-caret 1s step-end infinite",
              }}
            >
              &quot;{typingText}&quot;
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative px-6 py-3.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 overflow-hidden transition-all duration-300 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, #06b6d4, #6366f1)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #0891b2, #4f46e5)",
                  boxShadow:
                    "inset 0 0 30px rgba(255,255,255,0.1)",
                }}
              />
              <MessageCircle
                size={15}
                className="relative z-10"
              />
              <span className="relative z-10">Contact Me</span>
            </button>

            <a
              href="https://drive.google.com/uc?export=download&id=1sHFM98EAMdP0pGhl79HVBGmDSO2v7buj"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl border border-indigo-500/40 text-indigo-300 font-semibold text-sm hover:bg-indigo-500/10 hover:border-indigo-400/70 hover:text-white hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Download size={15} /> Download CV
            </a>
          </div>

          {/* Social links */}
          <div className="flex gap-2.5 pt-1">
            {[
              {
                icon: <Github size={17} />,
                href: "https://github.com/Mohammad-Salman-Khan",
                label: "GitHub",
                color: "#818cf8",
              },
              {
                icon: <Linkedin size={17} />,
                href: "https://linkedin.com/in/salman-khan-b53076329",
                label: "LinkedIn",
                color: "#0ea5e9",
              },
              {
                icon: <Mail size={17} />,
                href: "mailto:mdsalmankhan13042006@gmail.com",
                label: "Email",
                color: "#06b6d4",
              },
              {
                icon: <Phone size={17} />,
                href: "tel:9392390290",
                label: "Phone",
                color: "#22c55e",
              },
            ].map(({ icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center text-slate-500 transition-all duration-300 hover:scale-110"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    color;
                  (
                    e.currentTarget as HTMLElement
                  ).style.borderColor = color + "55";
                  (
                    e.currentTarget as HTMLElement
                  ).style.backgroundColor = color + "12";
                  (
                    e.currentTarget as HTMLElement
                  ).style.boxShadow = `0 0 15px ${color}33`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "";
                  (
                    e.currentTarget as HTMLElement
                  ).style.borderColor = "";
                  (
                    e.currentTarget as HTMLElement
                  ).style.backgroundColor = "";
                  (
                    e.currentTarget as HTMLElement
                  ).style.boxShadow = "";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right — avatar */}
        <div className="flex justify-center items-center order-1 lg:order-2">
          <div className="relative">
            {/* Outermost pulse ring */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: "-48px",
                border: "1px solid rgba(99,102,241,0.12)",
                animation: "ring-pulse 3s ease-in-out infinite",
              }}
            />
            {/* Rotating dashed ring */}
            <div
              className="absolute rounded-full border-2 border-dashed border-indigo-500/25 animate-spin pointer-events-none"
              style={{
                inset: "-22px",
                animationDuration: "22s",
              }}
            />
            {/* Counter-rotating ring */}
            <div
              className="absolute rounded-full border border-cyan-500/20 animate-spin pointer-events-none"
              style={{
                inset: "-38px",
                animationDuration: "14s",
                animationDirection: "reverse",
              }}
            />
            {/* Glow bloom */}
            <div
              className="absolute inset-0 rounded-full blur-2xl scale-125 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(6,182,212,0.1) 50%, transparent 70%)",
              }}
            />

            {/* Avatar circle */}
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-[3px] border-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.3),0_0_100px_rgba(99,102,241,0.1)]">
              <img
                src="https://res.cloudinary.com/dziz5xqz2/image/upload/v1779545930/Gemini_Generated_Image_u7dkw4u7dkw4u7dk_bmmpwb.png"
                alt="Salman Khan"
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle inner overlay */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 60%, rgba(3,7,18,0.4) 100%)",
                }}
              />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-2 -right-8 bg-[#0f172a]/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl px-3.5 py-2.5 shadow-[0_0_25px_rgba(6,182,212,0.2)] whitespace-nowrap">
              <p className="text-xs text-cyan-400 font-semibold flex items-center gap-1.5">
                <span>🤖</span> AI Builder
              </p>
            </div>
            <div className="absolute -bottom-2 -left-8 bg-[#0f172a]/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl px-3.5 py-2.5 shadow-[0_0_25px_rgba(139,92,246,0.2)] whitespace-nowrap">
              <p className="text-xs text-purple-400 font-semibold flex items-center gap-1.5">
                <span>⚡</span> Full Stack
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 text-xs">
        <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1">
          <div
            className="w-1 h-2 rounded-full bg-slate-500"
            style={{
              animation: "scroll-dot 1.8s ease-in-out infinite",
            }}
          />
        </div>
        <ChevronDown size={12} className="animate-bounce" />
      </div>

      <style>{`
        @keyframes blink-caret {
          from, to { border-color: transparent }
          50% { border-color: rgba(6,182,212,0.8) }
        }
        @keyframes ring-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.02); }
        }
        @keyframes scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection() {
  const { ref, visible } = useScrollReveal();

  const stats = [
    { value: "4+", label: "Projects", icon: "🚀" },
    { value: "12", label: "Certs", icon: "🏆" },
    { value: "6+", label: "Technologies", icon: "⚙️" },
    { value: "∞", label: "Ambition", icon: "🔥" },
  ];

  const journey = [
    {
      year: "2024",
      event: "B.Tech ECE",
      detail:
        "Enrolled in Electronics & Communication Engineering",
    },
    {
      year: "2024",
      event: "NextWave CCBP 4.0",
      detail: "Intensive full-stack + AI development program",
    },
    {
      year: "2025",
      event: "First AI Project",
      detail: "AI Text Summarizer — NLP without external APIs",
    },
    {
      year: "2026",
      event: "Cloud AI Deployment",
      detail: "Gemini 2.5 Flash chatbot on Hugging Face Spaces",
    },
    {
      year: "2028+",
      event: "Future Vision",
      detail: "Software Engineer specialising in AI systems",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-700/6 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="Who I Am"
          title="About"
          accent="Me"
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Bio — takes 3 cols */}
          <div className="lg:col-span-3 space-y-6">
            {/* Main bio card with gradient border */}
            <div
              className="relative rounded-2xl p-px"
              style={{
                background:
                  "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15), transparent)",
              }}
            >
              <div className="rounded-2xl p-7 bg-[#0a1020]/90 backdrop-blur">
                <p className="text-slate-300 leading-relaxed text-base">
                  I am{" "}
                  <span className="text-cyan-400 font-semibold">
                    Salman Khan
                  </span>
                  , an ambitious ECE B.Tech student (2024–2028)
                  with a relentless passion for{" "}
                  <span className="text-indigo-400 font-semibold">
                    Artificial Intelligence
                  </span>{" "}
                  and software development.
                </p>
                <p className="text-slate-400 leading-relaxed mt-4 text-base">
                  Currently enrolled in the{" "}
                  <span className="text-purple-400 font-semibold">
                    NextWave CCBP 4.0 Academy
                  </span>
                  , I am building a strong foundation across
                  frontend, backend, and AI — combining
                  technical depth with real-world project
                  experience to stand out as a future engineer.
                </p>
                <p className="text-slate-400 leading-relaxed mt-4 text-base">
                  My mission: create intelligent, impactful
                  software that pushes boundaries. I am actively
                  mastering DSA, exploring Generative AI, and
                  shipping projects that prove my growth
                  mindset.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {stats.map(({ value, label, icon }) => (
                <div
                  key={label}
                  className="relative overflow-hidden text-center p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/30 transition-all duration-300 group cursor-default"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.08), transparent 60%)",
                    }}
                  />
                  <div className="text-lg mb-1">{icon}</div>
                  <div className="font-orbitron text-xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    {value}
                  </div>
                  <div className="text-slate-500 text-xs mt-0.5">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Trait pills */}
            <div className="flex flex-wrap gap-2">
              {[
                {
                  icon: <Brain size={11} />,
                  label: "AI-Driven",
                  color: "#8b5cf6",
                },
                {
                  icon: <Code2 size={11} />,
                  label: "Problem Solver",
                  color: "#06b6d4",
                },
                {
                  icon: <Layers size={11} />,
                  label: "Full Stack",
                  color: "#22c55e",
                },
                {
                  icon: <Zap size={11} />,
                  label: "Fast Learner",
                  color: "#f59e0b",
                },
              ].map(({ icon, label, color }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 hover:scale-105 cursor-default"
                  style={{
                    borderColor: color + "40",
                    color,
                    backgroundColor: color + "10",
                  }}
                >
                  {icon} {label}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline — takes 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-orbitron text-white font-bold text-base mb-7 flex items-center gap-2">
              <span className="w-5 h-px bg-gradient-to-r from-indigo-500 to-transparent" />
              Learning Journey
            </h3>
            <div className="relative space-y-4">
              <div
                className="absolute left-4 top-4 bottom-4 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom, #6366f1, #06b6d4 50%, transparent)",
                }}
              />
              {journey.map((item, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex-shrink-0 flex flex-col items-center relative z-10 pt-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background:
                          i === journey.length - 1
                            ? "linear-gradient(135deg, #f59e0b, #f97316)"
                            : "linear-gradient(135deg, #6366f1, #06b6d4)",
                        boxShadow: `0 0 0 3px rgba(3,7,18,1), 0 0 0 4px ${i === journey.length - 1 ? "#f59e0b44" : "#6366f144"}`,
                      }}
                    >
                      <div className="w-2 h-2 rounded-full bg-white/90" />
                    </div>
                  </div>
                  <div className="pb-5 flex-1 pt-0.5">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-orbitron text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-400 border border-indigo-500/25">
                        {item.year}
                      </span>
                      <span className="text-white font-semibold text-sm">
                        {item.event}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed ml-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function SkillsSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="skills"
      className="relative py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.012]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-cyan-600/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="What I Know"
          title="Tech"
          accent="Stack"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill, i) => (
            <TiltCard
              key={skill.name}
              glowColor={skill.color + "40"}
              className="relative overflow-hidden p-5 rounded-2xl bg-slate-900/50 border border-slate-800 cursor-pointer group"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${skill.color}10, transparent 60%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-white font-semibold font-orbitron text-sm">
                    {skill.name}
                  </span>
                  <span
                    className="text-xs font-orbitron font-bold tabular-nums"
                    style={{ color: skill.color }}
                  >
                    {skill.level}%
                  </span>
                </div>

                {/* Progress track */}
                <div className="h-1 rounded-full bg-slate-800 overflow-hidden mb-3.5">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: visible ? `${skill.level}%` : "0%",
                      background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
                      boxShadow: `0 0 6px ${skill.color}88`,
                      transitionDelay: `${i * 80}ms`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 group-hover:text-slate-500 transition-colors">
                    {skill.category}
                  </span>
                  {skill.level < 50 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Learning
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Extra tools */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 text-xs font-orbitron tracking-widest uppercase mb-5">
            Also familiar with
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              "Git & GitHub",
              "VS Code",
              "Gradio",
              "Bootstrap 5",
              "REST APIs",
              "Hugging Face Spaces",
              "LangChain",
              "Gemini API",
            ].map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full text-xs font-medium text-slate-400 border border-slate-800 bg-slate-900/40 hover:text-indigo-300 hover:border-indigo-500/35 hover:bg-indigo-500/5 transition-all duration-200 cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function ProjectsSection() {
  const { ref, visible } = useScrollReveal();
  const [selected, setSelected] = useState<Project | null>(
    null,
  );

  return (
    <section
      id="projects"
      className="relative py-28 overflow-hidden"
    >
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-indigo-700/8 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="What I've Built"
          title="Featured"
          accent="Projects"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              glowColor={project.glowColor}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 cursor-pointer transition-all duration-300 hover:border-slate-700"
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(3,7,18,0.98))",
              }}
            >
              {/* Top accent line */}
              <div
                className="h-px w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${project.gradientFrom}88, ${project.gradientTo}88, transparent)`,
                }}
              />

              {/* Banner with video thumbnail feel */}
              <div
                className="h-40 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.gradientFrom}14, ${project.gradientTo}20)`,
                }}
              >
                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                {/* Glow orb */}
                <div
                  className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full blur-2xl opacity-25"
                  style={{
                    background: `radial-gradient(circle, ${project.gradientFrom}, ${project.gradientTo})`,
                  }}
                />

                <div className="absolute inset-4 flex flex-col justify-between">
                  {/* Project number */}
                  <div className="flex items-center justify-between">
                    <span
                      className="font-orbitron text-[10px] font-bold px-2.5 py-1 rounded-full"
                      style={{
                        background: project.gradientFrom + "22",
                        color: project.gradientFrom,
                        border: `1px solid ${project.gradientFrom}33`,
                      }}
                    >
                      Project {String(idx + 1).padStart(2, "0")}
                    </span>
                    <button
                      onClick={() => setSelected(project)}
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                      style={{
                        background: project.gradientFrom + "22",
                        border: `1px solid ${project.gradientFrom}44`,
                        color: project.gradientFrom,
                      }}
                    >
                      <Play size={12} />
                    </button>
                  </div>

                  {/* Title & tags */}
                  <div>
                    <h3 className="font-orbitron text-white font-bold text-lg leading-snug mb-2">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack
                        .slice(0, 3)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] font-medium"
                            style={{
                              borderRadius: "4px",
                              border: `1px solid ${project.gradientFrom}40`,
                              color: project.gradientFrom,
                              background:
                                project.gradientFrom + "10",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-[10px] text-slate-500 bg-slate-800/60">
                          +{project.techStack.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.shortDesc}
                </p>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700/80 text-slate-400 text-xs hover:text-white hover:border-slate-600 hover:bg-white/5 transition-all duration-200"
                  >
                    <Github size={12} /> GitHub
                  </a>

                  <button
                    onClick={() => setSelected(project)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-white text-xs font-semibold transition-all duration-200 hover:opacity-90 hover:scale-105"
                    style={{
                      background: `linear-gradient(90deg, ${project.gradientFrom}, ${project.gradientTo})`,
                      boxShadow: `0 0 15px ${project.glowColor}`,
                    }}
                  >
                    <Play size={11} /> Watch Demo
                  </button>

                  <button
                    onClick={() => setSelected(project)}
                    className="ml-auto flex items-center gap-1 text-xs text-slate-600 hover:text-indigo-400 transition-colors"
                  >
                    Details <ChevronRight size={11} />
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Project Modal — with responsive video */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-lg"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #0f172a, #070e1a)",
              border: `1px solid ${selected.gradientFrom}33`,
              boxShadow: `0 0 60px ${selected.glowColor}, 0 25px 80px rgba(0,0,0,0.7)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="relative px-5 py-4 flex items-center justify-between"
              style={{
                background: `linear-gradient(135deg, ${selected.gradientFrom}18, ${selected.gradientTo}22)`,
                borderBottom: `1px solid ${selected.gradientFrom}25`,
              }}
            >
              <div>
                <p
                  className="font-orbitron text-[10px] font-bold tracking-widest mb-1"
                  style={{ color: selected.gradientFrom }}
                >
                  PROJECT DEMO
                </p>
                <h3 className="font-orbitron text-white font-bold text-lg leading-none">
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all border border-slate-700/50"
              >
                <X size={14} />
              </button>
            </div>

            {/* Responsive video */}
            <div
              className="w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                src={selected.video}
                controls
                autoPlay
                className="w-full h-full object-contain"
                style={{ backgroundColor: "#000" }}
              />
            </div>

            {/* Details */}
            <div className="p-5 grid sm:grid-cols-2 gap-5">
              <div>
                <p className="text-[10px] font-orbitron text-indigo-400 uppercase tracking-widest mb-2.5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-[10px] font-medium border"
                      style={{
                        borderColor:
                          selected.gradientFrom + "44",
                        color: selected.gradientFrom,
                        backgroundColor:
                          selected.gradientFrom + "10",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-orbitron text-indigo-400 uppercase tracking-widest mb-2.5">
                  Key Features
                </p>
                <ul className="space-y-1.5">
                  {selected.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-slate-400"
                    >
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor:
                            selected.gradientFrom,
                        }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 pb-5">
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:text-white transition-all"
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Certificates ─────────────────────────────────────────────────────────────

function CertificatesSection() {
  const { ref, visible } = useScrollReveal();
  const [selected, setSelected] = useState<Certificate | null>(
    null,
  );

  return (
    <section
      id="certificates"
      className="relative py-28 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="Achievements"
          title="Certificates"
          accent="& Awards"
          sub="12 verified certifications across AI, web development, databases, and professional development"
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 [column-gap:1.25rem]">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelected(cert)}
              className="break-inside-avoid mb-5 rounded-2xl border border-slate-800 cursor-pointer group overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(7,14,26,0.98))",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = cert.color + "40";
                el.style.boxShadow = `0 12px 40px ${cert.color}18, 0 0 0 1px ${cert.color}15`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "";
                el.style.boxShadow = "";
              }}
            >
              {/* Top accent */}
              <div
                className="h-px w-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                }}
              />

              {/* Image */}
              <div
                className="relative overflow-hidden"
                style={{
                  height: "140px",
                  background: cert.color + "08",
                }}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, rgba(7,14,26,0.85) 100%)",
                  }}
                />
                {/* Award badge */}
                <div
                  className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{
                    background: cert.color + "22",
                    border: `1px solid ${cert.color}44`,
                    color: cert.color,
                  }}
                >
                  <Award size={13} />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-xs leading-snug mb-1 group-hover:text-slate-100 transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                <p
                  className="text-[10px] font-semibold mb-2.5"
                  style={{ color: cert.color }}
                >
                  {cert.org}
                </p>
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-1.5 py-0.5 rounded text-[10px] text-slate-500 bg-slate-800/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-lg"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #0f172a, #070e1a)",
              border: `1px solid ${selected.color}33`,
              boxShadow: `0 0 60px ${selected.color}25, 0 25px 80px rgba(0,0,0,0.7)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Certificate image — large */}
            <div
              className="relative"
              style={{ background: "black", maxHeight: "60vh" }}
            >
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full object-contain"
                style={{ maxHeight: "60vh" }}
              />
              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white transition-all"
                style={{
                  background: "rgba(0,0,0,0.7)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Details below image */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-white font-orbitron font-bold text-lg leading-snug">
                    {selected.title}
                  </h3>
                  <p
                    className="text-sm mt-1 font-semibold"
                    style={{ color: selected.color }}
                  >
                    {selected.org}
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: selected.color + "18",
                    border: `1px solid ${selected.color}33`,
                    color: selected.color,
                  }}
                >
                  <Award size={18} />
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {selected.description}
              </p>
              <div>
                <p className="text-[10px] font-orbitron text-indigo-400 uppercase tracking-widest mb-2.5">
                  Skills Learned
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-xs font-medium border"
                      style={{
                        borderColor: selected.color + "44",
                        color: selected.color,
                        backgroundColor: selected.color + "10",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────

function EducationSection() {
  const { ref, visible } = useScrollReveal();

  const timeline = [
    {
      year: "2024",
      title:
        "Started B.Tech in Electronics & Communication Engineering",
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
        "Shipped 4 real-world projects including an AI Text Summarizer, Generative AI Chatbot (Gemini + LangChain), and full-stack Flask applications deployed to cloud.",
      color: "#22c55e",
      icon: <Rocket size={18} />,
      status: "done",
    },
    {
      year: "2025",
      title:
        "Learning Generative AI, Python, DSA & Cloud Deployment",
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

  return (
    <section
      id="education"
      className="relative py-28 overflow-hidden"
    >
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-indigo-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-700/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="Background"
          title="Education"
          accent="& Training"
        />

        <div className="relative">
          {/* Central timeline line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, #6366f1 8%, #06b6d4 40%, #a78bfa 70%, transparent)",
            }}
          />
          {/* Mobile line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px lg:hidden"
            style={{
              background:
                "linear-gradient(to bottom, transparent, #6366f1 8%, #06b6d4 40%, #a78bfa 70%, transparent)",
            }}
          />

          <div className="space-y-8 lg:space-y-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`relative flex items-start gap-5 ${
                    // on lg: alternate left/right
                    "lg:flex lg:items-start"
                  }`}
                  style={
                    // Desktop: alternate
                    typeof window !== "undefined" &&
                    window.innerWidth >= 1024
                      ? {}
                      : {}
                  }
                >
                  {/* Desktop alternating layout */}
                  <div className="hidden lg:flex w-full items-start">
                    {/* Left content */}
                    <div
                      className={`flex-1 ${isLeft ? "pr-12" : "pl-12 opacity-0 pointer-events-none"}`}
                    >
                      {isLeft && (
                        <TimelineCard
                          item={item}
                          visible={visible}
                          delay={i * 100}
                          align="right"
                        />
                      )}
                    </div>

                    {/* Center node */}
                    <div
                      className="flex-shrink-0 flex flex-col items-center z-10"
                      style={{ width: "0px" }}
                    >
                      <div
                        className="w-12 h-12 rounded-full border-2 flex items-center justify-center -translate-x-1/2 transition-all duration-300"
                        style={{
                          borderColor: item.color,
                          backgroundColor: item.color + "18",
                          boxShadow: `0 0 20px ${item.color}33, 0 0 0 4px rgba(3,7,18,1), 0 0 0 5px ${item.color}25`,
                          color: item.color,
                        }}
                      >
                        {item.icon}
                      </div>
                    </div>

                    {/* Right content */}
                    <div
                      className={`flex-1 ${!isLeft ? "pl-12" : "pr-12 opacity-0 pointer-events-none"}`}
                    >
                      {!isLeft && (
                        <TimelineCard
                          item={item}
                          visible={visible}
                          delay={i * 100}
                          align="left"
                        />
                      )}
                    </div>
                  </div>

                  {/* Mobile layout */}
                  <div className="flex lg:hidden items-start gap-5 w-full">
                    <div className="flex-shrink-0 relative z-10">
                      <div
                        className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
                        style={{
                          borderColor: item.color,
                          backgroundColor: item.color + "15",
                          color: item.color,
                          boxShadow: `0 0 15px ${item.color}30`,
                        }}
                      >
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <TimelineCard
                        item={item}
                        visible={visible}
                        delay={i * 100}
                        align="left"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  item,
  visible,
  delay,
  align,
}: {
  item: {
    year: string;
    title: string;
    org: string;
    detail: string;
    color: string;
    status: string;
  };
  visible: boolean;
  delay: number;
  align: "left" | "right";
}) {
  return (
    <div
      className={`group rounded-2xl border border-slate-800 overflow-hidden transition-all duration-500 hover:border-opacity-60 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
      style={{
        background:
          "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(7,14,26,0.95))",
        transitionDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = item.color + "40";
        el.style.boxShadow = `0 8px 30px ${item.color}15`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "";
        el.style.boxShadow = "";
      }}
    >
      {/* Top accent */}
      <div
        className="h-px"
        style={{
          background: `linear-gradient(${align === "right" ? "to left" : "to right"}, ${item.color}80, transparent)`,
        }}
      />

      <div className="p-5">
        <div
          className={`flex items-center gap-2 mb-2 ${align === "right" ? "justify-end" : ""}`}
        >
          <span
            className="font-orbitron text-[10px] font-black px-3 py-1 rounded-full"
            style={{
              background: item.color + "18",
              color: item.color,
              border: `1px solid ${item.color}30`,
            }}
          >
            {item.year}
          </span>
          {item.status === "ongoing" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active
            </span>
          )}
          {item.status === "future" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/25">
              Upcoming
            </span>
          )}
          {item.status === "done" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
              ✓ Done
            </span>
          )}
        </div>

        <h3
          className={`text-white font-semibold text-sm leading-snug mb-1 ${align === "right" ? "text-right" : ""}`}
        >
          {item.title}
        </h3>
        <p
          className={`font-medium text-xs mb-2 ${align === "right" ? "text-right" : ""}`}
          style={{ color: item.color }}
        >
          {item.org}
        </p>
        <p
          className={`text-slate-500 text-xs leading-relaxed ${align === "right" ? "text-right" : ""}`}
        >
          {item.detail}
        </p>
      </div>
    </div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hello Salman,%0A%0AName: ${form.name}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;
    window.open(
      `https://wa.me/919392390290?text=${whatsappMessage}`,
      "_blank",
    );
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  const contactItems = [
    {
      icon: <Phone size={16} />,
      label: "Phone",
      value: "9392390290",
      href: "tel:9392390290",
      color: "#22c55e",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: "mdsalmankhan13042006@gmail.com",
      href: "mailto:mdsalmankhan13042006@gmail.com",
      color: "#06b6d4",
    },
    {
      icon: <Github size={16} />,
      label: "GitHub",
      value: "Mohammad-Salman-Khan",
      href: "https://github.com/Mohammad-Salman-Khan",
      color: "#818cf8",
    },
    {
      icon: <Linkedin size={16} />,
      label: "LinkedIn",
      value: "salman-khan-b53076329",
      href: "https://linkedin.com/in/salman-khan-b53076329",
      color: "#0ea5e9",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
    >
      <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 -left-32 w-[450px] h-[450px] bg-cyan-600/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          accent="Me"
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact info */}
          <div
            className="rounded-2xl p-px"
            style={{
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.1), transparent)",
            }}
          >
            <div className="h-full rounded-2xl p-7 bg-[#0a1020]/90 backdrop-blur space-y-7">
              <div>
                <h3 className="font-orbitron text-white font-bold text-xl mb-3">
                  {"Let's connect"}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  I am always open to discussing new
                  opportunities, collaborations, internships, or
                  simply having a conversation about technology
                  and AI.
                </p>
              </div>

              <div className="space-y-1.5">
                {contactItems.map(
                  ({ icon, label, value, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 group hover:bg-slate-800/30"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: color + "15",
                          color,
                          border: `1px solid ${color}25`,
                        }}
                      >
                        {icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-600 text-xs">
                          {label}
                        </p>
                        <p className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors truncate">
                          {value}
                        </p>
                      </div>
                      <ExternalLink
                        size={12}
                        className="ml-auto flex-shrink-0 text-slate-700 group-hover:text-slate-400 transition-colors"
                      />
                    </a>
                  ),
                )}
              </div>

              <div className="flex gap-2.5 pt-1">
                {[
                  {
                    icon: <Github size={15} />,
                    href: "https://github.com/Mohammad-Salman-Khan",
                    color: "#818cf8",
                  },
                  {
                    icon: <Linkedin size={15} />,
                    href: "https://linkedin.com/in/salman-khan-b53076329",
                    color: "#0ea5e9",
                  },
                  {
                    icon: <Mail size={15} />,
                    href: "mailto:mdsalmankhan13042006@gmail.com",
                    color: "#06b6d4",
                  },
                ].map(({ icon, href, color }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center text-slate-600 transition-all duration-300 hover:scale-110"
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = color;
                      el.style.borderColor = color + "44";
                      el.style.backgroundColor = color + "10";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "";
                      el.style.borderColor = "";
                      el.style.backgroundColor = "";
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl p-7 border border-slate-800 space-y-5"
            style={{
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(7,14,26,0.98))",
            }}
          >
            <h3 className="font-orbitron text-white font-bold text-xl">
              Send a message
            </h3>

            {[
              {
                name: "name",
                label: "Your Name",
                placeholder: "Your full name",
                type: "text",
              },
              {
                name: "email",
                label: "Email Address",
                placeholder: "your@email.com",
                type: "email",
              },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider font-orbitron">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name as keyof typeof form]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field.name]: e.target.value,
                    })
                  }
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200 text-sm"
                />
              </div>
            ))}

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider font-orbitron">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="I'd love to collaborate on..."
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                required
                className="w-full px-4 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="group w-full py-4 rounded-xl text-white font-semibold text-sm font-orbitron transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #06b6d4, #6366f1)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #0891b2, #4f46e5)",
                }}
              />
              <span className="relative z-10">
                {sent
                  ? "✓ Opening WhatsApp..."
                  : "Send via WhatsApp →"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="relative py-12 overflow-hidden">
      {/* Top border with glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.4) 20%, rgba(6,182,212,0.4) 50%, rgba(99,102,241,0.4) 80%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              <span className="font-orbitron text-white text-sm font-black">
                SK
              </span>
            </div>
            <div>
              <p className="font-orbitron text-base font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Salman Khan
              </p>
              <p className="text-slate-600 text-xs">
                ECE B.Tech · AI Engineer in the Making
              </p>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() =>
                  document
                    .getElementById(link.toLowerCase())
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-slate-600 text-xs hover:text-slate-400 transition-colors"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-2.5">
            {[
              {
                icon: <Github size={14} />,
                href: "https://github.com/Mohammad-Salman-Khan",
              },
              {
                icon: <Linkedin size={14} />,
                href: "https://linkedin.com/in/salman-khan-b53076329",
              },
              {
                icon: <Mail size={14} />,
                href: "mailto:mdsalmankhan13042006@gmail.com",
              },
            ].map(({ icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-800 flex items-center justify-center text-slate-700 hover:text-indigo-400 hover:border-indigo-500/40 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-700 text-xs font-mono">
            Designed &amp; Built by{" "}
            <span className="text-slate-500">Salman Khan</span>
          </p>
          <p className="text-slate-700 text-xs">
            © {new Date().getFullYear()} · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;
      setScrollProgress(
        total > 0 ? (scrolled / total) * 100 : 0,
      );
    };
    window.addEventListener("scroll", update, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <ParticleBackground />
      <MouseGlow />
      <Navbar scrollProgress={scrollProgress} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}