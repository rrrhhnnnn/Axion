import { useState } from "react";
import GridBackground from "../components/GridBackground";
import { Toaster, toast } from 'sonner';

const thesis = [
  "Long-horizon research program — not a product cycle.",
  "Capital allocated to compute, talent, and internal runtimes.",
  "Strategic partners over financial-only investors.",
  "Quarterly research briefings under NDA.",
];

const snapshot = [
  { v: "04", l: "Core Research Verticals" },
  { v: "11+", l: "Active Experiments" },
  { v: "03", l: "Pilot Conversations" },
  { v: "v0.4", l: "Internal OS Build" },
];

export default function Investors() {
  // Removed the broken useToast() hook
  const [form, setForm] = useState({ name: "", org: "", email: "", thesis: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    
    if (!form.name || !form.email) {
      // Updated to use the Sonner toast format
      toast.error("Missing fields: Please provide your name and email.");
      return;
    }

    // Success notification using Sonner[cite: 5]
    toast.success("Inquiry received: The founding team will respond within ~5 working days.");
    setForm({ name: "", org: "", email: "", thesis: "" });
  };

  return (
    <main className="pt-32">
      {/* Positioned Toaster at the top level of the component[cite: 5] */}
      <Toaster richColors position="bottom-right" />
      
      <section className="relative py-16">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">/ INVESTORS</div>
          <h1 className="hero-h1 text-white max-w-5xl">
            Scaling autonomous intelligence requires <span className="font-serif-italic text-slate-300">aligned</span> capital.
          </h1>
          <p className="mt-8 max-w-2xl text-slate-400 text-[15px] leading-relaxed">
            We are seeking strategic partners and investors to scale our AI infrastructure and research capabilities globally.
          </p>
        </div>
      </section>

      {/* INVESTMENT THESIS SECTION */}
      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">01 — Investment Thesis</div>
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="section-h2 text-white">
                Building the <span className="font-serif-italic text-slate-300">substrate</span> the autonomous era will stand on.
              </h2>
              <p className="mt-6 text-slate-400 text-[15px] leading-relaxed max-w-2xl">
                Capital at Axion is deployed against a single, disciplined thesis: that intelligence at scale will be won by teams treating it as infrastructure — not a feature.
              </p>
              <ul className="mt-10 space-y-4">
                {thesis.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-slate-200 text-[15px]">
                    <span className="mt-2 w-1 h-1 rounded-full bg-sky-400/70 shrink-0"></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-5">
              <div className="border border-white/8 rounded-md bg-[#080b11]/60 p-8">
                <div className="grid grid-cols-2 gap-px bg-white/5 -m-2 rounded overflow-hidden">
                  {snapshot.map((s) => (
                    <div key={s.l} className="bg-[#080b11] p-6 min-h-[130px] flex flex-col justify-between">
                      <div className="text-white text-[38px] font-light leading-none tracking-tight">{s.v}</div>
                      <div className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between text-[12px] text-slate-400">
                  <div>Traction snapshot · Q4</div>
                  <div className="font-mono text-[10.5px] tracking-[0.18em]">Under NDA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">02 — Contact for Investment</div>
          <h2 className="section-h2 text-white">Begin a conversation with the <span className="font-serif-italic text-slate-300">lab.</span></h2>
          
          <div className="mt-14 grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="border border-white/8 rounded-md p-6 bg-[#080b11]/50">
                <div className="font-mono text-[10.5px] tracking-[0.22em] text-slate-500">Direct Correspondence</div>
                <div className="mt-3 text-white text-[18px]">
                  <a href="mailto:invest@axion.ai" className="underline underline-offset-4 decoration-white/20 hover:decoration-white">invest@axion.ai</a>
                </div>
              </div>
            </div>

            <form onSubmit={onSubmit} className="col-span-12 lg:col-span-7 border border-white/8 rounded-md bg-[#080b11]/50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                <Field label="Organisation" value={form.org} onChange={(v) => setForm({ ...form, org: v })} />
                <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Field label="Thesis / Interest" value={form.thesis} onChange={(v) => setForm({ ...form, thesis: v })} />
              </div>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="font-mono text-[10.5px] tracking-[0.22em] text-slate-500">Secure · Founding Team Review</div>
                <button type="submit" className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-sm text-[13.5px] font-medium hover:bg-slate-100 transition">
                  Send Inquiry <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <div className="font-mono text-[10.5px] tracking-[0.2em] text-slate-400 uppercase mb-2">{label}</div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border border-white/10 rounded-sm px-3 py-2.5 text-[14px] text-white placeholder:text-slate-500 outline-none focus:border-sky-400/60 transition"
      />
    </label>
  );
}