import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Search, Package, Warehouse, Plane, Ship, Truck, CheckCircle2, MapPin, Clock } from "lucide-react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

type Stage = {
  icon: typeof Package;
  label: string;
  location: string;
  time: string;
  status: "done" | "active" | "pending";
};

const STAGES: Stage[] = [
  { icon: Package, label: "Order Confirmed", location: "Shanghai, CN", time: "Apr 18 · 09:14", status: "done" },
  { icon: Warehouse, label: "Picked & Packed", location: "Shanghai DC", time: "Apr 19 · 14:02", status: "done" },
  { icon: Truck, label: "In Transit to Port", location: "Yangshan Port", time: "Apr 20 · 06:55", status: "done" },
  { icon: Ship, label: "On Vessel · MV Nexus Pacific", location: "Pacific Ocean · 31° N", time: "Apr 22 · 18:30", status: "active" },
  { icon: Plane, label: "Customs Clearance", location: "Long Beach, USA", time: "Est. May 4", status: "pending" },
  { icon: CheckCircle2, label: "Out for Delivery", location: "Los Angeles, CA", time: "Est. May 5", status: "pending" },
];

export function Tracking() {
  const root = useGsapReveal<HTMLElement>();
  const [trackingId, setTrackingId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const id = trackingId || "NX-7421-PAC";
  const showResult = submitted && trackingId.trim().length > 0;

  return (
    <section ref={root} id="track" className="relative overflow-hidden bg-card/40 py-24">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-25" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary" data-reveal>
            <span className="h-px w-8 bg-primary/40" /> LIVE TRACKING <span className="h-px w-8 bg-primary/40" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter leading-[0.95]" data-reveal>
            Where is my <span className="text-gradient-fire">cargo</span>?
          </h2>
          <p className="mt-6 text-base text-muted-foreground" data-reveal data-delay="0.1">
            Enter your AWB or Tracking ID to see real-time status and ETA across every leg of the journey.
          </p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); if (trackingId.trim()) setSubmitted(true); }}
          data-reveal="scale"
          data-delay="0.2"
          className="mx-auto mt-12 flex max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-card p-2 shadow-elegant sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 rounded-xl bg-background/60 px-4 py-3 border border-border">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={trackingId}
              onChange={(e) => { setTrackingId(e.target.value); setSubmitted(false); }}
              placeholder="e.g. NX-7421-PAC"
              className="w-full bg-transparent text-sm placeholder:text-muted-foreground/50 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-gradient-red px-8 py-3.5 text-[0.65rem] font-black tracking-[0.3em] uppercase text-white shadow-glow-soft hover:shadow-glow active:scale-95 transition"
          >
            TRACK SHIPMENT
          </button>
        </form>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-elegant"
            >
              <div className="grid grid-cols-1 gap-6 border-b border-border p-8 md:grid-cols-3">
                <Pill label="Tracking ID" value={id} />
                <Pill label="Current Status" value={
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> In Transit
                  </span>
                } />
                <Pill label="Est. Arrival" value={
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> May 5, 2026</span>
                } />
              </div>

              <div className="bg-background/30 p-8">
                <div className="relative space-y-6">
                  {STAGES.map((s, i) => {
                    const Icon = s.icon;
                    const isLast = i === STAGES.length - 1;
                    return (
                      <div key={i} className="relative flex gap-6">
                        {!isLast && (
                          <div className={`absolute left-5 top-10 h-full w-px ${s.status === "done" ? "bg-primary" : "bg-border"}`} />
                        )}
                        <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                          s.status === "done" ? "border-primary bg-primary text-white" :
                          s.status === "active" ? "border-primary bg-card text-primary shadow-glow" :
                          "border-border bg-card text-muted-foreground"
                        }`}>
                          <Icon className="h-4 w-4" />
                          {s.status === "active" && (<div className="absolute -inset-1.5 animate-ping rounded-full border border-primary/40" />)}
                        </div>
                        <div className="flex flex-1 flex-col pb-4">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-display text-base font-bold ${s.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>{s.label}</h4>
                            <span className="font-mono text-[10px] text-muted-foreground">{s.time}</span>
                          </div>
                          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" /> {s.location}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Pill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-[0.55rem] font-black uppercase tracking-[0.4em] text-muted-foreground">{label}</p>
      <div className="font-display text-lg font-bold">{value}</div>
    </div>
  );
}
