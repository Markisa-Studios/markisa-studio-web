"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, mainNavigation } from "@/config/site";

export function SiteHeader() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-backdrop transition-colors",
        scrolled ? "bg-background/95 border-border" : "bg-transparent border-transparent",
      ].join(" ").trim()}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Markisa Studio home"
          >
            <img src="/logo/logo.svg" alt="Markisa Studio" className="h-8 w-8" />
            <span className="text-space-grotesk text-lg font-medium tracking-tight text-text">
              Markisa Studio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "flex items-center gap-1 px-3 py-2 rounded-md text-text transition-colors",
                  isActive(item.href)
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-text",
                ].join(" ").trim()}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={siteConfig.links.email}
              className="ml-2 flex h-9 min-w-[96px] items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-background hover:bg-accent-hover"
            >
              Let's Talk
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-text hover:bg-surface-elevated"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div className="absolute right-6 top-6">
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-2 text-text hover:bg-surface-elevated"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-16 px-6 space-y-6">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={[
                  "block px-4 py-3 rounded-lg text-base font-medium",
                  isActive(item.href)
                    ? "bg-accent/10 text-accent"
                    : "text-text hover:text-accent",
                ].join(" ").trim()}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={siteConfig.links.email}
              className="block px-4 py-3 rounded-lg text-base font-medium bg-accent text-background"
            >
              Let's Talk
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
