import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Aysel Rzayeva is a Product Designer and UX Researcher crafting calm, considered products with strong design taste.",
  keywords: [
    "Product Designer",
    "UX Researcher",
    "Portfolio",
    "Product Design",
    "UI Design",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    title: `${SITE.name} — ${SITE.role}`,
    description:
      "A timeless, editorial portfolio by a Product Designer & UX Researcher.",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Skip link for keyboard users. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-chalk focus:px-5 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>

        <SmoothScrollProvider>
          <CustomCursor />
          <Navigation />
          <main id="main">{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
