"use client";

const destinations = [
  { from: "Київ",  to: "Варшава",  km: "~800 км",  time: "~9 год"   },
  { from: "Київ",  to: "Краків",   km: "~850 км",  time: "~10 год"  },
  { from: "Київ",  to: "Кишинів",  km: "~470 км",  time: "~5,5 год" },
  { from: "Київ",  to: "Буковель", km: "~440 км",  time: "~5 год"   },
  { from: "Одеса", to: "Кишинів",  km: "~230 км",  time: "~3 год"   },
];

function prefillAndScroll(from: string, to: string) {
  // dispatch custom event — BookingForm listens and fills its state
  window.dispatchEvent(new CustomEvent("roosh:prefill", { detail: { from, to } }));

  // scroll to booking section
  const el = document.getElementById("booking");
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function Destinations() {
  return (
    <section className="fade-section py-24 bg-roosh-900 text-white" id="destinations">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">04</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Популярні напрямки</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.map((d) => (
            <div
              key={`${d.from}-${d.to}`}
              className="group border border-white/10 rounded-xl p-7 hover:border-accent hover:bg-accent/5 transition-all duration-250 cursor-pointer"
              onClick={() => prefillAndScroll(d.from, d.to)}
            >
              {/* Route */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base font-bold">{d.from}</span>
                <svg viewBox="0 0 20 8" fill="none" className="w-8 shrink-0 text-accent">
                  <path d="M0 4h17M13 1l4 3-4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-base font-bold">{d.to}</span>
              </div>

              {/* Stats */}
              <div className="flex gap-4 mb-5">
                <span className="flex items-center gap-1 text-[12px] text-white/50">
                  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {d.time}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-white/50">
                  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                    <path d="M2 8h12M10 5l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {d.km}
                </span>
              </div>

              <button
                onClick={(e) => { e.stopPropagation(); prefillAndScroll(d.from, d.to); }}
                className="text-[12px] font-semibold text-accent tracking-wider group-hover:tracking-[0.1em] transition-all"
              >
                Забронювати →
              </button>
            </div>
          ))}

          {/* CTA card */}
          <div className="border border-accent/30 rounded-xl p-7 bg-accent/8 flex flex-col justify-center gap-2">
            <h3 className="text-lg font-bold">Свій напрямок?</h3>
            <p className="text-sm text-white/50 mb-3">Розрахуємо вартість будь-якого маршруту</p>
            <button
              onClick={() => prefillAndScroll("", "")}
              className="self-start px-5 py-2 bg-accent text-black text-[12px] font-bold uppercase tracking-wider rounded hover:bg-accent-dim transition-colors"
            >
              Запросити ціну
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
