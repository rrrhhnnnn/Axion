import GridBackground from "../components/GridBackground";


const principles = [
  { r: "I", title: "Intelligence is infrastructure.", desc: "The next epoch of computing will be shaped not by better applications, but by the substrates that allow autonomous systems to reason, remember, and coordinate." },
  { r: "II", title: "Scale demands discipline.", desc: "Autonomy without constraint is instability. We believe durable systems emerge from measurable, falsifiable engineering — not from optimism." },
  { r: "III", title: "Horizon over velocity.", desc: "We optimise for decade-scale compounding, not quarterly milestones. Research artefacts are permanent; product cycles are ephemeral." },
];

const roadmap = [
  { phase: "Phase 00 · 2024 — present", title: "Foundational Research", items: ["Reasoning kernel v0", "Context graph prototypes", "Agent mesh simulator"] },
  { phase: "Phase 01 · near-term", title: "Pilot Deployments", items: ["Internal Axion OS runtime", "Controlled partner pilots", "Observability & replay"] },
  { phase: "Phase 02 · mid-term", title: "Fabric Expansion", items: ["Heterogeneous scheduler", "Declarative policy engine", "Cross-domain benchmarks"] },
  { phase: "Phase 03 · long-term", title: "Autonomous Operations", items: ["Self-improving agent populations", "Verified reasoning chains", "Planetary-scale coordination"] },
];

export default function Vision() {
  return (
    <main className="pt-32">
      <section className="relative py-16">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">/ VISION</div>
          <h1 className="hero-h1 text-white max-w-5xl">
            Building next-generation <span className="font-serif-italic text-slate-300">intelligence</span> systems.
          </h1>
          <p className="mt-8 max-w-2xl text-slate-400 text-[15px] leading-relaxed">
            Advancing AI for real-world automation at scale — with the rigor of a research lab and the patience of a long-horizon engineering program.
          </p>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Manifesto</div>
          <p className="text-white text-[24px] lg:text-[34px] font-light leading-[1.25] tracking-tight">
            We believe the <span className="font-serif-italic text-sky-200">operating system</span> of the next century will be composed of reasoning agents — cooperating, disagreeing, and composing solutions across a substrate we have not yet built. Axion exists to build that substrate.
          </p>
          <div className="mt-10 font-mono text-[10.5px] tracking-[0.22em] text-slate-500">Axion Labs · Thesis Doc 001</div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Principles</div>
          <h2 className="section-h2 text-white max-w-3xl">Three invariants we hold as <span className="font-serif-italic text-slate-300">first principles.</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-16 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {principles.map((p) => (
              <div key={p.r} className="bg-[#05070a] p-10 min-h-[280px] card-hover">
                <div className="font-serif-italic text-[56px] text-slate-500 leading-none">{p.r}</div>
                <h3 className="mt-8 text-[22px] text-white font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[14px] text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Innovation Roadmap</div>
          <h2 className="section-h2 text-white max-w-3xl">A <span className="font-serif-italic text-slate-300">decade-scale</span> research trajectory.</h2>

          <div className="mt-16 space-y-px bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {roadmap.map((r, idx) => (
              <div key={idx} className="bg-[#05070a] p-8 lg:p-10 card-hover">
                <div className="grid grid-cols-12 gap-6 items-start">
                  <div className="col-span-12 lg:col-span-4">
                    <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-300/80">{r.phase}</div>
                    <h3 className="mt-3 text-[24px] text-white font-light tracking-tight">{r.title}</h3>
                  </div>
                  <ul className="col-span-12 lg:col-span-8 space-y-2.5">
                    {r.items.map((i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-300 text-[14.5px]">
                        <span className="w-1 h-1 rounded-full bg-sky-400/70"></span>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}