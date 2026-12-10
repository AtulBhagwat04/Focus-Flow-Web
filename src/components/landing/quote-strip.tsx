"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { quotes } from "@/content/landing";

function Sunrise() {
  return (
    <svg
      viewBox="0 0 320 150"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-2 right-0 h-36 w-64 opacity-80 sm:w-80"
      fill="none"
    >
      <circle cx="214" cy="92" r="26" fill="#F3D9A4" />
      <circle cx="214" cy="92" r="40" fill="#F3D9A4" fillOpacity="0.25" />
      <path d="M118 132c22-30 40-38 58-38 20 0 34 10 52 38" stroke="#7FB79A" strokeWidth="1.6" />
      <path d="M160 132c26-22 48-26 68-18 12 5 22 12 30 18" stroke="#5C9E7C" strokeWidth="1.6" />
      <path d="M120 118c14-6 24-7 34-2M232 112c10-4 20-4 30 0" stroke="#9BC8AE" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M196 120c4-8 10-12 18-14M214 96v16" stroke="#5C9E7C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 132h230" stroke="#B8D9C5" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function QuoteStrip() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % quotes.length);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const go = (direction: number) => {
    setIndex((value) => (value + direction + quotes.length) % quotes.length);
  };

  return (
    <Container className="py-12 sm:py-16">
      <section
        aria-labelledby="quote-title"
        className="relative overflow-hidden rounded-[26px] border border-[#D6E8DC] bg-[#EAF4EE] px-6 py-8 sm:px-9 sm:py-10 lg:px-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <Sunrise />
        <div className="relative max-w-2xl">
          <p className="type-eyebrow flex items-center gap-2 text-[0.625rem] text-forest">
            <Quote className="h-3.5 w-3.5" aria-hidden="true" />
            Daily motivation
          </p>
          <h2 id="quote-title" className="sr-only">
            Daily motivation quotes
          </h2>
          <blockquote
            key={index}
            className="animate-quote-in mt-3 font-serif text-[1.35rem] font-semibold leading-snug tracking-[-0.01em] text-text-dark sm:text-[1.65rem]"
            aria-live={paused ? "polite" : "off"}
          >
            “{quotes[index]}”
          </blockquote>
          <div className="mt-4 flex items-center gap-4">
            <span className="numeric text-[0.6875rem] font-semibold text-text-completed">
              {String(index + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1" role="group" aria-label="Quote controls">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous quote"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#CBE1D4] bg-white/70 text-forest-deep transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? "Resume automatic quotes" : "Pause automatic quotes"}
                aria-pressed={paused}
                className="grid h-9 w-9 place-items-center rounded-full border border-[#CBE1D4] bg-white/70 text-forest-deep transition-colors hover:bg-white"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next quote"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#CBE1D4] bg-white/70 text-forest-deep transition-colors hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
