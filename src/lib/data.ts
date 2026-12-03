export interface ChecklistItem {
  id: string;
  title: string;
  body: string;
  tag?: string;
}

/* ------------------------------------------------------------------ */
/* 1 · MANDATORY CRITERIA                                              */
/* ------------------------------------------------------------------ */

export const MANDATORY: ChecklistItem[] = [
  {
    id: "M1",
    title: "A clear, low-resistance draw on liquidity",
    body: "There must be an obvious price target. If the draw on liquidity is unclear, David treats the whole idea as low probability — no clear target, no trade.",
    tag: "Target",
  },
  {
    id: "M2",
    title: "A market profile that supports expansion",
    body: "Price should be positioned to expand toward the target — not still consolidating, and not retracing without a framework for the next move.",
    tag: "Profile",
  },
  {
    id: "M3",
    title: "A key level to trade away from",
    body: "A gap, an old higher low inside a range, or an order block. David's personal preference: gaps and old higher lows within ranges.",
    tag: "Level",
  },
  {
    id: "M4",
    title: "Alignment between time and price",
    body: "Time of day, the session, and where price sits inside the candle. The idea should fit the higher-time-frame candle's power of three — open, manipulation, expansion (OHLC / OLHC).",
    tag: "Time",
  },
  {
    id: "M5",
    title: "Manipulation into the key level",
    body: "Opposing liquidity must be swept before entry. For a short: buy-side liquidity swept first. For a long: sell-side liquidity swept. Only then trade away from the level.",
    tag: "Liquidity",
  },
  {
    id: "M6",
    title: "A higher-time-frame candle closure",
    body: "The close frames the next expansion phase. Newer traders should wait for HTF candle-two to close, then hunt lower-time-frame entries into candle three.",
    tag: "Close",
  },
];

/* ------------------------------------------------------------------ */
/* 2 · A+ CONFLUENCES                                                  */
/* ------------------------------------------------------------------ */

export const CONFLUENCES: ChecklistItem[] = [
  {
    id: "C1",
    title: "Daily profile alignment",
    body: "The current daily candle's development can support or weaken the idea, depending on its manipulation and expansion phases.",
  },
  {
    id: "C2",
    title: "Key opening-price flip in the AM",
    body: "The 9:30 and 10:00 a.m. opens can act as support or resistance. A setup that flips and retests one of these openings earns a confluence.",
  },
  {
    id: "C3",
    title: "NQ · ES · YM alignment",
    body: "Ideally NQ and ES move in alignment away from their respective key levels. If YM lines up too, David counts it as extra confirmation.",
  },
  {
    id: "C4",
    title: "Intermediate draws still available",
    body: "Price should not have already taken the intermediate liquidity target on the way to the bigger one — an untouched intermediate level can force an early reversal.",
  },
  {
    id: "C5",
    title: "SMT at a predetermined key level",
    body: "Optional and high-value, never a requirement. Look for SMT divergence where a reversal is already expected — not at random levels.",
  },
  {
    id: "C6",
    title: "Multi-time-frame candle alignment",
    body: "For example: an M15 candle-two closure inside an hourly candle three suggests the next M15 candle may expand with the hourly move.",
  },
];

/* ------------------------------------------------------------------ */
/* 3 · B-GRADE FACTORS                                                 */
/* ------------------------------------------------------------------ */

export const B_FLAGS: ChecklistItem[] = [
  {
    id: "B1",
    title: "The main HTF draw is already taken",
    body: "If the larger higher-time-frame target has already been reached, the setup cannot qualify as an A in David's framework.",
  },
  {
    id: "B2",
    title: "Entry too deep in the range",
    body: "For a long, David wants the lower half — the discount — of the implied dealing range, not an entry near the target in the upper half.",
  },
  {
    id: "B3",
    title: "Expansion without manipulation",
    body: "No opposing liquidity taken, no retracement into a key level. Expansion straight off nothing reads lower probability.",
  },
];

/* ------------------------------------------------------------------ */
/* 4 · SKIP WARNINGS                                                   */
/* ------------------------------------------------------------------ */

export const SKIP_FLAGS: ChecklistItem[] = [
  {
    id: "S1",
    title: "Entry late in the HTF candle",
    body: "Near the end of a higher-time-frame candle, David waits for the next candle's development — and its possible manipulation — before positioning.",
  },
  {
    id: "S2",
    title: "Stop too large for the target",
    body: "A 150-point stop chasing a 100-point target is a pass. He wants roughly 2R to the major draw on liquidity.",
  },
  {
    id: "S3",
    title: "Pressing into an unflipped opening price",
    body: "Consolidating just below the 9:30 or 10:00 open? Those openings act as resistance. Price must displace through and flip the level first.",
  },
];

/* ------------------------------------------------------------------ */
/* GRADING ENGINE                                                      */
/* ------------------------------------------------------------------ */

export type Grade = "A+" | "A" | "B" | "SKIP";

export interface GradeNote {
  tone: "good" | "warn" | "bad" | "info";
  text: string;
}

export interface GradeResult {
  grade: Grade;
  headline: string;
  notes: GradeNote[];
  accountsPct: number;
  accountsLabel: string;
}

export const ALLOCATION: Record<Grade, { pct: number; label: string }> = {
  "A+": { pct: 80, label: "Most funded accounts — but not every one" },
  A: { pct: 50, label: "A larger share of funded accounts" },
  B: { pct: 20, label: "A small slice of accounts, or a modest objective" },
  SKIP: { pct: 0, label: "No accounts. No position. Wait for the next candle." },
};

const HEADLINES: Record<Grade, string> = {
  "A+": "Full framework, stacked confluences. This is what full deployment looks like.",
  A: "Framework complete. Pick your entry model and execute it mechanically.",
  B: "Weakened framework. Small slice of accounts only — or a modest objective.",
  SKIP: "Warning signs stacked. David stands aside and waits for the next candle.",
};

export interface GraderInput {
  mandatory: boolean[];
  confluences: boolean[];
  bFlags: boolean[];
  skips: boolean[];
}

export function computeGrade(input: GraderInput): GradeResult {
  const mCount = input.mandatory.filter(Boolean).length;
  const cCount = input.confluences.filter(Boolean).length;
  const bCount = input.bFlags.filter(Boolean).length;
  const sCount = input.skips.filter(Boolean).length;

  let grade: Grade;
  if (sCount >= 2) grade = "SKIP";
  else if (bCount > 0 || mCount < 6) grade = "B";
  else if (cCount >= 3 && sCount === 0) grade = "A+";
  else grade = "A";

  const notes: GradeNote[] = [];

  if (grade === "SKIP") {
    SKIP_FLAGS.forEach((f, i) => {
      if (input.skips[i]) notes.push({ tone: "bad", text: `${f.id} · ${f.title}` });
    });
    notes.push({
      tone: "bad",
      text: "One warning lowers quality. Several combined — David skips the trade entirely.",
    });
  } else {
    if (mCount === 6) {
      notes.push({ tone: "good", text: "All six mandatory conditions present — the framework holds." });
    } else {
      const missing = MANDATORY.filter((_, i) => !input.mandatory[i]).map((m) => `${m.id} · ${m.title}`);
      notes.push({ tone: "bad", text: `Mandatory criteria missing (${6 - mCount}): ${missing.join("  |  ")}` });
      notes.push({ tone: "info", text: "An incomplete framework cannot grade as an A — regardless of the entry model." });
    }

    B_FLAGS.forEach((f, i) => {
      if (input.bFlags[i]) notes.push({ tone: "warn", text: `B-grade factor — ${f.title.toLowerCase()}.` });
    });

    if (sCount === 1) {
      const flag = SKIP_FLAGS[input.skips.indexOf(true)];
      notes.push({ tone: "warn", text: `Single warning sign: ${flag.title.toLowerCase()} — size down accordingly.` });
      if (cCount >= 3) {
        notes.push({ tone: "warn", text: "That one warning is enough to knock this from A+ down to A." });
      }
    }

    if (grade === "A+") {
      notes.push({ tone: "good", text: `${cCount} of 6 A+ confluences aligned — the more that line up, the stronger it reads.` });
    } else if (grade === "A" && cCount > 0) {
      notes.push({ tone: "info", text: `${cCount} of 6 confluences present. Three or more would lift this to A+.` });
    } else if (grade === "A") {
      notes.push({ tone: "info", text: "No added confluences — still a valid A. Confluences upgrade, they don't qualify." });
    }

    if (grade === "A+" || grade === "A") {
      notes.push({
        tone: "info",
        text: "Entry model — order block, FVG, whatever — matters less than applying it mechanically and consistently.",
      });
    }
  }

  const alloc = ALLOCATION[grade];
  return {
    grade,
    headline: HEADLINES[grade],
    notes,
    accountsPct: alloc.pct,
    accountsLabel: alloc.label,
  };
}

/* ------------------------------------------------------------------ */
/* PRESETS (mirror the two annotated examples)                         */
/* ------------------------------------------------------------------ */

export const PRESET_A_PLUS: GraderInput = {
  mandatory: [true, true, true, true, true, true],
  confluences: [true, false, false, true, false, true], // C1 daily alignment, C4 draws intact, C6 MTF candles
  bFlags: [false, false, false],
  skips: [false, false, false],
};

export const PRESET_B: GraderInput = {
  mandatory: [false, true, true, true, true, true], // M1 fails: HTF draw unclear
  confluences: [false, true, false, false, false, false], // C2 opening flip present on LTF
  bFlags: [false, false, false],
  skips: [false, true, false], // S2: oversized stop
};

/* ------------------------------------------------------------------ */
/* 5 · RISK ALLOCATION                                                 */
/* ------------------------------------------------------------------ */

export interface RiskRow {
  grade: Grade;
  desc: string;
  std: number; // lower risk per account → more accounts
  high: number; // higher risk per account → fewer accounts
}

export const RISK_ROWS: RiskRow[] = [
  { grade: "A+", desc: "Mandatory framework + stacked confluences", std: 80, high: 55 },
  { grade: "A", desc: "Mandatory framework, fewer confluences", std: 50, high: 30 },
  { grade: "B", desc: "Weakened framework — limited participation", std: 20, high: 10 },
  { grade: "SKIP", desc: "Multiple warning signs combined", std: 0, high: 0 },
];

/* ------------------------------------------------------------------ */
/* MISC                                                                */
/* ------------------------------------------------------------------ */

export const HERO_STATS = [
  { value: "06", label: "Mandatory conditions before the entry model matters" },
  { value: "06", label: "A+ confluences that stack on top of the framework" },
  { value: "≈2R", label: "Minimum David wants to the major draw on liquidity" },
  { value: "1–2×", label: "How often a true A+ setup shows up per month" },
];

export const NAV_LINKS = [
  { href: "#grader", label: "Grader" },
  { href: "#criteria", label: "Criteria" },
  { href: "#confluences", label: "A+ Confluences" },
  { href: "#risk", label: "Risk" },
];
