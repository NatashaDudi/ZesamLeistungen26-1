import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from "../imports/Header";
import Diagram from "../imports/Diagram";
import Today from "../imports/Today";
import OpenDurationHelper from "../imports/OpenDurationHelper";
import Categories from "../imports/Categories";
import Entries from "../imports/Entries";
import NoEntriesPast from "../imports/NoEntriesPast";
import HeaderFloating from "../imports/HeaderFloating";
import Dialog from "../imports/Dialog";
import LeistungSuchen from "../imports/LeistungSuchen";
import TodayHelpers from "../imports/TodayHelpers";
import PastHelpers from "../imports/PastHelpers";
import Interaktion from "../imports/Interaktion";

const slides = [
  { label: "Header", component: Header },
  { label: "Diagram", component: Diagram },
  { label: "Today", component: Today },
  { label: "Open Duration Helper", component: OpenDurationHelper },
  { label: "Categories", component: Categories },
  { label: "Entries", component: Entries },
  { label: "No Entries Past", component: NoEntriesPast },
  { label: "Header Floating", component: HeaderFloating },
  { label: "Dialog", component: Dialog },
  { label: "Leistung suchen", component: LeistungSuchen },
  { label: "Today Helpers", component: TodayHelpers },
  { label: "Past Helpers", component: PastHelpers },
  { label: "Interaktion", component: Interaktion },
];

export default function App() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);
  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const Slide = slides[current].component;

  return (
    <div className="relative flex flex-col bg-[#f5f4f3] size-full overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* slide area */}
      <div className="flex-1 overflow-auto relative">
        <Slide />
      </div>

      {/* bottom nav bar */}
      <div className="shrink-0 bg-[#100c08] flex items-center justify-between px-6 py-3 gap-4">
        <button
          onClick={prev}
          className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-sm font-['Coop:Regular',sans-serif] select-none"
        >
          <ChevronLeft size={16} />
          Zurück
        </button>

        {/* dot indicators */}
        <div className="flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              title={s.label}
              className={`rounded-full transition-all duration-200 ${
                i === current
                  ? "bg-[#04775b] w-6 h-2.5"
                  : "bg-white/30 hover:bg-white/50 w-2.5 h-2.5"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-sm font-['Coop:Regular',sans-serif] select-none"
        >
          Weiter
          <ChevronRight size={16} />
        </button>
      </div>

      {/* slide counter + label */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-[#100c08]/80 text-white text-xs px-3 py-1 rounded-full font-['Coop:Regular',sans-serif] pointer-events-none select-none backdrop-blur-sm">
        {current + 1} / {slides.length} — {slides[current].label}
      </div>
    </div>
  );
}
