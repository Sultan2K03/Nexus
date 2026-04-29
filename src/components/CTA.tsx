import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export function CTA() {
  return (
    // Section keeps the dark background
    <section id="contact" className="relative overflow-hidden bg-zinc-950 py-32">
      {/* Adjusted overlays for dark mode depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black" />
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-10" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // Card changed from 'bg-white' to a softer 'bg-zinc-100'
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-100 p-12 text-zinc-900 shadow-2xl md:p-20"
        >
          {/* Subtle glow accents adjusted for subtle light card surface */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-primary">— Let's move</div>
              <h2 className="font-display text-5xl font-bold tracking-tighter text-zinc-900 md:text-6xl">
                Charter your<br />next <span className="text-primary">shipment.</span>
              </h2>
              {/* Softer body text color */}
              <p className="mt-6 max-w-md text-lg text-zinc-700">
                Get an instant quote, dedicated routing engineer, and real-time visibility — across air, sea, and ground.
              </p>

              <a
                href="mailto:hello@charternexus.com"
                // Adjusted button and text contrast for softer background
                className="group mt-10 inline-flex items-center gap-3 rounded-full bg-zinc-900 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-zinc-50 transition-all hover:bg-zinc-800 hover:scale-105"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="space-y-6 border-t border-zinc-300 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              {[
                { icon: Mail, label: "Email", value: "hello@charternexus.com" },
                { icon: Phone, label: "24/7 Operations", value: "+1 (800) 632-NEXUS" },
                { icon: MapPin, label: "HQ", value: "Rotterdam · Singapore · Houston" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  {/* Subtle icon container adjustments */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-200 text-primary">
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500">{c.label}</div>
                    <div className="font-display text-lg font-semibold text-zinc-900">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}