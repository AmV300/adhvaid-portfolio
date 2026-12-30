import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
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

const siteUrl = "https://adhvaid-portfolio.vercel.app";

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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Adhvaid MV",
    url: "/",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [
      {
        url: "/opengraph-image",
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
    images: ["/opengraph-image"],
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
        <Analytics />
      </body>
    </html>
  );
}
