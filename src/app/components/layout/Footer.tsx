import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";

export function Footer() {
  return (
    <footer className="relative py-12 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.4) 20%, rgba(6,182,212,0.4) 50%, rgba(99,102,241,0.4) 80%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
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

          <div className="flex gap-2.5">
            {[
              { icon: <Github size={14} />, href: "https://github.com/Mohammad-Salman-Khan" },
              { icon: <Linkedin size={14} />, href: "https://linkedin.com/in/salman-khan-b53076329" },
              { icon: <Mail size={14} />, href: "mailto:mdsalmankhan13042006@gmail.com" },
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
