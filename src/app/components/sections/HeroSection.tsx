import { Github, Linkedin, Mail, Phone, ChevronDown, Download, MessageCircle } from "lucide-react";
import { useTypingEffect } from "../../hooks/useTypingEffect";
import { TYPING_TEXTS } from "../../data/projects";

export function HeroSection() {
  const typingText = useTypingEffect(TYPING_TEXTS);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-indigo-700/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-700/6 rounded-full blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 items-center">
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
              <span className="text-white text-6xl lg:text-7xl xl:text-[88px] block dark:text-white">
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
              ECE B.Tech Student (2024–2028) &bull; NextWave CCBP 4.0
            </p>
            <p className="flex items-center gap-2">
              <span className="text-cyan-500">▸</span>
              Python &amp; AI Learner &bull; Future Software Engineer
            </p>
          </div>

          <div className="flex items-center gap-3 py-3 px-4 rounded-xl bg-slate-900/60 border border-slate-800 w-fit">
            <span className="text-slate-500 text-sm font-mono">const role =</span>
            <span
              className="text-cyan-400 font-orbitron text-sm font-bold border-r-2 border-cyan-400 pr-1 min-w-44 inline-block"
              style={{ animation: "blink-caret 1s step-end infinite" }}
            >
              &quot;{typingText}&quot;
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative px-6 py-3.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 overflow-hidden transition-all duration-300 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #06b6d4, #6366f1)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(135deg, #0891b2, #4f46e5)",
                  boxShadow: "inset 0 0 30px rgba(255,255,255,0.1)",
                }}
              />
              <MessageCircle size={15} className="relative z-10" />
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

          <div className="flex gap-2.5 pt-1">
            {[
              { icon: <Github size={17} />, href: "https://github.com/Mohammad-Salman-Khan", label: "GitHub", color: "#818cf8" },
              { icon: <Linkedin size={17} />, href: "https://linkedin.com/in/salman-khan-b53076329", label: "LinkedIn", color: "#0ea5e9" },
              { icon: <Mail size={17} />, href: "mailto:mdsalmankhan13042006@gmail.com", label: "Email", color: "#06b6d4" },
              { icon: <Phone size={17} />, href: "tel:9392390290", label: "Phone", color: "#22c55e" },
            ].map(({ icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center text-slate-500 transition-all duration-300 hover:scale-110"
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = color;
                  el.style.borderColor = color + "55";
                  el.style.backgroundColor = color + "12";
                  el.style.boxShadow = `0 0 15px ${color}33`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "";
                  el.style.borderColor = "";
                  el.style.backgroundColor = "";
                  el.style.boxShadow = "";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center order-1 lg:order-2">
          <div className="relative">
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: "-48px",
                border: "1px solid rgba(99,102,241,0.12)",
                animation: "ring-pulse 3s ease-in-out infinite",
              }}
            />
            <div
              className="absolute rounded-full border-2 border-dashed border-indigo-500/25 animate-spin pointer-events-none"
              style={{ inset: "-22px", animationDuration: "22s" }}
            />
            <div
              className="absolute rounded-full border border-cyan-500/20 animate-spin pointer-events-none"
              style={{ inset: "-38px", animationDuration: "14s", animationDirection: "reverse" }}
            />
            <div
              className="absolute inset-0 rounded-full blur-2xl scale-125 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(6,182,212,0.1) 50%, transparent 70%)",
              }}
            />

            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-[3px] border-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.3),0_0_100px_rgba(99,102,241,0.1)]">
              <img
                src="https://res.cloudinary.com/dziz5xqz2/image/upload/v1779545930/Gemini_Generated_Image_u7dkw4u7dkw4u7dk_bmmpwb.png"
                alt="Salman Khan"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "linear-gradient(to bottom, transparent 60%, rgba(15,23,42,0.4) 100%)",
                }}
              />
            </div>

            <div className="absolute -top-2 -right-8 bg-[#111827]/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl px-3.5 py-2.5 shadow-[0_0_25px_rgba(6,182,212,0.2)] whitespace-nowrap">
              <p className="text-xs text-cyan-400 font-semibold flex items-center gap-1.5">
                <span>🤖</span> AI Builder
              </p>
            </div>
            <div className="absolute -bottom-2 -left-8 bg-[#111827]/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl px-3.5 py-2.5 shadow-[0_0_25px_rgba(139,92,246,0.2)] whitespace-nowrap">
              <p className="text-xs text-purple-400 font-semibold flex items-center gap-1.5">
                <span>⚡</span> Full Stack
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 text-xs">
        <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1">
          <div
            className="w-1 h-2 rounded-full bg-slate-500"
            style={{ animation: "scroll-dot 1.8s ease-in-out infinite" }}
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
