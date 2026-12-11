"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Mission", href: "#mission" },
  { label: "Impact", href: "#impact" },
  { label: "Plans", href: "#plans" },
  { label: "Announcements & Events", href: "#announcements" },
  { label: "Partners", href: "#partners" },
  { label: "Get Involved", href: "#get-involved" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 bg-black text-white">
      <div className="flex w-full items-center justify-between px-6 py-2.5 md:px-12 lg:px-14">
        {/* Left: Logo */}
        <a
          href="#"
          aria-label="Computer Vision Africa home"
          className="flex shrink-0 items-center group"
        >
          <Image
            src="/logo-dark.png"
            alt="Computer Vision Africa logo"
            width={240}
            height={80}
            priority
            className="h-12 w-auto md:h-14 object-contain mix-blend-lighten transition-opacity group-hover:opacity-90"
          />
        </a>

        {/* Nav Links starting close to the logo */}
        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-start gap-7 pl-8 lg:flex xl:gap-10 xl:pl-10"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Outlined SpaceX-style status/CTA box */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a
            href="https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 rounded-sm border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span>Join Community</span>
            <span className="font-mono text-white/60">3,000+</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center p-2 text-white/80 hover:text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-black px-6 py-5 lg:hidden">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold uppercase tracking-[0.15em] text-white/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-sm border border-white/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
            >
              Join Community — 3,000+
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
