import type { Metadata } from "next";
import { ThorntonsExperience } from "@/components/ThorntonsExperience";

export const metadata: Metadata = {
  title: "Can Heritage Feel Desirable Again?",
  description:
    "An independent Thorntons brand repositioning exploring how heritage could become contemporary chocolate craft.",
  alternates: { canonical: "/work/thorntons" },
  openGraph: { url: "/work/thorntons", images: [{ url: "/work/thorntons/opengraph-image", width: 1200, height: 630, alt: "Thorntons brand repositioning concept by Adhvaid MV" }] },
  twitter: { card: "summary_large_image", images: ["/work/thorntons/opengraph-image"] },
};

export default function ThorntonsCaseStudy() {
  return <ThorntonsExperience />;
}
