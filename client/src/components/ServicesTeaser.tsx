import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Ship, Plane, Truck, Warehouse, ArrowRight } from "lucide-react";

/**
 * Concise homepage teaser for capabilities.
 * Full version with photos lives at /services.
 */
const ITEMS = [
  { icon: Ship, title: "Ocean Freight", desc: "FCL, LCL, charter & project cargo across 600+ ports." },
  { icon: Plane, title: "Air Cargo", desc: "Express, charter and temperature-controlled air freight." },
  { icon: Truck, title: "Road & Rail", desc: "Hazmat, oversized, refrigerated, and last-mile fleets." },
  { icon: Warehouse, title: "Smart Warehousing", desc: "180 robotic fulfillment hubs operating 24/7." },
];

export function ServicesTeaser() {
  return (
    <section className="relative overflow-hidden bg-background py-15">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">CAPABILITIES</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[0.95] tracking-tighter">
              Every mode. <span className="text-gradient-fire">Every mile.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:max-w-md">
            One operator orchestrating ocean, air, ground, and storage — through a single intelligent platform.
            Explore each capability in depth on our services page.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-glow-soft transition"
            >
              <div className="rounded-xl bg-primary/10 p-3 ring-1 ring-primary/30 inline-flex">
                <it.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg font-black">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
              <div className="mt-5 flex items-center gap-1.5 text-[0.6rem] tracking-[0.3em] uppercase text-primary font-bold opacity-0 group-hover:opacity-100 transition">
                Learn more <ArrowRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-[0.7rem] tracking-[0.3em] font-black uppercase hover:border-primary/50 hover:text-primary transition"
          >
            Explore all services <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
