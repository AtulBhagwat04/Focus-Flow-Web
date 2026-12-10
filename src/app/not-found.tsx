import Link from "next/link";
import { ArrowLeft, Sprout } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { PillLink } from "@/components/ui/pill-button";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-28 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint text-forest">
          <Sprout className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="type-eyebrow mt-6 text-forest">404 — off the path</p>
        <h1 className="type-display mt-3 max-w-xl text-text-dark">
          This page isn&apos;t part of the flow.
        </h1>
        <p className="type-lead mt-4 max-w-md text-text-muted">
          The link may be old or mistyped. The focus timer, features and policies are all still
          where you left them.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <PillLink href="/" icon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}>
            Back to the home page
          </PillLink>
          <Link
            href="/delete-account"
            className="inline-flex min-h-12 items-center rounded-pill border border-mint-border bg-white px-6 text-[0.9375rem] font-semibold text-forest-deep transition-colors hover:bg-mint"
          >
            Delete my account
          </Link>
        </div>
      </Container>
    </div>
  );
}
