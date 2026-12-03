import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { NAV_LINKS } from "../lib/data";
import { useETClock } from "./ui";

/* ------------------------------------------------------------------ */
/* Ticker tape                                                         */
/* ------------------------------------------------------------------ */

interface Quote {
  sym: string;
  name: string;
  base: number;
  price: number;
  dir: "up" | "down";
}

const INITIAL_QUOTES: Quote[] = [
  { sym: "NQ", name: "Nasdaq-100 Fut", base: 21482.25, price: 21482.25, dir: "up" },
  { sym: "ES", name: "S&P 500 Fut", base: 5987.5, price: 5987.5, dir: "up" },
  { sym: "YM", name: "Dow Fut", base: 43921, price: 43921, dir: "down" },
];

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function TickerTape() {
  const [quotes, setQuotes] = useState(INITIAL_QUOTES);

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuotes((qs) =>
        qs.map((q) => {
          const step = (Math.random() - 0.48) * q.base * 0.0009;
          const price = Math.max(1, q.price + step);
          return { ...q, price, dir: price >= q.price ? "up" : "down" };
        }),
      );
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const strip = (keyPrefix: string) =>
    quotes.map((q) => {
      const chg = ((q.price - q.base) / q.base) * 100;
      return (
        <span key={`${keyPrefix}-${q.sym}`} className="flex items-center gap-3 px-6">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-fog">{q.sym}</span>
          <span
            key={q.price}
            className={cn(
              "price-pop font-mono text-[11px] tabular-nums",
              q.dir === "up" ? "text-mint" : "text-coral",
            )}
          >
            {fmt(q.price)}
          </span>
          <span
            className={cn(
              "font-mono text-[10px] tabular-nums",
              chg >= 0 ? "text-mint/80" : "text-coral/80",
            )}
          >
            {chg >= 0 ? "▲" : "▼"} {Math.abs(chg).toFixed(2)}%
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70 sm:inline">
            {q.name}
          </span>
        </span>
      );
    });

  return (
    <div className="marquee border-b border-line/60 bg-panel/60 py-2">
      <div className="marquee-track items-center">
        <div className="flex items-center">{strip("a")}</div>
        <div className="flex items-center" aria-hidden>
          {strip("b")}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center border border-vio/50 bg-vio/10 transition-colors group-hover:bg-vio/20">
        <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
          <line x1="4.5" y1="11" x2="4.5" y2="17" stroke="#9061ff" strokeWidth="1.4" />
          <rect x="2.6" y="12.4" width="3.8" height="3.2" fill="#9061ff" />
          <line x1="10" y1="6" x2="10" y2="15" stroke="#b49aff" strokeWidth="1.4" />
          <rect x="8.1" y="7.6" width="3.8" height="5" fill="#b49aff" />
          <line x1="15.5" y1="2" x2="15.5" y2="11" stroke="#efeafb" strokeWidth="1.4" />
          <rect x="13.6" y="3.6" width="3.8" height="5" fill="#efeafb" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[15px] font-bold tracking-tight text-fog">
          GRADE<span className="text-vio">/</span>NQ
        </span>
        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
          David's setup framework
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

export function Nav() {
  const clock = useETClock();

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-vio-soft"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 border border-line/80 bg-panel/70 px-3 py-1.5">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              clock.open ? "pulse-dot bg-mint" : clock.lunch ? "bg-amber" : "bg-muted/60",
            )}
          />
          <span className="font-mono text-[11px] tabular-nums tracking-[0.12em] text-fog">
            {clock.time} <span className="text-muted">ET</span>
          </span>
          <span
            className={cn(
              "hidden font-mono text-[9px] uppercase tracking-[0.22em] sm:inline",
              clock.open ? "text-mint" : clock.lunch ? "text-amber" : "text-muted",
            )}
          >
            {clock.phase}
          </span>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer className="relative border-t border-line/60 bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <Logo />
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
          A working checklist built from David's video framework for grading Nasdaq futures
          setups — mandatory criteria, A+ confluences, downgrades, skip rules and account
          allocation.
        </p>
        <p className="mt-5 max-w-sm border-l-2 border-coral/50 pl-4 text-[13px] leading-relaxed text-muted">
          This is one trader's personal framework, shared for education. It is not a guarantee
          of profit and not financial advice. Futures trading involves substantial risk of
          loss.
        </p>
      </div>
    </footer>
  );
}
