import { useState } from "react";
import { Award, X } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionHeading } from "../custom/SectionHeading";
import { CERTIFICATES } from "../../data/certificates";
import type { Certificate } from "../../data/types";

export function CertificatesSection() {
  const { ref, visible } = useScrollReveal();
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative py-28 overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-purple-700/8 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
        }`}
      >
        <SectionHeading
          eyebrow="Achievements"
          title="Certificates"
          accent="& Awards"
          sub="13 verified certifications across AI, web development, databases, and professional development"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelected(cert)}
              className="flex flex-col rounded-2xl border border-slate-800 cursor-pointer group overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(7,14,26,0.98))",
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
              <div
                className="h-px w-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                }}
              />

              <div
                className="relative overflow-hidden flex-shrink-0"
                style={{ height: "140px", background: cert.color + "08" }}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, transparent 50%, rgba(7,14,26,0.85) 100%)",
                  }}
                />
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

              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-xs leading-snug mb-1 group-hover:text-slate-100 transition-colors line-clamp-2 min-h-[2.1em]">
                  {cert.title}
                </h3>
                <p className="text-[10px] font-semibold mb-2.5" style={{ color: cert.color }}>
                  {cert.org}
                </p>
                <div className="flex flex-wrap gap-1 mt-auto">
                  {cert.skills.map((s) => (
                    <span key={s} className="px-1.5 py-0.5 rounded text-[10px] text-slate-500 bg-slate-800/80">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-lg"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #111827, #0f172a)",
              border: `1px solid ${selected.color}33`,
              boxShadow: `0 0 60px ${selected.color}25, 0 25px 80px rgba(0,0,0,0.7)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative" style={{ background: "black", maxHeight: "60vh" }}>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full object-contain"
                style={{ maxHeight: "60vh" }}
              />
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

            <div className="p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-white font-orbitron font-bold text-lg leading-snug">
                    {selected.title}
                  </h3>
                  <p className="text-sm mt-1 font-semibold" style={{ color: selected.color }}>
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
