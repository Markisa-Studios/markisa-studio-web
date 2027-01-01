import type { Metadata } from "next";
import type { ReactNode } from "react";
import { inter, jetBrainsMono, spaceGrotesk } from "@/lib/fonts";
import { SiteHeader } from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://markisa.app"),
  title: {
    default: "Markisa Studio — Software grown with care.",
    template: "%s | Markisa Studio",
  },
  description:
    "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://markisa.app",
    siteName: "Markisa Studio",
    title: "Markisa Studio — Software grown with care.",
    description:
      "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Markisa Studio",
    url: "https://markisa.app",
    description:
      "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}>
      <body className={inter.className} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
