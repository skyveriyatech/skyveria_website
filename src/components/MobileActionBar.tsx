"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Compass, Home, Layers, Users } from "lucide-react";

export function MobileActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Always visible on subpages; on Home appears smoothly once past initial hero top
      if (pathname !== "/") {
        setVisible(true);
      } else {
        setVisible(window.scrollY > 180);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 transition-all duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
    >
      <nav
        aria-label="Mobile quick actions"
        className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-1 rounded-full border border-[#6C7A89]/25 bg-white/90 p-1.5 shadow-[0_16px_40px_-10px_rgba(29,37,45,0.28)] backdrop-blur-lg"
      >
        <Link
          href="/"
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold tracking-wide transition-colors ${
            pathname === "/" ? "bg-[#F8FAFC] text-ink" : "text-ink-muted"
          }`}
        >
          <Home className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>

        <Link
          href="/#company-profile"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold tracking-wide text-ink-muted transition-colors hover:text-ink"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Profile</span>
        </Link>

        <Link
          href="/#initiatives"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold tracking-wide text-ink-muted transition-colors hover:text-ink"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Initiatives</span>
        </Link>

        <Link
          href="/#artist-network"
          className="flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold tracking-wide text-ink-muted transition-colors hover:text-ink"
        >
          <Users className="h-3.5 w-3.5" />
          <span>Artists</span>
        </Link>

        <Link
          href="/enquiry"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1D252D] px-4 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#6C7A89]"
        >
          <span>Enquire</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </nav>
    </div>
  );
}
