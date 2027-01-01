"use client";

import { useState } from "react";
import { BTN_PRIMARY_INK, PAGE_X, R_CARD, SECTION_PAD, TEXT_INK, TEXT_INK_MUTED } from "@/lib/home-ui";
import { CameraStepper, useCameraCount } from "./camera-count";
import { PROOFS, QUOTE_OPTIONS } from "./content";
import { DomeRow } from "./security-effects";

const DEFAULT_COUNT = 4;

/** Section prix : le visiteur compose un exemple de devis, sans montant inventé. */
export function QuoteExample({ formId }: { formId: string }) {
  const shared = useCameraCount();
  const count = shared.count ?? DEFAULT_COUNT;
  const [options, setOptions] = useState<string[]>([]);

  const cameras = `${count} caméra${count > 1 ? "s" : ""}`;
  const lines: [string, string][] = [
    ["Audit sur place et plan des caméras", "1"],
    ["Caméras de surveillance", String(count)],
    ["Câblage et alimentation", count > 1 ? `${count} points` : "1 point"],
    ["Enregistrement des images", "1"],
    ["Pose, cadrage et réglages", cameras],
    ["Prise en main, sur place et sur téléphone", "1"],
    ...QUOTE_OPTIONS.filter((o) => options.includes(o.id)).map((o): [string, string] => [o.line, "Option"]),
  ];

  return (
    <section className={PAGE_X}>
      <div className={`mx-auto w-full max-w-screen-xl ${SECTION_PAD}`}>
        <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${TEXT_INK}`}>
              Quel prix pour une installation de vidéosurveillance ?
            </h2>
            {PROOFS.startingPrice ? <p className="mt-4 font-display text-2xl font-bold">{PROOFS.startingPrice}</p> : null}
            <p className={`mt-4 text-base sm:text-lg ${TEXT_INK_MUTED}`}>
              Le prix dépend du nombre de caméras, du câblage et du type d’image. Composez votre demande : vous recevez le devis
              détaillé sous 24 h après l’audit.
            </p>
            <div className="mt-7">
              <CameraStepper label="Nombre de caméras" value={shared.count ?? DEFAULT_COUNT} onChange={shared.setCount} />
              <DomeRow count={count} />
            </div>
            <fieldset className="mt-6">
              <legend className={`font-medium ${TEXT_INK}`}>Vous souhaitez aussi</legend>
              <div className="mt-2 grid gap-1">
                {QUOTE_OPTIONS.map((o) => (
                  <label key={o.id} className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={options.includes(o.id)}
                      onChange={(ev) => setOptions((cur) => (ev.target.checked ? [...cur, o.id] : cur.filter((id) => id !== o.id)))}
                      className="size-5 shrink-0 accent-[#00707C]"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className={`border border-[#0D0B4A]/12 bg-white p-5 shadow-[0_22px_50px_-14px_rgba(13,11,74,0.2)] sm:p-8 ${R_CARD}`}>
            <p className="font-display text-2xl font-bold">Exemple de devis</p>
            <p className={`mt-1 text-sm ${TEXT_INK_MUTED}`}>Pour {cameras}</p>
            <ul className="mt-5 border-t border-[#0D0B4A]/15" aria-live="polite">
              {lines.map(([label, quantity]) => (
                <li key={label} className="flex items-baseline justify-between gap-5 border-b border-[#0D0B4A]/10 py-3">
                  <span>{label}</span>
                  <span className="shrink-0 font-semibold tabular-nums">{quantity}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-baseline justify-between gap-5 font-semibold">
              <span>Montant</span>
              <span className="text-brand-teal-deep">Chiffré après l’audit</span>
            </p>
            <a href={`#${formId}`} onClick={() => shared.setCount(count)} className={`${BTN_PRIMARY_INK} mt-6 w-full`}>
              Faire chiffrer {cameras}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
