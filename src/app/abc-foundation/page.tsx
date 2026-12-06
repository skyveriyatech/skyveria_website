import type { Metadata } from "next";
import { INITIATIVES } from "@/data/ventures";
import { VentureRedirectGateway } from "@/components/VentureRedirectGateway";

export const metadata: Metadata = {
  title: "Art Beyond Contemporary Foundation — Skyveriya LLP",
  description:
    "Culture, research and critical discourse within Skyveriya LLP. Expanding the conversation around art.",
};

export default function AbcFoundationPage() {
  return <VentureRedirectGateway initiative={INITIATIVES["abc-foundation"]} />;
}
