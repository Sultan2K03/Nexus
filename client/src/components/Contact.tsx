import { useState } from "react";
import { MapPin, Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

const CONTACT_INFO = [
  { icon: Phone, label: "+91 7860386520", sub: "24/7 Operations Desk" },
  { icon: Mail, label: "operations1@nexuslogisticsgroup.in", sub: "Priority Response" },
  { icon: MapPin, label: "CBD Belapur, Navi Mumbai - 400614, INDIA · HQ", sub: "Global Infrastructure" },
];

export function Contact() {
  const root = useGsapReveal<HTMLElement>();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1100);
  };

  return (
    <section ref={root} id="contact" className="relative border-t border-border bg-background py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-30" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <div className="mb-6 inline-flex items-center gap-3" data-reveal="left">
            <span className="h-0.5 w-8 bg-primary" />
            <span className="text-[0.6rem] font-black tracking-[0.45em] uppercase text-primary">DIRECT PROTOCOL</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter" data-reveal>
            MOVE WHAT <br /><span className="text-gradient-fire">MATTERS.</span>
          </h2>
          <p className="mt-8 max-w-sm text-base leading-relaxed text-muted-foreground" data-reveal data-delay="0.1">
            Zero friction logistics. Submit your cargo parameters and our automated routing engine will generate a quote within 4 hours.
          </p>

          <div className="mt-14 space-y-8">
            {CONTACT_INFO.map((c, i) => (
              <div key={i} data-reveal="left" data-delay={String(0.2 + i * 0.08)} className="flex items-center gap-5 group">
                <div className="flex h-12 w-12 items-center justify-center border border-border bg-card transition-colors group-hover:border-primary/60">
                  <c.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight">{c.label}</div>
                  <div className="text-[0.55rem] tracking-[0.3em] uppercase text-muted-foreground mt-1">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal="scale">
          <form onSubmit={handleSubmit} className="relative border border-border bg-card p-8 md:p-12 shadow-elegant rounded-2xl">
            <div className="absolute top-0 right-0 h-32 w-32 bg-primary/15 blur-[60px] rounded-full -z-0" />
            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center border-2 border-primary bg-primary/10 rounded-full">
                  <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={2} />
                </div>
                <h3 className="font-display text-2xl font-black uppercase tracking-tight">Request Logged</h3>
                <p className="mt-4 max-w-xs text-sm text-muted-foreground leading-relaxed">
                  Data transmission successful. Our operations team is reviewing your charter parameters.
                </p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-[0.6rem] font-black tracking-[0.4em] uppercase text-primary hover:underline">
                  NEW REQUEST
                </button>
              </div>
            ) : (
              <div className="relative space-y-7">
                <div className="grid gap-7 md:grid-cols-2">
                  <Field label="Client Name" type="text" placeholder="Full Name" required />
                  <Field label="Corporate Email" type="email" placeholder="email@company.com" required />
                </div>
                <div className="grid gap-7 md:grid-cols-2">
                  <Field label="Origin" type="text" placeholder="Port / City" />
                  <Field label="Destination" type="text" placeholder="Port / City" />
                </div>
                <div className="space-y-3">
                  <label className="text-[0.55rem] font-black tracking-[0.4em] uppercase text-muted-foreground">
                    Cargo Dimensions & Classification
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Type, weight, hazardous class, special requirements..."
                    className="w-full border-b border-border bg-transparent py-3 text-sm transition-colors placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden bg-gradient-red py-5 text-[0.65rem] font-black tracking-[0.5em] uppercase text-white shadow-glow-soft transition-all hover:shadow-glow disabled:opacity-50 rounded-md"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {loading ? "TRANSMITTING..." : "INITIALIZE QUOTE"}
                    {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />}
                  </span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="text-[0.55rem] font-black tracking-[0.4em] uppercase text-muted-foreground">{label}</label>
      <input {...rest} className="w-full border-b border-border bg-transparent py-3 text-sm transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none" />
    </div>
  );
}
