const contacts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Телефон / WhatsApp",
    value: "+38 050 123 45 67",
    href: "tel:+380501234567",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M2 8l10 6 10-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    label: "Email",
    value: "hello@roosh.travel",
    href: "mailto:hello@roosh.travel",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 7v5.5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Режим роботи",
    value: "Цілодобово, 24/7",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    label: "Базування",
    value: "Київ, Україна",
    href: null,
  },
];

const socials = [
  { label: "Telegram", href: "#" },
  { label: "WhatsApp", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Contact() {
  return (
    <section className="fade-section py-24 bg-white text-black" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">07</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Контакти</h2>
        </div>

        {/* Centered contacts grid */}
        <div className="flex flex-col items-center gap-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
            {contacts.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 p-6 rounded-xl border border-gray-100 bg-gray-50 hover:border-accent/40 hover:bg-accent/[0.03] transition-all duration-250"
              >
                {/* Icon circle */}
                <div className="shrink-0 w-11 h-11 rounded-full bg-black flex items-center justify-center text-accent">
                  {c.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400 mb-1">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a href={c.href} className="text-[15px] font-bold hover:text-accent transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <span className="text-[15px] font-bold">{c.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social buttons */}
          <div className="flex gap-3 flex-wrap justify-center">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="px-6 py-2.5 border border-gray-200 rounded-full text-[12px] font-bold tracking-wider hover:border-black hover:bg-black hover:text-white transition-all duration-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
