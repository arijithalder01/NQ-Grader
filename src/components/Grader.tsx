import { useMemo, useState } from "react";
import { cn } from "../utils/cn";
import {
  B_FLAGS,
  CONFLUENCES,
  MANDATORY,
  PRESET_A_PLUS,
  PRESET_B,
  SKIP_FLAGS,
  computeGrade,
  type Grade,
  type GraderInput,
} from "../lib/data";
import { GRADE_TEXT, Reveal, SectionHeading } from "./ui";

const EMPTY: GraderInput = {
  mandatory: Array(6).fill(false),
  confluences: Array(6).fill(false),
  bFlags: Array(3).fill(false),
  skips: Array(3).fill(false),
};

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function Check({ on, tone = "vio" }: { on: boolean; tone?: "vio" | "amber" | "coral" }) {
  const onCls =
    tone === "amber"
      ? "border-amber bg-amber text-ink"
      : tone === "coral"
        ? "border-coral bg-coral text-ink"
        : "border-vio bg-vio text-ink";
  return (
    <span
      className={cn(
        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-all duration-200",
        on ? onCls : "border-line bg-panel2",
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 12 12"
        className={cn("h-3 w-3 transition-opacity", on ? "opacity-100" : "opacity-0")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <path d="M2 6.5 4.8 9 10 3" />
      </svg>
    </span>
  );
}

function FieldsetHead({
  index,
  title,
  count,
  total,
  tone,
}: {
  index: string;
  title: string;
  count: number;
  total: number;
  tone: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-line/70 pb-3">
      <h3 className="flex items-baseline gap-3">
        <span className={cn("font-mono text-[11px] font-bold tracking-[0.2em]", tone)}>{index}</span>
        <span className="font-display text-lg font-bold tracking-tight text-fog">{title}</span>
      </h3>
      <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-muted">
        {count}/{total}
      </span>
    </div>
  );
}

const NOTE_DOT: Record<string, string> = {
  good: "bg-mint",
  warn: "bg-amber",
  bad: "bg-coral",
  info: "bg-vio-soft",
};

/* ------------------------------------------------------------------ */
/* Grader                                                              */
/* ------------------------------------------------------------------ */

export function Grader() {
  const [input, setInput] = useState<GraderInput>(EMPTY);
  const [dir, setDir] = useState<"long" | "short">("long");

  const result = useMemo(() => computeGrade(input), [input]);
  const mCount = input.mandatory.filter(Boolean).length;
  const cCount = input.confluences.filter(Boolean).length;
  const bCount = input.bFlags.filter(Boolean).length;
  const sCount = input.skips.filter(Boolean).length;

  const toggle = (group: keyof GraderInput, i: number) =>
    setInput((s) => {
      const next = [...s[group]];
      next[i] = !next[i];
      return { ...s, [group]: next };
    });

  const meters: { label: string; value: number; total: number; cls: string }[] = [
    { label: "Mandatory", value: mCount, total: 6, cls: "bg-vio" },
    { label: "Confluences", value: cCount, total: 6, cls: "bg-vio-soft" },
    { label: "B-grade factors", value: bCount, total: 3, cls: "bg-amber" },
    { label: "Skip warnings", value: sCount, total: 3, cls: "bg-coral" },
  ];

  return (
    <section id="grader" className="relative border-t border-line/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="01 · Interactive grader"
          title={
            <>
              Run your setup through <span className="text-vio">David's checklist.</span>
            </>
          }
          lead="Tick what the chart actually shows — not what you hope it shows. The grader applies David's rules: six mandatory conditions qualify the trade, confluences upgrade it, downgrades weaken it, and stacked warnings kill it."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
          {/* ------------ controls ------------ */}
          <div className="space-y-10">
            {/* direction */}
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                  Trade direction
                </span>
                <div className="inline-flex border border-line/80 bg-panel p-1">
                  {(["long", "short"] as const).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDir(d)}
                      className={cn(
                        "px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] transition-all",
                        dir === d
                          ? d === "long"
                            ? "bg-mint/15 text-mint"
                            : "bg-coral/15 text-coral"
                          : "text-muted hover:text-fog",
                      )}
                    >
                      {d === "long" ? "▲ Long" : "▼ Short"}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                  M5 needs{" "}
                  <span className={dir === "long" ? "text-mint" : "text-coral"}>
                    {dir === "long" ? "sell-side" : "buy-side"} liquidity swept
                  </span>{" "}
                  first
                </span>
              </div>
            </Reveal>

            {/* mandatory */}
            <Reveal delay={60}>
              <div>
                <FieldsetHead
                  index="REQ"
                  title="Mandatory criteria"
                  count={mCount}
                  total={6}
                  tone="text-vio"
                />
                <div className="divide-y divide-line/50 border border-line/60 bg-panel/50">
                  {MANDATORY.map((m, i) => (
                    <button
                      key={m.id}
                      onClick={() => toggle("mandatory", i)}
                      aria-pressed={input.mandatory[i]}
                      className={cn(
                        "group flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-panel2/70",
                        input.mandatory[i] && "bg-vio/[0.06]",
                      )}
                    >
                      <Check on={input.mandatory[i]} />
                      <span className="flex-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-vio">
                            {m.id}
                          </span>
                          <span
                            className={cn(
                              "text-[14.5px] font-bold transition-colors",
                              input.mandatory[i] ? "text-fog" : "text-fog/85",
                            )}
                          >
                            {m.title}
                          </span>
                          <span className="border border-line/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                            {m.tag}
                          </span>
                        </span>
                        <span className="mt-1.5 block max-w-xl text-[13px] leading-relaxed text-muted">
                          {m.body}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* confluences */}
            <Reveal delay={90}>
              <div>
                <FieldsetHead
                  index="ADD"
                  title="A+ confluences"
                  count={cCount}
                  total={6}
                  tone="text-vio-soft"
                />
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {CONFLUENCES.map((c, i) => (
                    <button
                      key={c.id}
                      onClick={() => toggle("confluences", i)}
                      aria-pressed={input.confluences[i]}
                      title={c.body}
                      className={cn(
                        "group flex items-center gap-3 border px-4 py-3.5 text-left transition-all",
                        input.confluences[i]
                          ? "border-vio/60 bg-vio/10"
                          : "border-line/70 bg-panel/50 hover:border-vio/40 hover:bg-panel2/60",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center border font-mono text-sm font-bold transition-all duration-300",
                          input.confluences[i]
                            ? "rotate-90 border-vio bg-vio text-ink"
                            : "border-line text-muted group-hover:text-vio-soft",
                        )}
                      >
                        +
                      </span>
                      <span>
                        <span className="block font-mono text-[9.5px] tracking-[0.18em] text-vio-soft/80">
                          {c.id}
                        </span>
                        <span
                          className={cn(
                            "block text-[13px] font-bold leading-snug",
                            input.confluences[i] ? "text-fog" : "text-fog/85",
                          )}
                        >
                          {c.title}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Hover a confluence for David's note · 3+ aligned → A+
                </p>
              </div>
            </Reveal>

            {/* B flags + skip flags */}
            <div className="grid gap-8 md:grid-cols-2">
              <Reveal delay={60}>
                <div>
                  <FieldsetHead
                    index="DNF"
                    title="B-grade factors"
                    count={bCount}
                    total={3}
                    tone="text-amber"
                  />
                  <div className="divide-y divide-line/50 border border-line/60 bg-panel/50">
                    {B_FLAGS.map((b, i) => (
                      <button
                        key={b.id}
                        onClick={() => toggle("bFlags", i)}
                        aria-pressed={input.bFlags[i]}
                        className={cn(
                          "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-panel2/70",
                          input.bFlags[i] && "bg-amber/[0.06]",
                        )}
                      >
                        <Check on={input.bFlags[i]} tone="amber" />
                        <span>
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-amber">
                              {b.id}
                            </span>
                            <span className="text-[14px] font-bold text-fog/90">{b.title}</span>
                          </span>
                          <span className="mt-1.5 block text-[12.5px] leading-relaxed text-muted">
                            {b.body}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div>
                  <FieldsetHead
                    index="KIL"
                    title="Skip warnings"
                    count={sCount}
                    total={3}
                    tone="text-coral"
                  />
                  <div className="divide-y divide-line/50 border border-line/60 bg-panel/50">
                    {SKIP_FLAGS.map((s, i) => (
                      <button
                        key={s.id}
                        onClick={() => toggle("skips", i)}
                        aria-pressed={input.skips[i]}
                        className={cn(
                          "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-panel2/70",
                          input.skips[i] && "bg-coral/[0.06]",
                        )}
                      >
                        <Check on={input.skips[i]} tone="coral" />
                        <span>
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-coral">
                              {s.id}
                            </span>
                            <span className="text-[14px] font-bold text-fog/90">{s.title}</span>
                          </span>
                          <span className="mt-1.5 block text-[12.5px] leading-relaxed text-muted">
                            {s.body}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ------------ result panel ------------ */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={150}>
              <div className="border border-line/80 bg-panel/85 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex items-center justify-between border-b border-line/70 px-5 py-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
                    Verdict
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dir === "long" ? "▲ long bias" : "▼ short bias"}
                  </span>
                </div>

                <div className="px-6 pb-6 pt-7 text-center">
                  <div
                    key={result.grade}
                    className={cn("grade-pop font-display text-[6.5rem] font-extrabold leading-none", GRADE_TEXT[result.grade])}
                    style={{
                      textShadow:
                        result.grade === "A+"
                          ? "0 0 44px rgba(180,154,255,0.5)"
                          : result.grade === "SKIP"
                            ? "0 0 44px rgba(255,93,115,0.4)"
                            : "none",
                    }}
                  >
                    {result.grade}
                  </div>
                  <p className="mx-auto mt-4 max-w-[300px] text-[13.5px] leading-relaxed text-muted">
                    {result.headline}
                  </p>
                </div>

                <div className="space-y-3 border-t border-line/70 px-6 py-5">
                  {meters.map((m) => (
                    <div key={m.label}>
                      <div className="flex items-baseline justify-between font-mono text-[9.5px] uppercase tracking-[0.2em]">
                        <span className="text-muted">{m.label}</span>
                        <span className="tabular-nums text-fog">
                          {m.value}
                          <span className="text-muted">/{m.total}</span>
                        </span>
                      </div>
                      <div className="mt-1 h-1 bg-panel2">
                        <div
                          className={cn("h-full transition-all duration-500", m.cls)}
                          style={{ width: `${(m.value / m.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="max-h-56 space-y-2.5 overflow-y-auto border-t border-line/70 px-6 py-5">
                  {result.notes.map((n, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted">
                      <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", NOTE_DOT[n.tone])} />
                      {n.text}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-line/70 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-muted">
                      Deploy on
                    </span>
                    <span
                      key={result.accountsPct}
                      className={cn("grade-pop font-display text-3xl font-extrabold", GRADE_TEXT[result.grade])}
                    >
                      {result.accountsPct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 bg-panel2">
                    <div
                      className={cn(
                        "h-full transition-all duration-700",
                        result.grade === "B" ? "bg-amber" : result.grade === "SKIP" ? "bg-coral" : "bg-vio",
                      )}
                      style={{ width: `${result.accountsPct}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[12px] leading-snug text-muted">{result.accountsLabel}</p>
                </div>

                <div className="flex gap-2 border-t border-line/70 px-4 py-4">
                  <button
                    onClick={() => setInput(PRESET_A_PLUS)}
                    className="flex-1 border border-vio/50 bg-vio/10 px-2 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-vio-soft transition-colors hover:bg-vio/25"
                  >
                    Load A+ example
                  </button>
                  <button
                    onClick={() => setInput(PRESET_B)}
                    className="flex-1 border border-amber/50 bg-amber/10 px-2 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber transition-colors hover:bg-amber/25"
                  >
                    Load B example
                  </button>
                  <button
                    onClick={() => setInput(EMPTY)}
                    className="border border-line px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:border-coral/50 hover:text-coral"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </Reveal>
            <p className="mt-4 px-1 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.18em] text-muted/80">
              Rules · all 6 mandatory → qualifies as A · 3+ confluences → A+ · any B-factor or
              missing mandatory → B · 2+ skip warnings → no trade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export type { Grade };
