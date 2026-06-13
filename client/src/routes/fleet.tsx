import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { FleetShowcase } from "@/components/FleetShowcase";
import { BackgroundVideo, VIDEO } from "@/components/BackgroundVideo";
import { Ship, Plane, Truck, Container, Thermometer, Cpu, Battery, Satellite } from "lucide-react";
import truckImg from "@/assets/truck-fleet-dark.jpg";

const FLEET_BREAKDOWN = [
  { icon: Ship, count: "240+", title: "Vessels", sub: "ULCV, Panamax, Reefer & multi-purpose carriers" },
  { icon: Plane, count: "85", title: "Aircraft", sub: "From Cessna Caravan to 747-8F freighters" },
  { icon: Truck, count: "12,400", title: "Trucks", sub: "Owned units across 6 regions, 38k partner fleet" },
  { icon: Container, count: "18,370", title: "Smart Containers", sub: "Sensor-equipped, real-time telemetry on every box" },
];

const TECH = [
  { icon: Satellite, title: "Beacon-G3 Telemetry", desc: "Each container ships with a Beacon-G3 module: dual-LTE/Iridium satellite, GPS-RTK, 3-axis accelerometer, internal & external thermistors, humidity, and door-state reed switch." },
  { icon: Cpu, title: "On-Device ML", desc: "Edge inference detects anomalous handling — drops over 0.6 g, sustained tilt, door-open in transit — and pushes alerts before they reach the back-office." },
  { icon: Battery, title: "5-Year Battery", desc: "Solar-assisted Li-ion pack with adaptive sampling. Persists 7 days of buffered events through satellite-only outages and polar runs." },
  { icon: Thermometer, title: "Validated Cold Chain", desc: "PQ/IQ/OQ-certified reefer monitoring for pharma. Excursion alerts in under 60 seconds with automated re-routing recommendations." },
];

const SUSTAINABILITY = [
  { metric: "−42%", label: "CO₂e per ton-km vs. 2020 baseline" },
  { metric: "100%", label: "Biofuel-blend on partner ocean lanes by 2027" },
  { metric: "1,200", label: "EV last-mile units in service today" },
  { metric: "0", label: "Single-use plastic in our packaging system" },
];

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet & Equipment — Charter Nexus Logistics" },
      { name: "description", content: "240+ vessels, 85 aircraft, 12,400 trucks, 18,370 sensor-equipped containers — every asset tracked to the meter." },
      { property: "og:title", content: "Fleet & Equipment — Charter Nexus Logistics" },
      { property: "og:description", content: "Inside our fleet: vessels, aircraft, trucks and the sensor stack we wrap around them." },
      { property: "og:image", content: truckImg },
      { name: "twitter:image", content: truckImg },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const scrollRef = useRef(0);
  useEffect(() => {
    const onScroll = () => { scrollRef.current = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="bg-background">
      {/* HERO */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <BackgroundVideo src={VIDEO.highway} poster={truckImg} opacity={0.4} overlayClassName="from-background/70 via-background/80 to-background" />
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">FLEET & EQUIPMENT</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter">
            Engineered for <br /><span className="text-gradient-fire">extreme cargo.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            Owned, operated, and instrumented. Every vessel, aircraft, truck and container in our fleet streams telemetry
            to the same orchestration platform — so cargo never falls between the cracks of a partner network.
          </p>
        </div>
      </section>

      {/* Breakdown */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET_BREAKDOWN.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="rounded-xl bg-primary/10 p-3 ring-1 ring-primary/30 inline-flex">
                <f.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <div className="mt-5 font-display text-4xl md:text-5xl font-black text-gradient-fire">{f.count}</div>
              <div className="mt-1 font-display text-base font-black">{f.title}</div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <FleetShowcase scrollRef={scrollRef} />

      {/* Sensor stack */}
      <section className="relative border-y border-border bg-card/40 bg-hatch py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">THE BEACON STACK</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black tracking-tighter">
              Every box <span className="text-gradient-fire">is a sensor.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground max-w-xl">
              The Beacon-G3 telematics module ships pre-installed in every owned container and clamps onto partner units
              in under 90 seconds. It is the foundation of our 30-second visibility guarantee.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TECH.map((t) => (
              <div key={t.title} className="rounded-2xl border border-border bg-background p-6">
                <t.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-lg font-black">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">SUSTAINABILITY</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black tracking-tighter">
              Lower-carbon <span className="text-gradient-fire">by design.</span>
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUSTAINABILITY.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-7">
                <div className="font-display text-4xl md:text-5xl font-black text-gradient-fire">{s.metric}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
