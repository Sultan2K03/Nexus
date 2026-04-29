import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Animates every child with `data-reveal` (and optional variants
 * `data-reveal="left|right|scale|fade"`) inside the returned ref
 * the moment the section enters the viewport.
 *
 *   const ref = useGsapReveal<HTMLDivElement>();
 *   <section ref={ref}>
 *     <h2 data-reveal>Headline</h2>
 *     <p data-reveal="left">Body</p>
 *   </section>
 */
export function useGsapReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
      items.forEach((el) => {
        const variant = el.dataset.reveal || "up";
        const from: gsap.TweenVars = { opacity: 0 };
        if (variant === "up" || variant === "") from.y = 60;
        if (variant === "left") from.x = -60;
        if (variant === "right") from.x = 60;
        if (variant === "scale") from.scale = 0.9;

        gsap.from(el, {
          ...from,
          duration: 1.1,
          ease: "power3.out",
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * Simple count-up animation triggered when the element scrolls into view.
 */
export function useCountUp(targetRef: React.RefObject<HTMLElement | null>, end: number, options: { duration?: number; suffix?: string; prefix?: string } = {}) {
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: end,
      duration: options.duration ?? 2,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
      onUpdate: () => {
        el.textContent = `${options.prefix ?? ""}${Math.floor(obj.val).toLocaleString()}${options.suffix ?? ""}`;
      },
    });
    return () => { tween.kill(); };
  }, [targetRef, end, options.duration, options.suffix, options.prefix]);
}
