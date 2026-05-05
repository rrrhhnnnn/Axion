import GridBackground from "../components/GridBackground";

const team = [
  { name: "Dr. Ishan Rao", role: "Principal Researcher · Multi-Agent Systems", bio: "Previously led coordination research at a frontier lab. Focus on emergent topologies in agent populations.", tag: "LEAD" },
  { name: "M. Laurent", role: "Research Engineer · Runtime Systems", bio: "Builds replayable runtimes and schedulers for long-horizon agent workloads.", tag: "CORE" },
  { name: "A. Kwame", role: "Researcher · Decision Intelligence", bio: "Causal reasoning over operational state — value-aware agents for high-stakes decisions.", tag: "CORE" },
  { name: "S. Okafor", role: "Systems Researcher · Infrastructure", bio: "Memory fabrics, elastic compute, and deterministic replay across heterogeneous hardware.", tag: "CORE" },
  { name: "E. Park", role: "Research Engineer · Context Graphs", bio: "Episodic + semantic memory models unified under a queryable substrate.", tag: "CORE" },
  { name: "N. Ferrante", role: "Research Advisor", bio: "Two decades across systems, compilers, and scalable ML infrastructure.", tag: "ADVISOR" },
];

export default function Team() {
  return (
    <main className="pt-32">
      <section className="relative py-16">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">/ TEAM</div>
          <h1 className="hero-h1 text-white max-w-5xl">
            A small, <span className="font-serif-italic text-slate-300">remote-first</span> research collective.
          </h1>
          <p className="mt-8 max-w-2xl text-slate-400 text-[15px] leading-relaxed">
            Axion is intentionally compact. We hire for depth across reasoning, runtimes, and infrastructure — and we compose, not coordinate.
          </p>
        </div>
      </section>

      <section className="relative py-20">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {team.map((p) => (
              <div key={p.name} className="bg-[#05070a] p-8 min-h-[260px] card-hover flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center font-mono text-[13px] text-slate-300">
                      {p.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 border border-white/10 px-2 py-1 rounded-sm">{p.tag}</span>
                  </div>
                  <h3 className="mt-8 text-[20px] text-white font-medium tracking-tight">{p.name}</h3>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.12em] text-sky-300/70">{p.role}</div>
                  <p className="mt-4 text-[14px] text-slate-400 leading-relaxed">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Hiring</div>
          <h2 className="section-h2 text-white">We hire slowly, and only for <span className="font-serif-italic text-slate-300">depth.</span></h2>
          <p className="mt-6 text-slate-400 text-[15px] leading-relaxed max-w-2xl">
            If your work sits at the intersection of reasoning, runtimes, and systems, we invite a direct note. Selected conversations convert to collaborations before offers.
          </p>
          <a href="mailto:research@axion.ai" className="mt-8 inline-flex items-center gap-2 border border-white/15 text-white px-5 py-3 rounded-sm text-[13.5px] hover:bg-white/5 transition">
            research@axion.ai <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}