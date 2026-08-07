import { Brain, Code2, Layers, Zap } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";

export function AboutSection() {
  const { ref, visible } = useScrollReveal();

  const stats = [
    { value: "6+", label: "Projects", icon: "🚀" },
    { value: "12", label: "Certs", icon: "🏆" },
    { value: "6+", label: "Technologies", icon: "⚙️" },
    { value: "∞", label: "Ambition", icon: "🔥" },
  ];

  const journey = [
    { year: "2024", event: "B.Tech ECE", detail: "Enrolled in Electronics & Communication Engineering" },
    { year: "2024", event: "NextWave CCBP 4.0", detail: "Intensive full-stack + AI development program" },
    { year: "2025", event: "First AI Project", detail: "AI Text Summarizer — NLP without external APIs" },
    { year: "2026", event: "Cloud AI Deployment", detail: "Gemini 2.5 Flash chatbot on Hugging Face Spaces" },
    { year: "2028+", event: "Future Vision", detail: "Software Engineer specialising in AI systems" },
  ];

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-700/6 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading eyebrow="Who I Am" title="About" accent="Me" />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 space-y-6">
            <div
              className="relative rounded-2xl p-px"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15), transparent)",
              }}
            >
              <div className="rounded-2xl p-7 bg-[#111827]/90 backdrop-blur">
                <p className="text-slate-300 leading-relaxed text-base">
                  I am{" "}
                  <span className="text-cyan-400 font-semibold">Salman Khan</span>
                  , an ambitious ECE B.Tech student (2024–2028) with a relentless passion for{" "}
                  <span className="text-indigo-400 font-semibold">Artificial Intelligence</span>{" "}
                  and software development.
                </p>
                <p className="text-slate-400 leading-relaxed mt-4 text-base">
                  Currently enrolled in the{" "}
                  <span className="text-purple-400 font-semibold">NextWave CCBP 4.0 Academy</span>
                  , I am building a strong foundation across frontend, backend, and AI — combining
                  technical depth with real-world project experience to stand out as a future engineer.
                </p>
                <p className="text-slate-400 leading-relaxed mt-4 text-base">
                  My mission: create intelligent, impactful software that pushes boundaries. I am actively
                  mastering DSA, exploring Generative AI, and shipping projects that prove my growth mindset.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {stats.map(({ value, label, icon }) => (
                <div
                  key={label}
                  className="relative overflow-hidden text-center p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/30 transition-all duration-300 group cursor-default"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.08), transparent 60%)",
                    }}
                  />
                  <div className="text-lg mb-1">{icon}</div>
                  <div className="font-orbitron text-xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    {value}
                  </div>
                  <div className="text-slate-500 text-xs mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { icon: <Brain size={11} />, label: "AI-Driven", color: "#8b5cf6" },
                { icon: <Code2 size={11} />, label: "Problem Solver", color: "#06b6d4" },
                { icon: <Layers size={11} />, label: "Full Stack", color: "#22c55e" },
                { icon: <Zap size={11} />, label: "Fast Learner", color: "#f59e0b" },
              ].map(({ icon, label, color }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 hover:scale-105 cursor-default"
                  style={{ borderColor: color + "40", color, backgroundColor: color + "10" }}
                >
                  {icon} {label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-orbitron text-white font-bold text-base mb-7 flex items-center gap-2">
              <span className="w-5 h-px bg-gradient-to-r from-indigo-500 to-transparent" />
              Learning Journey
            </h3>
            <div className="relative space-y-4">
              <div
                className="absolute left-4 top-4 bottom-4 w-px"
                style={{
                  background: "linear-gradient(to bottom, #6366f1, #06b6d4 50%, transparent)",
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
                        boxShadow: `0 0 0 3px rgba(15,23,42,1), 0 0 0 4px ${i === journey.length - 1 ? "#f59e0b44" : "#6366f144"}`,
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
                      <span className="text-white font-semibold text-sm">{item.event}</span>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed ml-0.5">{item.detail}</p>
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
