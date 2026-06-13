import { motion } from "framer-motion";
import { Car, Factory, Cpu, ShoppingBag, HeartPulse, FlaskConical, Globe2 } from "lucide-react";

const INDUSTRIES = [
  { icon: Car, title: "AUTOMOTIVE", desc: "From factory floor to final delivery, we streamline automotive supply chains with speed, accuracy, and just-in-time efficiency." },
  { icon: Cpu, title: "TECHNOLOGY", desc: "We connect global production with distribution through agile, tech-enabled logistics designed for fast-moving electronics." },
  { icon: HeartPulse, title: "HEALTHCARE", desc: "Specialized logistics solutions ensuring safe, temperature-controlled, and regulation-compliant delivery of critical healthcare products." },
  { icon: Factory, title: "INDUSTRIAL", desc: "Handling large-scale and high-demand operations with logistics strategies that keep your supply chain efficient and resilient." },
  { icon: ShoppingBag, title: "CONSUMER", desc: "From warehouses to retail shelves, we ensure your products reach customers quickly, reliably, and at scale." },
  { icon: FlaskConical, title: "CHEMICALS", desc: "Compliant and secure transportation of chemical goods with strict adherence to safety and regulatory standards." },
];

interface Props {
  variant?: "full" | "compact";
}

export function IndustriesDiagram({ variant = "full" }: Props) {
  // 3 left + 3 right
  const left = INDUSTRIES.slice(0, 3);
  const right = INDUSTRIES.slice(3, 6);

  return (
    <section className="relative overflow-hidden bg-background py-15">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">INDUSTRIES WE SERVE</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black leading-[0.95] tracking-tighter">
            Tailored logistics for <span className="text-gradient-fire">every sector.</span>
          </h2>
          {variant === "full" && (
            <p className="mt-5 text-base leading-relaxed text-muted-foreground max-w-xl">
              Six core industries. One operating model. We embed our orchestration platform into your supply chain
              and adapt the playbook to your sector's compliance, cadence, and care requirements.
            </p>
          )}
        </div>

        {/* Diagram */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 md:gap-6">
          {/* Left column */}
          <div className="space-y-10 md:space-y-16">
            {left.map((it, i) => (
              <Node key={it.title} industry={it} side="left" delay={i * 0.1} />
            ))}
          </div>

          {/* Center hub */}
          <div className="order-first md:order-none flex justify-center">
            <CenterHub />
          </div>

          {/* Right column */}
          <div className="space-y-10 md:space-y-16">
            {right.map((it, i) => (
              <Node key={it.title} industry={it} side="right" delay={i * 0.1} />
            ))}
          </div>

          {/* Decorative connecting lines (desktop only) */}
          <svg
            className="pointer-events-none absolute inset-0 hidden md:block"
            viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden
            style={{top: 0, left: 0, width: "100%", height: "100%"}}
          >
            {[120, 400, 680].map((y, i) => (
              <g key={`l${i}`}>
                <path d={`M 240 ${y} Q 360 ${y} 460 400`} stroke="currentColor" strokeWidth="1" fill="none" className="text-primary/30" strokeDasharray="3 4" />
                <circle cx="350" cy={y * 0.5 + 200} r="3" className="fill-primary/60" />
              </g>
            ))}
            {[120, 400, 680].map((y, i) => (
              <g key={`r${i}`}>
                <path d={`M 760 ${y} Q 640 ${y} 540 400`} stroke="currentColor" strokeWidth="1" fill="none" className="text-primary/30" strokeDasharray="3 4" />
                <circle cx="650" cy={y * 0.5 + 200} r="3" className="fill-primary/60" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function Node({ industry, side, delay }: { industry: typeof INDUSTRIES[number]; side: "left" | "right"; delay: number }) {
  const Icon = industry.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay, duration: 0.6 }}
      className={`flex items-start gap-4 ${side === "right" ? "md:flex-row-reverse md:text-right" : ""}`}
    >
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-md" />
        <div className="relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-background border-2 border-dashed border-primary/40 ring-4 ring-primary/5">
          <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary" strokeWidth={1.6} />
        </div>
      </div>
      <div className="flex-1 max-w-xs">
        <h3 className="font-display text-base md:text-lg font-black tracking-[0.18em]">{industry.title}</h3>
        <p className="mt-2 text-xs md:text-sm leading-relaxed text-muted-foreground">{industry.desc}</p>
      </div>
    </motion.div>
  );
}

function CenterHub() {
  return (
    <div className="relative flex h-44 w-44 md:h-56 md:w-56 items-center justify-center">
      {/* Rotating ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-3 rounded-full border border-primary/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
      {/* Pulsing glow */}
      <div className="absolute inset-6 rounded-full bg-gradient-fire opacity-15 blur-xl animate-pulse" />
      {/* Inner badge */}
      <div className="relative z-10 flex h-28 w-28 md:h-36 md:w-36 flex-col items-center justify-center rounded-full bg-background border border-border shadow-elegant">
        <Globe2 className="h-6 w-6 md:h-7 md:w-7 text-primary" strokeWidth={1.5} />
        <div className="mt-1 font-display text-[0.6rem] md:text-xs font-black tracking-[0.25em] uppercase text-gradient-fire text-center">
          CHARTER<br />NEXUS
        </div>
        <div className="text-[0.5rem] md:text-[0.55rem] tracking-[0.35em] uppercase text-muted-foreground mt-1">
          25+ YRS
        </div>
      </div>
    </div>
  );
}
