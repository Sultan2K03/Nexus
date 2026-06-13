import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, ArrowRight, LogIn, UserPlus, Download } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useAuthModal } from "@/components/AuthModal";
import nexusLogo from "@/assets/nexus-logo.png";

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
  const auth = useAuthModal();

  // Scroll visibility change listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body background scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close mobile on route change
  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={nexusLogo} className="w-20 object-contain" alt="Logo" />
          </Link>

          {/* Desktop Navigation */}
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

          <div className="flex items-center gap-2 md:gap-3">
            <LanguageSwitcher compact />
            
            {/* Desktop Actions */}
            <button onClick={() => auth.open("login")} className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[0.65rem] tracking-[0.25em] font-black uppercase text-foreground border border-border hover:border-primary/50 hover:text-primary transition">
              <LogIn size={12} /> Login
            </button>
            
            <button onClick={() => auth.open("brochure")} className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.65rem] tracking-[0.25em] font-black uppercase text-white bg-gradient-red shadow-glow-soft hover:shadow-glow hover:scale-105 active:scale-95 transition">
              <Download size={12} /> Brochure
            </button>

            <button onClick={() => auth.open("register")} className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.65rem] tracking-[0.25em] font-black uppercase text-white bg-gradient-red shadow-glow-soft hover:shadow-glow hover:scale-105 active:scale-95 transition">
              <UserPlus size={12} /> Sign up
            </button>

            {/* Mobile Menu Button */}
            <button onClick={() => setOpen(true)} className="lg:hidden h-10 w-10 flex items-center justify-center rounded-xl border border-border bg-card hover:border-primary/60 transition" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-100 bg-black/60 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            
            <motion.div 
              initial={{ x: "100%" }} 
              animate={{ x: 0 }} 
              exit={{ x: "100%" }} 
              transition={{ type: "spring", stiffness: 300, damping: 32 }} 
              className="fixed inset-y-0 right-0 z-101 w-[88vw] max-w-sm bg-gradient-to-b from-background via-background/95 to-card border-l border-border shadow-2xl flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex justify-between items-center px-6 py-5 border-b border-border/60 shrink-0">
                <div className="flex flex-col gap-0.5">
                  <p className="font-display text-[0.65rem] tracking-[0.4em] font-black text-gradient-fire uppercase">Navigation</p>
                  <p className="text-[0.65rem] text-muted-foreground">Explore Nexus Network</p>
                </div>
                <button onClick={() => setOpen(false)} className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-card transition">
                  <X size={16} />
                </button>
              </div>
              
              {/* Central Nav Links Section */}
              <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1.5 custom-scrollbar">
                {[{ label: "Home", href: "/" as const }, ...NAV_LINKS].map((item, i) => (
                  <motion.div 
                    key={item.label} 
                    initial={{ opacity: 0, x: 50 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ type: "spring", stiffness: 260, damping: 25, delay: i * 0.05 }}
                  >
                    <Link 
                      to={item.href} 
                      onClick={() => setOpen(false)} 
                      className="relative flex justify-between items-center px-4 py-3.5 rounded-xl text-[0.8rem] font-bold tracking-wide text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent hover:border-border/40 transition-all duration-200 group" 
                      // Whole box turns red when active using bg-gradient-red
                      activeProps={{ className: "bg-gradient-red text-white font-black border-transparent shadow-glow-soft" }}
                    >
                      {/* Left Side Content Wrapper */}
                      <div className="flex items-center gap-2.5">
                        {/* Status Beacon - Shows only when link is active */}
                        <span className="hidden group-[.text-white]:flex relative h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60"></span>
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform duration-200 group-[.text-white]:group-hover:translate-x-0">{item.label}</span>
                      </div>

                      <ArrowRight size={14} className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all duration-200 group-[.text-white]:text-white group-[.text-white]:group-hover:text-white" />
                    </Link>
                  </motion.div>
                ))}
              </div>
              
              {/* Fixed Bottom Action Section */}
              <div className="p-5 bg-background/50 backdrop-blur-md border-t border-border/60 shrink-0 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => { setOpen(false); auth.open("login"); }} 
                    className="flex justify-center items-center gap-2 py-3 rounded-xl border border-border bg-card/60 hover:bg-card text-[0.7rem] tracking-[0.2em] font-black transition-all active:scale-98"
                  >
                    <LogIn size={13} className="text-muted-foreground" /> LOGIN
                  </button>
                  <button 
                    onClick={() => { setOpen(false); auth.open("brochure"); }} 
                    className="flex justify-center items-center gap-2 py-3 rounded-xl border border-border bg-card/60 hover:bg-card text-[0.7rem] tracking-[0.2em] font-black transition-all active:scale-98"
                  >
                    <Download size={13} className="text-muted-foreground" /> BROCHURE
                  </button>
                </div>

                <button 
                  onClick={() => { setOpen(false); auth.open("register"); }} 
                  className="w-full flex justify-center items-center gap-2 py-3.5 rounded-xl text-white text-[0.7rem] tracking-[0.25em] font-black bg-gradient-red shadow-glow-soft hover:shadow-glow transition-all active:scale-98"
                >
                  CREATE ACCOUNT <UserPlus size={13} />
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}