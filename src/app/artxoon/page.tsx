import type { Metadata } from "next";
import { INITIATIVES } from "@/data/ventures";
import { VentureRedirectGateway } from "@/components/VentureRedirectGateway";

export const metadata: Metadata = {
  title: "ArtXoon — Skyveriya LLP",
  description:
    "Artist and gallery services within Skyveriya LLP. Safeguard, Showcase, Amplify.",
};

export default function ArtXoonPage() {
  return <VentureRedirectGateway initiative={INITIATIVES.artxoon} />;
}
