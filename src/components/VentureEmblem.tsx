import type { InitiativeSlug } from "@/data/ventures";

interface VentureEmblemProps {
  slug: InitiativeSlug;
  size?: "md" | "lg";
}

export function VentureEmblem({ slug, size = "md" }: VentureEmblemProps) {
  const boxSize = size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const iconSize = size === "lg" ? "h-6 w-6" : "h-5 w-5";

  const frameStyle =
    slug === "artxoon"
      ? "border-[#E85D4E]/30 bg-[#E85D4E]/10 text-[#C94436]"
      : slug === "taksh"
        ? "border-[#0EA5E9]/30 bg-[#0EA5E9]/10 text-[#0369A1]"
        : "border-[#10B981]/30 bg-[#10B981]/10 text-[#047857]";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full border ${boxSize} ${frameStyle}`}
    >
      {slug === "artxoon" ? (
        <svg
          viewBox="0 0 24 24"
          className={iconSize}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8Z" />
          <circle cx="7.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="10.5" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      ) : slug === "taksh" ? (
        <svg
          viewBox="0 0 24 24"
          className={iconSize}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className={iconSize}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h8" />
          <path d="M8 11h6" />
        </svg>
      )}
    </div>
  );
}
