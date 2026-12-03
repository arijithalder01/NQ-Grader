import { useState } from "react";
import { cn } from "../utils/cn";
import { RISK_ROWS, type Grade } from "../lib/data";
import { GRADE_TEXT, Reveal, SectionHeading } from "./ui";

const BAR_COLOR: Record<Grade, string> = {
  "A+": "bg-vio-soft shadow-[0_0_18px_rgba(180,154,255,0.45)]",
  A: "bg-vio",
  B: "bg-amber",
  SKIP: "bg-coral/60",
};

export function Risk() {
  const [mode, setMode] = useState<"std" | "high">("std");

  return (
    <section id="risk" className="relative border-t border-line/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="05 · Risk allocation"
          title={
            <>
              Same framework, different <span className="text-vio">account coverage.</span>
            </>
          }
          lead="David scales participation by grade: B setups touch a small share of funded accounts, A setups a larger share, A+ setups most of them — though never every single one. And risk per account moves the other way from account count."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* bars */}
          <Reveal>
            <div className="border border-line/70 bg-panel/50 p-6 sm:p-8">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                  Funded accounts deployed · by grade
                </span>
                <div className="inline-flex border border-line/80 bg-ink p-1">
                  <button
                    onClick={() => setMode("std")}
                    className={cn(
                      "px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all",
                      mode === "std" ? "bg-vio/20 text-vio-soft" : "text-muted hover:text-fog",
                    )}
                  >
                    Lower risk · more accounts
                  </button>
                  <button
                    onClick={() => setMode("high")}
                    className={cn(
                      "px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all",
                      mode === "high" ? "bg-vio/20 text-vio-soft" : "text-muted hover:text-fog",
                    )}
                  >
                    Higher risk · fewer accounts
                  </button>
                </div>
              </div>

              <div className="space-y-7">
                {RISK_ROWS.map((row) => {
                  const pct = mode === "std" ? row.std : row.high;
                  return (
                    <div key={row.grade} className="group">
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={cn(
                              "inline-flex min-w-12 justify-center border px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.18em]",
                              row.grade === "A+" && "border-vio-soft/50 text-vio-soft",
                              row.grade === "A" && "border-vio/50 text-vio",
                              row.grade === "B" && "border-amber/50 text-amber",
                              row.grade === "SKIP" && "border-coral/50 text-coral",
                            )}
                          >
                            {row.grade}
                          </span>
                          <span className="hidden text-[12.5px] text-muted sm:inline">{row.desc}</span>
                        </div>
                        <span
                          key={pct}
                          className={cn("grade-pop font-display text-2xl font-extrabold tabular-nums", GRADE_TEXT[row.grade])}
                        >
                          {pct === 0 ? "0%" : `~${pct}%`}
                        </span>
                      </div>
                      <div className="relative mt-2.5 h-3.5 overflow-hidden bg-panel2">
                        {/* account cell ticks */}
                        <div
                          className="absolute inset-0 opacity-40"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(90deg, transparent 0, transparent calc(10% - 1px), #0c0913 calc(10% - 1px), #0c0913 10%)",
                          }}
                          aria-hidden
                        />
                        <div
                          className={cn("h-full transition-all duration-700 ease-out", BAR_COLOR[row.grade])}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/80 sm:hidden">
                        {row.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-8 border-t border-dashed border-line/70 pt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted">
                Toggle the risk dial — more risk per account means fewer accounts in play. David's
                own contrast: <span className="text-coral">a higher-risk trade on ~30%</span> of
                accounts vs <span className="text-mint">a lower-risk trade on ~half</span>.
              </p>
            </div>
          </Reveal>

          {/* side notes */}
          <div className="space-y-4">
            <Reveal delay={80}>
              <div className="border border-line/70 bg-panel/50 px-6 py-6 transition-colors hover:border-vio/40">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-vio">
                  Conviction → coverage
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  Grade drives participation. Risking <span className="text-fog">more per account</span>{" "}
                  means deploying on <span className="text-fog">fewer accounts</span> — the two levers
                  always move against each other.
                </p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="border border-line/70 bg-panel/50 px-6 py-6 transition-colors hover:border-vio/40">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-vio">
                  Rarity check
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  A+ setups are uncommon — around{" "}
                  <span className="font-display text-lg font-extrabold text-vio-soft">1–2 per month</span>{" "}
                  in David's experience. If you're "finding" five a week, the bar has slipped.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="border border-vio/40 bg-vio/[0.07] px-6 py-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-vio-soft">
                  For newer traders
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fog/85">
                  Build mainly around <span className="font-bold text-vio-soft">A and A+ setups</span>.
                  Spraying B setups or scaling aggressively is how frameworks die — wait for the
                  grade to earn the size.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
