"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { ScrollProgressLine } from "@/components/Parallax";

const NAV_ITEMS = [
  { href: "/", label: "Home", num: "01" },
  { href: "/#company-profile", label: "Company Profile", num: "02" },
  { href: "/#initiatives", label: "Initiatives", num: "03" },
  { href: "/#artist-network", label: "Artist Network", num: "04" },
];

const INITIATIVE_LINKS = [
  { href: "/artxoon", label: "ArtXoon" },
  { href: "/taksh", label: "TAKSH" },
  { href: "/abc-foundation", label: "ABC Foundation" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#6C7A89]/15 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Primary navigation"
            className="flex h-[68px] items-center justify-between gap-4 sm:h-[74px]"
          >
            {/* Brand Wordmark */}
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="group flex shrink-0 items-center gap-2.5 focus:outline-none sm:gap-3"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6C7A89]/30 bg-[#6C7A89] text-white transition-colors duration-200 group-hover:bg-[#1D252D] sm:h-9 sm:w-9">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3L4 8.5L12 14L20 8.5L12 3Z" />
                  <path d="M4 13L12 18.5L20 13" />
                </svg>
              </span>
              <span className="font-display text-xl font-semibold tracking-wider text-ink uppercase sm:text-2xl">
                Skyveriya
              </span>
            </Link>

            {/* Center Desktop Navigation Links */}
            <div className="hidden items-center gap-7 md:flex">
              {NAV_ITEMS.map((item) => {
                const isHomeActive = item.href === "/" && pathname === "/";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isHomeActive ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#6C7A89] transition-transform duration-300 ${
                        isHomeActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Primary CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/enquiry"
                className="btn-elegant-dark hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase sm:inline-flex"
              >
                <span>Commission a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="btn-elegant-outline flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>
        </div>
        <ScrollProgressLine />
      </header>

      {/* Full-Screen Staggered Editorial Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-[70px] z-40 flex flex-col justify-between overflow-y-auto bg-white/95 px-6 py-8 backdrop-blur-xl md:hidden"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-brand uppercase">
              Explore Skyveriya
            </p>
            <div className="mt-5 flex flex-col divide-y divide-[#6C7A89]/15">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className="hero-fade-up flex items-baseline justify-between py-4"
                >
                  <span className="font-display text-3xl font-semibold text-ink">
                    {item.label}
                  </span>
                  <span className="font-display text-base italic text-slate-brand">
                    {item.num}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-brand uppercase">
                Initiatives
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {INITIATIVE_LINKS.map((init) => (
                  <Link
                    key={init.href}
                    href={init.href}
                    onClick={() => setMobileOpen(false)}
                    className="btn-elegant-outline inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <span>{init.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#6C7A89]/15 pt-6">
            <Link
              href="/enquiry"
              onClick={() => setMobileOpen(false)}
              className="btn-elegant-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
            >
              <span>Commission a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/enquiry?type=artist"
              onClick={() => setMobileOpen(false)}
              className="btn-elegant-outline inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              Join the Artist Network
            </Link>
            <a
              href="mailto:info@skyveriya.com"
              className="mt-2 inline-flex items-center justify-center gap-2 text-xs font-medium text-ink-muted"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>info@skyveriya.com</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
