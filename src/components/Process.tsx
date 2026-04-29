import { CheckCircle2 } from "lucide-react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

const STEPS = [
  { n: "01", title: "Quote & Plan", desc: "Instant pricing across modes with AI-optimized routing." },
  { n: "02", title: "Pickup & Customs", desc: "Door-to-door collection with automated customs clearance." },
  { n: "03", title: "Live Tracking", desc: "Centimeter-grade GPS, condition sensors, exception alerts." },
  { n: "04", title: "Delivered", desc: "Proof-of-delivery, audit trail, and unified invoicing." },
];

export function Process() {
  const root = useGsapReveal<HTMLElement>();
  return (
    <section ref={root} className="relative border-y border-border bg-card/40 py-32 bg-hatch">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">HOW IT WORKS</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-black leading-[0.95] tracking-tighter" data-reveal>
              Four steps. <br /><span className="text-gradient-fire">Zero friction.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground leading-relaxed" data-reveal>
            From quote to delivery, the entire journey is orchestrated through a single command interface.
          </p>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-4 rounded-2xl overflow-hidden border border-border">
          {STEPS.map((s, i) => (
            <div
              key={i}
              data-reveal="up"
              data-delay={String(i * 0.1)}
              className="group relative overflow-hidden bg-background p-8 transition-all hover:bg-card"
            >
              <div className="font-display text-7xl text-gradient-fire transition-colors group-hover:text-primary/50">
                {s.n}
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <CheckCircle2 className="mt-6 h-5 w-5 text-primary" strokeWidth={1.5} />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
