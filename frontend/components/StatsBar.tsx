const stats = [
  { num: "500+", label: "Виконаних рейсів" },
  { num: "30+", label: "Міст" },
  { num: "4.9★", label: "Середня оцінка" },
  { num: "24/7", label: "Підтримка клієнтів" },
];

export default function StatsBar() {
  return (
    <div className="fade-section bg-black border-y border-white/8 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-around gap-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center text-white">
            <span className="block text-3xl font-black text-accent tracking-tight">{s.num}</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45 mt-1">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
