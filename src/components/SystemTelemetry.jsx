import React, { useEffect, useState } from "react";

export default function SystemTelemetry() {
const [tick, setTick] = useState(0);
useEffect(() => {
const id = setInterval(() => setTick((t) => t + 1), 1200);
return () => clearInterval(id);
}, []);

const bars = Array.from({ length: 28 }).map((_, i) => {
const h = 8 + ((i * 13 + tick * 7) % 34);
return h;
});

return (
<div className="relative w-full max-w-[380px] bg-[#080b11]/80 border border-white/10 rounded-md p-5 backdrop-blur-sm">
<div className="flex items-center justify-between mb-5">
<div className="font-mono text-[10px] tracking-[0.22em] text-slate-400">SYSTEM TELEMETRY</div>
<span className="inline-block w-2 h-2 rounded-full bg-emerald-400 pulse-dot"></span>
</div>

<div className="space-y-3 font-mono text-[12px]">
<Row k="axion.core" v="online" vClass="text-emerald-300" />
<Row k="orchestrator" v="nominal" vClass="text-slate-200" />
<Row k="agent-mesh" v="14 nodes" vClass="text-slate-200" />
<Row k="reasoning.loop" v="active" vClass="text-sky-300" />
</div>

<div className="mt-5 h-[70px] rounded-sm border border-white/5 bg-black/30 flex items-end gap-[3px] px-3 py-2">
{bars.map((h, i) => (
<div
key={i}
className="flex-1 bg-gradient-to-t from-sky-500/60 to-sky-300/80 rounded-[1px] transition-all duration-700"
style={{ height: `${h}px` }}
/>
))}
</div>

<div className="mt-3 font-mono text-[10px] text-slate-500">// Axion OS Ã‚Â· v0.4.1-alpha<span className="blink">_</span></div>
</div>
);
}

function Row({ k, v, vClass }) {
return (
<div className="flex items-center justify-between">
<span className="text-slate-400">{k}</span>
<span className={vClass}>{v}</span>
</div>
);
}

