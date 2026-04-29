import { Anchor, Plane, Shield, BarChart3 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Globe3D } from "@/components/three/Globe3D";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

interface NetworkSectionProps {
  scrollRef: React.MutableRefObject<number>;
}

export function NetworkSection({ scrollRef }: NetworkSectionProps) {
  const root = useGsapReveal<HTMLElement>();

  return (
    <section ref={root} id="network" className="relative overflow-hidden border-y border-border py-20 bg-card/30">
      <div className="absolute inset-0 bg-gradient-glow opacity-50" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">GLOBAL NETWORK</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black leading-[0.95] tracking-tighter" data-reveal>
            A network as <span className="text-gradient-fire">relentless</span> as your supply chain.
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed" data-reveal data-delay="0.1">
            Real-time orchestration across 180+ countries, 600+ ports, and 120+ airports — all visible
            in one dashboard. Predictive ETA, automated customs, AI-powered anomaly detection.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5">
            {[
              { icon: Anchor, label: "600+ Ports", sub: "Sea hubs" },
              { icon: Plane, label: "120+ Airports", sub: "Air cargo" },
              { icon: Shield, label: "Tier-4 Security", sub: "C-TPAT certified" },
              { icon: BarChart3, label: "Predictive AI", sub: "ETA accuracy 99.7%" },
            ].map((f, i) => (
              <div key={i} data-reveal="up" data-delay={String(0.15 + i * 0.06)} className="flex items-start gap-3 rounded-xl border border-border bg-background/60 backdrop-blur p-4 hover:border-primary/40 transition">
                <div className="rounded-lg bg-primary/10 p-2.5 ring-1 ring-primary/30">
                  <f.icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-bold">{f.label}</div>
                  <div className="text-[0.6rem] tracking-widest uppercase text-muted-foreground mt-0.5">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <Link to="/network" data-reveal data-delay="0.4" className="mt-10 inline-flex items-center gap-2 text-[0.65rem] font-black tracking-[0.4em] uppercase text-primary hover:gap-4 transition-all">
            EXPLORE THE GRID →
          </Link>
        </div>

        <div data-reveal="scale" className="relative h-[480px] lg:h-[560px]">
          <div className="absolute inset-0 rounded-2xl border border-border bg-card/40 backdrop-blur shadow-elegant overflow-hidden">
            <div className="absolute inset-0 bg-gradient-glow" />
            <Globe3D scrollRef={scrollRef} />

            <div className="pointer-events-none absolute left-4 top-4 glass rounded-lg px-3 py-2">
              <div className="text-[0.55rem] font-black tracking-[0.3em] text-primary">● NEXUS GRID v4.2</div>
              <div className="mt-1 text-[0.55rem] font-mono text-muted-foreground">SYNC 99.98%</div>
            </div>
            <div className="pointer-events-none absolute right-4 top-4 glass rounded-lg px-3 py-2 text-right">
              <div className="text-[0.55rem] font-black tracking-[0.3em] text-muted-foreground uppercase">ROUTES ACTIVE</div>
              <div className="mt-1 font-display text-2xl font-black text-gradient-fire">2,481</div>
            </div>
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between font-mono text-[0.55rem]">
              <span className="glass rounded px-2 py-1 text-muted-foreground">UP 99.99%</span>
              <span className="glass-red rounded px-2 py-1 text-primary flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> LIVE</span>
              <span className="glass rounded px-2 py-1 text-muted-foreground">12ms</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
