import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import type { Grade } from "../lib/data";

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  kicker,
  title,
  lead,
}: {
  kicker: string;
  title: ReactNode;
  lead?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-vio">
        <span className="h-px w-8 bg-vio/70" aria-hidden />
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-fog sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Grade badge                                                         */
/* ------------------------------------------------------------------ */

export const GRADE_STYLES: Record<Grade, string> = {
  "A+": "border-vio-soft/60 bg-vio-soft/10 text-vio-soft",
  A: "border-vio/60 bg-vio/10 text-vio",
  B: "border-amber/60 bg-amber/10 text-amber",
  SKIP: "border-coral/60 bg-coral/10 text-coral",
};

export const GRADE_TEXT: Record<Grade, string> = {
  "A+": "text-vio-soft",
  A: "text-vio",
  B: "text-amber",
  SKIP: "text-coral",
};

export function GradeBadge({ grade, className }: { grade: Grade; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.18em]",
        GRADE_STYLES[grade],
        className,
      )}
    >
      {grade}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* NY session clock                                                    */
/* ------------------------------------------------------------------ */

export interface ETClock {
  time: string;
  phase: string;
  open: boolean;
  lunch: boolean;
}

export function useETClock(): ETClock {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const minutes = get("hour") * 60 + get("minute");

  let phase = "RTH CLOSED";
  let open = false;
  let lunch = false;
  if (minutes >= 570 && minutes < 690) {
    phase = "NY AM SESSION";
    open = true;
  } else if (minutes >= 690 && minutes < 810) {
    phase = "NY LUNCH";
    lunch = true;
  } else if (minutes >= 810 && minutes < 960) {
    phase = "NY PM SESSION";
    open = true;
  }

  return {
    time: `${String(get("hour")).padStart(2, "0")}:${String(get("minute")).padStart(2, "0")}:${String(
      get("second"),
    ).padStart(2, "0")}`,
    phase,
    open,
    lunch,
  };
}
