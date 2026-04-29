import { createFileRoute } from "@tanstack/react-router";
import { Services as ServicesSection } from "@/components/Services";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import oceanImg from "@/assets/cargo-ship.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Charter Nexus Logistics" },
      { name: "description", content: "Ocean freight, air cargo, road & rail, and smart warehousing across 180+ countries." },
      { property: "og:title", content: "Services — Charter Nexus Logistics" },
      { property: "og:description", content: "Ocean freight, air cargo, road & rail, and smart warehousing across 180+ countries." },
      { property: "og:image", content: oceanImg },
      { name: "twitter:image", content: oceanImg },
    ],
  }),
  component: () => (
    <main className="bg-background pt-20">
      <section className="relative overflow-hidden bg-gradient-hero py-28 md:py-36">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">CAPABILITIES</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter">
            Every mode. <br /><span className="text-gradient-fire">Every mile.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
            One operator. End-to-end. From ocean charters to last-mile delivery, orchestrated by a single intelligent platform.
          </p>
        </div>
      </section>
      <ServicesSection />
      <Process />
      <Contact />
    </main>
  ),
});
