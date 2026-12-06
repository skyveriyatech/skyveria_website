"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ScrollProgressLine } from "@/components/Parallax";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#company-profile", label: "Company Profile" },
  { href: "/#initiatives", label: "Initiatives" },
  { href: "/#artist-network", label: "Artist Network" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#6C7A89]/15 bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav
          aria-label="Primary navigation"
          className="flex h-[74px] items-center justify-between gap-6"
        >
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6C7A89]/30 bg-[#6C7A89] text-white transition-colors duration-200 group-hover:bg-[#1D252D]">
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
            <span className="font-display text-2xl font-semibold tracking-wider text-ink uppercase">
              Skyveriya
            </span>
          </Link>

          {/* Center Navigation Links */}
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

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-[#6C7A89]/15 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-[#f7f9fb] hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/enquiry"
                onClick={() => setMobileOpen(false)}
                className="btn-elegant-dark mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Commission a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
      <ScrollProgressLine />
    </header>
  );
}
