import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/logo/logo.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "https://markisa.app",
    siteName: "Markisa Studio",
    title: "Markisa Studio — Software grown with care.",
    description:
      "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Markisa Studio — Software grown with care.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Markisa Studio — Software grown with care.",
    description:
      "An independent software and product studio building thoughtful digital solutions and developing products of our own.",
    images: ["/images/og.png"],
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
    identifier: {
      "@type": "PropertyValue",
      name: "SSM Registration Number",
      value: siteConfig.registration.ssm,
    },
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
