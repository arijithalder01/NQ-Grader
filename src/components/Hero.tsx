import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { HERO_STATS } from "../lib/data";
import { GradeBadge, Reveal, useETClock } from "./ui";

/* ------------------------------------------------------------------ */
/* Live sparkline price feed                                           */
/* ------------------------------------------------------------------ */

const BASE_PRICE = 21482.25;

function useNqFeed(points = 30) {
  const [series, setSeries] = useState<number[]>(() =>
    Array.from({ length: points }, (_, i) => BASE_PRICE + Math.sin(i / 3) * 14 + i * 0.8),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSeries((s) => {
        const last = s[s.length - 1];
        const next = last + (Math.random() - 0.46) * 16;
        return [...s.slice(1), next];
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return series;
}

function Sparkline({ series }: { series: number[] }) {
  const w = 300;
  const h = 56;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const pts = series
    .map((p, i) => `${((i / (series.length - 1)) * w).toFixed(1)},${(h - 6 - ((p - min) / span) * (h - 12)).toFixed(1)}`)
    .join(" ");
  const lastY = h - 6 - ((series[series.length - 1] - min) / span) * (h - 12);
  const up = series[series.length - 1] >= series[0];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-14 w-full" preserveAspectRatio="none" aria-hidden>
      <polyline
        points={pts}
        fill="none"
        stroke={up ? "#41e39a" : "#ff5d73"}
        strokeWidth="1.6"
        strokeLinejoin="round"
        style={{ transition: "stroke 0.4s" }}
      />
      <circle
        cx={w}
        cy={lastY}
        r="2.6"
        fill={up ? "#41e39a" : "#ff5d73"}
        style={{ transition: "cy 0.5s" }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Terminal card                                                       */
/* ------------------------------------------------------------------ */

function Meter({ label, value, total, tone }: { label: string; value: number; total: number; tone: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="text-muted">{label}</span>
        <span className="tabular-nums text-fog">
          {value}
          <span className="text-muted">/{total}</span>
        </span>
      </div>
      <div className="mt-1.5 h-1 bg-panel2">
        <div
          className={cn("h-full transition-all duration-700", tone)}
          style={{ width: `${(value / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

function TerminalCard() {
  const series = useNqFeed();
  const clock = useETClock();
  const price = series[series.length - 1];
  const chg = ((price - BASE_PRICE) / BASE_PRICE) * 100;
  const up = chg >= 0;

  return (
    <div className="relative border border-line/80 bg-panel/80 shadow-[0_30px_80px_-30px_rgba(90,47,214,0.45)]">
      {/* corner ticks */}
      <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-vio" aria-hidden />
      <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-vio" aria-hidden />
      <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-vio" aria-hidden />
      <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-vio" aria-hidden />

      <div className="flex items-center justify-between border-b border-line/70 px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
          Setup grader · live read
        </span>
        <span className="font-mono text-[10px] tabular-nums tracking-[0.14em] text-muted">
          {clock.time} ET
        </span>
      </div>

      <div className="grid grid-cols-[auto_1fr] items-center gap-6 px-5 py-5">
        <div className="relative grid h-28 w-28 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#1b1430" strokeWidth="7" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#b49aff"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="326.7"
              strokeDashoffset="26"
              style={{ filter: "drop-shadow(0 0 6px rgba(180,154,255,0.55))" }}
            />
          </svg>
          <div className="text-center">
            <div className="font-display text-4xl font-extrabold leading-none text-vio-soft">A+</div>
            <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-muted">
              Current read
            </div>
          </div>
        </div>
        <div className="space-y-3.5">
          <Meter label="Mandatory" value={6} total={6} tone="bg-vio" />
          <Meter label="Confluences" value={4} total={6} tone="bg-vio-soft" />
          <Meter label="Warnings" value={0} total={3} tone="bg-coral" />
        </div>
      </div>

      <div className="border-t border-line/70 px-5 py-4">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              NQ · E-mini Nasdaq-100
            </div>
            <div className="mt-1 flex items-baseline gap-3">
              <span
                key={price}
                className={cn(
                  "price-pop font-mono text-2xl font-semibold tabular-nums",
                  up ? "text-mint" : "text-coral",
                )}
              >
                {price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={cn("font-mono text-[11px] tabular-nums", up ? "text-mint/80" : "text-coral/80")}>
                {up ? "+" : ""}
                {chg.toFixed(2)}%
              </span>
            </div>
          </div>
          <div
            className={cn(
              "border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em]",
              clock.open ? "border-mint/40 text-mint" : "border-amber/40 text-amber",
            )}
          >
            {clock.phase}
          </div>
        </div>
        <div className="mt-3">
          <Sparkline series={series} />
        </div>
        <p className="mt-3 border-t border-dashed border-line/70 pt-3 font-mono text-[9.5px] uppercase tracking-[0.18em] leading-relaxed text-muted">
          Power of three · <span className="text-fog/80">Open</span> →{" "}
          <span className="text-amber">Manipulation</span> →{" "}
          <span className="text-vio-soft">Expansion</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const LEGEND: { grade: "A+" | "A" | "B" | "SKIP"; text: string }[] = [
  { grade: "A+", text: "framework + confluences" },
  { grade: "A", text: "framework complete" },
  { grade: "B", text: "weakened — small size" },
  { grade: "SKIP", text: "warnings stacked" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-vio">
                <span className="h-px w-10 bg-vio/70" aria-hidden />
                NQ futures · setup grading protocol
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-6 font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-tight text-fog sm:text-6xl lg:text-[4.4rem]">
                Grade the setup.
                <br />
                <span className="text-vio">Then</span> risk the account.
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-muted">
                David's checklist for Nasdaq futures: six mandatory conditions decide whether a
                setup is <span className="text-vio-soft">A+</span>,{" "}
                <span className="text-vio">A</span>, <span className="text-amber">B</span> — or
                skipped before it costs anything. The entry model is the easy part. Consistency is
                the edge.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#grader"
                  className="group inline-flex items-center gap-3 bg-vio px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-ink transition-all hover:-translate-y-0.5 hover:bg-vio-soft hover:shadow-[0_14px_40px_-10px_rgba(144,97,255,0.65)]"
                >
                  Run the setup grader
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M2 8h11M9 3l5 5-5 5" />
                  </svg>
                </a>
                <a
                  href="#criteria"
                  className="inline-flex items-center gap-2 border border-line px-6 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:border-vio/60 hover:text-fog"
                >
                  Study the framework
                </a>
              </div>
            </Reveal>
            <Reveal delay={340}>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
                {LEGEND.map((l) => (
                  <span key={l.grade} className="flex items-center gap-2.5">
                    <GradeBadge grade={l.grade} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {l.text}
                    </span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:justify-self-end lg:w-full lg:max-w-md">
            <TerminalCard />
          </Reveal>
        </div>

        {/* stats rail */}
        <Reveal delay={120}>
          <dl className="mt-16 grid grid-cols-2 gap-px border border-line/70 bg-line/40 lg:mt-24 lg:grid-cols-4">
            {HERO_STATS.map((s, i) => (
              <div
                key={i}
                className="group bg-ink px-6 py-6 transition-colors hover:bg-panel lg:px-8 lg:py-7"
              >
                <dd className="font-display text-3xl font-extrabold tracking-tight text-fog transition-colors group-hover:text-vio-soft lg:text-4xl">
                  {s.value}
                </dd>
                <dt className="mt-2 max-w-[220px] text-[12.5px] leading-snug text-muted">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
