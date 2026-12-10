import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { linkedInUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

/* Inter, the same face as dispatch.vellon.ca. Headings are Inter with
   tightened tracking (Inter Tight failed to build on Vercel for that site). */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vellon — intelligent software for how the world works",
    template: "%s — Vellon",
  },
  /* Kept under ~155 characters: past that, search results truncate it
     mid-sentence and the last clause is never read. */
  description:
    "Vellon builds AI-native software for people, organisations and institutions. Its first product, Vellon Dispatch, is taxi dispatch software for fleets.",
  keywords: [
    "Vellon",
    "Vellon Dispatch",
    "taxi dispatch software",
    "AI-native software",
    "applied AI",
    "operational software",
    "enterprise software",
    "healthcare software",
    "government technology",
    "Canada",
  ],
  metadataBase: new URL("https://vellon.ca"),
  openGraph: {
    title: "Vellon — intelligent software for how the world works",
    description:
      "AI-native software for people, organisations and institutions. Makers of Vellon Dispatch.",
    url: "https://vellon.ca",
    siteName: "Vellon",
    locale: "en_CA",
    type: "website",
  },
};

/* Structured data for search engines: who Vellon is, so Google can show the
   brand panel and the site name. Facts only. sameAs lists Vellon's own
   profiles elsewhere; add the Google Business profile once it exists. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vellon.ca/#organization",
      name: "Vellon",
      legalName: "Vellon Inc.",
      url: "https://vellon.ca",
      logo: "https://vellon.ca/apple-icon",
      email: "support@vellon.ca",
      description:
        "Vellon builds AI-native operational software. Its first product is Vellon Dispatch, taxi dispatch software for fleets.",
      foundingDate: "2026",
      address: {
        "@type": "PostalAddress",
        addressRegion: "NS",
        addressCountry: "CA",
      },
      sameAs: [linkedInUrl],
    },
    /* The product, under the same @id dispatch.vellon.ca's structured data
       gives it, so both sites describe one product made by one company. */
    {
      "@type": "SoftwareApplication",
      "@id": "https://dispatch.vellon.ca/#software",
      name: "Vellon Dispatch",
      url: "https://dispatch.vellon.ca",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      description:
        "Taxi dispatch software: a live dispatch board, a passenger booking app and a driver app in one system.",
      publisher: { "@id": "https://vellon.ca/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://vellon.ca/#website",
      name: "Vellon",
      url: "https://vellon.ca",
      publisher: { "@id": "https://vellon.ca/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="relative flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
