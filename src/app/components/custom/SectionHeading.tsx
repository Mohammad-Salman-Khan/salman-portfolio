export function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  sub?: string;
}) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 mb-4">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-indigo-500" />
        <p className="text-indigo-400 font-orbitron text-[10px] tracking-[0.3em] uppercase font-bold">
          {eyebrow}
        </p>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-indigo-500" />
      </div>
      <h2 className="font-orbitron text-4xl lg:text-5xl font-bold text-white dark:text-white">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          {accent}
        </span>
      </h2>
      {sub && (
        <p className="text-slate-500 mt-4 text-sm max-w-lg mx-auto leading-relaxed">
          {sub}
        </p>
      )}
    </div>
  );
}
