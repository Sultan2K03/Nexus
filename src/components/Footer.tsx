import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  const cols = [
    {
      title: "Services",
      links: [
        { label: "Ocean Freight", href: "/services" as const },
        { label: "Air Cargo", href: "/services" as const },
        { label: "Road & Rail", href: "/services" as const },
        { label: "Warehousing", href: "/services" as const },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" as const },
        { label: "Network", href: "/network" as const },
        { label: "Fleet", href: "/fleet" as const },
        { label: "Contact", href: "/contact" as const },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-[#050505] pt-24 text-white">
      {/* Background Large Text Decor */}
      <div className="pointer-events-none absolute bottom-[-12%] left-1/2 -translate-x-1/2 select-none">
        <h1 className="font-display text-[22vw] font-black leading-none tracking-tighter text-gradient-fire opacity-[0.3]">
          NEXUS
        </h1>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="h-12 w-12 border-2 border-primary bg-primary/10 flex items-center justify-center">
              <span className="font-display text-xs font-black text-primary">CN</span>
            </div>
            <div className="leading-none">
              <div className="font-display text-2xl font-black tracking-tighter">
                CHARTER <span className="text-gradient-fire">NEXUS</span>
              </div>
              <div className="mt-1.5 text-[0.55rem] font-bold tracking-[0.4em] text-white/40 uppercase">
                Global Logistics Network
              </div>
            </div>
          </Link>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/50 font-medium">
            Engineering the future of freight. 18,370 sensor-equipped containers, 600+ ports,
            120+ airports — orchestrated by a single AI command platform.
          </p>
          <div className="mt-10 flex gap-4">
            {[Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="group flex h-10 w-10 items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/10"
              >
                <Icon className="h-4 w-4 text-white/40 transition-colors group-hover:text-primary" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 lg:col-span-7">
          {cols.map((c) => (
            <div key={c.title} className="space-y-7">
              <h4 className="text-[0.6rem] font-black tracking-[0.4em] uppercase text-white border-l-2 border-primary pl-3">
                {c.title}
              </h4>
              <ul className="space-y-4 text-xs font-bold text-white/40">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="flex items-center gap-2 hover:text-primary transition-colors group">
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 border-t border-white/5 bg-white/[0.02] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 md:flex-row">
          <div className="text-[0.55rem] font-bold tracking-[0.3em] text-white/30 uppercase">
            © {year} CHARTER NEXUS LOGISTICS · ALL RIGHTS RESERVED
          </div>
          <div className="flex items-center gap-6 text-[0.55rem] font-black tracking-[0.3em] uppercase">
            <a href="#" className="text-white/30 hover:text-primary transition">Privacy</a>
            <a href="#" className="text-white/30 hover:text-primary transition">Terms</a>
            <div className="flex items-center gap-2 text-white border-l border-white/10 pl-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              GLOBAL HQ
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}