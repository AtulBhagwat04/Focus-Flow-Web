"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PhoneFrame } from "@/components/mockups/phone-frame";
import { LeafGlyph } from "@/components/mockups/phone-frame";
import { FocusDial } from "@/components/mockups/focus-dial";
import { BlockerCard, DailyTasksCard } from "@/components/mockups/cards";

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        stage.style.setProperty("--mx", x.toFixed(3));
        stage.style.setProperty("--my", y.toFixed(3));
      });
    };

    const handleLeave = () => {
      window.cancelAnimationFrame(frame);
      stage.style.setProperty("--mx", "0");
      stage.style.setProperty("--my", "0");
    };

    stage.addEventListener("pointermove", handleMove);
    stage.addEventListener("pointerleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="hero-stage relative mx-auto w-full max-w-[560px] xl:max-w-none"
    >
      {/* Soft botanical glow behind the device */}
      <div
        aria-hidden="true"
        className="hero-phone-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 opacity-70"
      >
        <LeafGlyph />
      </div>

      {/* Slow orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-forest/10 xl:block"
      >
        <span className="absolute inset-10 rounded-full border border-forest/10" />
        <span className="absolute inset-24 rounded-full border border-dashed border-forest/10" />
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest-emerald/80 shadow-[0_0_0_5px_rgba(82,183,136,0.14)]" />
        <span className="absolute bottom-16 right-10 h-1.5 w-1.5 rounded-full bg-gold/80" />
      </div>

      <div id="demo" className="relative z-10 mx-auto w-[min(100%,318px)] sm:w-[332px]">
        <div
          aria-hidden="true"
          className="phone-reflection pointer-events-none absolute inset-x-8 -bottom-8 h-16 rounded-full"
        />
        <div className="hero-enter" style={{ "--enter-delay": "220ms" } as CSSProperties}>
          <PhoneFrame>
            <FocusDial />
          </PhoneFrame>
        </div>
      </div>

      <div className="parallax-card pointer-events-none absolute -left-4 top-6 z-20 hidden w-[178px] xl:block">
        <div className="animate-float" style={{ animationDelay: "400ms" }}>
          <DailyTasksCard compact />
        </div>
      </div>

      <div className="parallax-card pointer-events-none absolute -right-3 bottom-6 z-20 hidden w-[188px] xl:block">
        <div className="animate-float-slow" style={{ animationDelay: "900ms" }}>
          <BlockerCard />
        </div>
      </div>
    </div>
  );
}
