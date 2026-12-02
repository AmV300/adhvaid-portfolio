import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-body",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  display: "swap",
  weight: "300 700",
  variable: "--font-display",
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost
  ? `https://${productionHost}`
  : "http://localhost:3000";

const portfolioTitle = "Adhvaid MV — Brand Strategy & Marketing";
const portfolioDescription =
  "Adhvaid MV’s portfolio exploring consumer insight, brand positioning and campaign strategy through independent concept projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: portfolioTitle,
    template: "%s — Adhvaid MV",
  },
  description: portfolioDescription,
  openGraph: {
    type: "website",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Adhvaid MV portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
