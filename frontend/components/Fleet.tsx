"use client";

import { useState } from "react";

type CarClass = "business" | "first" | "minivan";

interface Car {
  name: string;
  subtitle: string;
  features: { label: string; value: string }[];
  svg: React.ReactNode;
}

const cars: Record<CarClass, Car> = {
  business: {
    name: "Mercedes-Benz E-Class",
    subtitle: "Business Class",
    features: [
      { label: "Місць", value: "3 пасажири" },
      { label: "Салон", value: "Шкіра, клімат-контроль" },
      { label: "Wi-Fi", value: "Включено" },
      { label: "Вода", value: "Мінеральна вода" },
    ],
    svg: (
      <svg viewBox="0 0 120 60" fill="none" className="w-4/5 opacity-70">
        <path d="M10 40 Q30 20 60 20 Q90 20 110 40" stroke="white" strokeWidth="2"/>
        <path d="M5 42h110M20 42v6h10v-6m60 0v6h10v-6" stroke="white" strokeWidth="2"/>
        <ellipse cx="25" cy="48" rx="5" ry="5" stroke="white" strokeWidth="2"/>
        <ellipse cx="95" cy="48" rx="5" ry="5" stroke="white" strokeWidth="2"/>
      </svg>
    ),
  },
  first: {
    name: "Mercedes-Benz S-Class",
    subtitle: "First Class",
    features: [
      { label: "Місць", value: "3 пасажири" },
      { label: "Салон", value: "Масажні сидіння, нержавійка" },
      { label: "Wi-Fi", value: "Високошвидкісний" },
      { label: "Бар", value: "Міні-бар на борту" },
    ],
    svg: (
      <svg viewBox="0 0 120 60" fill="none" className="w-4/5 opacity-70">
        <path d="M8 42 Q35 16 60 16 Q85 16 112 42" stroke="white" strokeWidth="2"/>
        <path d="M3 44h114M18 44v6h12v-6m60 0v6h12v-6" stroke="white" strokeWidth="2"/>
        <ellipse cx="24" cy="50" rx="6" ry="6" stroke="white" strokeWidth="2"/>
        <ellipse cx="96" cy="50" rx="6" ry="6" stroke="white" strokeWidth="2"/>
      </svg>
    ),
  },
  minivan: {
    name: "Mercedes-Benz V-Class",
    subtitle: "Minivan VIP",
    features: [
      { label: "Місць", value: "до 7 пасажирів" },
      { label: "Салон", value: "Розкладні столики, TV" },
      { label: "Wi-Fi", value: "Роутер на борту" },
      { label: "Багаж", value: "Великий об'єм" },
    ],
    svg: (
      <svg viewBox="0 0 120 60" fill="none" className="w-4/5 opacity-70">
        <rect x="8" y="20" width="104" height="26" rx="4" stroke="white" strokeWidth="2"/>
        <path d="M8 30h104M30 20v10" stroke="white" strokeWidth="2"/>
        <ellipse cx="28" cy="46" rx="6" ry="6" stroke="white" strokeWidth="2"/>
        <ellipse cx="92" cy="46" rx="6" ry="6" stroke="white" strokeWidth="2"/>
      </svg>
    ),
  },
};

const tabs: { key: CarClass; label: string }[] = [
  { key: "business", label: "Business" },
  { key: "first", label: "First Class" },
  { key: "minivan", label: "Minivan" },
];

export default function Fleet() {
  const [active, setActive] = useState<CarClass>("business");
  const car = cars[active];

  return (
    <section className="fade-section py-24 bg-roosh-900 text-white" id="fleet">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">02</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Автопарк</h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-white/12 pb-4 mb-10">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`text-[11px] font-bold uppercase tracking-[0.12em] pb-1 border-b-2 transition-colors ${
                active === t.key
                  ? "text-white border-accent"
                  : "text-white/40 border-transparent hover:text-white/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Image placeholder */}
          <div className="aspect-video bg-roosh-800 rounded-xl border border-white/8 flex items-center justify-center">
            {car.svg}
          </div>

          {/* Info */}
          <div>
            <h3 className="text-3xl font-black mb-1">{car.name}</h3>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-7">{car.subtitle}</p>
            <ul className="flex flex-col gap-3 mb-8">
              {car.features.map((f) => (
                <li key={f.label} className="flex gap-3 text-sm text-white/70">
                  <span className="text-white/30 w-20 shrink-0">{f.label}</span>
                  {f.value}
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="inline-block px-6 py-2.5 bg-accent text-black text-[12px] font-bold uppercase tracking-wider rounded hover:bg-accent-dim transition-colors"
            >
              Обрати
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
