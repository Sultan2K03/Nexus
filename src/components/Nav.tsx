import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "/services" as const },
  { label: "Fleet", href: "/fleet" as const },
  { label: "Network", href: "/network" as const },
  { label: "Tracking", href: "/tracking" as const },
  { label: "About", href: "/about" as const },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile on route change
  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-background/80 border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-xl bg-gradient-red blur-md opacity-70 group-hover:opacity-100 transition" />
              <div className="absolute inset-[2px] rounded-lg bg-background flex items-center justify-center border border-primary/30">
                <span className="font-display text-[10px] font-black text-gradient-fire">CN</span>
              </div>
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="font-display text-xs tracking-[0.4em] font-black uppercase text-gradient-fire">
                CHARTER
              </p>
              <p className="font-display text-[9px] tracking-[0.45em] text-muted-foreground uppercase">
                NEXUS
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="relative text-[0.7rem] tracking-[0.25em] uppercase font-bold text-muted-foreground hover:text-foreground transition group"
                activeProps={{ className: "text-foreground" }}
              >
                {item.label}
                <span className="absolute left-0 -bottom-2 h-px w-0 bg-gradient-red transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.65rem] tracking-[0.25em] font-black uppercase text-white bg-gradient-red shadow-glow-soft hover:shadow-glow hover:scale-105 active:scale-95 transition"
            >
              Get Quote <ArrowRight size={12} />
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden h-10 w-10 flex items-center justify-center rounded-xl border border-border bg-card hover:border-primary/60 transition"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed inset-y-0 right-0 z-[101] w-[88vw] max-w-sm bg-background border-l border-border flex flex-col"
            >
              <div className="flex justify-between items-center px-6 py-5 border-b border-border">
                <p className="font-display text-[0.65rem] tracking-[0.4em] font-black text-gradient-fire">MENU</p>
                <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
              </div>
              <nav className="flex-1 p-6 space-y-2">
                {[{ label: "Home", href: "/" as const }, ...NAV_LINKS].map((item, i) => (
                  <motion.div key={item.label}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setOpen(false)}
                      className="flex justify-between items-center px-4 py-4 rounded-xl text-sm font-semibold tracking-wide hover:bg-card border border-transparent hover:border-border transition"
                      activeProps={{ className: "bg-card border-primary/30 text-foreground" }}
                    >
                      {item.label}
                      <ArrowRight size={14} className="text-primary" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-6 border-t border-border">
                <Link to="/contact" onClick={() => setOpen(false)}
                  className="w-full flex justify-center items-center gap-2 py-4 rounded-xl text-white text-[0.7rem] tracking-[0.3em] font-black bg-gradient-red shadow-glow"
                >
                  REQUEST CHARTER <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
