import { B_FLAGS, CONFLUENCES, MANDATORY, SKIP_FLAGS } from "../lib/data";
import { Reveal, SectionHeading } from "./ui";

/* ------------------------------------------------------------------ */
/* 02 · Mandatory criteria ledger                                      */
/* ------------------------------------------------------------------ */

export function Criteria() {
  return (
    <section id="criteria" className="relative border-t border-line/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="02 · Mandatory framework"
          title={
            <>
              Six conditions before the entry model <span className="text-vio">even matters.</span>
            </>
          }
          lead="David grades top-down: the draw, the profile, the level, the time, the manipulation, the close. Only when all six are present does he care which entry trigger you use — order block, fair value gap, whatever. Pick one model and apply it mechanically."
        />

        <div className="border-t border-line/60">
          {MANDATORY.map((m, i) => (
            <Reveal key={m.id} delay={i * 60}>
              <div className="group relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-line/60 py-7 transition-colors hover:bg-panel/60 sm:grid-cols-[72px_1fr_auto] sm:gap-x-10 lg:py-8">
                <span
                  className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-vio transition-transform duration-300 group-hover:scale-y-100"
                  aria-hidden
                />
                <span className="font-mono text-sm font-bold tracking-[0.14em] text-vio transition-transform duration-300 group-hover:translate-x-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="max-w-2xl">
                  <h3 className="font-display text-xl font-bold tracking-tight text-fog transition-colors group-hover:text-vio-soft sm:text-[1.4rem]">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{m.body}</p>
                </div>
                <span className="hidden self-center border border-line/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted transition-colors group-hover:border-vio/50 group-hover:text-vio-soft sm:inline-block">
                  {m.tag}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 flex flex-wrap items-center gap-3 border border-dashed border-vio/40 bg-vio/[0.05] px-5 py-4 text-[13.5px] leading-relaxed text-muted">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-vio">
              David's note
            </span>
            Once the six conditions are present, the entry model matters far less than consistency.
            Choose the model that works for you — and apply it mechanically, every single time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · A+ confluences                                                 */
/* ------------------------------------------------------------------ */

export function Confluences() {
  return (
    <section id="confluences" className="relative border-t border-line/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="03 · A+ confluences"
          title={
            <>
              What lifts a plain A into <span className="text-vio-soft">A+ territory.</span>
            </>
          }
          lead="None of these are required — they stack. The more that line up on top of the mandatory framework, the stronger the setup reads to David, and the wider he spreads it across accounts."
        />

        <div className="grid gap-x-12 md:grid-cols-2">
          {CONFLUENCES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 90}>
              <div className="group flex gap-5 border-t border-line/60 py-6 transition-colors hover:border-vio/50">
                <span
                  className="mt-1 grid h-9 w-9 shrink-0 place-items-center border border-line bg-panel font-mono text-lg font-bold text-muted transition-all duration-300 group-hover:rotate-90 group-hover:border-vio group-hover:bg-vio/15 group-hover:text-vio-soft"
                  aria-hidden
                >
                  +
                </span>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-vio-soft/80">
                      {c.id}
                    </span>
                    <h3 className="font-display text-[1.05rem] font-bold tracking-tight text-fog">
                      {c.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted">{c.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line/60 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span>
              <span className="text-vio-soft">3+ aligned</span> → A+ candidate
            </span>
            <span>SMT is optional — never a requirement</span>
            <span>True A+ setups: ~1–2 per month</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · B-factors + skip rules                                         */
/* ------------------------------------------------------------------ */

export function Warnings() {
  return (
    <section id="warnings" className="relative border-t border-line/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="04 · Downgrades & skips"
          title={
            <>
              What knocks it to <span className="text-amber">B</span> — and what gets it{" "}
              <span className="text-coral">skipped.</span>
            </>
          }
          lead="A single warning sign lowers quality; several combined end the discussion. David's downgrade logic is blunt on purpose — it exists to protect accounts from almost-good setups."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* B panel */}
          <Reveal>
            <div className="h-full border border-amber/25 bg-panel/60">
              <div className="flex items-center justify-between border-b border-amber/25 px-6 py-4">
                <h3 className="font-display text-lg font-bold tracking-tight text-amber">
                  Downgrade to B
                </h3>
                <span className="border border-amber/50 bg-amber/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-amber">
                  REDUCED SIZE
                </span>
              </div>
              <ul className="divide-y divide-line/50">
                {B_FLAGS.map((b, i) => (
                  <li key={b.id} className="group flex gap-4 px-6 py-5 transition-colors hover:bg-amber/[0.05]">
                    <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-amber/80">
                      B{i + 1}
                    </span>
                    <div>
                      <h4 className="text-[14.5px] font-bold text-fog">{b.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{b.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Skip panel */}
          <Reveal delay={110}>
            <div className="h-full border border-coral/25 bg-panel/60">
              <div className="flex items-center justify-between border-b border-coral/25 px-6 py-4">
                <h3 className="font-display text-lg font-bold tracking-tight text-coral">
                  When David skips
                </h3>
                <span className="border border-coral/50 bg-coral/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-coral">
                  NO TRADE
                </span>
              </div>
              <ul className="divide-y divide-line/50">
                {SKIP_FLAGS.map((s, i) => (
                  <li key={s.id} className="group flex gap-4 px-6 py-5 transition-colors hover:bg-coral/[0.05]">
                    <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-coral/80">
                      S{i + 1}
                    </span>
                    <div>
                      <h4 className="text-[14.5px] font-bold text-fog">{s.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* R:R diagram */}
              <div className="border-t border-coral/25 px-6 py-5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-muted">
                  David's example · unfavorable R:R
                </p>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-16 font-mono text-[9.5px] uppercase tracking-[0.14em] text-coral">
                      Stop 150
                    </span>
                    <div className="h-3 w-[60%] bg-coral/70 transition-all duration-500 hover:bg-coral" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-16 font-mono text-[9.5px] uppercase tracking-[0.14em] text-vio-soft">
                      Target 100
                    </span>
                    <div className="h-3 w-[40%] bg-vio/70 transition-all duration-500 hover:bg-vio" />
                  </div>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">
                  He wants roughly <span className="font-bold text-fog">2R to the major draw</span>{" "}
                  — risking 150 to make 100 fails the math before the chart is even discussed.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* combo callout */}
        <Reveal delay={80}>
          <div className="mt-6 flex flex-col gap-4 border border-coral/40 bg-coral/[0.06] px-6 py-5 sm:flex-row sm:items-center">
            <span className="shrink-0 border border-coral/60 bg-coral/15 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-coral">
              The skip combo
            </span>
            <p className="text-[13.5px] leading-relaxed text-fog/85">
              David's own example stacks all three: a late higher-time-frame entry,{" "}
              <span className="font-bold text-coral">a 150-pt stop against a 100-pt target</span>,
              and price hovering under an unflipped 9:30 open. One warning lowers quality — three
              together, there is no trade.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
