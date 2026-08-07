import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loaded, setLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1500);
    const remove = setTimeout(() => setLoaded(true), 2000);
    return () => {
      clearTimeout(timer);
      clearTimeout(remove);
    };
  }, []);

  if (loaded) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f172a] transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.5)] animate-pulse">
          <span className="font-orbitron text-white text-3xl font-black">SK</span>
        </div>
        <div
          className="absolute -inset-3 rounded-3xl border-2 border-dashed border-indigo-500/30 animate-spin"
          style={{ animationDuration: "10s" }}
        />
        <div
          className="absolute -inset-6 rounded-[2rem] border border-cyan-500/20 animate-spin"
          style={{ animationDuration: "15s", animationDirection: "reverse" }}
        />
      </div>
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-indigo-500"
              style={{
                animation: `loading-bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
      <style>{`
        @keyframes loading-bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
