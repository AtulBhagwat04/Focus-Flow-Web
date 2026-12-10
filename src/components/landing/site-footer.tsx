import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { StoreBadge } from "@/components/ui/play";
import { footerColumns, siteConfig } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border bg-tile">
      <div className="container-site py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo size="lg" />
            <p className="type-body mt-5 max-w-sm text-text-muted">
              Calm focus, honest privacy — built for Android.
            </p>
            <p className="mt-3 max-w-sm text-[0.8125rem] leading-relaxed text-text-completed">
              FocusFlow is a productivity and digital wellbeing tool. It is not a medical
              device, therapy, or addiction treatment service.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <StoreBadge />
              <span className="text-[0.75rem] font-medium text-text-completed">
                Android only • English (India)
              </span>
            </div>
          </div>

          {footerColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="lg:col-span-2"
            >
              <h2 className="type-eyebrow text-text-completed">{column.title}</h2>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[0.875rem] text-text-muted transition-colors hover:text-forest-deep"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-3">
            <h2 className="type-eyebrow text-text-completed">Support</h2>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="inline-flex items-center gap-2 text-[0.875rem] text-text-muted transition-colors hover:text-forest-deep"
                >
                  <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                  {siteConfig.supportEmail}
                </a>
              </li>
              <li>
                <Link
                  href="/delete-account"
                  className="text-[0.875rem] text-text-muted transition-colors hover:text-forest-deep"
                >
                  Delete your account and data
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="text-[0.875rem] text-text-muted transition-colors hover:text-forest-deep"
                >
                  Accessibility service disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-card-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-text-completed">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy" className="text-[0.75rem] text-text-completed hover:text-forest-deep">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-[0.75rem] text-text-completed hover:text-forest-deep">
                Terms
              </Link>
            </li>
            <li>
              <Link
                href="/accessibility"
                className="text-[0.75rem] text-text-completed hover:text-forest-deep"
              >
                Accessibility
              </Link>
            </li>
            <li>
              <Link
                href="/delete-account"
                className="text-[0.75rem] text-text-completed hover:text-forest-deep"
              >
                Delete account
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
