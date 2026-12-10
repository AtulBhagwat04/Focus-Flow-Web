"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Mail } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { faqs } from "@/content/landing";
import { siteConfig } from "@/config/site";

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" tone="tile">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionHeader
              id="faq-title"
              eyebrow="Questions, answered"
              title="The things people ask before their first session."
              description="Straight answers, no asterisks. If something is still unclear, write to us."
            />
            <a
              href={`mailto:${siteConfig.supportEmail}?subject=FocusFlow%20question`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-card-border bg-white px-4 py-2.5 text-[0.8125rem] font-semibold text-forest-deep transition-colors hover:border-mint-border hover:bg-mint"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.supportEmail}
            </a>
            <p className="mt-3 max-w-xs text-[0.75rem] leading-relaxed text-text-completed">
              FocusFlow is a productivity and digital wellbeing tool, not a medical device or
              addiction treatment service.
            </p>
          </div>

          <Accordion.Root
            type="single"
            collapsible
            className="overflow-hidden rounded-card border border-card-border bg-white"
          >
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={faq.question}
                value={`item-${index}`}
                className="border-b border-divider last:border-b-0"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-tile sm:px-6">
                    <span className="text-[0.875rem] font-semibold leading-snug text-text-dark sm:text-[0.9375rem]">
                      {faq.question}
                    </span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-card-border text-forest transition-transform duration-200 group-data-[state=open]:rotate-180">
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[ff-quote-in_120ms_ease-in_reverse] data-[state=open]:animate-[ff-quote-in_180ms_ease-out]">
                  <p className="px-5 pb-5 text-[0.875rem] leading-relaxed text-text-muted sm:px-6">
                    {faq.answer}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </Container>
    </Section>
  );
}
