import Link from "next/link";
import { footerNavigation, siteConfig } from "@/config/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/50 pt-16 pb-10">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          <div className="flex flex-col gap-6">
            <a
              href="/"
              className="flex items-center gap-2"
              aria-label="Markisa Studio home"
            >
              <img src="/logo/logo.svg" alt="Markisa Studio" className="h-8 w-8" />
              <span className="text-space-grotesk text-lg font-medium tracking-tight text-text">
                Markisa Studio
              </span>
            </a>
            <p className="text-muted text-sm leading-6">
              {siteConfig.tagline}
            </p>
          </div>

          <nav className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 text-sm">
            <div className="flex flex-col gap-4 sm:gap-6">
              {footerNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted hover:text-text transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-16 border-t border-border/50 pt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4 text-[11px] text-muted">
          <span>{`© ${new Date().getFullYear()} Markisa Studio · SSM ${siteConfig.registration.ssm} (${siteConfig.registration.oldNumber})`}</span>
          <span>{siteConfig.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
