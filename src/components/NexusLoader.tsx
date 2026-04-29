import { useEffect, useState } from "react";

export function NexusLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2600;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(100, ((now - start) / duration) * 100);
      setProgress(Math.floor(p));
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        setTimeout(() => setHidden(true), 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (hidden) return null;

  const letters = "NEXUS".split("");

  return (
    <div
      className={`nexus-loader${done ? " hidden" : ""}`}
      aria-hidden={done}
    >
      <div className="loader-glow" />

      {/* Spinning rings */}
      <div className="relative mb-10 h-36 w-36 md:h-44 md:w-44">
        {/* Outer static ring */}
        <div className="absolute inset-0 rounded-full border border-white/10" />
        {/* Primary ring */}
        <div
          className="absolute inset-2 rounded-full border-2 border-transparent animate-nexus-ring"
          style={{
            borderTopColor: "oklch(0.55 0.22 25)",
            borderRightColor: "oklch(0.55 0.22 25 / 0.3)",
          }}
        />
        {/* Secondary ring */}
        <div
          className="absolute inset-5 rounded-full border border-transparent animate-nexus-ring-r"
          style={{ borderBottomColor: "oklch(0.55 0.22 25 / 0.6)" }}
        />
        {/* Pulse dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="h-3 w-3 rounded-full animate-nexus-pulse"
            style={{ background: "oklch(0.55 0.22 25)", boxShadow: "0 0 20px oklch(0.55 0.22 25 / 0.8)" }}
          />
        </div>
        {/* Progress arc overlay */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="46"
            fill="none"
            stroke="oklch(0.55 0.22 25)"
            strokeWidth="1.5"
            strokeDasharray={`${progress * 2.89} 289`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 0.15s ease" }}
          />
        </svg>
      </div>

      {/* Tag */}
      <div
        className="mb-3 animate-letter-rise text-[0.6rem] tracking-[0.65em] uppercase"
        style={{ color: "oklch(0.55 0.22 25 / 0.7)", animationDelay: "0.05s" }}
      >
        CHARTER
      </div>

      {/* NEXUS letters */}
      <div className="flex">
        {letters.map((l, i) => (
          <span
            key={i}
            className="animate-letter-rise font-display text-5xl font-black md:text-7xl"
            style={{
              animationDelay: `${0.15 + i * 0.08}s`,
              background: "linear-gradient(135deg, oklch(0.42 0.22 25), oklch(0.65 0.27 25))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {l}
          </span>
        ))}
      </div>

      <div
        className="mt-2 animate-letter-rise text-[0.6rem] tracking-[0.55em] uppercase"
        style={{ color: "oklch(0.7 0 0 / 0.5)", animationDelay: "0.65s" }}
      >
        L O G I S T I C S
      </div>

      {/* Progress bar */}
      <div className="mt-12 w-64 max-w-[75vw]">
        <div className="h-[1.5px] w-full overflow-hidden" style={{ background: "oklch(0.3 0 0)" }}>
          <div
            className="h-full transition-[width] duration-150 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, oklch(0.42 0.22 25), oklch(0.65 0.27 25))",
            }}
          />
        </div>
        <div
          className="mt-3 flex justify-between font-mono text-[0.6rem] tracking-widest"
          style={{ color: "oklch(0.5 0 0)" }}
        >
          <span>INITIALIZING SYSTEMS</span>
          <span style={{ color: "oklch(0.55 0.22 25)" }}>{String(progress).padStart(3, "0")}%</span>
        </div>
      </div>
    </div>
  );
}