import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { NetworkSection } from "@/components/NetworkSection";
import { FleetShowcase } from "@/components/FleetShowcase";
import { Process } from "@/components/Process";
import { Tracking } from "@/components/Tracking";
import { Testimonial } from "@/components/Testimonial";
import { Contact } from "@/components/Contact";
import heroImg from "@/assets/hero-port-dark.jpg";
// import { CTA } from "@/components/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charter Nexus Logistics — Global Freight, Engineered" },
      { name: "description", content: "Premium global logistics across 180+ countries. Sea, air, land — orchestrated by AI. Real-time tracking, 99.7% on-time delivery." },
      { property: "og:title", content: "Charter Nexus Logistics — Global Freight, Engineered" },
      { property: "og:description", content: "Premium global logistics across 180+ countries. Sea, air, land — orchestrated by AI." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Landing,
});

function Landing() {
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative bg-background">
      <Hero scrollRef={scrollRef} />
      <Stats />
      <Services />
      <NetworkSection scrollRef={scrollRef} />
      <FleetShowcase scrollRef={scrollRef} />
      <Process />
      <Tracking />
      <Testimonial />
      {/* <CTA /> */}
      <Contact />
    </main>
  );
}
