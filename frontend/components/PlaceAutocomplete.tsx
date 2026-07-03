"use client";

import { useRef, useEffect, useCallback } from "react";

interface PlaceAutocompleteProps {
  id?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  hasError?: boolean;
}


function loadMapsScript(apiKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return resolve();
    if (window.google?.maps?.places) return resolve();

    const existing = document.getElementById("google-maps-script");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.id = "google-maps-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&language=uk`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default function PlaceAutocomplete({
  id,
  placeholder,
  value,
  onChange,
  hasError,
}: PlaceAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  const initAutocomplete = useCallback(() => {
    const input = inputRef.current;
    if (!input || !window.google?.maps?.places) return;
    if (autocompleteRef.current) return; // already init

    const ac = new window.google.maps.places.Autocomplete(input, {
      types: ["geocode", "establishment"],
      fields: ["formatted_address", "name"],
    });

    ac.addListener("place_changed", () => {
      const place = ac.getPlace();
      const name = place.formatted_address ?? place.name ?? input.value;
      onChange(name);
    });

    autocompleteRef.current = ac;
  }, [onChange]);

  useEffect(() => {
    if (!apiKey) return;
    loadMapsScript(apiKey)
      .then(initAutocomplete)
      .catch((e) => console.warn("Google Maps failed to load:", e));
  }, [apiKey, initAutocomplete]);

  // Sync value when parent resets form
  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== value) {
      inputRef.current.value = value;
    }
  }, [value]);

  const baseCls = [
    "w-full bg-white/5 border rounded px-4 py-3",
    "text-white text-[15px] placeholder-white/25",
    "outline-none transition-colors focus:border-accent",
    hasError ? "border-red-500" : "border-white/12",
  ].join(" ");

  return (
    <>
      {/* Google autocomplete dropdown dark styles — injected once */}
      <style>{`
        .pac-container {
          background: #1a1a1a !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          border-radius: 4px !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.6) !important;
          margin-top: 4px !important;
          font-family: inherit !important;
          z-index: 9999 !important;
        }
        .pac-item {
          border-top: 1px solid rgba(255,255,255,0.06) !important;
          color: rgba(255,255,255,0.7) !important;
          padding: 8px 12px !important;
          cursor: pointer !important;
          font-size: 14px !important;
          line-height: 1.5 !important;
        }
        .pac-item:first-child { border-top: none !important; }
        .pac-item:hover, .pac-item-selected {
          background: rgba(240,221,97,0.12) !important;
        }
        .pac-item-query {
          color: #fff !important;
          font-size: 14px !important;
        }
        .pac-matched { color: #f0dd61 !important; font-weight: 700 !important; }
        .pac-icon, .pac-logo::after, .pac-container::after { display: none !important; }
      `}</style>

      <input
        ref={inputRef}
        id={id}
        className={baseCls}
        type="text"
        placeholder={placeholder}
        defaultValue={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
    </>
  );
}
