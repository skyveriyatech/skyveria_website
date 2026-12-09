const MARQUEE_ITEMS = [
  "PUBLIC & CIVIC ART",
  "ARTXOON",
  "INSTITUTIONAL COMMISSIONS",
  "TAKSH: SCHOOL OF APPLIED STUDIES",
  "COMMUNITY ART PROGRAMMES",
  "ART BEYOND CONTEMPORARY FOUNDATION",
  "ARTIST NETWORK",
  "ONE VISION · INFINITE VALUE",
];

export function KineticMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrap overflow-hidden border-y border-[#6C7A89]/15 bg-[#F8FAFC] py-4"
    >
      <div className="marquee-track items-center">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${loopIndex}-${item}`}
                className="inline-flex items-center gap-6 px-4 text-xs font-semibold tracking-[0.24em] text-slate-brand uppercase"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#6C7A89]/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
