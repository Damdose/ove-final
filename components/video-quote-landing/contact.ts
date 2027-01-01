import { CONTACT as SITE_CONTACT } from "@/lib/contact";

/** Coordonnées de la landing page : mêmes que le site, avec la ligne fixe. */
export const CONTACT = {
  ...SITE_CONTACT,
  phoneDisplay: "09 75 68 61 34",
  phoneTel: "+33975686134",
} as const;
