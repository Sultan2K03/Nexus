import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Activity, Globe2, Shield, Zap } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleField } from "@/components/three/ParticleField";
import heroImg from "@/assets/hero-port-dark.jpg";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  scrollRef: React.MutableRefObject<number>;
}

const PORTS = [
  "SHANGHAI", "ROTTERDAM", "DUBAI", "SINGAPORE", "LOS ANGELES",
  "HAMBURG", "TOKYO", "SANTOS", "ANTWERP", "MUMBAI",
  "PIRAEUS", "BUSAN", "PORT KLANG", "GUANGZHOU", "NEW YORK",
];

export function Hero({ scrollRef }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      // Headline fade-on-scroll-out
      gsap.to(headlineRef.current, {
        y: -50,
        opacity: 0.2,
        scrollTrigger: {
          trigger: root.current,
          start: "20% top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden bg-background pt-24 flex items-center justify-center">
      {/* ── Background Layer ────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden">
        <div ref={bgRef} className="absolute -inset-[10%] will-change-transform">
          <img
            src={heroImg}
            alt="Logistics Terminal"
            className="h-full w-full object-cover opacity-40 grayscale-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background" />
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />
      </div>

      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <ParticleField />
      </div>

      {/* Animated scan line */}
      <div
        className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"
        style={{ animation: "scan-line 7s linear infinite" }}
      />

      {/* ── Main content (Centered) ─────────────────── */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pb-32">
        {/* Live pill */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full glass-red px-4 py-2 animate-float-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-[0.6rem] font-bold tracking-[0.35em] uppercase text-primary">
            LIVE · 4,218 SHIPMENTS IN TRANSIT
          </span>
        </div>

        {/* Headline - Sized down for professional "Established" look */}
        <h1
          ref={headlineRef}
          className="font-display font-black leading-[1.1] tracking-tight"
        >
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground animate-float-up" style={{ animationDelay: "0.1s" }}>
            POWERING MODERN,
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-fire animate-float-up" style={{ animationDelay: "0.22s" }}>
            LOGISTICS SOLUTIONS.
          </span>
        </h1>

        <p className="mt-8 mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground animate-float-up font-medium" style={{ animationDelay: "0.38s" }}>
          Charter Nexus orchestrates high-velocity trade across <span className="text-foreground">180+ countries</span>. 
          A sophisticated platform engineered for global reach, technical precision, and zero compromise.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-float-up" style={{ animationDelay: "0.52s" }}>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-red px-8 py-4 text-[0.7rem] font-black tracking-[0.3em] uppercase text-white shadow-glow hover:scale-105 transition-all duration-300"
          >
            REQUEST CHARTER
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/network"
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-[0.7rem] font-black tracking-[0.3em] uppercase text-foreground hover:bg-card transition-all duration-300"
          >
            EXPLORE NETWORK
          </Link>
        </div>

        {/* Quick stat pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 animate-float-up" style={{ animationDelay: "0.68s" }}>
          {[
            { icon: Globe2, label: "180+ Countries" },
            { icon: Activity, label: "99.7% On-Time" },
            { icon: Shield, label: "ISO Certified" },
            { icon: Zap, label: "AI Routing" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 backdrop-blur px-4 py-2 text-[0.65rem] font-bold text-muted-foreground"
            >
              <Icon className="h-3.5 w-3.5 text-primary" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* ── Marquee ticker ─────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-[#050505] text-white backdrop-blur-sm overflow-hidden">
        <div className="flex">
          <div className="marquee-track flex py-4">
            {[...PORTS, ...PORTS].map((port, i) => (
              <span key={i} className="inline-flex items-center gap-3 px-8 font-display text-[0.6rem] font-bold tracking-[0.45em] text-gradient-fire uppercase whitespace-nowrap">
                <span className="h-1 w-1 rounded-full bg-primary/50" />
                {port}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}