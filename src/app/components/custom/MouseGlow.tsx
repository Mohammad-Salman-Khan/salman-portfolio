import { useEffect, useRef } from "react";

export function MouseGlow() {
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
