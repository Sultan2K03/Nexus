import { motion } from "framer-motion";
import { Ship, Plane, Truck, Warehouse } from "lucide-react";
import oceanImg from "@/assets/cargo-ship.jpg";
import airImg from "@/assets/air-cargo-dark.jpg";
import truckImg from "@/assets/truck-fleet-dark.jpg";
import warehouseImg from "@/assets/warehouse-dark.jpg";
const FLEET = [
  { title: "240+ Vessels", desc: "Including ULCV class container ships and project-cargo carriers.", img: oceanImg, tag: "MARITIME" },
  { title: "85 Aircraft", desc: "From Cessna Caravan freighters to Boeing 747-8F heavy lift.", img: airImg, tag: "AVIATION" },
  { title: "12,400 Trucks", desc: "Refrigerated, hazmat-certified and oversize-load fleet.", img: truckImg, tag: "GROUND" },
  { title: "180 Hubs", desc: "Robotically automated 24/7 fulfillment centers globally.", img: warehouseImg, tag: "STORAGE" },
];

export function Services() {
  return (
    <section id="fleet" className="relative py-20 bg-[#fafafa]">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-200/50 via-transparent to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header Section - Now fully responsive */}
        <div className="mb-20 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-3" data-reveal="left">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[0.6rem] tracking-[0.45em] uppercase text-primary font-black">CAPABILITIES</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black leading-[0.95] tracking-tighter" data-reveal>
            Every mode. <br /><span className="text-gradient-fire">Every mile.</span>
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed" data-reveal="up" data-delay="0.1">
            One operator. End-to-end. Whatever moves your business — we move it faster, smarter, and with zero blind spots.
          </p>
        </div>

        {/* Card Grid - Reduced gap on mobile for better fit */}
        <div className="grid gap-6 md:gap-8 sm:grid-cols-2">
          {FLEET.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative h-[380px] sm:h-[450px] lg:h-[500px] w-full cursor-pointer overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-white shadow-xl transition-all duration-500"
            >
              {/* Background with Parallax-style hover */}
              <div className="absolute inset-0">
                <motion.img
                  src={item.img}
                  alt={item.title}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  className="h-full w-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent opacity-90" />
              </div>

              {/* Tag Component - Smaller on mobile */}
              <div className="absolute left-5 top-5 md:left-8 md:top-8">
                <div className="flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 md:px-4 md:py-2 backdrop-blur-md shadow-sm border border-white/20">
                  <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-600" />
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-zinc-900">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Bottom Content Area */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-10">
                <h3 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2 transition-transform duration-500 group-hover:-translate-y-1">
                  {item.title}
                </h3>
                
                <div className="h-[2px] w-0 bg-red-600 transition-all duration-700 group-hover:w-16 md:group-hover:w-24 mb-4" />

                <p className="max-w-sm text-xs md:text-sm lg:text-base text-zinc-300 leading-relaxed opacity-90 transition-colors group-hover:text-white">
                  {item.desc}
                </p>
                
                {/* Desktop-only visual cue to keep mobile clean */}
                <div className="hidden md:flex mt-6 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  Technical Specs 
                  <div className="h-[1px] w-8 bg-red-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}