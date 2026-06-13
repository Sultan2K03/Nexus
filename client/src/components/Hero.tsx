import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Anchor, Globe2, Shield, Zap, PlayCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundVideo, VIDEO } from "@/components/BackgroundVideo";
import { useAuthModal } from "@/components/AuthModal";
import heroImg from "@/assets/hero-port-dark.jpg";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  scrollRef: React.MutableRefObject<number>;
}

const BRANDS = {
  "HAPAG-LLOYD": "1.png",
  "CMA-CGM": "2.png",
  "MAERSK": "3.png",
  "ONE": "4.jpeg",
    "SCI": "5.jpeg",
    "MSC": "6.jpeg",
    "HMM": "7.jpeg",
    "YANG-MING": "8.jpeg",
    "ESL": "9.jpeg",
    "RCL": "10.jpeg",
    "WAN-HAI": "11.jpeg",
    "AIR-INDIA": "12.jpeg",
    "ETIHAD": "13.jpeg",
    "SAUDI-ARABIA": "14.jpeg",
    "AF-KLM": "15.jpeg",
    "KOREAN-AIR": "16.jpeg",
    "VIETNAM-AIRLINES": "17.jpeg",
    "LUFTHANSA-AIRLINES": "18.jpeg",
  };

export function Hero({ scrollRef: _scrollRef }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const auth = useAuthModal();

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.to(headlineRef.current, {
        y: -60,
        opacity: 0.2,
        scrollTrigger: { trigger: root.current, start: "20% top", end: "bottom top", scrub: 0.8 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden pt-24 flex items-center justify-center">
      {/* Cinematic video backdrop */}
      <BackgroundVideo
        src={VIDEO.containerShip}
        poster={heroImg}
        
        
      />
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center pb-32">
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full glass-navy px-4 py-2 animate-float-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-primary">
            LIVE · 4,218 SHIPMENTS IN TRANSIT
          </span>
        </div>

        <h1 ref={headlineRef} className="font-display font-extrabold leading-[1.05] tracking-tight">
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground animate-float-up" style={{ animationDelay: "0.1s" }}>
            Global Freight Movement
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-fire animate-float-up" style={{ animationDelay: "0.22s" }}>
            Powered by Precision.
          </span>
        </h1>

        <p className="mt-8 mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground animate-float-up" style={{ animationDelay: "0.38s" }}>
          AI-orchestrated logistics across <span className="text-foreground font-semibold">ocean, air, rail, and road</span> in 180+ countries —
          with 30-second telemetry, automated customs, and accountable last-mile delivery.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-float-up" style={{ animationDelay: "0.52s" }}>
          <button
            onClick={() => auth.open("register")}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-red px-8 py-4 text-[0.7rem] font-bold tracking-[0.25em] uppercase text-white shadow-glow-soft hover:shadow-glow transition-all duration-300"
          >
            Start shipping
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <Link
            to="/tracking"
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 backdrop-blur px-8 py-4 text-[0.7rem] font-bold tracking-[0.25em] uppercase text-foreground hover:border-primary/40 hover:bg-card transition-all duration-300"
          >
            <PlayCircle className="h-4 w-4 text-primary" />
            Watch a shipment
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3 animate-float-up" style={{ animationDelay: "0.68s" }}>
          {[
            { icon: Globe2, label: "180+ Countries" },
            { icon: Anchor, label: "600+ Ports" },
            { icon: Shield, label: "ISO 9001 / AEO" },
            { icon: Zap, label: "99.7% On-Time" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 backdrop-blur px-4 py-2 text-[0.7rem] font-semibold text-muted-foreground"
            >
              <Icon className="h-3.5 w-3.5 text-primary" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border text-foreground overflow-hidden shadow-sm bg-background">
        <div className="flex w-full select-none overflow-hidden">
          
          {/* Marquee Track Container */}
          <div className="marquee-track flex items-center animate-marquee whitespace-nowrap py-4">
            {Object.entries(BRANDS).map(([brandName, fileName], index) => (
              <div
                key={index}
                className="inline-flex items-center gap-3.5 mx-8 shrink-0 group transition-all duration-300 hover:opacity-80"
              >
                {/* Logo Container with subtle shadow & alignment */}
                <div className="h-9 w-full overflow-hidden flex items-center justify-center">
                  <img
                    src={`/assets/brands/${fileName}`}
                    alt={`${brandName} logo`}
                    className="h-full w-full object-cover object-center img-fluid"
                  />
                </div>
                
                {/* Brand Name Typography */}
                {/* <span className="font-sans text-[0.68rem] font-bold tracking-[0.25em] text-muted-foreground uppercase antialiased transition-colors group-hover:text-foreground">
                  {brandName}
                </span> */}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

function DataTile({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="rounded-xl border border-border bg-card/80 backdrop-blur-md px-4 py-3 shadow-elegant min-w-[160px]">
      <div className="text-[0.55rem] tracking-[0.35em] uppercase text-muted-foreground font-bold">{label}</div>
      <div className="mt-1 font-display text-2xl font-black text-gradient-fire">{value}</div>
      <div className="text-[0.55rem] tracking-[0.3em] uppercase text-primary font-bold">{trend}</div>
    </div>
  );
}
