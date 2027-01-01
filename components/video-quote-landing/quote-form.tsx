"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CONTACT } from "./contact";
import {
  EMAIL_RE,
  PHONE_RE,
  VIDEO_CLIENTS,
  VIDEO_CLIENT_VALUES,
  VIDEO_NEED_LABELS,
  VIDEO_NEED_VALUES,
  type ContactFormPayload,
  type ContactFormResponse,
  type VideoClientValue,
  type VideoNeedValue,
} from "@/lib/contact-form";
import { departmentOf, POSTAL_CODE_RE } from "@/lib/service-area";
import { CameraStepper, useCameraCount } from "./camera-count";
import { BG_INK, R_BTN, R_CARD, RING_INK_FOCUS, SHADOW_MEDIA, TEXT_INK, TEXT_INK_MUTED } from "@/lib/home-ui";

const FOCUS = `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${RING_INK_FOCUS}`;
const INPUT = `mt-1.5 block h-12 w-full ${R_BTN} border bg-white px-3.5 text-base ${TEXT_INK} focus:border-brand-teal-deep focus:outline-none focus:ring-2 focus:ring-brand-teal/30`;
const CHOICE = `flex min-h-14 w-full cursor-pointer items-center ${R_BTN} border px-4 py-3 text-left text-base font-medium leading-snug transition-colors ${TEXT_INK} ${FOCUS}`;

const SUBMIT = `inline-flex h-14 w-full cursor-pointer items-center justify-center ${R_BTN} ${BG_INK} px-6 text-lg font-medium text-white transition-opacity hover:opacity-90 ${FOCUS}`;
const choiceTone = (selected: boolean) =>
  selected ? "border-brand-teal-deep bg-brand-teal-soft ring-1 ring-brand-teal-deep" : "border-[#0D0B4A]/15 hover:border-brand-teal-deep hover:bg-brand-teal-soft";

const STEP_TITLES = ["Vous êtes", "Votre projet", "Où pouvons-nous vous joindre ?"] as const;

type Field = "organization" | "name" | "phone" | "email" | "postalCode";

interface FieldDef {
  id: Field;
  label: string;
  type: string;
  autoComplete: string;
  error: string;
}

const BASE_FIELDS: FieldDef[] = [
  { id: "name", label: "Nom et prénom", type: "text", autoComplete: "name", error: "Indiquez votre nom." },
  { id: "phone", label: "Téléphone", type: "tel", autoComplete: "tel", error: "Indiquez un numéro à 10 chiffres, par exemple 06 12 34 56 78." },
  { id: "email", label: "E-mail", type: "email", autoComplete: "email", error: "Indiquez une adresse e-mail valide." },
  { id: "postalCode", label: "Code postal du site", type: "text", autoComplete: "postal-code", error: "Indiquez un code postal à 5 chiffres." },
];

function fieldsFor(client: VideoClientValue | null): FieldDef[] {
  const organization = client ? VIDEO_CLIENTS[client].organization : null;
  return organization ? [{ id: "organization", type: "text", autoComplete: "organization", ...organization }, ...BASE_FIELDS] : BASE_FIELDS;
}

function isValid(field: Field, value: string): boolean {
  const v = value.trim();
  if (field === "email") return EMAIL_RE.test(v);
  if (field === "phone") return PHONE_RE.test(v);
  if (field === "postalCode") return POSTAL_CODE_RE.test(v);
  return v.length >= 2;
}

/** Demande de devis en trois étapes : type de client, projet, coordonnées. */
export function QuoteForm() {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [client, setClient] = useState<VideoClientValue | null>(null);
  const [siteType, setSiteType] = useState<string | null>(null);
  const [need, setNeed] = useState<VideoNeedValue | null>(null);
  const [values, setValues] = useState<Record<Field, string>>({ organization: "", name: "", phone: "", email: "", postalCode: "" });
  const { count: cameraCount, setCount: setCameraCount } = useCameraCount();
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const sent = status === "sent";
  const fields = fieldsFor(client);
  const postalCode = values.postalCode.trim();
  const department = POSTAL_CODE_RE.test(postalCode) ? departmentOf(postalCode) : null;

  // À chaque changement d’étape, le focus suit le titre (clavier et lecteurs d’écran).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    titleRef.current?.focus({ preventScroll: true });
    // La carte rétrécit après l’envoi ou un changement d’étape : on garde son titre à l’écran.
    const top = titleRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.8) titleRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [step, sent]);

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "sending" || !client || !siteType || !need) return;
    const invalid = fields.find((f) => !isValid(f.id, values[f.id]));
    if (invalid) {
      setShowErrors(true);
      document.getElementById(`${uid}-${invalid.id}`)?.focus();
      return;
    }
    setStatus("sending");
    const payload: ContactFormPayload = {
      form: "devis-video",
      clientType: client,
      organization: VIDEO_CLIENTS[client].organization ? values.organization.trim() : undefined,
      siteType,
      need,
      cameraCount: cameraCount ?? undefined,
      fullName: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      postalCode,
      message: message.trim() || undefined,
      honeypot,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ContactFormResponse;
      if (!res.ok || !data.ok) throw new Error("send_failed");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (sent) {
    return (
      <div className={`bg-white p-6 sm:p-8 ${R_CARD} ${SHADOW_MEDIA}`} role="status">
        <h2 ref={titleRef} tabIndex={-1} className={`font-display text-2xl font-bold leading-tight outline-none ${TEXT_INK}`}>
          Votre demande est bien arrivée
        </h2>
        <p className={`mt-3 text-base ${TEXT_INK_MUTED}`}>
          Nous vous rappelons sous 24 heures ouvrées. Si c’est urgent, appelez-nous au{" "}
          <a href={`tel:${CONTACT.phoneTel}`} className="whitespace-nowrap font-semibold underline underline-offset-4">
            {CONTACT.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-white p-5 sm:p-7 ${R_CARD} ${SHADOW_MEDIA}`}>
      <div className="flex items-center justify-between gap-4">
        <p className={`text-sm font-medium ${TEXT_INK_MUTED}`}>Étape {step + 1} sur 3</p>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className={`-my-2 cursor-pointer rounded-lg py-2 text-sm font-medium underline underline-offset-4 ${TEXT_INK} ${FOCUS}`}
          >
            Étape précédente
          </button>
        ) : null}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-teal-soft" aria-hidden>
        <div
          className="h-full rounded-full bg-brand-teal-deep transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${((step + 1) / 3) * 100}%` }}
        />
      </div>

      <h2
        ref={titleRef}
        tabIndex={-1}
        id={`${uid}-title`}
        className={`mt-5 font-display text-xl font-bold leading-tight outline-none sm:text-2xl ${TEXT_INK}`}
      >
        {STEP_TITLES[step]}
      </h2>

      {step === 0 ? (
        <div role="group" aria-labelledby={`${uid}-title`} className="mt-4 grid grid-cols-2 gap-2.5">
          {VIDEO_CLIENT_VALUES.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={client === v}
              onClick={() => {
                if (client !== v) setSiteType(null);
                setClient(v);
                setStep(1);
              }}
              className={`${CHOICE} min-h-24 flex-col items-start! justify-center gap-1 ${choiceTone(client === v)}`}
            >
              <span className="text-base font-semibold sm:text-lg">{VIDEO_CLIENTS[v].label}</span>
              <span className={`text-sm font-normal ${TEXT_INK_MUTED}`}>{VIDEO_CLIENTS[v].hint}</span>
            </button>
          ))}
        </div>
      ) : null}

      {step === 1 && client ? (
        <div className="mt-4">
          <p id={`${uid}-site`} className={`font-medium ${TEXT_INK}`}>
            Que faut-il équiper ?
          </p>
          <div role="group" aria-labelledby={`${uid}-site`} className="mt-2 grid grid-cols-2 gap-2">
            {Object.entries(VIDEO_CLIENTS[client].sites).map(([v, label]) => (
              <button key={v} type="button" aria-pressed={siteType === v} onClick={() => setSiteType(v)} className={`${CHOICE} min-h-12 px-3.5 py-2 text-sm sm:text-base ${choiceTone(siteType === v)}`}>
                {label}
              </button>
            ))}
          </div>
          <p id={`${uid}-need`} className={`mt-5 font-medium ${TEXT_INK}`}>
            Vous cherchez
          </p>
          <div role="group" aria-labelledby={`${uid}-need`} className="mt-2 grid grid-cols-2 gap-2">
            {VIDEO_NEED_VALUES.map((v) => (
              <button key={v} type="button" aria-pressed={need === v} onClick={() => setNeed(v)} className={`${CHOICE} min-h-12 px-3.5 py-2 text-sm sm:text-base ${choiceTone(need === v)}`}>
                {VIDEO_NEED_LABELS[v]}
              </button>
            ))}
          </div>
          <div className="mt-5">
            <CameraStepper label="Combien de caméras ?" value={cameraCount} onChange={setCameraCount} />
            <p className={`mt-1.5 text-sm ${TEXT_INK_MUTED}`}>Vous ne savez pas ? Laissez vide, l’audit sert à ça.</p>
          </div>
          <button type="button" disabled={!siteType || !need} onClick={() => setStep(2)} className={`mt-5 ${SUBMIT} disabled:cursor-not-allowed disabled:opacity-40`}>
            Continuer
          </button>
        </div>
      ) : null}

      {step === 2 ? (
        <form onSubmit={submit} noValidate className="mt-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {fields.map((f) => {
              const valid = isValid(f.id, values[f.id]);
              const invalid = showErrors && !valid;
              return (
                <div key={f.id} className={f.id === "organization" ? "sm:col-span-2" : undefined}>
                  <label htmlFor={`${uid}-${f.id}`} className={`text-sm font-medium ${TEXT_INK}`}>
                    {f.label}
                  </label>
                  <div className="relative">
                    <input
                      id={`${uid}-${f.id}`}
                      name={f.id}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      inputMode={f.id === "postalCode" ? "numeric" : undefined}
                      maxLength={256}
                      required
                      value={values[f.id]}
                      onChange={(ev) => setValues((cur) => ({ ...cur, [f.id]: ev.target.value }))}
                      aria-invalid={invalid || undefined}
                      aria-describedby={invalid ? `${uid}-${f.id}-err` : undefined}
                      className={`${INPUT} pr-10 ${invalid ? "border-red-600" : valid ? "border-brand-teal-deep" : "border-[#0D0B4A]/25"}`}
                    />
                    {valid ? (
                      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 animate-[dome-on_0.2s_ease-out] text-brand-teal-deep motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    ) : null}
                  </div>
                  {invalid ? (
                    <p id={`${uid}-${f.id}-err`} className="mt-1 text-sm text-red-700">
                      {f.error}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          {POSTAL_CODE_RE.test(postalCode) ? (
            <p className="mt-2 text-sm font-medium" role="status">
              {department
                ? `Nous intervenons ${department.inName}.`
                : "Nous intervenons partout en France, donc chez vous aussi."}
            </p>
          ) : null}

          <label htmlFor={`${uid}-message`} className={`mt-3.5 block text-sm font-medium ${TEXT_INK}`}>
            Précisions <span className={`font-normal ${TEXT_INK_MUTED}`}>(facultatif)</span>
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={2}
            maxLength={2000}
            value={message}
            onChange={(ev) => setMessage(ev.target.value)}
            className={`${INPUT} h-auto! border-[#0D0B4A]/25 py-2.5`}
          />

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
            value={honeypot}
            onChange={(ev) => setHoneypot(ev.target.value)}
          />

          {status === "failed" ? (
            <p role="alert" className="mt-4 text-sm text-red-700">
              L’envoi n’a pas abouti. Réessayez, ou appelez-nous au{" "}
              <a href={`tel:${CONTACT.phoneTel}`} className="whitespace-nowrap font-semibold underline">
                {CONTACT.phoneDisplay}
              </a>
              , ou écrivez à{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold underline">
                {CONTACT.email}
              </a>
              .
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            className={`mt-5 ${SUBMIT} disabled:cursor-wait disabled:opacity-70`}
          >
            {status === "sending" ? "Envoi en cours…" : "Demander mon devis"}
          </button>
          <p className={`mt-3 text-xs leading-relaxed ${TEXT_INK_MUTED}`}>
            <svg viewBox="0 0 24 24" className="-mt-0.5 mr-1.5 inline size-4 text-brand-teal-deep" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 11h12v9H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11" />
            </svg>
            Vos coordonnées servent uniquement à traiter votre demande.{" "}
            <Link href="/politique-de-confidentialite" className="underline underline-offset-2">
              Politique de confidentialité
            </Link>
          </p>
        </form>
      ) : null}
    </div>
  );
}
