
import GridBackground from "../components/GridBackground";
import { Cpu, Database, GitBranch, Layers, Shield, Terminal } from "lucide-react";


const stack = [
  { icon: Cpu, title: "Reasoning Kernel", desc: "A deterministic planning substrate with differentiable memory and structured introspection hooks.", tag: "kernel/v0" },
  { icon: Layers, title: "Context Graph", desc: "Episodic, semantic, and operational state unified into a single queryable representation.", tag: "graph/alpha" },
  { icon: GitBranch, title: "Agent Mesh", desc: "Coordination fabric for 10^3–10^6 agents with deterministic replay and audit trails.", tag: "mesh/14n" },
  { icon: Database, title: "Memory Fabric", desc: "Elastic key-context store — vector, relational, and episodic retrieval under one contract.", tag: "fabric/mvp" },
  { icon: Shield, title: "Policy Engine", desc: "Declarative, verifiable constraints over autonomous decisions across runtime boundaries.", tag: "policy/rfc" },
  { icon: Terminal, title: "Axion OS", desc: "The integration surface where every primitive converges into a single runtime.", tag: "os/v0.4.1" },
];

export default function Technology() {
  return (
    <main className="pt-32">
      <section className="relative py-16">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">/ TECHNOLOGY</div>
          <h1 className="hero-h1 text-white max-w-5xl">
            A <span className="font-serif-italic text-slate-300">runtime</span> for autonomous systems.
          </h1>
          <p className="mt-8 max-w-2xl text-slate-400 text-[15px] leading-relaxed">
            Axion OS is a composable stack of research-grade primitives — each released as an internal framework, hardened through replay, and aligned around a single substrate for reasoning at scale.
          </p>
        </div>
      </section>

      <section className="relative py-20">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Stack</div>
          <h2 className="section-h2 text-white max-w-3xl">Six primitives. One coherent runtime.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px mt-16 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {stack.map((s) => (
              <div key={s.title} className="bg-[#05070a] p-8 min-h-[260px] card-hover">
                <div className="flex items-start justify-between">
                  <s.icon size={24} strokeWidth={1.2} className="text-slate-300" />
                  <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 border border-white/10 px-2 py-1 rounded-sm">{s.tag}</span>
                </div>
                <h3 className="mt-10 text-[20px] font-medium text-white tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[14px] text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <GridBackground />
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">Runtime</div>
          <h2 className="section-h2 text-white">Axion OS · <span className="font-serif-italic text-slate-300">v0.4.1-alpha</span></h2>

          <div className="mt-12 border border-white/8 rounded-md bg-black/40 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/50"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/50"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/60"></span>
              </div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-slate-500">axion-os ~ % runtime</div>
            </div>
            <pre className="px-6 py-6 text-[12.5px] leading-relaxed font-mono text-slate-300 overflow-x-auto">
{`$ axion status
> axion.core ........... online
> orchestrator ......... nominal
> agent-mesh ........... 14 nodes attached
> reasoning.loop ....... active (ctx=1.2M tokens)
> policy.engine ........ rfc/01 loaded
> memory.fabric ........ mvp (replay ok)

$ axion plan "coordinate pilot-03"
> planner: decomposing goal into 7 sub-tasks
> mesh:    allocating 4 specialists · 2 supervisors
> policy:  passed (constraints=12 · violations=0)
> ok. lease=0x7f3a · horizon=08h24m
`}
            </pre>
          </div>
        </div>
      </section>
    </main>
  );
}