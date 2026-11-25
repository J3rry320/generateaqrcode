import type { Metadata } from "next";
import { SavedCodesView } from "@/components/generator/SavedCodesView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saved & Recent QR Codes",
  description:
    "View, reload, customize, and download your saved and recently generated QR codes stored locally in your browser.",
  path: "/saved",
  noIndex: true,
});

export default function SavedCodesPage() {
  return <SavedCodesView />;
}
