const items = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Точність",
    desc: "Жодних запізнень. Ми відстежуємо рейси та підлаштовуємось під реальний розклад.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: "Безпека",
    desc: "Усі водії проходять суворий відбір. Автомобілі регулярно проходять технічний огляд.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Преміум-комфорт",
    desc: "Лише автомобілі бізнес- та першого класу з повним набором зручностей на борту.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M9 7h6M9 11h6M9 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: "Просте бронювання",
    desc: "Форма на сайті, дзвінок або месенджер — оберіть зручний спосіб зв'язку.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 7v5.5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Підтримка 24/7",
    desc: "Наша команда на зв'язку цілодобово та готова допомогти у будь-який момент.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: "Прозорі ціни",
    desc: "Фіксована вартість без прихованих доплат. Оплата карткою або готівкою.",
  },
];

export default function WhyUs() {
  return (
    <section className="fade-section py-24 bg-white text-black" id="why">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">05</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Чому ROOSH</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
              <div className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-accent shrink-0">
                {item.icon}
              </div>
              <h3 className="text-[1rem] font-bold">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
