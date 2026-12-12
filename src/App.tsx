import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FamilyLedger } from "./components/FamilyLedger";
import { SpellfixPlate } from "./components/plates/SpellfixPlate";
import { SayiPlate } from "./components/plates/SayiPlate";
import { DenklemPlate } from "./components/plates/DenklemPlate";
import { KesirPlate } from "./components/plates/KesirPlate";
import { DiktePlate } from "./components/plates/DiktePlate";
import { PiPlate } from "./components/plates/PiPlate";
import { SvgPlate } from "./components/plates/SvgPlate";
import { AssistantSection } from "./components/AssistantSection";
import { Colophon } from "./components/Colophon";

export function App() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <a
        href="#fihrist"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 font-mono text-xs"
      >
        İçeriğe geç
      </a>

      <Header />

      <main className="flex-1">
        <Hero />
        <FamilyLedger />

        {/* Quiet archival section banner introducing the seven plates */}
        <div className="bg-paper border-b border-rule">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between gap-4 font-mono text-[0.66rem] tracking-[0.14em] uppercase text-ink-muted">
            <span>Bölüm I · Model Levhaları</span>
            <span className="hidden sm:block flex-1 h-px bg-rule" aria-hidden="true" />
            <span>01 — 07</span>
          </div>
        </div>

        <SpellfixPlate />
        <SayiPlate />
        <DenklemPlate />
        <KesirPlate />
        <DiktePlate />
        <PiPlate />
        <SvgPlate />

        <AssistantSection />
      </main>

      <Colophon />
    </div>
  );
}

export default App;
