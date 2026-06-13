import { motion } from "framer-motion";
import shipImg from "@/assets/cargo-ship.jpg";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

const TESTIMONIALS = [
  {
    quote: "Charter Nexus transformed our European distribution network. Faster transit times and consistent delivery have strengthened our operations.",
    name: "Frank Anderson",
    role: "Head of Operations, European Food Co.",
    initials: "FA",
  },
  {
    quote: "They became a true logistics partner. Their real-time visibility and cold-chain precision make all the difference.",
    name: "Carla Jennings",
    role: "Supply Chain Director, FreshHarvest Foods",
    initials: "CJ",
  },
  {
    quote: "Their ability to scale during peak demand without compromising quality gives us a strategic advantage.",
    name: "Thierry Morel",
    role: "Logistics Manager, AgriNova Americas",
    initials: "TM",
  },
  {
    quote: "Their expertise in handling high-value electronics is unmatched. Every shipment has been smooth and secure.",
    name: "Derek Tanaka",
    role: "Operations Lead, Nextronix Components",
    initials: "DT",
  },
];

export function Testimonial() {
  const root = useGsapReveal<HTMLElement>();

  return (
    <section ref={root} className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Header */}
        <div className="mb-14 grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">TESTIMONIALS</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[0.95] tracking-tighter" data-reveal>
              Trusted by Global <br />Industry <span className="text-gradient-fire">Leaders.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:max-w-md" data-reveal>
            We deliver measurable impact across complex supply chains — improving speed, reliability,
            and operational efficiency for businesses worldwide.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          {/* Left: ship image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[500px] overflow-hidden rounded-2xl shadow-elegant"
          >
            <img
              src={shipImg}
              alt="Container ship at sea"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-3 py-1.5 border border-white/20">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[0.55rem] tracking-[0.35em] uppercase font-black">LIVE FLEET</span>
              </div>
              <span className="font-display text-xs tracking-[0.3em] uppercase font-black">240+ VESSELS</span>
            </div>
          </motion.div>

          {/* Right: 2x2 cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-glow-soft transition"
              >
                <p className="text-sm leading-relaxed text-foreground/90">
                  <span className="text-gradient-fire font-display text-2xl leading-none mr-1 align-top">"</span>
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-red text-white font-display text-xs font-black">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold">{t.name}</div>
                    <div className="text-[0.65rem] text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
