import { Footer, Nav, TickerTape } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { Grader } from "./components/Grader";
import { Confluences, Criteria, Warnings } from "./components/Framework";
import { Risk } from "./components/Risk";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink font-body text-fog antialiased">
      {/* ambient background layers */}
      <div className="chart-grid pointer-events-none fixed inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none fixed inset-0" aria-hidden />
      <div className="noise-layer pointer-events-none fixed inset-0" aria-hidden />

      <div className="relative">
        <TickerTape />
        <Nav />
        <main>
          <Hero />
          <Grader />
          <Criteria />
          <Confluences />
          <Warnings />
          <Risk />
        </main>
        <Footer />
      </div>
    </div>
  );
}
