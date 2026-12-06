import type { Metadata } from "next";
import { INITIATIVES } from "@/data/ventures";
import { VentureRedirectGateway } from "@/components/VentureRedirectGateway";

export const metadata: Metadata = {
  title: "TAKSH: School of Applied Studies — Skyveriya LLP",
  description:
    "Applied education and art management within Skyveriya LLP. Knowledge for the creative industries.",
};

export default function TakshPage() {
  return <VentureRedirectGateway initiative={INITIATIVES.taksh} />;
}
