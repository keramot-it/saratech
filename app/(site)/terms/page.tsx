import type { Metadata } from "next";
import { LegalDocPage, legalMetadata } from "@/layouts/legal-doc";
import { terms } from "@/lib/content/legal";

export const metadata: Metadata = legalMetadata(
  {
    title: "Terms of Service",
    eyebrow: "Legal",
    description:
      "The terms that govern your use of the SARA Tech website and the basis on which we provide our services.",
    ...terms,
  },
  "/terms",
);

export default function TermsPage() {
  return (
    <LegalDocPage
      doc={{
        title: "Terms of Service",
        eyebrow: "Legal",
        description: "",
        ...terms,
      }}
    />
  );
}
