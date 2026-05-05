import React from "react";
import { Link } from "react-router-dom";

const Logo = () => (
<svg width="20" height="20" viewBox="0 0 32 32" fill="none">
<path d="M16 4 L28 26 L4 26 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
<circle cx="16" cy="19" r="2" fill="currentColor" />
</svg>
);
export default function Footer() {
return (
<footer className="relative border-t border-white/5 mt-24">
<div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-20 pb-8">
<div className="grid grid-cols-1 md:grid-cols-4 gap-10">
<div className="md:col-span-1">
<Link to="/" className="flex items-center gap-2 text-white mb-5">
<Logo />
<span className="text-[15px] font-medium">Axion.AI</span>
</Link>
<p className="text-sm text-slate-400 leading-relaxed max-w-xs">
An independent research lab engineering autonomous intelligence systems and scalable automation infrastructure for the next decade of computing.
</p>
<div className="flex items-center gap-2 mt-6">
<span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 px-2.5 py-1 border border-white/10 rounded-sm">EST. 2024</span>
<span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 px-2.5 py-1 border border-white/10 rounded-sm">R&amp;D STAGE</span>
</div>
</div>
<div>
<div className="font-mono text-[10px] tracking-[0.22em] text-slate-500 mb-5">EXPLORE</div>
<ul className="space-y-3 text-[14px]">
<li><Link to="/research" className="text-slate-300 hover:text-white transition">Research</Link></li>
<li><Link to="/technology" className="text-slate-300 hover:text-white transition">Technology</Link></li>
<li><Link to="/vision" className="text-slate-300 hover:text-white transition">Vision</Link></li>
</ul>
</div>
<div>
<div className="font-mono text-[10px] tracking-[0.22em] text-slate-500 mb-5">COMPANY</div>
<ul className="space-y-3 text-[14px]">
<li><Link to="/team" className="text-slate-300 hover:text-white transition">Team</Link></li>
<li><Link to="/investors" className="text-slate-300 hover:text-white transition">Investors</Link></li>
</ul>
</div>
<div>
<div className="font-mono text-[10px] tracking-[0.22em] text-slate-500 mb-5">LABORATORY</div>
<p className="text-[14px] text-slate-300">Remote-first research collective.</p>
<p className="text-[14px] text-slate-400 mt-2">
Correspondence: <a className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white" href="mailto:research@axion.ai">research@axion.ai</a>
</p>
</div>
</div>
<div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[12px] text-slate-500">
<div>Ã‚Â© 2026 Axion Intelligence Labs. All frameworks reserved.</div>
<div className="font-mono tracking-[0.14em]">
Systems <span className="mx-2 opacity-40">Ã‚Â·</span> Infrastructure <span className="mx-2 opacity-40">Ã‚Â·</span> Research <span className="mx-2 opacity-40">Ã‚Â·</span> Intelligence
</div>
</div>
</div>
</footer>
);
}