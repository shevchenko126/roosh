"use client";

import { useEffect, useRef } from "react";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      scrollRef.current?.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-2xl bg-roosh-800 border border-white/10 rounded-2xl flex flex-col max-h-[85vh] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/8 shrink-0">
          <h2 className="text-lg font-black tracking-tight text-white">
            Політика конфіденційності
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition-colors"
            aria-label="Закрити"
          >
            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          className="overflow-y-auto px-8 py-6 text-white/70 text-sm leading-7 space-y-5
            [&::-webkit-scrollbar]:w-[4px]
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-accent/50
            [&::-webkit-scrollbar-thumb]:rounded-full"
        >
          <p className="text-white/40 text-xs uppercase tracking-widest">Остання редакція: 01.01.2025</p>

          <section>
            <h3 className="text-white font-bold mb-2">1. Загальні положення</h3>
            <p>
              Ця Політика конфіденційності описує, як ROOSH (далі — «ми», «нас», «наш») збирає, використовує та захищає персональні дані користувачів (далі — «ви», «користувач») при зверненні до нашого сайту та використанні наших послуг VIP-трансферу.
            </p>
            <p>
              Використовуючи наш сайт або надаючи свої персональні дані через форму бронювання, ви погоджуєтеся з умовами цієї Політики конфіденційності.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">2. Які дані ми збираємо</h3>
            <p>Під час бронювання трансферу ми можемо збирати наступні дані:</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-white/60">
              <li>Ім'я та прізвище</li>
              <li>Номер телефону</li>
              <li>Адреса електронної пошти</li>
              <li>Нікнейм у месенджерах (Telegram, Instagram тощо)</li>
              <li>Дати та маршрути поїздок</li>
              <li>Кількість пасажирів</li>
              <li>Коментарі та особливі побажання</li>
            </ul>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">3. Мета збору даних</h3>
            <p>Ваші персональні дані використовуються виключно для:</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-white/60">
              <li>Підтвердження та організації замовленого трансферу</li>
              <li>Зв'язку з вами щодо деталей поїздки</li>
              <li>Надсилання підтвердження бронювання</li>
              <li>Покращення якості наших послуг</li>
              <li>Вирішення спорів та проблем, пов'язаних із наданням послуг</li>
            </ul>
            <p className="mt-3">
              Ми не використовуємо ваші дані для маркетингових розсилок без вашої явної згоди.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">4. Передача даних третім особам</h3>
            <p>
              Ми не продаємо, не обмінюємо та не передаємо ваші персональні дані стороннім організаціям, за винятком випадків, необхідних для виконання замовлення (наприклад, водієві, що здійснюватиме поїздку) або вимог законодавства.
            </p>
            <p>
              Ваші дані можуть бути передані партнерам-перевізникам виключно в обсязі, необхідному для надання замовленої послуги.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">5. Зберігання та захист даних</h3>
            <p>
              Ми вживаємо всіх необхідних організаційних та технічних заходів для захисту ваших персональних даних від несанкціонованого доступу, зміни, розголошення або знищення.
            </p>
            <p>
              Персональні дані зберігаються протягом часу, необхідного для виконання цілей, зазначених у цій Політиці, або відповідно до вимог чинного законодавства України.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">6. Ваші права</h3>
            <p>Відповідно до чинного законодавства ви маєте право:</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-white/60">
              <li>Отримати доступ до своїх персональних даних</li>
              <li>Вимагати виправлення неточних даних</li>
              <li>Вимагати видалення своїх даних</li>
              <li>Відкликати згоду на обробку даних у будь-який момент</li>
              <li>Подати скаргу до відповідного наглядового органу</li>
            </ul>
            <p className="mt-3">
              Для реалізації будь-якого з перелічених прав звертайтеся до нас за адресою:{" "}
              <a href="mailto:hello@roosh.travel" className="text-accent hover:underline">
                hello@roosh.travel
              </a>
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">7. Файли Cookie</h3>
            <p>
              Наш сайт може використовувати файли cookie для покращення роботи сайту та аналізу відвідуваності. Ви можете налаштувати браузер таким чином, щоб відмовитися від файлів cookie, проте це може вплинути на функціональність сайту.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">8. Зміни до Політики</h3>
            <p>
              Ми залишаємо за собою право вносити зміни до цієї Політики конфіденційності. Актуальна версія завжди доступна на цій сторінці. Продовження використання сайту після внесення змін означає вашу згоду з оновленою Політикою.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2">9. Контакти</h3>
            <p>
              З питань щодо обробки персональних даних звертайтеся:
            </p>
            <ul className="list-none mt-2 space-y-1 text-white/60">
              <li>
                Email:{" "}
                <a href="mailto:hello@roosh.travel" className="text-accent hover:underline">
                  hello@roosh.travel
                </a>
              </li>
              <li>
                Телефон:{" "}
                <a href="tel:+380501234567" className="text-accent hover:underline">
                  +38 050 123 45 67
                </a>
              </li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-white/8 shrink-0 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-accent text-black text-[12px] font-bold uppercase tracking-wider rounded hover:bg-accent-dim transition-colors"
          >
            Зрозуміло
          </button>
        </div>
      </div>
    </div>
  );
}
