import type { ReactNode } from "react";
import { Container } from "@/components/ui/layout";

export type TocItem = { id: string; label: string };

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  effective,
  toc,
  children,
  footerNote,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  effective?: string;
  toc: TocItem[];
  children: ReactNode;
  footerNote?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden pb-20 pt-24 sm:pt-28">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-80" aria-hidden="true" />

      <Container>
        <header className="border-b border-card-border pb-8 pt-6">
          <p className="type-eyebrow text-forest">{eyebrow}</p>
          <h1 className="type-section mt-3 max-w-3xl text-text-dark">{title}</h1>
          <p className="type-lead mt-4 max-w-2xl text-text-muted">{description}</p>

          <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.75rem] text-text-completed">
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-text-muted">Last updated</dt>
              <dd>{updated}</dd>
            </div>
            {effective ? (
              <div className="flex items-center gap-1.5">
                <dt className="font-semibold text-text-muted">Effective</dt>
                <dd>{effective}</dd>
              </div>
            ) : null}
            <div className="flex items-center gap-1.5">
              <dt className="font-semibold text-text-muted">Applies to</dt>
              <dd>FocusFlow for Android and this website</dd>
            </div>
          </dl>
        </header>

        <details className="mt-6 rounded-tile border border-card-border bg-white p-4 lg:hidden">
          <summary className="cursor-pointer list-none text-[0.8125rem] font-semibold text-text-dark">
            On this page
          </summary>
          <nav aria-label="On this page" className="mt-3">
            <ul className="grid gap-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.8125rem] text-text-muted hover:text-forest-deep"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <div className="mt-10 grid gap-12 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28 rounded-tile border border-card-border bg-white p-4">
              <p className="type-eyebrow text-[0.625rem] text-text-completed">On this page</p>
              <ul className="mt-3 grid gap-2 border-l border-divider pl-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-[0.75rem] leading-snug text-text-muted transition-colors hover:text-forest-deep"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <article className="legal-copy min-w-0 max-w-[720px]">{children}</article>
        </div>

        {footerNote ? (
          <div className="mx-auto mt-14 max-w-[720px] rounded-tile border border-card-border bg-tile p-5 text-[0.8125rem] leading-relaxed text-text-muted">
            {footerNote}
          </div>
        ) : null}
      </Container>
    </div>
  );
}

export function LegalCallout({
  title,
  children,
  tone = "mint",
}: {
  title: string;
  children: ReactNode;
  tone?: "mint" | "warning";
}) {
  return (
    <div
      className={
        tone === "warning"
          ? "my-6 rounded-tile border border-warning-border bg-warning-bg px-4 py-3.5"
          : "my-6 rounded-tile border border-mint-border bg-mint px-4 py-3.5"
      }
    >
      <p className="text-[0.75rem] font-bold uppercase tracking-[0.12em] text-forest-deep">
        {title}
      </p>
      <div className="mt-1.5 text-[0.875rem] leading-relaxed text-text-muted">{children}</div>
    </div>
  );
}
