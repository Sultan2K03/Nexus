import { createFileRoute } from "@tanstack/react-router";
import { Globe2, Anchor, Plane, Train, Building2 } from "lucide-react";
// import { BackgroundVideo } from "@/components/BackgroundVideo";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import commandImg from "@/assets/command-center.jpg";

const REGIONS = [
  { region: "Asia Pacific", hub: "Singapore", ports: 142, airports: 28, hubs: 14, lead: "11 trade lanes" },
  { region: "Greater China", hub: "Shanghai", ports: 96, airports: 22, hubs: 11, lead: "Cross-Strait + BRI" },
  { region: "Europe", hub: "Rotterdam", ports: 124, airports: 24, hubs: 12, lead: "Schengen-wide" },
  { region: "Middle East & Africa", hub: "Jebel Ali", ports: 78, airports: 18, hubs: 8, lead: "Free-zone bonded" },
  { region: "Americas", hub: "Long Beach", ports: 116, airports: 22, hubs: 11, lead: "USMCA + Mercosur" },
  { region: "Oceania", hub: "Sydney", ports: 44, airports: 6, hubs: 4, lead: "Trans-Pacific" },
];

const LANES = [
  { from: "Shanghai", to: "Rotterdam", mode: "Sea", days: "28d", freq: "3×/wk" },
  { from: "Hong Kong", to: "Frankfurt", mode: "Air", days: "14h", freq: "2×/day" },
  { from: "Chongqing", to: "Duisburg", mode: "Rail", days: "16d", freq: "Daily" },
  { from: "Los Angeles", to: "Tokyo", mode: "Sea", days: "11d", freq: "5×/wk" },
  { from: "Mumbai", to: "Jebel Ali", mode: "Sea", days: "4d", freq: "Daily" },
  { from: "Santos", to: "Antwerp", mode: "Sea", days: "16d", freq: "2×/wk" },
];

export const Route = createFileRoute("/network")({
  head: () => ({
    meta: [
      { title: "Global Network — Charter Nexus Logistics" },
      { name: "description", content: "600+ ports, 120+ airports, 60 hubs across 6 regions — operated as one synchronised network." },
      { property: "og:title", content: "Global Network — Charter Nexus Logistics" },
      { property: "og:description", content: "600+ ports, 120+ airports, 60 hubs across 6 regions — synchronised in real time." },
      { property: "og:image", content: commandImg },
      { name: "twitter:image", content: commandImg },
    ],
  }),
  component: NetworkPage,
});

function NetworkPage() {
  const grid = useGsapReveal<HTMLElement>();
  const lanes = useGsapReveal<HTMLElement>();

  return (
    <main className="bg-background pt-20">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 md:py-36">
        {/* <BackgroundVideo
          src="https://videos.pexels.com/video-files/3129957/3129957-uhd_3840_2160_25fps.mp4"
          poster={commandImg}
          opacity={0.35}
          overlayClassName="from-background/70 via-background/80 to-background"
        /> */}
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">GLOBAL NETWORK</span>
          </div>
          <h1 className="font-display text-display-hero font-black tracking-tighter break-words">
            One grid. <br /><span className="text-gradient-fire">Every continent.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            6 regional command centres, 60 ground hubs, 600+ ports, and 120+ airports — each node wired into a single
            real-time orchestration platform. When something moves anywhere on earth, the Grid sees it within 30 seconds.
          </p>
        </div>
      </section>

      {/* REGION TABLE */}
      <section ref={grid} className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-12">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>REGIONAL DEPTH</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              Six regions. <span className="text-gradient-fire">One playbook.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r, i) => (
              <div
                key={r.region}
                data-reveal="up"
                data-delay={String(i * 0.06)}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-glow-soft"
              >
                <div className="flex items-center justify-between">
                  <Globe2 className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  <span className="text-[0.55rem] tracking-[0.35em] uppercase text-muted-foreground font-black">{r.lead}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-black">{r.region}</h3>
                <p className="mt-1 text-xs text-muted-foreground">HQ · <span className="text-foreground font-bold">{r.hub}</span></p>
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                  <Stat icon={Anchor} value={r.ports} label="Ports" />
                  <Stat icon={Plane} value={r.airports} label="Airports" />
                  <Stat icon={Building2} value={r.hubs} label="Hubs" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANES */}
      <section ref={lanes} className="relative border-y border-border bg-card/40 bg-hatch py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>FLAGSHIP LANES</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              Six corridors that <span className="text-gradient-fire">never sleep.</span>
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-background">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-border text-[0.55rem] font-black tracking-[0.35em] uppercase text-muted-foreground">
              <div className="col-span-3">ORIGIN</div>
              <div className="col-span-3">DESTINATION</div>
              <div className="col-span-2">MODE</div>
              <div className="col-span-2">TRANSIT</div>
              <div className="col-span-2 text-right">FREQUENCY</div>
            </div>
            {LANES.map((l, i) => (
              <div
                key={`${l.from}-${l.to}`}
                data-reveal="left"
                data-delay={String(i * 0.05)}
                className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-border last:border-0 items-center hover:bg-card/60 transition-colors"
              >
                <div className="col-span-6 md:col-span-3 font-display font-bold text-sm md:text-base">{l.from}</div>
                <div className="col-span-6 md:col-span-3 font-display font-bold text-sm md:text-base text-gradient-fire">→ {l.to}</div>
                <div className="col-span-4 md:col-span-2 flex items-center gap-2 text-xs">
                  {l.mode === "Sea" && <Anchor className="h-3.5 w-3.5 text-primary" />}
                  {l.mode === "Air" && <Plane className="h-3.5 w-3.5 text-primary" />}
                  {l.mode === "Rail" && <Train className="h-3.5 w-3.5 text-primary" />}
                  {l.mode}
                </div>
                <div className="col-span-4 md:col-span-2 font-mono text-xs text-foreground">{l.days}</div>
                <div className="col-span-4 md:col-span-2 md:text-right text-[0.6rem] tracking-[0.3em] uppercase text-muted-foreground font-bold">{l.freq}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Anchor; value: number; label: string }) {
  return (
    <div>
      <Icon className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} />
      <div className="mt-1 font-display text-lg font-black">{value}</div>
      <div className="text-[0.55rem] tracking-[0.3em] uppercase text-muted-foreground">{label}</div>
    </div>
  );
}
