export type InitiativeSlug = "artxoon" | "taksh" | "abc-foundation";

export interface InitiativeInfo {
  slug: InitiativeSlug;
  numeral: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  gatewayNote: string;
  displayDomain: string;
  externalUrl: string;
  hasConfiguredLiveUrl: boolean;
  pillars: string[];
  focusAreas: string[];
  accentColor: string;
  imageUrl: string;
  imageAlt: string;
}

const artxoonEnvUrl = process.env.NEXT_PUBLIC_ARTXOON_URL?.trim() || "";
const takshEnvUrl = process.env.NEXT_PUBLIC_TAKSH_URL?.trim() || "";
const abcEnvUrl = process.env.NEXT_PUBLIC_ABC_FOUNDATION_URL?.trim() || "";

export const INITIATIVES: Record<InitiativeSlug, InitiativeInfo> = {
  artxoon: {
    slug: "artxoon",
    numeral: "01",
    name: "ArtXoon",
    shortName: "ArtXoon",
    category: "Artist and gallery services",
    tagline: "You create. We look after the rest.",
    description:
      "Professional support for artists, galleries and creative practitioners; protecting their work, presenting it well and helping it reach the right audience.",
    ctaLabel: "Explore ArtXoon",
    gatewayNote:
      "You are passing through the Skyveriya LLP gateway to reach ArtXoon’s dedicated platform.",
    displayDomain: artxoonEnvUrl || "https://artxoon.skyveriya.com",
    externalUrl: artxoonEnvUrl || "https://artxoon.skyveriya.com",
    hasConfiguredLiveUrl: Boolean(artxoonEnvUrl),
    pillars: ["Safeguard", "Showcase", "Amplify"],
    focusAreas: [
      "Safeguard artistic practice, rights, and presentation standards",
      "Showcase artists and galleries with curated digital visibility",
      "Amplify creative work to reach institutions and collectors",
    ],
    accentColor: "#E85D4E",
    imageUrl:
      "https://images.unsplash.com/photo-1772617616268-a2f27d194fce?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Art gallery exhibition hall featuring framed paintings and classical sculptures",
  },
  taksh: {
    slug: "taksh",
    numeral: "02",
    name: "TAKSH: School of Applied Studies",
    shortName: "TAKSH",
    category: "Applied education and art management",
    tagline: "Knowledge for the creative industries.",
    description:
      "Practical learning in art management, legal practices in art, culture and heritage, authentication, provenance, art business and the art market.",
    ctaLabel: "Explore TAKSH",
    gatewayNote:
      "You are passing through the Skyveriya LLP gateway to reach TAKSH: School of Applied Studies.",
    displayDomain: takshEnvUrl || "https://taksh.skyveriya.com",
    externalUrl: takshEnvUrl || "https://taksh.skyveriya.com",
    hasConfiguredLiveUrl: Boolean(takshEnvUrl),
    pillars: ["Art Management", "Legal & Heritage", "Provenance & Market"],
    focusAreas: [
      "Practical training in art management, art business, and the art market",
      "Legal practices in art, culture, and heritage stewardship",
      "Authentication, provenance research, and applied industry readiness",
    ],
    accentColor: "#0EA5E9",
    imageUrl:
      "https://images.unsplash.com/photo-1764988595323-a6fde9e90c87?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Library interior with curated art, architecture, and heritage reference books",
  },
  "abc-foundation": {
    slug: "abc-foundation",
    numeral: "03",
    name: "Art Beyond Contemporary Foundation",
    shortName: "ABC Foundation",
    category: "Culture, research and critical discourse",
    tagline: "Expanding the conversation around art.",
    description:
      "Connecting artistic practice with cultural education, research, critical writing and contemporary discourse.",
    ctaLabel: "Explore the ABC Foundation",
    gatewayNote:
      "You are passing through the Skyveriya LLP gateway to reach the Art Beyond Contemporary Foundation.",
    displayDomain: abcEnvUrl || "https://abcfoundation.skyveriya.com",
    externalUrl: abcEnvUrl || "https://abcfoundation.skyveriya.com",
    hasConfiguredLiveUrl: Boolean(abcEnvUrl),
    pillars: ["Cultural Education", "Research", "Critical Writing"],
    focusAreas: [
      "Connecting artistic practice with cultural education and public dialogue",
      "Supporting independent research and contemporary art scholarship",
      "Publishing critical writing and advancing contemporary discourse",
    ],
    accentColor: "#10B981",
    imageUrl:
      "https://images.unsplash.com/photo-1787806762655-179f138b3eee?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Contemporary museum exhibition space dedicated to cultural dialogue and research",
  },
};

export const INITIATIVE_LIST: InitiativeInfo[] = [
  INITIATIVES.artxoon,
  INITIATIVES.taksh,
  INITIATIVES["abc-foundation"],
];
