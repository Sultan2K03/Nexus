import { useEffect, useRef } from "react";
import { Globe2, Package, Clock, Zap } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Stats() {
  const root = useGsapReveal<HTMLElement>();
  return (
    <section ref={root} className="relative border-y border-border bg-card/40 bg-hatch">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
        <Stat icon={Globe2} value={180} suffix="+" label="Countries Served" />
        <Stat icon={Package} value={4.2} suffix="M" label="Tons Moved Yearly" decimals={1} />
        <Stat icon={Clock} value={99.7} suffix="%" label="On-Time Delivery" decimals={1} />
        <Stat icon={Zap} value={24} suffix="/7" label="Live Operations" />
      </div>
    </section>
  );
}

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;
function Stat({
  icon: Icon, value, suffix = "", label, decimals = 0,
}: {
  icon: IconType;
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: value,
      duration: 2.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" },
      onUpdate: () => {
        el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
      },
    });
    return () => { tween.kill(); };
  }, [value, suffix, decimals]);

  return (
    <div data-reveal className="group p-8 md:p-12 hover:bg-card/60 transition-colors">
      <Icon className="mb-5 h-6 w-6 text-primary" strokeWidth={1.5} />
      <div ref={ref} className="font-display text-4xl md:text-5xl font-black text-gradient-fire">
        0{suffix}
      </div>
      <div className="mt-3 text-[0.6rem] tracking-[0.35em] uppercase text-muted-foreground font-bold">{label}</div>
    </div>
  );
}
