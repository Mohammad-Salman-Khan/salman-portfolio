import type { TimelineItem } from "../../data/types";

export function TimelineCard({
  item,
  visible,
  delay,
  align,
}: {
  item: TimelineItem;
  visible: boolean;
  delay: number;
  align: "left" | "right";
}) {
  return (
    <div
      className={`group rounded-2xl border border-slate-800 overflow-hidden transition-all duration-500 hover:border-opacity-60 dark:border-slate-800 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
      style={{
        background:
          "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(7,14,26,0.95))",
        transitionDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = item.color + "40";
        el.style.boxShadow = `0 8px 30px ${item.color}15`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "";
        el.style.boxShadow = "";
      }}
    >
      <div
        className="h-px"
        style={{
          background: `linear-gradient(${align === "right" ? "to left" : "to right"}, ${item.color}80, transparent)`,
        }}
      />
      <div className="p-5">
        <div
          className={`flex items-center gap-2 mb-2 ${align === "right" ? "justify-end" : ""}`}
        >
          <span
            className="font-orbitron text-[10px] font-black px-3 py-1 rounded-full"
            style={{
              background: item.color + "18",
              color: item.color,
              border: `1px solid ${item.color}30`,
            }}
          >
            {item.year}
          </span>
          {item.status === "ongoing" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active
            </span>
          )}
          {item.status === "future" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/25">
              Upcoming
            </span>
          )}
          {item.status === "done" && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
              ✓ Done
            </span>
          )}
        </div>
        <h3
          className={`text-white font-semibold text-sm leading-snug mb-1 ${align === "right" ? "text-right" : ""}`}
        >
          {item.title}
        </h3>
        <p
          className={`font-medium text-xs mb-2 ${align === "right" ? "text-right" : ""}`}
          style={{ color: item.color }}
        >
          {item.org}
        </p>
        <p
          className={`text-slate-500 text-xs leading-relaxed ${align === "right" ? "text-right" : ""}`}
        >
          {item.detail}
        </p>
      </div>
    </div>
  );
}
