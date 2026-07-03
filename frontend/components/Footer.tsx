import Image from "next/image";

const links = [
  { href: "#services", label: "Послуги" },
  { href: "#fleet", label: "Автопарк" },
  { href: "#destinations", label: "Напрямки" },
  { href: "#booking", label: "Бронювання" },
  { href: "#contact", label: "Контакти" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/7 py-8 text-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap gap-6 items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <Image src="/roosh.png" alt="ROOSH" width={80} height={26} className="h-6 w-auto" />
          <p className="text-[11px] text-white/35">VIP-трансфер нового рівня</p>
        </div>
        <nav className="flex flex-wrap gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[11px] font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-[11px] text-white/22">© 2024 ROOSH. Всі права захищені.</p>
      </div>
    </footer>
  );
}
