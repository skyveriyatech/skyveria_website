import { Suspense } from "react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Commission a Project & Artist Network — Skyveriya LLP",
  description:
    "Commission an art or creative project with Skyveriya LLP, or apply to join the Skyveriya Artist Network.",
};

export default function EnquiryPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-5 py-20 text-sm text-ink-muted sm:px-8">
          Loading enquiry form...
        </div>
      }
    >
      <EnquiryForm />
    </Suspense>
  );
}
