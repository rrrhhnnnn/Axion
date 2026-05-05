import React from "react";

const items = [
"Autonomous Agents",
"Multi-Agent Systems",
"Decision Intelligence",
"Scalable Infrastructure",
"Continual Learning",
"Causal Reasoning",
"Compositional Planning",
"Self-Reflective Models",
];

export default function Marquee() {
const full = [...items, ...items];
return (
<div className="relative w-full overflow-hidden py-6 border-y border-white/5 bg-black/20">
<div className="flex gap-10 whitespace-nowrap animate-marquee">
{full.map((t, i) => (
<div key={i} className="flex items-center gap-10 shrink-0">
<span className="font-mono text-[11px] tracking-[0.28em] text-slate-400 uppercase">{t}</span>
<span className="text-sky-400/60">+</span>
</div>
))}
</div>
</div>
);
}

