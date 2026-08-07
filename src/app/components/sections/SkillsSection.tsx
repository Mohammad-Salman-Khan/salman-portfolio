import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";
import { TiltCard } from "../custom/TiltCard";
import { SKILL_CATEGORIES } from "../../data/skills";

export function SkillsSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.012]"
        style={{
          backgroundImage: "radial-gradient(rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-cyan-600/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="What I Know"
          title="Tech"
          accent="Stack"
          sub="A focused toolkit across web development, programming, AI automation, databases, and modern developer tools"
        />

        <div className="space-y-14 sm:space-y-16">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title}>
              <div className="flex items-center gap-3 mb-7">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: category.color + "14",
                    border: `1px solid ${category.color}33`,
                    color: category.color,
                  }}
                >
                  <category.icon size={17} />
                </span>
                <h3 className="font-orbitron text-white font-bold text-base sm:text-lg tracking-wide">
                  {category.title}
                </h3>
                <span className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.skills.map((skill) => (
                  <TiltCard
                    key={skill.name}
                    glowColor={skill.color + "40"}
                    className="relative overflow-hidden p-5 rounded-2xl bg-slate-900/50 border border-slate-800 cursor-pointer group"
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${skill.color}12, transparent 60%)`,
                      }}
                    />

                    <div className="relative z-10 flex flex-col items-center gap-3 py-1 text-center">
                      <span
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                        style={{ color: skill.color }}
                      >
                        <skill.icon size={30} />
                      </span>
                      <span className="text-slate-200 font-semibold font-orbitron text-xs leading-snug group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
