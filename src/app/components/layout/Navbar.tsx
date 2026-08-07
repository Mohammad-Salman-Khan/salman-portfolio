import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";
import { ThemeToggle } from "../custom/ThemeToggle";

export function Navbar({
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
            ? "bg-[#0f172a]/88 backdrop-blur-2xl border-b border-indigo-500/12 py-3 shadow-[0_2px_30px_rgba(0,0,0,0.5)] dark:bg-[#0f172a]/88 dark:border-indigo-500/12"
            : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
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

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#0f172a]/95 backdrop-blur-2xl border-t border-slate-800 px-4 py-3">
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
