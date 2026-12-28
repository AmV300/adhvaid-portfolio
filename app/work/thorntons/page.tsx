import type { Metadata } from "next";
import { ThorntonsExperience } from "@/components/ThorntonsExperience";
import "./thorntons.css";

export const metadata: Metadata = {
  title: "Thorntons — Heritage Reimagined",
  description:
    "An independent rebranding project exploring how Thorntons could reclaim its premium identity through design, personalisation and chocolate-making experiences.",
  alternates: { canonical: "/work/thorntons" },
  openGraph: { url: "/work/thorntons", images: [{ url: "/work/thorntons/opengraph-image", width: 1200, height: 630, alt: "Thorntons brand repositioning concept by Adhvaid MV" }] },
  twitter: { card: "summary_large_image", images: ["/work/thorntons/opengraph-image"] },
};

export default function ThorntonsCaseStudy() {
  return <ThorntonsExperience />;
}
