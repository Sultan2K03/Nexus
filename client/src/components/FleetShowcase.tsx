import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface FleetShowcaseProps {
  scrollRef: React.MutableRefObject<number>;
}

const FLEET = [
  { 
    id: "01",
    label: "Standard Dry Container", 
    spec: "20' / 40' / 40HC", 
    count: "12,400",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: "02",
    label: "Refrigerated Reefer", 
    spec: "−30°C to +30°C", 
    count: "3,200",
    image: "https://images.unsplash.com/photo-1590242251460-2381283e7287?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: "03",
    label: "Open-Top & Flat-Rack", 
    spec: "Oversized cargo", 
    count: "1,850",
    image: "https://images.unsplash.com/photo-1494412574743-0194849a6431?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: "04",
    label: "Hazmat Tank", 
    spec: "IMDG certified", 
    count: "920",
    image: "https://images.unsplash.com/photo-1516513813158-971c26b270a4?auto=format&fit=crop&q=80&w=600" 
  },
];

export function FleetShowcase({ scrollRef }: FleetShowcaseProps) {
  const root = useGsapReveal<HTMLElement>();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section 
      ref={root} 
      id="fleet" 
      className="relative border-y border-border py-20 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header Section */}
        <div className="mb-12">
          <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">OUR FLEET</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black leading-[0.95] tracking-tighter" data-reveal>
            Engineered for <br /><span className="text-gradient-fire">extreme cargo.</span>
          </h2>
        </div>

        {/* Fleet List */}
        <div className="border-t border-white/10">
          {FLEET.map((row, i) => (
            <div
              key={row.label}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 py-8 md:py-14 transition-all duration-500 hover:bg-white/[0.01] cursor-pointer"
            >
              
              {/* Tilted Image Reveal */}
              <div 
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hidden lg:block
                  ${hoveredIndex === i 
                    ? "opacity-100 scale-100 rotate-[-4deg] visible" 
                    : "opacity-0 scale-90 rotate-0 invisible"
                  }`}
              >
                <div className="w-56 h-72 overflow-hidden rounded-sm border-[12px] border-white/10 backdrop-blur-xl shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
                   <img 
                    src={row.image} 
                    alt={row.label} 
                    className={`w-full h-full object-cover transition-all duration-1000 ${hoveredIndex === i ? 'grayscale-0 scale-110' : 'grayscale'}`}
                   />
                </div>
              </div>

              {/* Left Side: Number + Title */}
              <div className="relative z-10 flex items-start gap-4 md:gap-10">
                <span className="font-mono text-[0.6rem] md:text-xs text-primary/50 font-bold pt-1 md:pt-4 tracking-widest">
                  {row.id}
                </span>
                <div>
                  <div className="relative z-10">
                    <div className="font-display text-xl md:text-3xl font-bold group-hover:translate-x-2 transition-transform duration-300">
                      {row.label}
                    </div>
                    <div className="text-[0.6rem] md:text-[0.7rem] tracking-[0.2em] md:tracking-[0.3em] uppercase text-muted-foreground mt-1">
                      {row.spec}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Data + Button (Aligned in same row on mobile) */}
              <div className="flex items-center justify-between md:justify-end gap-4 md:gap-16 mt-6 md:mt-0 relative z-10">
                
                {/* Stats */}
                <div className="flex flex-col items-start md:items-end">
                  <div className="font-display text-xl md:text-4xl text-gradient-fire transition-all leading-none">
                    {row.count}
                  </div>
                  <span className="text-[0.45rem] md:text-[0.5rem] tracking-[0.1em] md:tracking-[0.2em] text-muted-foreground uppercase font-black mt-1">
                    Active Units
                  </span>
                </div>

                {/* Advanced Button: Smaller for Mobile */}
                <div className="flex items-center gap-2 md:gap-3 bg-primary text-white pl-4 pr-1 py-1 md:pl-6 md:pr-2 md:py-2 rounded-full text-[0.5rem] md:text-[0.65rem] font-black uppercase tracking-[0.1em] group-hover:scale-105 group-hover:shadow-glow transition-all duration-300">
                  <span>Explore</span>
                  <div className="flex items-center justify-center w-6 h-6 md:w-9 md:h-9 bg-white text-black rounded-full transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4" strokeWidth={3} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Meta Section */}
        <Link 
          to="/fleet" 
          data-reveal 
          data-delay="0.5" 
          className="mt-12 inline-flex items-center gap-2 text-[0.6rem] md:text-[0.65rem] font-black tracking-[0.4em] uppercase text-primary hover:gap-4 transition-all"
        >
          VIEW FULL FLEET →
        </Link>
      </div>
    </section>
  );
}