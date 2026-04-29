import { createFileRoute } from "@tanstack/react-router";
import { Tracking } from "@/components/Tracking";
import { Activity, Bell, Database, ShieldCheck, Eye } from "lucide-react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

const FEATURES = [
  { icon: Activity, title: "30-second telemetry", desc: "Position, temperature, shock, and door-state pushed to the Grid every 30 seconds — globally." },
  { icon: Bell, title: "Predictive alerts", desc: "ETA recalculated every minute. Slip notifications sent to your team before the customer notices." },
  { icon: Database, title: "API & webhooks", desc: "GraphQL & REST endpoints, signed webhooks, native Salesforce / SAP / Oracle connectors." },
  { icon: ShieldCheck, title: "Tamper-evident chain", desc: "Each event signed and chained. SOC-2 audited, ISO 27001, GDPR-compliant." },
  { icon: Eye, title: "Visual dashboards", desc: "Live world-map, heat overlays, exception queues, and SLA performance — for ops and execs." },
];

const FAQ = [
  { q: "How accurate is the ETA?", a: "Our model blends AIS vessel data, port congestion, and 8 years of historical lane performance. Mean ETA error is ±42 minutes for sea and ±9 minutes for air." },
  { q: "Can I track shipments not booked through Nexus?", a: "Yes. The Visibility tier lets you onboard third-party carriers via EDI, API, or AIS pull — we normalise the events into a single feed." },
  { q: "What happens if a sensor goes offline?", a: "The Beacon buffers up to 7 days of events on-device. On reconnect, it syncs the full timeline. Persistent outages trigger a manual investigation workflow." },
];

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Live Tracking — Charter Nexus Logistics" },
      { name: "description", content: "Real-time shipment visibility — 30-second telemetry, predictive ETA, signed events, and exec dashboards." },
      { property: "og:title", content: "Live Tracking — Charter Nexus Logistics" },
      { property: "og:description", content: "Real-time visibility — 30s telemetry, predictive ETA, signed events." },
    ],
  }),
  component: TrackingPage,
});

function TrackingPage() {
  const features = useGsapReveal<HTMLElement>();
  const faq = useGsapReveal<HTMLElement>();

  return (
    <main className="bg-background pt-20">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 md:py-36">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-glow opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">VISIBILITY PLATFORM</span>
          </div>
          <h1 className="font-display text-display-hero font-black tracking-tighter break-words">
            Where is my <br /><span className="text-gradient-fire">cargo, exactly.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            The Nexus Visibility Platform turns 14 telemetry channels into a single source of truth — a live, queryable stream
            of every vessel, container, and pallet you have in motion, anywhere on earth.
          </p>
        </div>
      </section>

      {/* Live tracker widget */}
      <Tracking />

      {/* FEATURES */}
      <section ref={features} className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>WHAT YOU GET</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              Five capabilities. <span className="text-gradient-fire">One pane of glass.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                data-reveal="up"
                data-delay={String(i * 0.06)}
                className="rounded-2xl border border-border bg-card p-7 hover:border-primary/40 hover:shadow-glow-soft transition"
              >
                <div className="rounded-xl bg-primary/10 p-3 ring-1 ring-primary/30 inline-flex">
                  <f.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-display text-lg font-black">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faq} className="relative border-t border-border bg-card/40 bg-hatch py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <div className="mb-12 text-center">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>FAQ</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              Honest <span className="text-gradient-fire">answers.</span>
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <details
                key={f.q}
                data-reveal="up"
                data-delay={String(i * 0.05)}
                className="group rounded-xl border border-border bg-background p-5 open:border-primary/40 open:shadow-glow-soft transition"
              >
                <summary className="cursor-pointer list-none font-display text-base md:text-lg font-bold flex items-center justify-between">
                  {f.q}
                  <span className="ml-4 text-primary text-2xl font-light leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
