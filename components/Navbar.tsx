"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <nav
        aria-label="Primary navigation"
        className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#"
          className="group inline-flex items-center gap-2 font-bold text-lg tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D72600] rounded-sm"
          aria-label={`${portfolioData.personal.name} — Back to top`}
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/25 bg-black group-hover:border-[#D72600] transition-colors">
            <span className="font-mono text-sm font-bold tracking-tighter">
              {portfolioData.personal.initials}
            </span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D72600] opacity-85 group-hover:scale-125 transition-transform" />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D72600] rounded-sm py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2 text-neutral-300 hover:text-white border border-white/15 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-md px-5 py-4"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 font-mono text-xs uppercase tracking-widest text-neutral-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600] rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
