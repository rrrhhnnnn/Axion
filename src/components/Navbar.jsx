import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/technology", label: "Technology" },
  { to: "/vision", label: "Vision" },
  { to: "/team", label: "Team" },
  { to: "/investors", label: "Investors" },
];

const Logo = () => (
  <svg width="22" height="22" viewBox="0 0 32 32" fill="none" className="shrink-0">
    <path d="M16 4 L28 26 L4 26 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="16" cy="19" r="2" fill="currentColor" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-[#05070a]/70 border-b border-white/5" : ""
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5 text-white hover:opacity-80 transition">
            <Logo />
            <span className="text-[15px] font-medium tracking-tight">Axion.AI</span>
          </Link>
          <span className="hidden md:inline-flex font-mono text-[10px] tracking-[0.18em] text-slate-400 px-2.5 py-1 border border-white/10 rounded-sm">
            RESEARCH LAB
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `link-underline text-[13.5px] transition-colors ${
                  isActive ? "text-white active" : "text-slate-400 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/investors"
            className="hidden sm:inline-flex items-center gap-2 text-[13px] bg-white text-black px-4 py-2.5 rounded-sm font-medium hover:bg-slate-100 transition"
          >
            For Investors <span className="text-xs">→</span>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/5 bg-[#05070a]/95 backdrop-blur">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm py-2 ${isActive ? "text-white" : "text-slate-400"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}