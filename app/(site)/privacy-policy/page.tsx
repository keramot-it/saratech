import type { Metadata } from "next";
import { LegalDocPage, legalMetadata } from "@/layouts/legal-doc";
import { privacyPolicy } from "@/lib/content/legal";

export const metadata: Metadata = legalMetadata(
  {
    title: "Privacy Policy",
    eyebrow: "Legal",
    description:
      "How SARA Tech collects, uses and protects your personal information when you use our website and services.",
    ...privacyPolicy,
  },
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <LegalDocPage
      doc={{
        title: "Privacy Policy",
        eyebrow: "Legal",
        description: "",
        ...privacyPolicy,
      }}
    />
  );
}
