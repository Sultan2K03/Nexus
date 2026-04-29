import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import commandImg from "@/assets/command-center.jpg";

const TESTIMONIALS = [
  {
    quote: "Charter Nexus didn't just move our cargo — they redesigned our supply chain.",
    highlight: "99.8% on-time over 18 months.",
    author: "ELENA VARGAS",
    role: "VP SUPPLY CHAIN · MERIDIAN INDUSTRIES",
  },
  {
    quote: "The real-time visibility and hazmat handling are unmatched in the industry.",
    highlight: "Zero compliance incidents.",
    author: "MARCUS CHEN",
    role: "DIRECTOR OF LOGISTICS · AETHER TECH",
  },
  {
    quote: "Scaling our European distribution was seamless thanks to their regional fleet.",
    highlight: "40% reduction in lead times.",
    author: "SARAH JENKINS",
    role: "COO · GLOBAL RETAIL GROUP",
  },
];

export function Testimonial() {
  const root = useGsapReveal<HTMLElement>();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section ref={root} className="relative overflow-hidden py-32 border-y border-white/5">
      {/* Background Layer */}
      <div className="absolute inset-0">
        <img src={commandImg} alt="" className="h-full w-full object-cover opacity-10 grayscale" loading="lazy" />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/90 to-background" />
      </div>
      
      {/* Aesthetic Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0 px-4">
                <div className="mx-auto max-w-4xl text-center">
                  <div className="mb-6 font-display text-6xl md:text-8xl text-primary/30 font-black leading-none select-none">
                    "
                  </div>
                  
                  <blockquote className="font-display text-2xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
                    {t.quote}
                    <span className="block mt-4 text-gradient-fire">{t.highlight}</span>
                  </blockquote>

                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="h-px w-8 bg-primary/50" />
                    <div className="text-center">
                      <div className="font-display text-sm md:text-base font-black tracking-widest uppercase">
                        {t.author}
                      </div>
                      <div className="text-[0.55rem] md:text-[0.6rem] tracking-[0.4em] uppercase text-muted-foreground mt-2 opacity-70">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Navigation Dots */}
        <div className="mt-16 flex justify-center gap-3">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`group relative h-1 transition-all duration-500 ${
                selectedIndex === i ? "w-12 bg-primary" : "w-6 bg-white/10 hover:bg-white/20"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            >
              <span className={`absolute -top-4 left-0 text-[10px] font-mono transition-opacity duration-500 ${
                selectedIndex === i ? "opacity-100 text-primary" : "opacity-0"
              }`}>
                0{i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}