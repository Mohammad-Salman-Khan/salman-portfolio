import { useState } from "react";
import { Github, Play, ChevronRight, X, ExternalLink } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";
import { TiltCard } from "../custom/TiltCard";
import { PROJECTS } from "../../data/projects";
import type { Project } from "../../data/types";

export function ProjectsSection() {
  const { ref, visible } = useScrollReveal();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-indigo-700/8 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading eyebrow="What I've Built" title="Featured" accent="Projects" />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              glowColor={project.glowColor}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 cursor-pointer transition-all duration-300 hover:border-slate-700"
              style={{
                background: "linear-gradient(135deg, rgba(17,24,39,0.95), rgba(15,23,42,0.98))",
              }}
            >
              <div
                className="h-px w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${project.gradientFrom}88, ${project.gradientTo}88, transparent)`,
                }}
              />

              <div
                className="h-40 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.gradientFrom}14, ${project.gradientTo}20)`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <div
                  className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full blur-2xl opacity-25"
                  style={{
                    background: `radial-gradient(circle, ${project.gradientFrom}, ${project.gradientTo})`,
                  }}
                />

                <div className="absolute inset-4 flex flex-col justify-between">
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

                  <div>
                    <h3 className="font-orbitron text-white font-bold text-lg leading-snug mb-2">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-medium"
                          style={{
                            borderRadius: "4px",
                            border: `1px solid ${project.gradientFrom}40`,
                            color: project.gradientFrom,
                            background: project.gradientFrom + "10",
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

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubDisabled || project.githubUrl === "#" || project.githubUrl === "" ? (
                    <span
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-800 text-slate-600 text-xs cursor-not-allowed select-none"
                      title="Repository coming soon"
                    >
                      <Github size={12} /> Coming Soon
                    </span>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700/80 text-slate-400 text-xs hover:text-white hover:border-slate-600 hover:bg-white/5 transition-all duration-200"
                    >
                      <Github size={12} /> GitHub
                    </a>
                  )}

                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700/80 text-slate-400 text-xs hover:text-white hover:border-slate-600 hover:bg-white/5 transition-all duration-200"
                    >
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  )}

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

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-lg"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #111827, #0f172a)",
              border: `1px solid ${selected.gradientFrom}33`,
              boxShadow: `0 0 60px ${selected.glowColor}, 0 25px 80px rgba(0,0,0,0.7)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative px-5 py-4 flex items-center justify-between"
              style={{
                background: `linear-gradient(135deg, ${selected.gradientFrom}18, ${selected.gradientTo}22)`,
                borderBottom: `1px solid ${selected.gradientFrom}25`,
              }}
            >
              <div>
                <p className="font-orbitron text-[10px] font-bold tracking-widest mb-1" style={{ color: selected.gradientFrom }}>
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

            <div className="w-full bg-black" style={{ aspectRatio: "16/9" }}>
              <video
                src={selected.video}
                controls
                autoPlay
                className="w-full h-full object-contain"
                style={{ backgroundColor: "#000" }}
              />
            </div>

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
                        borderColor: selected.gradientFrom + "44",
                        color: selected.gradientFrom,
                        backgroundColor: selected.gradientFrom + "10",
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
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: selected.gradientFrom }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 pb-5">
              {selected.githubDisabled || selected.githubUrl === "#" || selected.githubUrl === "" ? (
                <span className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-800 text-slate-500 text-sm font-medium cursor-not-allowed select-none">
                  <Github size={14} /> GitHub Repository Coming Soon
                </span>
              ) : (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:text-white transition-all"
                >
                  <Github size={14} /> View on GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
