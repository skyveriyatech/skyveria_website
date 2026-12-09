import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#6C7A89]/15 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 md:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6C7A89] text-xs font-semibold text-white">
                S
              </span>
              <span className="font-display text-2xl font-semibold text-ink">
                Skyveriya LLP
              </span>
            </div>
            <p className="font-display mt-2 text-base italic text-slate-brand">
              One Vision. Infinite Value.
            </p>
            <p className="mt-4 text-xs text-ink-muted">
              Contact:{" "}
              <a
                href="mailto:info@skyveriya.com"
                className="font-semibold text-ink underline decoration-[#6C7A89]/40 underline-offset-4 hover:decoration-ink"
              >
                info@skyveriya.com
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-ink-muted">
              <span className="text-xs font-semibold tracking-wider text-slate-brand uppercase">
                Initiatives :
              </span>
              <Link
                href="/artxoon"
                className="transition-colors hover:text-ink"
              >
                ArtXoon
              </Link>
              <span className="text-[#6C7A89]/40">|</span>
              <Link href="/taksh" className="transition-colors hover:text-ink">
                TAKSH
              </Link>
              <span className="text-[#6C7A89]/40">|</span>
              <Link
                href="/abc-foundation"
                className="transition-colors hover:text-ink"
              >
                Art Beyond Contemporary Foundation
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/enquiry?type=artist"
                className="text-xs font-semibold tracking-wider text-ink-muted uppercase transition-colors hover:text-ink"
              >
                Artist Network
              </Link>
              <Link
                href="/enquiry"
                className="btn-elegant-dark rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase"
              >
                Commission a Project
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#6C7A89]/15 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            ArtXoon, TAKSH and Art Beyond Contemporary Foundation are distinct
            initiatives within Skyveriya LLP
          </span>
          <span>© 2026 Skyveriya LLP. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
