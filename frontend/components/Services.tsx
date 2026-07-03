const services = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M6 34l3-14h26l3 14H6z" stroke="currentColor" strokeWidth="2"/>
        <circle cx="14" cy="36" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="34" cy="36" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 20V14a4 4 0 014-4h16a4 4 0 014 4v6" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "Трансфер з/до аеропорту",
    desc: "Зустрінемо з іменним табло, допоможемо з багажем та доставимо прямо до вашого порогу.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="8" y="14" width="32" height="20" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 34v4m16-4v4M8 22h32" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "Міжміські поїздки",
    desc: "Комфортні переїзди між містами в автомобілях представницького класу.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2"/>
        <path d="M24 14v10l6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Погодинна оренда",
    desc: "Автомобіль з водієм у вашому розпорядженні на потрібну кількість годин.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M24 6l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    title: "VIP-супровід",
    desc: "Персональний водій на ділові зустрічі, заходи та світські виходи.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M40 20c0 14-16 22-16 22S8 34 8 20a16 16 0 0132 0z" stroke="currentColor" strokeWidth="2"/>
        <circle cx="24" cy="20" r="4" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: "Туристичні тури",
    desc: "Індивідуальні маршрути по визначних пам'ятках з професійним гідом.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M6 38l9-9 8 4 10-14 9 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Корпоративні поїздки",
    desc: "Регулярний трансфер для співробітників компанії з гнучкою системою оплати.",
  },
];

export default function Services() {
  return (
    <section className="fade-section py-24 bg-white text-black" id="services">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">01</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Наші послуги</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="p-8 bg-gray-50 border border-gray-200 rounded-xl hover:border-accent hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(200,169,110,0.12)] transition-all duration-250"
            >
              <div className="text-black mb-5">{s.icon}</div>
              <h3 className="text-[1.05rem] font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
