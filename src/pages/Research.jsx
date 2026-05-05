import { useState } from "react";
import GridBackground from "../components/GridBackground";
import { ArrowUpRight, Bot, Boxes, Brain, Server } from "lucide-react";

const focus = [
  { n: "01", icon: Bot, title: "Autonomous AI Agents", desc: "Agents that operate across long time horizons with self-directed planning, reflection, and recovery.", tag: "Agents" },
  { n: "02", icon: Boxes, title: "Multi-Agent Systems", desc: "Cooperative and competitive populations that compose sub-tasks into global behaviour.", tag: "Multi-Agent" },
  { n: "03", icon: Brain, title: "Decision Intelligence", desc: "Causal models and value-aware reasoning for high-stakes operational decisions.", tag: "Decision Intelligence" },
  { n: "04", icon: Server, title: "Scalable AI Infrastructure", desc: "Runtime systems, memory fabrics, and tooling for intelligence at global scale.", tag: "Infrastructure" },
];

const papers = [
  {
    id: "RP-001",
    cat: "Multi-Agent Systems",
    title: "Adaptive Multi-Agent Architectures",
    desc: "A framework for dynamically reconfigurable agent swarms — enabling task-specialised topologies to emerge from continuous coordination gradients rather than static orchestration.",
    tags: ["coordination", "emergence", "topology"],
  },
  {
    id: "RP-002",
    cat: "Decision Intelligence",
    title: "Context-Aware AI Systems",
    desc: "We formalise a class of agents that reason over layered environmental context — integrating episodic memory, operational state, and goal invariants into a unified decision substrate.",
    tags: ["context", "memory", "reasoning"],
  },
  {
    id: "RP-003",
    cat: "Infrastructure",
    title: "Scalable Runtimes for Autonomous Agents",
    desc: "A runtime specification for elastic agent populations — cold-start constraints, deterministic replay, and resource-aware scheduling across heterogeneous compute fabric.",
    tags: ["runtime", "scaling", "scheduler"],
  },
];

const methodology = [
  { r: "I.", title: "Hypothesise", desc: "Architectural claims are stated formally, with falsifiable predicates and measurable constraints." },
  { r: "II.", title: "Instrument", desc: "We build purpose-made simulators and runtimes; every claim must survive controlled replay." },
  { r: "III.", title: "Stabilise", desc: "Findings are hardened into production-grade primitives only after cross-domain ablation." },
];

export default function Research() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Agents", "Multi-Agent", "Decision Intelligence", "Infrastructure"];

  return (
    <main className="pt-32">
      <section className="relative py-16">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">/ RESEARCH</div>
          <h1 className="hero-h1 text-white max-w-5xl">
            Advancing the <span className="font-serif-italic text-slate-300">mathematics</span> of autonomous systems.
          </h1>
          <p className="mt-8 max-w-2xl text-slate-400 text-[15px] leading-relaxed">
            The Axion research program focuses on architectures, methods, and infrastructure required for intelligence that scales — across reasoning horizons, agent populations, and deployment surfaces.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-mono text-[11px] tracking-[0.18em] uppercase px-3.5 py-2 rounded-sm border transition ${
                  filter === f
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-slate-300 border-white/15 hover:border-white/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Focus Areas</div>
          <h2 className="section-h2 text-white max-w-4xl">Four primitives. One coherent research thesis.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px mt-16 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {focus.map((f) => (
              <div key={f.n} className={`bg-[#05070a] p-10 min-h-[260px] card-hover ${filter !== "All" && filter !== f.tag ? "opacity-30" : ""}`}>
                <div className="flex items-start justify-between">
                  <f.icon size={26} strokeWidth={1.2} className="text-slate-300" />
                  <div className="font-mono text-[10.5px] tracking-[0.22em] text-slate-500">Area · {f.n}</div>
                </div>
                <h3 className="mt-10 text-[22px] font-medium text-white tracking-tight">{f.title}</h3>
                <p className="mt-3 text-[14px] text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Selected Research</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="section-h2 text-white">Working papers &amp; frameworks</h2>
            <p className="max-w-md text-slate-400 text-[14px] leading-relaxed">
              Internal working documents distilled from ongoing experiments. Full manuscripts available under collaboration agreements.
            </p>
          </div>

          <div className="mt-12 space-y-px bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {papers.map((p) => (
              <div key={p.id} className="bg-[#05070a] p-8 lg:p-10 card-hover group cursor-pointer">
                <div className="grid grid-cols-12 gap-6 items-start">
                  <div className="col-span-12 lg:col-span-2 flex lg:flex-col gap-2">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-slate-400">{p.id}</span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-sky-300/80 uppercase">{p.cat}</span>
                  </div>
                  <div className="col-span-12 lg:col-span-8">
                    <h3 className="text-[22px] lg:text-[26px] font-light text-white tracking-tight leading-tight">{p.title}</h3>
                    <p className="mt-3 text-[14px] text-slate-400 leading-relaxed max-w-2xl">{p.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="font-mono text-[10.5px] tracking-[0.12em] text-slate-400 border border-white/10 px-2 py-1 rounded-sm">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-2 flex lg:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-slate-300 group-hover:text-white text-[13px]">
                      Draft <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Methodology</div>
          <h2 className="section-h2 text-white max-w-3xl">Research, engineered with <span className="font-serif-italic text-slate-300">engineering</span> rigor.</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-16 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {methodology.map((m) => (
              <div key={m.r} className="bg-[#05070a] p-10 min-h-[240px] card-hover">
                <div className="font-serif-italic text-[48px] text-slate-500 leading-none">{m.r}</div>
                <h3 className="mt-8 text-[22px] text-white font-medium tracking-tight">{m.title}</h3>
                <p className="mt-3 text-[14px] text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}