"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src="/logo.png" alt="synkeo.ai" className="w-8 h-8" />
          <span className="text-xl font-bold text-[#1E3A5F]">
            synkeo<span className="text-[#38BDF8]">.ai</span>
          </span>
        </a>
        {/* Desktop */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#475569] hover:text-[#38BDF8] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-[#38BDF8] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#0EA5E9] transition-colors"
          >
            Get Started
          </a>
        </div>
        {/* Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#1E3A5F]"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-[#475569] hover:text-[#38BDF8]"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
