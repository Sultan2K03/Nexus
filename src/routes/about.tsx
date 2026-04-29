import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Globe2, Leaf, Heart, Target, Quote } from "lucide-react";
// import { BackgroundVideo } from "@/components/BackgroundVideo";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import commandImg from "@/assets/command-center.jpg";

const TIMELINE = [
  { y: "2008", t: "Founded in San Francisco", d: "Three former maritime engineers launch Charter Nexus with a single chartered Panamax vessel." },
  { y: "2012", t: "First 100 ports", d: "Network expands across South-East Asia and the Mediterranean. ISO 9001 certified." },
  { y: "2016", t: "Nexus Grid v1.0", d: "Proprietary orchestration platform replaces 14 legacy systems. Visibility becomes real-time." },
  { y: "2019", t: "1,000 employees", d: "Acquired Meridian Air Cargo. Adds 40 freighter slots per week into the network." },
  { y: "2022", t: "AEO + C-TPAT in 80 countries", d: "Trade-compliance arm becomes its own profit centre. AI customs clearance launches." },
  { y: "2025", t: "Today", d: "18,370 sensor-equipped containers, 1.2M shipments per year, 99.7% on-time across 180+ countries." },
];

const VALUES = [
  { icon: Target, title: "Surgical precision", desc: "We measure ourselves in basis points — a 0.3% slip is a Monday-morning incident review." },
  { icon: Heart, title: "Operator empathy", desc: "Most of our product team has stood on a cold dock at 04:00 chasing a missing manifest. We build for them." },
  { icon: Leaf, title: "Lower-carbon by default", desc: "Carbon-optimal routing on every quote, biofuel-blend default on partner lanes, transparent emissions reporting." },
];

const LEADERSHIP = [
  { name: "Marcus Chen", role: "Chief Executive", bio: "Co-founder. 22 years in maritime ops. Former Maersk Asia-Pacific." },
  { name: "Amara Okafor", role: "Chief Operating Officer", bio: "Ran Kuehne+Nagel's African network. Logistics PhD, MIT." },
  { name: "Diego Aliaga", role: "Chief Technology Officer", bio: "Built the original Nexus Grid. Ex-Palantir, ex-Stripe." },
  { name: "Yuki Tanabe", role: "Chief Compliance Officer", bio: "Former WCO senior advisor. AEO authority across 14 jurisdictions." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Charter Nexus Logistics" },
      { name: "description", content: "From a single chartered Panamax to 18,370 sensor-equipped containers across 180+ countries — the Charter Nexus story." },
      { property: "og:title", content: "About — Charter Nexus Logistics" },
      { property: "og:description", content: "From one ship to 18,370 containers — the Charter Nexus story." },
      { property: "og:image", content: commandImg },
      { name: "twitter:image", content: commandImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const story = useGsapReveal<HTMLElement>();
  const values = useGsapReveal<HTMLElement>();
  const team = useGsapReveal<HTMLElement>();

  return (
    <main className="bg-background pt-20">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 md:py-36">
        {/* <BackgroundVideo
          src="https://videos.pexels.com/video-files/3129957/3129957-uhd_3840_2160_25fps.mp4"
          poster={commandImg}
          opacity={0.3}
          overlayClassName="from-background/70 via-background/85 to-background"
        /> */}
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">ABOUT NEXUS</span>
            </div>
            <h1 className="font-display text-display-hero font-black tracking-tighter break-words">
              Built to move <br /><span className="text-gradient-fire">the impossible.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
              Charter Nexus is an independently-held global logistics operator. We engineer freight movements
              other carriers walk away from — hazmat, oversized, time-critical, multi-modal — and we do it with
              software, sensors, and a 4,200-strong team who believe a missed ETA is a personal insult.
            </p>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Pill icon={Globe2} top="180+" bot="Countries" />
              <Pill icon={Users} top="4,200" bot="Operators" />
              <Pill icon={Award} top="ISO 9001" bot="Certified" />
              <Pill icon={Heart} top="2008" bot="Founded" />
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section ref={story} className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
        <div className="relative mx-auto max-w-5xl px-5 md:px-6">
          <div className="mb-14 text-center">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>OUR JOURNEY</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              Seventeen years. <span className="text-gradient-fire">One mission.</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            <div className="space-y-10">
              {TIMELINE.map((m, i) => (
                <div
                  key={m.y}
                  data-reveal={i % 2 === 0 ? "left" : "right"}
                  data-delay={String(i * 0.06)}
                  className={`relative grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}
                >
                  <div className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:text-right" : "md:[direction:ltr]"}`}>
                    <div className="font-display text-3xl md:text-4xl font-black text-gradient-fire">{m.y}</div>
                    <h3 className="mt-2 font-display text-lg md:text-xl font-bold">{m.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{m.d}</p>
                  </div>
                  <div className="hidden md:block" />
                  <div className="absolute left-3 md:left-1/2 -translate-x-1/2 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section ref={values} className="relative border-y border-border bg-card/40 bg-hatch py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>VALUES</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              How we run <span className="text-gradient-fire">the floor.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <div key={v.title} data-reveal="up" data-delay={String(i * 0.08)} className="rounded-2xl border border-border bg-background p-7">
                <v.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-lg font-black">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section ref={team} className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>LEADERSHIP</span>
            <h2 className="mt-3 font-display text-display-xl font-black tracking-tighter break-words" data-reveal>
              The people <span className="text-gradient-fire">in the room.</span>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((p, i) => (
              <div key={p.name} data-reveal="up" data-delay={String(i * 0.06)} className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-gradient-black-red flex items-center justify-center">
                  <span className="font-display text-5xl font-black text-white/20">
                    {p.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-black">{p.name}</h3>
                <p className="text-[0.6rem] tracking-[0.3em] uppercase text-primary font-bold mt-1">{p.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="relative border-t border-border bg-card/40 py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-5 md:px-6 text-center">
          <Quote className="h-10 w-10 text-primary mx-auto" strokeWidth={1.5} />
          <blockquote className="mt-6 font-display text-2xl md:text-3xl font-medium leading-relaxed">
            We don't move boxes. We move <span className="text-gradient-fire">commitments.</span>
          </blockquote>
          <div className="mt-8 text-[0.6rem] tracking-[0.4em] uppercase text-muted-foreground font-bold">
            MARCUS CHEN · CEO & CO-FOUNDER
          </div>
        </div>
      </section>
    </main>
  );
}

function Pill({ icon: Icon, top, bot }: { icon: typeof Globe2; top: string; bot: string }) {
  return (
    <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-4">
      <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
      <div className="mt-2 font-display text-xl font-black text-gradient-fire">{top}</div>
      <div className="text-[0.55rem] tracking-[0.3em] uppercase text-muted-foreground mt-1">{bot}</div>
    </div>
  );
}
