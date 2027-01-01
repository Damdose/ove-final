/** Textes et preuves de la landing page publicitaire `/devis-videosurveillance`. */

const photo = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

export const DEMO_VIDEO = {
  src: "/videos/demo-videosurveillance.mp4",
  poster: "/videos/demo-videosurveillance.jpg",
  duration: "47 secondes",
  description:
    "Démonstration : départ de la maison, arrivée d’un enfant suivie sur téléphone, ouverture d’une barrière par lecture de plaque, chat filmé de nuit en infrarouge, pose d’une caméra et choix des personnes autorisées à regarder.",
} as const;

export const HERO_POINTS = [
  "Installations conformes aux règles APSAD",
  "Audit sur place, puis devis sous 24 h, sans engagement",
  "Installation neuve ou reprise de l’existant",
] as const;

/**
 * PREUVES À COMPLÉTER avec des informations réelles et vérifiables.
 * Tant qu’une valeur est vide, rien ne s’affiche sur la page.
 */
export const PROOFS: {
  /** Ex. { rating: "4,9", count: 32, href: "https://g.page/..." } */
  googleReviews: { rating: string; count: number; href: string } | null;
  /** Noms exacts des certifications détenues. */
  certifications: string[];
  /** Prix HT donné par Ovedex, TTC calculé à 20 %. Préciser ce qu’il comprend dès que l’information est connue. */
  startingPrice: string | null;
  /** Délai d’envoi du devis, compté après l’audit sur place. */
  quoteDelay: string | null;
} = {
  googleReviews: null,
  certifications: ["Hikvision", "Genetec", "Axis"],
  startingPrice: "Installation de caméra à partir de 100 € HT",
  quoteDelay: "Devis sous 24 h après l’audit",
};

export const PLACES = [
  {
    title: "Vidéosurveillance pour entreprise et commerce",
    text: "Caisse, réserve, quai, parking. Les postes de travail restent hors champ, et les salariés sont informés.",
    imageSrc: photo("photo-1586528116311-ad8dd3c8310d", 900),
    imageAlt: "Allées de stockage d’un entrepôt",
  },
  {
    title: "Caméra de surveillance pour maison",
    text: "Le portail, le jardin, l’entrée. Vos caméras filment votre propriété, pas la rue ni le voisin.",
    imageSrc: photo("photo-1570129477492-45c003edd2be", 900),
    imageAlt: "Maison individuelle avec jardin",
  },
  {
    title: "Vidéosurveillance en copropriété",
    text: "Hall, parking, local à vélos. Le projet se vote en assemblée générale, et les portes des logements ne sont pas filmées.",
    imageSrc: photo("photo-1545324418-cc1a3fa10c00", 900),
    imageAlt: "Façade d’un immeuble d’habitation avec balcons",
  },
  {
    title: "Vidéoprotection pour commune et collectivité",
    text: "Mairie, école, gymnase, espace public. Filmer la voie publique demande une autorisation de la préfecture.",
    imageSrc: photo("photo-1580582932707-520aed937b7b", 900),
    imageAlt: "Salle de classe",
  },
] as const;


/** De l’audit à la maintenance : chaque étape complète le plan dessiné dans `camera-plan.tsx`. */
export const PHASES = [
  {
    title: "L’audit de vos locaux",
    text: "Nous relevons les accès, la lumière, les angles morts et le réseau existant.",
    planLabel: "Plan d’un commerce : les deux accès, un angle mort dans la réserve et une zone peu éclairée sur le parking sont repérés.",
  },
  {
    title: "L’installation des caméras",
    text: "Nous posons les caméras, les câbles et l’enregistreur, à l’intérieur comme à l’extérieur.",
    planLabel: "Plan d’un commerce : quatre caméras sont reliées par câble à un enregistreur.",
  },
  {
    title: "Les réglages, avec vous",
    text: "Chaque image est cadrée avec vous, et ce qui doit rester privé est exclu. Vous apprenez à revoir une séquence.",
    planLabel: "Plan d’un commerce : les caméras couvrent l’accueil, la réserve et le parking. Le bureau n’est pas filmé.",
  },
  {
    title: "La maintenance",
    text: "Nous contrôlons l’installation, nous dépannons et nous ajoutons des caméras si vos besoins changent.",
    planLabel: "Plan d’un commerce : chaque caméra et l’enregistreur sont contrôlés.",
  },
] as const;


/** Marques déjà citées sur la page service (lib/service-technologies.ts). */
export const BRANDS = ["Axis", "Hanwha", "Hikvision", "Dahua", "Bosch", "Milestone", "Genetec"] as const;

/** Options cochables dans l’exemple de devis. */
export const QUOTE_OPTIONS = [
  { id: "remote", label: "Recevoir les alertes sur mon téléphone", line: "Alertes sur téléphone" },
  { id: "plate", label: "Lire les plaques d’immatriculation", line: "Lecture de plaques" },
  { id: "care", label: "Prévoir la maintenance", line: "Maintenance" },
] as const;


export const FAQ = [
  {
    question: "Quel est le prix d’une installation de vidéosurveillance ?",
    answer:
      "L’installation de caméra commence à partir de 100 € HT, soit 120 € TTC avec une TVA à 20 %. Le prix dépend ensuite du nombre de caméras, du câblage, du type d’image et de l’enregistrement. Nous faisons un audit sur place, puis vous recevez sous 24 h un devis détaillé, qui ne vous engage à rien.",
  },
  {
    question: "Combien de caméras de surveillance faut-il ?",
    answer:
      "On part des accès : portes, portail, quai, hall. On ajoute ensuite les zones sensibles, comme une caisse ou une réserve. L’audit confirme le nombre, et il est parfois plus bas que prévu.",
  },
  {
    question: "Faut-il une autorisation pour installer des caméras ?",
    answer:
      "Chez vous, non, tant que vous filmez seulement votre propriété. Dans un lieu ouvert au public, comme un magasin ou un hall de mairie, il faut une autorisation de la préfecture. Dans une entreprise, les salariés doivent être informés et le CSE consulté lorsqu’il existe. Dans une copropriété, l’assemblée générale vote le projet.",
  },
  {
    question: "Vos installations sont-elles conformes aux règles APSAD ?",
    answer:
      "Oui, nos installations de vidéosurveillance sont conformes aux règles APSAD, auxquelles les assureurs se réfèrent souvent. Si votre assureur demande un document précis, dites-le-nous avant le devis pour que nous en tenions compte.",
  },
  {
    question: "Combien de temps peut-on garder les images ?",
    answer:
      "La durée doit correspondre à votre besoin. La CNIL considère que quelques jours suffisent en général, et qu’il ne faut pas dépasser un mois, sauf procédure en cours.",
  },
  {
    question: "Peut-on voir les caméras depuis un téléphone ?",
    answer:
      "Oui, si l’installation est prévue pour. Vous choisissez qui peut se connecter, et quelles caméras chaque personne peut voir.",
  },
  {
    question: "Pouvez-vous reprendre des caméras déjà en place ?",
    answer:
      "Oui. Nous commençons par vérifier les caméras, le câblage et l’enregistreur. Nous vous disons ensuite ce qui peut être conservé et ce qu’il vaut mieux remplacer.",
  },
  {
    question: "Où intervenez-vous ?",
    answer:
      "Partout en France. Nous travaillons principalement en Île-de-France et en Normandie, de Paris à Rouen, Caen et Le Havre. Nos bureaux sont à Boulogne-Billancourt.",
  },
] as const;
