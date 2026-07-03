"use client";

import DatePicker, { registerLocale } from "react-datepicker";
import { uk } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

registerLocale("uk", uk);

interface DatePickerInputProps {
  id?: string;
  value: string;          // ISO "YYYY-MM-DD"
  onChange: (val: string) => void;
  minDate?: string;       // ISO "YYYY-MM-DD"
  hasError?: boolean;
  placeholder?: string;
}

function parseISO(s: string): Date | null {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function DatePickerInput({
  id,
  value,
  onChange,
  minDate,
  hasError,
  placeholder = "Оберіть дату",
}: DatePickerInputProps) {
  const selected = parseISO(value);
  const min = minDate ? parseISO(minDate) ?? new Date() : new Date();

  return (
    <>
      <style>{`
        /* === Popper / wrapper === */
        .rdp-popper { z-index: 9999 !important; }
        .react-datepicker-popper { z-index: 9999 !important; }
        .react-datepicker-wrapper { width: 100%; }

        /* === Calendar container === */
        .react-datepicker {
          background: #1a1a1a !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          border-radius: 8px !important;
          box-shadow: 0 12px 40px rgba(0,0,0,0.7) !important;
          font-family: inherit !important;
          overflow: hidden !important;
          padding: 0 !important;
        }

        /* === Header === */
        .react-datepicker__header {
          background: #111 !important;
          border-bottom: 1px solid rgba(255,255,255,0.08) !important;
          padding: 14px 12px 10px !important;
          border-radius: 0 !important;
        }
        .react-datepicker__current-month {
          color: #fff !important;
          font-size: 14px !important;
          font-weight: 700 !important;
          letter-spacing: 0.04em !important;
          margin-bottom: 8px !important;
        }
        .react-datepicker__day-names { margin: 0 !important; }
        .react-datepicker__day-name {
          color: rgba(255,255,255,0.35) !important;
          font-size: 11px !important;
          font-weight: 600 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.05em !important;
          width: 36px !important;
          line-height: 28px !important;
          margin: 0 !important;
        }

        /* === Nav arrows === */
        .react-datepicker__navigation {
          top: 14px !important;
        }
        .react-datepicker__navigation-icon::before {
          border-color: rgba(255,255,255,0.45) !important;
          border-width: 2px 2px 0 0 !important;
          width: 7px !important;
          height: 7px !important;
        }
        .react-datepicker__navigation:hover .react-datepicker__navigation-icon::before {
          border-color: #f0dd61 !important;
        }

        /* === Month/days wrapper === */
        .react-datepicker__month {
          margin: 8px !important;
        }
        .react-datepicker__week { display: flex !important; }

        /* === Day cells === */
        .react-datepicker__day {
          color: rgba(255,255,255,0.75) !important;
          width: 36px !important;
          height: 36px !important;
          line-height: 36px !important;
          margin: 2px !important;
          border-radius: 6px !important;
          font-size: 13px !important;
          transition: background 0.15s, color 0.15s !important;
        }
        .react-datepicker__day:hover {
          background: rgba(240,221,97,0.15) !important;
          color: #fff !important;
        }
        .react-datepicker__day--selected,
        .react-datepicker__day--keyboard-selected {
          background: #f0dd61 !important;
          color: #000 !important;
          font-weight: 700 !important;
        }
        .react-datepicker__day--selected:hover,
        .react-datepicker__day--keyboard-selected:hover {
          background: #e2ce4d !important;
        }
        .react-datepicker__day--today {
          font-weight: 700 !important;
          color: #f0dd61 !important;
        }
        .react-datepicker__day--today.react-datepicker__day--selected {
          color: #000 !important;
        }
        .react-datepicker__day--disabled {
          color: rgba(255,255,255,0.15) !important;
          cursor: not-allowed !important;
        }
        .react-datepicker__day--outside-month {
          color: rgba(255,255,255,0.2) !important;
        }

        /* === Triangle arrow === */
        .react-datepicker__triangle { display: none !important; }
      `}</style>

      <DatePicker
        id={id}
        selected={selected}
        onChange={(date: Date | null) => onChange(date ? toISO(date) : "")}
        minDate={min}
        locale="uk"
        dateFormat="dd.MM.yyyy"
        placeholderText={placeholder}
        autoComplete="off"
        className={[
          "w-full bg-white/5 border rounded px-4 py-3",
          "text-white text-[15px] placeholder-white/25",
          "outline-none transition-colors focus:border-accent cursor-pointer",
          hasError ? "border-red-500" : "border-white/12",
        ].join(" ")}
        wrapperClassName="w-full"
        popperClassName="rdp-popper"
        popperPlacement="bottom-start"
        showPopperArrow={false}
      />
    </>
  );
}
