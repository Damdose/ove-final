"use client";

import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { MAX_CAMERAS } from "@/lib/contact-form";
import { TEXT_INK } from "@/lib/home-ui";

interface CameraCount {
  /** `null` : le visiteur ne sait pas encore. */
  count: number | null;
  setCount: (count: number | null) => void;
}

const CameraCountContext = createContext<CameraCount | null>(null);

/** Nombre de caméras partagé entre l’exemple de devis et le formulaire. */
export function CameraCountProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState<number | null>(null);
  return <CameraCountContext.Provider value={{ count, setCount }}>{children}</CameraCountContext.Provider>;
}

export function useCameraCount(): CameraCount {
  const value = useContext(CameraCountContext);
  if (!value) throw new Error("useCameraCount doit être utilisé dans CameraCountProvider");
  return value;
}

const clamp = (n: number) => Math.min(MAX_CAMERAS, Math.max(1, n));
const STEP = `flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#0D0B4A]/20 bg-white text-2xl leading-none transition-colors hover:border-brand-teal-deep hover:bg-brand-teal-soft disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-deep ${TEXT_INK}`;

export function CameraStepper({ label, value, onChange }: { label: string; value: number | null; onChange: (count: number | null) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={`block font-medium ${TEXT_INK}`}>
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" aria-label="Une caméra de moins" disabled={value === null || value <= 1} onClick={() => onChange(clamp((value ?? 1) - 1))} className={STEP}>
          −
        </button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="?"
          value={value ?? ""}
          onChange={(ev) => {
            const digits = ev.target.value.replace(/\D/g, "").slice(0, 3);
            onChange(Number(digits) > 0 ? clamp(Number(digits)) : null);
          }}
          className={`h-12 w-16 rounded-xl border border-[#0D0B4A]/25 bg-white text-center text-lg font-semibold focus:border-brand-teal-deep focus:outline-none focus:ring-2 focus:ring-brand-teal/30 ${TEXT_INK}`}
        />
        <button type="button" aria-label="Une caméra de plus" disabled={value === MAX_CAMERAS} onClick={() => onChange(clamp((value ?? 0) + 1))} className={STEP}>
          +
        </button>
      </div>
    </div>
  );
}
