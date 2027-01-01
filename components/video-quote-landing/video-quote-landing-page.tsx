import Image from "next/image";
import Link from "next/link";
import { ClientLogosWall } from "@/components/shared/client-logos";
import { CONTACT } from "./contact";
import {
  BD_CARD,
  BG_INK,
  PAGE_X,
  R_BTN,
  R_CARD,
  RING_SOFT,
  SECTION_PAD,
  SHADOW_SURFACE,
  TEXT_INK,
  TEXT_INK_MUTED,
} from "@/lib/home-ui";
import { CameraCountProvider } from "./camera-count";
import { CameraPlan } from "./camera-plan";
import { FAQ, HERO_POINTS, PLACES, PROOFS } from "./content";
import { DemoVideo } from "./demo-video";
import { BuildingScene } from "./building-scene";
import { MobileActionBar } from "./mobile-action-bar";
import { ProjectGallery } from "./project-gallery";
import { QuoteExample } from "./quote-example";
import { QuoteForm } from "./quote-form";
import { FrameCorners, SweepingCamera } from "./security-effects";
import { ServiceArea } from "./service-area";

const FORM_ID = "devis";
const WRAP = "mx-auto w-full max-w-screen-xl";
const H2 = `font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${TEXT_INK}`;
const LEAD = `mt-4 max-w-2xl text-base sm:text-lg ${TEXT_INK_MUTED}`;

/** Landing page publicitaire : un seul service, un seul objectif (la demande de devis), sans menu. */
export function VideoQuoteLandingPage() {
  return (
    <div className={`min-h-full bg-white font-sans text-base leading-relaxed antialiased [color-scheme:light] ${TEXT_INK}`}>
      <LandingHeader />
      <CameraCountProvider>
        <main>
          <Hero />
          <Clients />
          <BuildingScene />
          <Places />
          <CameraPlan formId={FORM_ID} />
          <Projects />
          <ServiceArea formId={FORM_ID} />
          <QuoteExample formId={FORM_ID} />
          <Faq />
          <FinalCall />
        </main>
      </CameraCountProvider>
      <LandingFooter />
      <MobileActionBar formId={FORM_ID} />
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-brand-teal-deep" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function LandingHeader() {
  return (
    <div className={`border-b border-black/[0.06] bg-white ${PAGE_X}`}>
      <div className={`flex items-center justify-between gap-4 py-3 ${WRAP}`}>
        <Image src="/logo-ovedex.svg" width={220} height={48} alt="Ovedex" priority className="h-9 w-auto sm:h-11" />
        <a
          href={`tel:${CONTACT.phoneTel}`}
          className={`inline-flex min-h-11 items-center gap-2.5 font-semibold no-underline hover:underline ${TEXT_INK}`}
        >
          <PhoneIcon />
          <span className="whitespace-nowrap sm:hidden">Appeler</span>
          <span className="hidden whitespace-nowrap sm:inline">{CONTACT.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}

function Hero() {
  const { googleReviews, certifications, startingPrice, quoteDelay } = PROOFS;
  const highlights = [startingPrice, quoteDelay].filter((text): text is string => Boolean(text));
  const certified = certifications.length > 0 ? [`Certifiés ${new Intl.ListFormat("fr").format(certifications)}`] : [];
  return (
    <section className={`${PAGE_X} pt-4 sm:pt-6`}>
      <div className={`relative overflow-clip ${WRAP} bg-brand-teal-soft ${R_CARD} ${BD_CARD} ${RING_SOFT} ${SHADOW_SURFACE}`}>
        <SweepingCamera className="left-[88%] lg:left-[54%]" />
        <div className="relative grid grid-cols-1 gap-6 px-4 py-6 sm:px-10 sm:py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:px-14 lg:py-12">
          <div>
            <h1 className={`font-display text-[2rem] font-bold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08] ${TEXT_INK}`}>
              Installation de vidéosurveillance en <span className="whitespace-nowrap">Île-de-France</span> et en Normandie
            </h1>
            <p className={`mt-4 max-w-xl text-base sm:mt-5 sm:text-lg ${TEXT_INK_MUTED}`}>
              Vos caméras de surveillance, de l’audit à la maintenance, partout en France.
              <span className="hidden sm:inline">
                {" "}
                Pour entreprise, commerce, maison, copropriété ou collectivité.
              </span>
            </p>
            {highlights.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {highlights.map((text) => (
                  <li key={text} className="rounded-2xl bg-white px-3.5 py-1.5 font-semibold text-brand-teal-deep">
                    {text}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Sur téléphone, le formulaire passe avant la vidéo. */}
          <div className="order-last lg:order-none lg:col-start-1 lg:row-start-2">
            <DemoVideo />
            <ul className="mt-6 grid gap-2">
              {[...certified, ...HERO_POINTS].map((point) => (
                <li key={point} className="flex gap-2.5 font-medium">
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
            {googleReviews ? (
              <a href={googleReviews.href} target="_blank" rel="noopener noreferrer" className="mt-5 font-semibold underline underline-offset-4">
                {googleReviews.rating}/5 sur Google, {googleReviews.count} avis
              </a>
            ) : null}
          </div>

          <div id={FORM_ID} className="scroll-mt-4 self-start lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <QuoteForm />
            <p className="mt-5 text-center">
              Vous préférez en parler ?{" "}
              <a href={`tel:${CONTACT.phoneTel}`} className="whitespace-nowrap font-semibold underline underline-offset-4">
                {CONTACT.phoneDisplay}
              </a>
              <span className="block">
                <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4">
                  {CONTACT.email}
                </a>
              </span>
              <span className={`mt-1 block text-sm ${TEXT_INK_MUTED}`}>Du lundi au vendredi, de 9 h à 18 h</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Places() {
  return (
    <section className={PAGE_X}>
      <div className={`${WRAP} ${SECTION_PAD}`}>
        <h2 className={H2}>Une vidéosurveillance adaptée à chaque lieu</h2>
        <p className={LEAD}>
          Ce que l’on peut filmer n’est pas le même partout. Nous en tenons compte dès le plan des caméras.
        </p>
        <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((place) => (
            <article
              key={place.title}
              className={`group flex overflow-hidden sm:flex-col bg-white ${R_CARD} ${BD_CARD} ${SHADOW_SURFACE}`}
            >
              <div className="relative w-28 shrink-0 sm:h-48 sm:w-full">
                <Image src={place.imageSrc} alt={place.imageAlt} fill sizes="(max-width: 640px) 112px, 320px" className="object-cover" />
                <FrameCorners onHover />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">{place.title}</h3>
                <p className={`mt-2 ${TEXT_INK_MUTED}`}>{place.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className={`bg-white ${PAGE_X}`} aria-labelledby="clients">
      <div className={`${WRAP} py-10 sm:py-12`}>
        <h2 id="clients" className={`text-center font-display text-xl font-bold sm:text-2xl ${TEXT_INK}`}>
          Ils nous font confiance
        </h2>
        <ClientLogosWall className="mx-auto mt-7 max-w-5xl justify-center sm:gap-x-14" />
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="realisations" className={SECTION_PAD}>
      <div className={PAGE_X}>
        <div className={`${WRAP} mb-8`}>
          <h2 className={H2}>Nos réalisations en vidéosurveillance</h2>
          <p className={LEAD}>
            Des caméras installées dans des magasins, des bureaux, des réserves et en extérieur.
          </p>
        </div>
      </div>
      <ProjectGallery />
    </section>
  );
}

function Faq() {
  return (
    <section className={PAGE_X}>
      <div className={`${WRAP} ${SECTION_PAD} grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
        <h2 className={H2}>Vos questions sur la vidéosurveillance</h2>
        <div className="border-t border-[#0D0B4A]/15">
          {FAQ.map((item) => (
            <details key={item.question} className="group border-b border-[#0D0B4A]/15">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className={`-mt-1 pb-5 pr-9 ${TEXT_INK_MUTED}`}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section className={`${PAGE_X} pb-14 lg:pb-20`}>
      <div className={`relative overflow-clip ${WRAP} ${BG_INK} px-5 py-10 text-white sm:px-10 sm:py-14 lg:px-14 ${R_CARD}`}>
        <SweepingCamera onDark className="left-[88%] lg:left-[78%]" />
        <h2 className="relative max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
          Parlons de votre projet de vidéosurveillance
        </h2>
        <p className="relative mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
          Partout en France, et principalement en Île-de-France et en Normandie. Nous vous rappelons sous 24 heures ouvrées.
        </p>
        <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href={`#${FORM_ID}`}
            className={`inline-flex h-14 items-center justify-center bg-white px-7 text-lg font-medium no-underline hover:bg-brand-teal-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${R_BTN} ${TEXT_INK}`}
          >
            Demander un devis
          </a>
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className={`inline-flex h-14 items-center justify-center gap-2.5 border-2 border-white/40 px-7 text-lg font-medium text-white no-underline hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${R_BTN}`}
          >
            <PhoneIcon />
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className={`border-t border-black/[0.06] pb-24 lg:pb-0 ${PAGE_X}`}>
      <div className={`flex flex-col gap-3 py-7 text-sm sm:flex-row sm:flex-wrap sm:justify-between ${WRAP} ${TEXT_INK_MUTED}`}>
        <p>
          {CONTACT.company}, {CONTACT.addressLine1}, {CONTACT.addressLine2}
          <br />
          <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">
            {CONTACT.email}
          </a>
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/mentions-legales" className="underline-offset-4 hover:underline">
            Mentions légales
          </Link>
          <Link href="/politique-de-confidentialite" className="underline-offset-4 hover:underline">
            Confidentialité
          </Link>
          <Link href="/solutions" className="underline-offset-4 hover:underline">
            Ovedex Solutions
          </Link>
        </p>
      </div>
    </footer>
  );
}
