import { Sprout } from "lucide-react";

const items = [
  "Works fully offline",
  "Emergency calls stay open",
  "No Accessibility required",
  "Zero content logging",
  "Safe List protects essentials",
  "No account needed",
  "Android first",
  "3 daily emergency passes",
];

export function TrustMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden border-y border-card-border bg-[linear-gradient(90deg,#eef6f1_0%,#f6faf7_50%,#eef6f1_100%)] py-3.5"
    >
      <div className="edge-fade-x">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-3 px-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest-deep/85 sm:px-7"
                >
                  <Sprout className="h-3.5 w-3.5 text-forest-emerald" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
