"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PlayCta } from "@/components/ui/play";
import { cn } from "@/lib/cn";
import { navLinks } from "@/config/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-site">
        <div
          className={cn(
            "pointer-events-auto flex h-[66px] items-center justify-between gap-3 rounded-capsule border bg-[rgba(255,255,255,0.94)] px-3.5 backdrop-blur-xl transition-shadow duration-300 sm:px-4",
            scrolled
              ? "border-card-border shadow-[0_18px_40px_-30px_rgba(27,78,54,0.55)]"
              : "border-card-border/70",
          )}
        >
          <Link
            href="/"
            className="rounded-2xl px-1.5 py-1"
            aria-label="FocusFlow home"
          >
            <Logo size="md" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[0.875rem] font-medium text-text-muted transition-colors hover:bg-mint hover:text-forest-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <PlayCta size="sm" className="hidden sm:inline-flex" />
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-card-border bg-white text-text-dark transition-colors hover:bg-mint lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(20,34,27,0.32)] backdrop-blur-sm data-[state=open]:animate-[ff-quote-in_180ms_ease-out]" />
                <Dialog.Content className="fixed inset-x-3 top-3 z-50 rounded-[28px] border border-card-border bg-white p-5 shadow-soft focus:outline-none sm:inset-x-4">
                  <div className="flex items-center justify-between">
                    <Dialog.Title className="sr-only">FocusFlow menu</Dialog.Title>
                    <Logo size="md" />
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-card-border bg-white text-text-muted transition-colors hover:bg-mint"
                        aria-label="Close menu"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile" className="mt-5 grid gap-1">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl px-3 py-3 text-[1rem] font-medium text-text-dark transition-colors hover:bg-mint"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 text-forest" aria-hidden="true" />
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-4 grid gap-3 border-t border-divider pt-4">
                    <PlayCta full label="Download on Google Play" />
                    <p className="text-center text-[0.75rem] text-text-muted">
                      Built for Android • Offline-first • Privacy-first
                    </p>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </div>
    </header>
  );
}
