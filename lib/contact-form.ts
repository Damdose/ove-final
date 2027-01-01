/**
 * Valeurs, libellés et formatage partagés entre les formulaires (client)
 * et la route d'envoi `/api/contact` (serveur).
 *
 * Les <select> n'envoient que des valeurs courtes ("digital", "commercial") :
 * le serveur les retraduit lui-même en libellés via les tables ci-dessous, et
 * rejette toute valeur inconnue. Un visiteur ne peut donc pas injecter de texte
 * arbitraire ailleurs que dans les champs libres.
 */

export const CONTACT_REASON_VALUES = [
  "commercial",
  "demo",
  "project",
  "support",
  "partner",
  "other",
] as const;
export type ContactReasonValue = (typeof CONTACT_REASON_VALUES)[number];

export const REASON_LABELS: Record<ContactReasonValue, string> = {
  commercial: "Information commerciale / cadrage",
  demo: "Demande de démonstration",
  project: "Projet en cours ou appel d’offres",
  support: "Support (client existant)",
  partner: "Partenariat / intégration",
  other: "Autre",
};

export const CONTACT_POLE_VALUES = [
  "digital",
  "it",
  "solutions",
  "multi",
  "unknown",
] as const;
export type ContactPoleChoice = (typeof CONTACT_POLE_VALUES)[number];

export const POLE_LABELS: Record<ContactPoleChoice, string> = {
  digital: "Digital",
  it: "IT",
  solutions: "Solutions techniques",
  multi: "Transversal / plusieurs pôles",
  unknown: "Je ne sais pas encore",
};

export const COMPANY_SIZE_VALUES = ["", "1-10", "11-50", "51-200", "200+"] as const;
export type CompanySizeValue = (typeof COMPANY_SIZE_VALUES)[number];

export const COMPANY_SIZE_LABELS: Record<CompanySizeValue, string> = {
  "": "—",
  "1-10": "1 — 10",
  "11-50": "11 — 50",
  "51-200": "51 — 200",
  "200+": "200+",
};

export const TIMELINE_VALUES = ["", "urgent", "1m", "3m", "6m", "explore"] as const;
export type TimelineValue = (typeof TIMELINE_VALUES)[number];

export const TIMELINE_LABELS: Record<TimelineValue, string> = {
  "": "—",
  urgent: "Urgent (moins de 2 semaines)",
  "1m": "Sous 1 mois",
  "3m": "1 à 3 mois",
  "6m": "3 à 6 mois",
  explore: "Veille / exploration",
};

/** Landing page `/devis-videosurveillance`. */
export const VIDEO_CLIENT_VALUES = ["pro", "individual", "condo", "public"] as const;
export type VideoClientValue = (typeof VIDEO_CLIENT_VALUES)[number];

/** Le type de client détermine les lieux proposés et le nom d’organisation demandé. */
export const VIDEO_CLIENTS: Record<
  VideoClientValue,
  { label: string; hint: string; organization: { label: string; error: string } | null; sites: Record<string, string> }
> = {
  pro: {
    label: "Professionnel",
    hint: "Bureau, commerce, entrepôt",
    organization: { label: "Société", error: "Indiquez le nom de votre société." },
    sites: {
      office: "Bureaux",
      shop: "Commerce",
      warehouse: "Entrepôt ou industrie",
      hotel: "Hôtel ou restaurant",
      health: "Cabinet ou clinique",
      other: "Autre lieu",
    },
  },
  individual: {
    label: "Particulier",
    hint: "Maison, appartement",
    organization: null,
    sites: { house: "Maison", flat: "Appartement", second: "Résidence secondaire", other: "Autre lieu" },
  },
  condo: {
    label: "Copropriété",
    hint: "Syndic, conseil syndical",
    organization: { label: "Syndic ou résidence", error: "Indiquez le nom du syndic ou de la résidence." },
    sites: { hall: "Hall et couloirs", parking: "Parking ou garages", outside: "Abords et accès", whole: "Toute la résidence" },
  },
  public: {
    label: "Collectivité",
    hint: "Mairie, école, équipement",
    organization: { label: "Collectivité ou établissement", error: "Indiquez le nom de la collectivité ou de l’établissement." },
    sites: {
      building: "Mairie ou bâtiment public",
      school: "École",
      sport: "Équipement sportif ou culturel",
      street: "Espace public",
      other: "Autre lieu",
    },
  },
};

export const VIDEO_NEED_VALUES = ["new", "extend", "repair", "unsure"] as const;
export type VideoNeedValue = (typeof VIDEO_NEED_VALUES)[number];

export const VIDEO_NEED_LABELS: Record<VideoNeedValue, string> = {
  new: "Une première installation",
  extend: "Remplacer ou ajouter des caméras",
  repair: "Un dépannage ou une maintenance",
  unsure: "Un conseil pour y voir plus clair",
};

/** Nombre de caméras maximal accepté par le formulaire. */
export const MAX_CAMERAS = 200;

/** Numéro français complet : 10 chiffres, ou +33 / 0033 et 9 chiffres. Espaces, points et tirets acceptés. */
export const PHONE_RE = /^(?:0|(?:\+|00)33[\s.-]*(?:\(0\))?)[\s.-]*[1-9](?:[\s.-]*\d){8}$/;

/** Remet un numéro valide au format « 06 12 34 56 78 ». */
export function formatPhone(value: string): string {
  const national = `0${value.replace(/\D/g, "").slice(-9)}`;
  return national.replace(/(\d{2})(?=\d)/g, "$1 ");
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Longueurs maximales acceptées côté serveur (garde-fou anti-abus). */
export const MAX_LEN = { short: 256, message: 5000 } as const;

/** Payload envoyé à POST /api/contact. */
export type ContactFormPayload = {
  form: "b2b" | "newsletter" | "devis-video";
  firstName?: string;
  lastName?: string;
  company?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  pole?: string;
  reason?: string;
  companySize?: string;
  timeline?: string;
  productScope?: string;
  message?: string;
  /** Champs propres à `devis-video`. */
  clientType?: string;
  organization?: string;
  fullName?: string;
  postalCode?: string;
  siteType?: string;
  need?: string;
  /** Absent si le visiteur ne sait pas encore. */
  cameraCount?: number;
  /** Champ piège : rempli uniquement par les robots. */
  honeypot?: string;
};

export type ContactFormResponse = { ok: true } | { ok: false; error: string };
