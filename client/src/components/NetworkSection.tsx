import { Anchor, Plane, Shield, BarChart3 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BackgroundVideo, VIDEO } from "@/components/BackgroundVideo";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

interface NetworkSectionProps {
  scrollRef: React.MutableRefObject<number>;
}

export function NetworkSection({ scrollRef: _scrollRef }: NetworkSectionProps) {
  const root = useGsapReveal<HTMLElement>();

  return (
    <section ref={root} id="network" className="relative overflow-hidden border-y border-border py-24 bg-card">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-30" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[0.65rem] tracking-[0.4em] uppercase text-accent font-bold">GLOBAL NETWORK</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.0] tracking-tight" data-reveal>
            One network. <span className="text-gradient-fire">Every lane.</span>
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed" data-reveal data-delay="0.1">
            Real-time orchestration across 180+ countries, 600+ ports and 120+ airports — visible in
            a single dashboard. Predictive ETAs, automated customs, AI-powered exception handling.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5">
            {[
              { icon: Anchor, label: "600+ Ports", sub: "Sea hubs" },
              { icon: Plane, label: "120+ Airports", sub: "Air cargo" },
              { icon: Shield, label: "Tier-4 Security", sub: "C-TPAT certified" },
              { icon: BarChart3, label: "Predictive AI", sub: "ETA accuracy 99.7%" },
            ].map((f, i) => (
              <div key={i} data-reveal="up" data-delay={String(0.15 + i * 0.06)} className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 hover:border-primary/40 transition shadow-card">
                <div className="rounded-lg bg-primary/10 p-2.5 ring-1 ring-primary/20">
                  <f.icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">{f.label}</div>
                  <div className="text-[0.65rem] tracking-wider uppercase text-muted-foreground mt-0.5">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <Link to="/network" data-reveal data-delay="0.4" className="mt-10 inline-flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.3em] uppercase text-primary hover:gap-4 transition-all">
            EXPLORE THE NETWORK →
          </Link>
        </div>

        <div data-reveal="scale" className="relative h-[420px] md:h-[520px] rounded-2xl border border-border bg-background shadow-elegant overflow-hidden">
          {/* Cinematic globe video */}
          <BackgroundVideo src={VIDEO.globe} opacity={0.7} overlayClassName="from-transparent via-background/10 to-background/40" />
          {/* HUD overlay */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex justify-between text-[0.6rem] font-mono uppercase tracking-[0.3em] text-muted-foreground">
            <span>LIVE GRID</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              4,218 ACTIVE
            </span>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 text-[0.6rem] font-mono uppercase tracking-[0.2em]">
            <div className="rounded-md bg-card/90 backdrop-blur px-2 py-1.5 border border-border">
              <div className="text-muted-foreground">SEA</div><div className="font-bold text-foreground">2,841</div>
            </div>
            <div className="rounded-md bg-card/90 backdrop-blur px-2 py-1.5 border border-border">
              <div className="text-muted-foreground">AIR</div><div className="font-bold text-foreground">932</div>
            </div>
            <div className="rounded-md bg-card/90 backdrop-blur px-2 py-1.5 border border-border">
              <div className="text-muted-foreground">LAND</div><div className="font-bold text-foreground">445</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
