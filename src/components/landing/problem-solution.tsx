import type { CSSProperties } from "react";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { ContentIcon } from "@/components/ui/content-icon";
import { problems } from "@/content/landing";

export function ProblemSolution() {
  return (
    <Section
      labelledBy="problem-solution-title"
      className="isolate overflow-hidden pb-8 sm:pb-10 lg:pb-14"
    >
      <div className="aurora-field" aria-hidden="true">
        <span className="aurora-blob aurora-blob-b -right-24 top-10 h-[360px] w-[360px] bg-[rgba(82,183,136,0.16)]" />
        <span className="aurora-blob aurora-blob-a -left-32 bottom-0 h-[300px] w-[300px] bg-[rgba(214,239,225,0.8)]" />
      </div>

      <Container className="relative">
        <SectionHeader
          id="problem-solution-title"
          eyebrow="The honest difference"
          title="Built for real focus—not guilt or gimmicks."
          description="Most productivity apps add pressure. FocusFlow removes friction instead, and keeps a calm way out every single time."
          align="center"
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {problems.map((item, index) => (
            <article
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 110}ms` } as CSSProperties}
              className="lift-card group surface-card relative flex flex-col overflow-hidden p-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest-emerald to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="numeric pointer-events-none absolute right-5 top-4 select-none text-[2.5rem] font-bold leading-none text-forest/[0.06]"
              >
                0{index + 1}
              </span>

              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-forest transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <ContentIcon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="type-card-title mt-4 text-text-dark">{item.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-text-muted">
                {item.problem}
              </p>

              <div className="my-4 h-px bg-divider" />

              <p className="type-eyebrow text-[0.625rem] text-forest">What FocusFlow does</p>
              <p className="mt-1.5 text-[0.875rem] leading-relaxed text-text-dark">
                {item.solution}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
