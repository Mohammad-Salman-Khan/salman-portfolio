import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";
import { TimelineCard } from "../custom/TimelineCard";
import { EDUCATION_TIMELINE } from "../../data/education";

export function EducationSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="education" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-indigo-700/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-700/7 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading eyebrow="Background" title="Education" accent="& Training" />

        <div className="relative">
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, #6366f1 8%, #06b6d4 40%, #a78bfa 70%, transparent)",
            }}
          />
          <div
            className="absolute left-6 top-0 bottom-0 w-px lg:hidden"
            style={{
              background:
                "linear-gradient(to bottom, transparent, #6366f1 8%, #06b6d4 40%, #a78bfa 70%, transparent)",
            }}
          />

          <div className="space-y-8 lg:space-y-10">
            {EDUCATION_TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className="relative flex items-start gap-5 lg:flex lg:items-start">
                  <div className="hidden lg:flex w-full items-start">
                    <div className={`flex-1 ${isLeft ? "pr-12" : "pl-12 opacity-0 pointer-events-none"}`}>
                      {isLeft && (
                        <TimelineCard item={item} visible={visible} delay={i * 100} align="right" />
                      )}
                    </div>

                    <div className="flex-shrink-0 flex flex-col items-center z-10" style={{ width: "0px" }}>
                      <div
                        className="w-12 h-12 rounded-full border-2 flex items-center justify-center -translate-x-1/2 transition-all duration-300"
                        style={{
                          borderColor: item.color,
                          backgroundColor: item.color + "18",
                          boxShadow: `0 0 20px ${item.color}33, 0 0 0 4px rgba(15,23,42,1), 0 0 0 5px ${item.color}25`,
                          color: item.color,
                        }}
                      >
                        {item.icon}
                      </div>
                    </div>

                    <div className={`flex-1 ${!isLeft ? "pl-12" : "pr-12 opacity-0 pointer-events-none"}`}>
                      {!isLeft && (
                        <TimelineCard item={item} visible={visible} delay={i * 100} align="left" />
                      )}
                    </div>
                  </div>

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
                      <TimelineCard item={item} visible={visible} delay={i * 100} align="left" />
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
