"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BTN_PRIMARY_INK, BTN_SECONDARY_INK, PAGE_X, R_CARD } from "@/lib/home-ui";
import { FrameCorners } from "./security-effects";
import { PHOTO_GROUPS, PROJECT_PHOTOS, type PhotoGroup } from "./project-photos";

/** Pixels par seconde : assez lent pour regarder chaque photo. */
const SPEED = 38;
/** Le bandeau montre les premières photos ; le bouton « Plus » ouvre toute la galerie. */
const STRIP_PHOTOS = PROJECT_PHOTOS.slice(0, 20);
const srcOf = (file: string) => `/realisations/${file}.jpg`;
/** Après un geste du visiteur, le défilement attend avant de repartir. */
const RESUME_AFTER_MS = 4000;

const ROUND_BTN = `flex h-12 w-12 items-center justify-center rounded-full border border-brand-ink/20 bg-white text-brand-ink transition-colors hover:bg-brand-teal-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal-deep`;

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={path} />
    </svg>
  );
}

/** Photos de chantier qui défilent en boucle ; le visiteur peut glisser, avancer, reculer ou arrêter. */
export function ProjectGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0);
  const hovered = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [open, setOpen] = useState(false);

  const loopWidth = useCallback(() => {
    const items = trackRef.current?.querySelectorAll<HTMLElement>("[data-card]");
    return items && items.length > STRIP_PHOTOS.length ? items[STRIP_PHOTOS.length].offsetLeft - items[0].offsetLeft : 0;
  }, []);

  const hold = () => {
    holdUntil.current = performance.now() + RESUME_AFTER_MS;
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !playing) return;
    let frame = 0;
    let last = 0;
    // `scrollLeft` est arrondi par certains navigateurs : la position exacte est gardée ici.
    let position = track.scrollLeft;

    const tick = (now: number) => {
      const elapsed = last ? Math.min(now - last, 60) : 0;
      last = now;
      if (Math.abs(track.scrollLeft - position) > 2) position = track.scrollLeft;
      if (!hovered.current && now > holdUntil.current) {
        const width = loopWidth();
        position += (SPEED * elapsed) / 1000;
        if (width && position >= width) position -= width;
        track.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(track);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, loopWidth]);

  // Mise au point : la photo qui passe au centre de l’écran est cadrée.
  useEffect(() => {
    const cards = trackRef.current?.querySelectorAll("[data-card]");
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-focus", entry.isIntersecting)),
      { rootMargin: "0px -49.5% 0px -49.5%" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const cards = track?.querySelectorAll<HTMLElement>("[data-card]");
    if (!track || !cards || cards.length < 2) return;
    hold();
    const width = loopWidth();
    const card = cards[1].offsetLeft - cards[0].offsetLeft;
    if (direction === -1 && track.scrollLeft < card) track.scrollLeft += width;
    if (direction === 1 && track.scrollLeft >= width) track.scrollLeft -= width;
    track.scrollBy({ left: direction * card, behavior: "smooth" });
  };

  return (
    <div role="region" aria-label="Photos de nos réalisations">
      <div
        ref={trackRef}
        tabIndex={0}
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => (hovered.current = false)}
        onPointerDown={hold}
        onTouchMove={hold}
        onWheel={hold}
        onKeyDown={hold}
        className={`relative flex gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden ${PAGE_X} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal-deep`}
      >
        {[false, true].map((copy) =>
          STRIP_PHOTOS.map((photo) => (
            <figure key={`${photo.file}-${copy}`} data-card aria-hidden={copy || undefined} className="group m-0 w-[17rem] shrink-0 sm:w-[23rem]">
              <div className={`relative aspect-[4/3] overflow-hidden bg-brand-teal-soft ${R_CARD}`}>
                <Image src={srcOf(photo.file)} alt={copy ? "" : photo.alt} fill sizes="(max-width: 640px) 272px, 368px" className="object-cover" />
                <FrameCorners onHover />
              </div>
              <figcaption className="mt-3 px-1">
                <span className="block font-display text-lg font-bold leading-snug">{photo.title}</span>
                {photo.place ? <span className="block text-base font-medium text-brand-teal-deep">{photo.place}</span> : null}
              </figcaption>
            </figure>
          )),
        )}
      </div>

      <div className={`mt-6 ${PAGE_X}`}>
        <div className="mx-auto flex w-full max-w-screen-xl flex-wrap items-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Photo précédente" className={ROUND_BTN}>
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Photo suivante" className={ROUND_BTN}>
            <Icon path="M9 5l7 7-7 7" />
          </button>
          <button
            type="button"
            onClick={() => {
              holdUntil.current = 0;
              setPlaying((value) => !value);
            }}
            aria-label={playing ? "Arrêter le défilement" : "Relancer le défilement"}
            className={ROUND_BTN}
          >
            <Icon path={playing ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z"} />
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="toutes-les-photos"
            className={`${BTN_PRIMARY_INK} w-full sm:ml-auto sm:w-auto`}
          >
            {open ? "Réduire" : `Plus de photos (${PROJECT_PHOTOS.length})`}
          </button>
        </div>
      </div>

      <div id="toutes-les-photos" hidden={!open}>
        {open ? <AllPhotos onClose={() => setOpen(false)} /> : null}
      </div>
    </div>
  );
}

const CHIP = "inline-flex min-h-11 items-center rounded-full border px-4 text-base font-medium transition-colors";

/** Toutes les photos, avec un tri par type de lieu. */
function AllPhotos({ onClose }: { onClose: () => void }) {
  const [group, setGroup] = useState<PhotoGroup | null>(null);
  const photos = group ? PROJECT_PHOTOS.filter((photo) => photo.group === group) : PROJECT_PHOTOS;
  const filters: { id: PhotoGroup | null; label: string }[] = [{ id: null, label: "Tout voir" }, ...PHOTO_GROUPS];

  return (
    <div className={`mt-10 ${PAGE_X}`}>
      <div className="mx-auto w-full max-w-screen-xl">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Trier les photos par lieu">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={group === filter.id}
              onClick={() => setGroup(filter.id)}
              className={`${CHIP} ${group === filter.id ? "border-brand-ink bg-brand-ink text-white" : "border-brand-ink/20 bg-white text-brand-ink hover:bg-brand-teal-soft"}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid list-none grid-cols-2 gap-x-3 gap-y-6 p-0 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.file} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-teal-soft">
                <Image src={srcOf(photo.file)} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover" />
                <FrameCorners onHover />
              </div>
              <p className="mt-2 font-display text-base font-bold leading-snug">{photo.title}</p>
              {photo.place ? <p className="text-sm font-medium text-brand-teal-deep">{photo.place}</p> : null}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href="#devis" className={BTN_PRIMARY_INK}>
            Demander un devis
          </a>
          <button
            type="button"
            onClick={() => {
              document.getElementById("realisations")?.scrollIntoView();
              onClose();
            }}
            className={BTN_SECONDARY_INK}
          >
            Réduire
          </button>
        </div>
      </div>
    </div>
  );
}
