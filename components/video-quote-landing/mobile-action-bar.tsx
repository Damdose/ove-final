"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "./contact";
import { BG_INK, R_BTN, TEXT_INK } from "@/lib/home-ui";

/** Barre « Appeler / Devis » sur mobile, masquée tant que le formulaire est à l’écran. */
export function MobileActionBar({ formId }: { formId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById(formId);
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, [formId]);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-black/[0.08] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <a
        href={`tel:${CONTACT.phoneTel}`}
        className={`inline-flex h-12 items-center justify-center border-2 border-[#0D0B4A]/25 font-medium ${R_BTN} ${TEXT_INK}`}
      >
        Appeler
      </a>
      <a href={`#${formId}`} className={`inline-flex h-12 items-center justify-center font-medium text-white ${R_BTN} ${BG_INK}`}>
        Demander un devis
      </a>
    </div>
  );
}
