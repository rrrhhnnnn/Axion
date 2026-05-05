
import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Network, Cpu, Infinity as InfinityIcon } from "lucide-react";
import GridBackground from "../components/GridBackground";
import SystemTelemetry from "../components/SystemTelemetry";
import Marquee from "../components/Marquee";
// import ViewSource from "../components/ViewSource";

const capabilities = [
  { n: "01", icon: Brain, title: "Autonomous Reasoning", desc: "Agents that plan, reflect, and self-correct across unbounded time horizons." },
  { n: "02", icon: Network, title: "Multi-Agent Orchestration", desc: "Coordinated swarms that negotiate, delegate, and compose solutions in parallel." },
  { n: "03", icon: Cpu, title: "Adaptive Infrastructure", desc: "Elastic runtimes that scale intelligence across heterogeneous compute fabrics." },
  { n: "04", icon: InfinityIcon, title: "Continual Learning", desc: "Systems that evolve with operational context — without retraining from zero." },
];

const stats = [
  { v: "04", l: "Core Research Areas" },
  { v: "11", l: "Active Experiments" },
  { v: "∞", l: "Compute Horizon" },
  { v: "R&D", l: "Phase" },
];

export default function Home() {
  return (
    <main className="pt-28">
      {/* //<ViewSource pageKey="home" /> */}
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto w-full px-6 lg:px-10 py-10">
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-8">
              <div className="inline-flex items-center gap-2 mb-10 font-mono text-[10.5px] tracking-[0.22em] text-slate-400">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-400 pulse-dot"></span>
                <span>RESEARCH LAB · COHORT 01</span>
              </div>

              <h1 className="hero-h1 text-white">
                Building <span className="font-serif-italic text-slate-300">autonomous</span> AI systems for the <span className="relative inline-block">future.<span className="absolute left-0 right-0 -bottom-1 h-px bg-gradient-to-r from-white/70 to-transparent"></span></span>
              </h1>

              <p className="mt-8 max-w-xl text-slate-400 text-[15px] leading-relaxed">
                We develop advanced AI architectures and automation frameworks that redefine how businesses — and institutions — operate at machine scale.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/research" className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-sm text-[13.5px] font-medium hover:bg-slate-100 transition group">
                  View Research <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link to="/investors" className="inline-flex items-center gap-2 border border-white/15 text-white px-5 py-3 rounded-sm text-[13.5px] hover:bg-white/5 transition">
                  For Investors <span>→</span>
                </Link>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 flex justify-end">
              <SystemTelemetry />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* CAPABILITIES */}
      <section className="relative py-32">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-8">01 — CAPABILITIES</div>
          <div className="grid grid-cols-12 gap-8">
            <h2 className="col-span-12 lg:col-span-7 section-h2 text-white">
              Intelligence, engineered as <span className="font-serif-italic text-slate-300">infrastructure.</span>
            </h2>
            <p className="col-span-12 lg:col-span-5 text-slate-400 text-[15px] leading-relaxed lg:pt-4">
              Our research program is organised around four primitives. Each compounds on the last — converging toward a coherent substrate for autonomous computation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px mt-20 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {capabilities.map((c) => (
              <div key={c.n} className="card-hover bg-[#05070a] p-8 min-h-[320px] flex flex-col justify-between">
                <div>
                  <c.icon size={26} className="text-slate-300" strokeWidth={1.2} />
                  <h3 className="mt-10 text-[20px] font-medium text-white tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-[14px] text-slate-400 leading-relaxed">{c.desc}</p>
                </div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-slate-500 mt-10">{c.n} / 04</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAJECTORY */}
      <section className="relative py-32">
        <GridBackground />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-8">02 — TRAJECTORY</div>
          <div className="grid grid-cols-12 gap-8">
            <h2 className="col-span-12 lg:col-span-7 section-h2 text-white">
              Early-stage development and pilot systems — with <span className="font-serif-italic text-slate-300">continuous</span> research and system improvements.
            </h2>
            <p className="col-span-12 lg:col-span-5 text-slate-400 text-[15px] leading-relaxed lg:pt-6">
              Axion operates as a long-horizon research lab. We do not ship products on quarterly cycles — we publish frameworks, ship internal runtimes, and co-develop autonomous systems with a narrow set of aligned partners.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-20 bg-white/5 border border-white/5 rounded-md overflow-hidden">
            {stats.map((s, i) => (
              <div key={i} className="bg-[#05070a] p-8 min-h-[170px] flex flex-col justify-between card-hover">
                <div className="text-white text-[52px] font-light tracking-tight leading-none">{s.v}</div>
                <div className="font-mono text-[10.5px] tracking-[0.22em] text-slate-400 uppercase">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION QUOTE */}
      <section className="relative py-32">
        <GridBackground />
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
          <div className="font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-10">03 — VISION</div>
          <p className="section-h2 text-white leading-[1.15]">
            We are engineering the <span className="font-serif-italic text-sky-200">operating system</span> for the autonomous era — where intelligence is a commodity, and reasoning is a primitive on the network.
          </p>
          <div className="mt-10">
            <Link to="/vision" className="inline-flex items-center gap-2 text-white text-[14px] link-underline">
              Read the manifesto <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INVESTORS CTA */}
      <section className="relative py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="relative border border-white/8 rounded-md bg-gradient-to-br from-[#0a0f1a] to-[#05070a] p-10 lg:p-14 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-sky-600/10 blur-[100px]"></div>
            <div className="relative font-mono text-[10.5px] tracking-[0.22em] text-sky-400/80 mb-6">04 — INVESTORS</div>
            <div className="relative grid grid-cols-12 gap-8 items-end">
              <div className="col-span-12 lg:col-span-8">
                <h2 className="section-h2 text-white">
                  Seeking strategic partners to <span className="font-serif-italic text-slate-300">scale</span> autonomous intelligence globally.
                </h2>
                <p className="mt-5 text-slate-400 text-[15px]">
                  If your thesis centres on the next epoch of computation, we invite a direct conversation.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
                <Link to="/investors" className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-sm text-[13.5px] font-medium hover:bg-slate-100 transition group">
                  Contact for Investment <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}