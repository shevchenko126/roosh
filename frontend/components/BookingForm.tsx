"use client";

import { useState, useEffect, FormEvent } from "react";
import dynamic from "next/dynamic";
import type { BookingPayload } from "@/app/api/booking/route";
import PlaceAutocomplete from "@/components/PlaceAutocomplete";
import DatePickerInput from "@/components/DatePickerInput";
import PrivacyModal from "@/components/PrivacyModal";
import "react-phone-input-2/lib/style.css";

// Dynamic imports for SSR safety
const PhoneInput = dynamic(() => import("react-phone-input-2"), { ssr: false });
const Select = dynamic(() => import("react-select"), { ssr: false });

type FormState = Omit<BookingPayload, "tripType">;
type FieldErrors = Partial<Record<keyof FormState, boolean>>;

const passengerOptions = [
  { value: "1", label: "1 пасажир" },
  { value: "2", label: "2 пасажири" },
  { value: "3", label: "3 пасажири" },
  { value: "4", label: "4 пасажири" },
  { value: "5-7", label: "5–7 пасажирів" },
];

// react-select dark styles matching the site design
const selectStyles = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: (base: any, state: any) => ({
    ...base,
    background: "rgba(255,255,255,0.05)",
    border: `1px solid ${state.isFocused ? "#f0dd61" : "rgba(255,255,255,0.12)"}`,
    borderRadius: "4px",
    boxShadow: "none",
    minHeight: "50px",
    cursor: "pointer",
    "&:hover": { borderColor: "#f0dd61" },
  }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  menu: (base: any) => ({
    ...base,
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "4px",
    overflow: "hidden",
  }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  option: (base: any, state: any) => ({
    ...base,
    background: state.isSelected
      ? "#f0dd61"
      : state.isFocused
      ? "rgba(240,221,97,0.12)"
      : "transparent",
    color: state.isSelected ? "#000" : "#fff",
    cursor: "pointer",
    fontSize: "15px",
  }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  singleValue: (base: any) => ({ ...base, color: "#fff", fontSize: "15px" }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  placeholder: (base: any) => ({ ...base, color: "rgba(255,255,255,0.25)", fontSize: "15px" }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dropdownIndicator: (base: any) => ({ ...base, color: "rgba(255,255,255,0.4)", "&:hover": { color: "#f0dd61" } }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  indicatorSeparator: (base: any) => ({ ...base, background: "rgba(255,255,255,0.12)" }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input: (base: any) => ({ ...base, color: "#fff" }),
};

const EMPTY: FormState = {
  from: "",
  to: "",
  date: "",
  returnDate: "",
  passengers: "1",
  isReturn: false,
  name: "",
  phone: "",
  email: "",
  messenger: "",
  comment: "",
};

const today = new Date().toISOString().split("T")[0];

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<{ bookingNumber: number } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Listen for prefill events from Destinations section
  useEffect(() => {
    const handler = (e: Event) => {
      const { from, to } = (e as CustomEvent<{ from: string; to: string }>).detail;
      setForm((prev) => ({ ...prev, from, to }));
      setErrors((prev) => ({ ...prev, from: false, to: false }));
    };
    window.addEventListener("roosh:prefill", handler);
    return () => window.removeEventListener("roosh:prefill", handler);
  }, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: false }));
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};
    const required: (keyof FormState)[] = ["from", "to", "date", "name", "phone"];
    required.forEach((k) => { if (!String(form[k]).trim()) e[k] = true; });
    if (form.isReturn && !form.returnDate.trim()) e.returnDate = true;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = true;
    if (!form.phone || form.phone.length < 7) e.phone = true;
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const firstKey = Object.keys(e)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
    }
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) setApiError(data.error ?? "Щось пішло не так. Спробуйте ще раз.");
      else setSuccess({ bookingNumber: data.bookingNumber });
    } catch {
      setApiError("Помилка з'єднання. Перевірте інтернет і спробуйте ще раз.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setForm(EMPTY); setErrors({}); setSuccess(null); setApiError(null); };

  const openPrivacy = (e: React.MouseEvent) => { e.preventDefault(); setPrivacyOpen(true); };

  const textInp = (field: keyof FormState) =>
    `w-full bg-white/5 border rounded px-4 py-3 text-white text-[15px] placeholder-white/25 outline-none transition-colors focus:border-accent ${
      errors[field] ? "border-red-500" : "border-white/12"
    }`;

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/45">{children}</label>
  );

  if (success) {
    return (
      <section className="fade-section py-24 bg-roosh-900 text-white" id="booking">
        <div className="max-w-5xl mx-auto px-4 text-center py-16">
          <div className="w-16 h-16 rounded-full bg-accent text-black text-2xl font-black flex items-center justify-center mx-auto mb-6">✓</div>
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">Бронювання #{success.bookingNumber}</p>
          <h3 className="text-2xl font-black mb-3">Заявку прийнято!</h3>
          <p className="text-white/55 mb-8">Ми зв'яжемося з вами протягом 15 хвилин для підтвердження бронювання.</p>
          <button onClick={reset} className="px-6 py-2.5 bg-accent text-black text-[12px] font-bold uppercase tracking-wider rounded hover:bg-accent-dim transition-colors">
            Нова заявка
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="fade-section py-24 bg-roosh-900 text-white" id="booking">
      {/* Override phone-input-2 default styles */}
      <style>{`
        .react-tel-input .form-control {
          width: 100% !important;
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          border-radius: 4px !important;
          color: #fff !important;
          font-size: 15px !important;
          height: 50px !important;
          padding-left: 52px !important;
        }
        .react-tel-input .form-control:focus {
          border-color: #f0dd61 !important;
          box-shadow: none !important;
        }
        .react-tel-input .form-control.invalid-number {
          border-color: rgb(239 68 68) !important;
          background: rgba(255,255,255,0.05) !important;
        }
        .react-tel-input .form-control.invalid-number:focus {
          box-shadow: none !important;
        }
        .react-tel-input .flag-dropdown {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          border-right: none !important;
          border-radius: 4px 0 0 4px !important;
        }
        .react-tel-input .flag-dropdown.open,
        .react-tel-input .flag-dropdown:hover {
          background: rgba(255,255,255,0.08) !important;
          border-color: #f0dd61 !important;
        }
        .react-tel-input .selected-flag:hover,
        .react-tel-input .selected-flag:focus {
          background: transparent !important;
        }
        .react-tel-input .country-list {
          background: #1a1a1a !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          border-radius: 4px !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5) !important;
        }
        .react-tel-input .country-list .country {
          color: #fff !important;
          padding: 8px 12px !important;
        }
        .react-tel-input .country-list .country:hover,
        .react-tel-input .country-list .country.highlight {
          background: rgba(240,221,97,0.12) !important;
        }
        .react-tel-input .country-list .country.active {
          background: rgba(240,221,97,0.2) !important;
        }
        .react-tel-input .country-list .search {
          background: #1a1a1a !important;
          padding: 8px !important;
        }
        .react-tel-input .country-list .search-box {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(255,255,255,0.2) !important;
          color: #fff !important;
          border-radius: 4px !important;
          width: 100% !important;
        }
        .react-tel-input .country-list .country-name {
          color: #fff !important;
        }
        .react-tel-input .country-list .dial-code {
          color: rgba(255,255,255,0.4) !important;
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col gap-1 mb-12">
          <div className="flex items-baseline gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">06</span>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Забронювати трансфер</h2>
          </div>
          <p className="text-white/45 text-sm mt-1 pl-10">Заповніть форму і ми зв'яжемося з вами протягом 15 хвилин</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {/* From */}
            <div className="flex flex-col gap-1.5">
              <Label>Звідки</Label>
              <PlaceAutocomplete
                id="field-from"
                placeholder="Адреса або аеропорт"
                value={form.from}
                onChange={(v) => set("from", v)}
                hasError={!!errors.from}
              />
            </div>

            {/* To */}
            <div className="flex flex-col gap-1.5">
              <Label>Куди</Label>
              <PlaceAutocomplete
                id="field-to"
                placeholder="Адреса або місто призначення"
                value={form.to}
                onChange={(v) => set("to", v)}
                hasError={!!errors.to}
              />
            </div>

            {/* Date row: full-width when no return; half+half when return checked */}
            {form.isReturn ? (
              <>
                <div className="flex flex-col gap-1.5">
                  <Label>Дата поїздки</Label>
                  <DatePickerInput
                    id="field-date"
                    value={form.date}
                    onChange={(v) => set("date", v)}
                    hasError={!!errors.date}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Дата зворотньої подорожі</Label>
                  <DatePickerInput
                    id="field-returnDate"
                    value={form.returnDate}
                    onChange={(v) => set("returnDate", v)}
                    minDate={form.date || today}
                    hasError={!!errors.returnDate}
                  />
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label>Дата поїздки</Label>
                <DatePickerInput
                  id="field-date"
                  value={form.date}
                  onChange={(v) => set("date", v)}
                  hasError={!!errors.date}
                />
              </div>
            )}

            {/* Checkbox — always full width, under the date row */}
            <div className="sm:col-span-2 flex items-center">
              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="relative flex-shrink-0">
                  <input
                    id="field-isReturn"
                    type="checkbox"
                    className="sr-only peer"
                    checked={form.isReturn}
                    onChange={(e) => {
                      set("isReturn", e.target.checked);
                      if (!e.target.checked) set("returnDate", "");
                    }}
                  />
                  <span className="block w-5 h-5 rounded-[4px] border-2 border-white/30 group-hover:border-accent transition-colors peer-checked:bg-accent peer-checked:border-accent" />
                  <span className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">
                    <svg viewBox="0 0 12 10" fill="none" className="w-3 h-3">
                      <path d="M1 5l3.5 3.5L11 1" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                  Зворотній маршрут (туди й назад)
                </span>
              </label>
            </div>

            {/* Passengers */}
            <div className="flex flex-col gap-1.5">
              <Label>Кількість пасажирів</Label>
              <Select
                instanceId="passengers-select"
                options={passengerOptions}
                value={passengerOptions.find((o) => o.value === form.passengers) ?? null}
                onChange={(opt) => opt && set("passengers", (opt as { value: string }).value)}
                styles={selectStyles}
                isSearchable={false}
                placeholder="Оберіть кількість"
              />
            </div>

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <Label>Ваше ім'я</Label>
              <input id="field-name" className={textInp("name")} type="text" placeholder="Іван Іваненко" value={form.name} onChange={(e) => set("name", e.target.value)} />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <Label>Телефон</Label>
              <PhoneInput
                country="ua"
                value={form.phone}
                onChange={(phone) => set("phone", phone)}
                enableSearch
                searchPlaceholder="Пошук країни..."
                inputClass={errors.phone ? "invalid-number" : ""}
                inputProps={{ id: "field-phone" }}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label>Email</Label>
              <input id="field-email" className={textInp("email")} type="email" placeholder="your@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>

            {/* Messenger — full width */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label>Месенджер</Label>
              <input id="field-messenger" className={textInp("messenger")} type="text" placeholder="telegram - @username / instagram - @handle" value={form.messenger} onChange={(e) => set("messenger", e.target.value)} />
            </div>

            {/* Comment */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label>Коментар</Label>
              <textarea
                className="w-full bg-white/5 border border-white/12 rounded px-4 py-3 text-white text-[15px] placeholder-white/25 outline-none transition-colors focus:border-accent resize-y min-h-[100px]"
                placeholder="Особливі побажання, номер рейсу, маршрут..."
                value={form.comment}
                onChange={(e) => set("comment", e.target.value)}
              />
            </div>

            {/* API error */}
            {apiError && (
              <div className="sm:col-span-2 px-4 py-3 bg-red-500/15 border border-red-500/40 rounded text-red-400 text-sm">
                {apiError}
              </div>
            )}

            {/* Submit */}
            <div className="sm:col-span-2 flex flex-col items-center gap-3 mt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-accent text-black text-[13px] font-bold uppercase tracking-widest rounded hover:bg-accent-dim transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Надсилаємо..." : "Надіслати заявку"}
              </button>
              <p className="text-[12px] text-white/30 text-center">
                Натискаючи кнопку, ви погоджуєтесь з{" "}
                <a href="#" onClick={openPrivacy} className="text-accent underline hover:text-accent-dim transition-colors">політикою конфіденційності</a>
              </p>
            </div>
          </div>
        </form>
      </div>
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </section>
  );
}
