import { createFileRoute } from "@tanstack/react-router";
import { Services as ServicesSection } from "@/components/Services";
import { Process } from "@/components/Process";
import { IndustriesDiagram } from "@/components/IndustriesDiagram";
import { BackgroundVideo, VIDEO } from "@/components/BackgroundVideo";
import { Ship, Plane, Truck, Warehouse, ShieldCheck, Sparkles, Snowflake, FileCheck2 } from "lucide-react";
import oceanImg from "@/assets/cargo-ship.jpg";

const DEEP_DIVE = [
  {
    icon: Ship, mode: "OCEAN FREIGHT",
    title: "Containers, charter & project cargo",
    bullets: [
      "FCL & LCL across 600+ ports with twice-weekly sailings on flagship lanes",
      "Full vessel charter for project cargo, oversized loads, and emergency deployments",
      "Reefer monitoring with 30-second temperature, humidity & door-state telemetry",
      "AEO-certified customs filing with 96% pre-clearance success rate",
    ],
  },
  {
    icon: Plane, mode: "AIR CARGO",
    title: "Express, perishables & charter",
    bullets: [
      "Daily consolidations on 240+ trade lanes with guaranteed uplift agreements",
      "Pharma & life-sciences network — IATA CEIV-certified cold-chain handling",
      "Full freighter charter from Cessna Caravan to Boeing 747-8F",
      "On-board courier service for ultra-time-critical engineering and aerospace parts",
    ],
  },
  {
    icon: Truck, mode: "ROAD & RAIL",
    title: "Trucking, hazmat & intermodal",
    bullets: [
      "12,400 owned trucks plus 38,000 vetted partner units in our distributed fleet",
      "Hazmat, oversized & heavy-haul with route surveys and police escorts",
      "Trans-Eurasian rail (Chongqing → Duisburg) with daily departures and door delivery",
      "Last-mile network with same-day windows in 480 metro areas worldwide",
    ],
  },
  {
    icon: Warehouse, mode: "WAREHOUSING",
    title: "Fulfillment, bonded & cold storage",
    bullets: [
      "180 hubs with robotic put-away, pick-to-light and autonomous mobile robots",
      "Free-zone and bonded warehousing in 48 jurisdictions — duty-deferred storage",
      "Multi-temperature cold rooms from −40 °C deep-freeze to +25 °C ambient",
      "Native integrations: Shopify, SAP, Oracle, Salesforce, Magento, NetSuite",
    ],
  },
];

const VALUE_ADDS = [
  { icon: ShieldCheck, title: "Trade Compliance", desc: "AEO, C-TPAT, OEA, AAA — across 80 jurisdictions. Automated HS-code classification and duty optimisation." },
  { icon: Sparkles, title: "Carbon-Optimal Routing", desc: "Every quote shows a carbon-optimal alternative. Biofuel-blend default on partner ocean lanes." },
  { icon: Snowflake, title: "Cold-Chain Engineering", desc: "Validated lanes for pharma, fresh produce, and frozen seafood — temperature deviation alerts in <60 seconds." },
  { icon: FileCheck2, title: "Insurance & Claims", desc: "All-risk cargo insurance with 24-hour claim adjudication and direct reimbursement to your AP system." },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Charter Nexus Logistics" },
      { name: "description", content: "Ocean freight, air cargo, road & rail, smart warehousing, trade compliance — across 180+ countries." },
      { property: "og:title", content: "Services — Charter Nexus Logistics" },
      { property: "og:description", content: "Ocean, air, ground, warehousing, compliance and cold-chain — orchestrated end-to-end." },
      { property: "og:image", content: oceanImg },
      { name: "twitter:image", content: oceanImg },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="bg-background">
      {/* HERO with cinematic video */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <BackgroundVideo src={VIDEO.cityPort} poster={oceanImg} opacity={0.4} overlayClassName="from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">CAPABILITIES</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter">
            Every mode. <br /><span className="text-gradient-fire">Every mile.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            One operator. End-to-end orchestration across ocean, air, ground, warehousing, compliance and cold chain —
            wired into a single platform that sees every container, pallet and parcel in real time.
          </p>
        </div>
      </section>

      {/* Visual capability cards */}
      <ServicesSection />

      {/* Deep dive */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">SERVICE DEEP DIVE</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black tracking-tighter">
              What's actually <span className="text-gradient-fire">behind each mode.</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {DEEP_DIVE.map((d) => (
              <div key={d.mode} className="rounded-2xl border border-border bg-card p-7 hover:border-primary/40 hover:shadow-glow-soft transition">
                <div className="flex items-center gap-4 mb-5">
                  <div className="rounded-xl bg-primary/10 p-3 ring-1 ring-primary/30">
                    <d.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[0.55rem] tracking-[0.4em] uppercase text-primary font-black">{d.mode}</div>
                    <h3 className="mt-1 font-display text-xl font-black">{d.title}</h3>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {d.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries — full diagram */}
      <IndustriesDiagram variant="full" />

      {/* Value adds */}
      <section className="relative border-y border-border bg-card/40 bg-hatch py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">SPECIALISED CAPABILITIES</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black tracking-tighter">
              The hard parts <span className="text-gradient-fire">we make easy.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {VALUE_ADDS.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-background p-6">
                <v.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-lg font-black">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
    </main>
  );
}
