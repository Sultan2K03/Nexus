import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { FleetShowcase } from "@/components/FleetShowcase";
import { Contact } from "@/components/Contact";
import truckImg from "@/assets/truck-fleet-dark.jpg";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet — Charter Nexus Logistics" },
      { name: "description", content: "18,370 sensor-equipped containers, tanks, and flatracks tracked to the meter." },
      { property: "og:title", content: "Fleet — Charter Nexus Logistics" },
      { property: "og:description", content: "18,370 sensor-equipped containers, tanks, and flatracks tracked to the meter." },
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
    <main className="bg-background pt-20">
      {/* <section className="relative overflow-hidden bg-gradient-hero py-28 md:py-36">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">OUR FLEET</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter">
            Engineered for <br /><span className="text-gradient-fire">extreme cargo.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
            18,370 sensor-equipped containers, tanks, and flatracks — every one tracked to the meter, every second of every voyage.
          </p>
        </div>
      </section> */}
      <FleetShowcase scrollRef={scrollRef} />
      <Contact />
    </main>
  );
}
