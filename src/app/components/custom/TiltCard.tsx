import { useRef, useCallback } from "react";

export function TiltCard({
  children,
  className,
  glowColor = "rgba(99,102,241,0.3)",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.02)`;
      card.style.boxShadow = `0 20px 50px ${glowColor}, 0 0 25px ${glowColor}`;
    },
    [glowColor],
  );

  const onLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    card.style.boxShadow = "";
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{
        transition:
          "transform 0.15s ease, box-shadow 0.3s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
