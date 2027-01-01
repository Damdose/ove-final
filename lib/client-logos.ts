export interface ClientLogo {
  name: string;
  src: string;
  /** Dimensions d’affichage, réglées pour que tous les logos aient le même poids visuel. */
  width: number;
  height: number;
}

/** Clients d’Ovedex (liste donnée par l’entreprise). Fichiers en une couleur, dans `public/clients`. */
export const CLIENT_LOGOS: readonly ClientLogo[] = [
  { name: "Carrefour", src: "/clients/carrefour.svg", width: 57, height: 38 },
  { name: "Vinci", src: "/clients/vinci.svg", width: 109, height: 28 },
  { name: "Auchan", src: "/clients/auchan.svg", width: 110, height: 23 },
  { name: "Bouygues", src: "/clients/bouygues.svg", width: 76, height: 38 },
  { name: "Amazon", src: "/clients/amazon.svg", width: 91, height: 30 },
  { name: "Eiffage", src: "/clients/eiffage.svg", width: 122, height: 23 },
  { name: "McDonald’s", src: "/clients/mcdonalds.svg", width: 41, height: 36 },
  { name: "E.Leclerc", src: "/clients/leclerc.svg", width: 112, height: 27 },
  { name: "Nexity", src: "/clients/nexity.svg", width: 111, height: 20 },
  { name: "Renault", src: "/clients/renault.svg", width: 34, height: 44 },
  { name: "Colas", src: "/clients/colas.png", width: 111, height: 36 },
  { name: "Burger King", src: "/clients/burger-king.svg", width: 39, height: 42 },
  { name: "Scutum", src: "/clients/scutum.svg", width: 108, height: 27 },
];

const CDN = "https://cdn.prod.website-files.com/691e5a2f4ad9018806391c30";

/** Logos déjà présents sur le site avant la liste ci-dessus, affichés à la suite dans les bandeaux. */
export const OTHER_LOGOS: readonly ClientLogo[] = [
  { name: "SPIE", src: `${CDN}/69273d1bf906339f22c1016c_SPIE-logo.avif`, width: 96, height: 32 },
  {
    name: "Engie",
    src: `${CDN}/69273d1bf906339f22c10179_ENGIE-Customer-References-Logo%402x.6c4974215afc9e93f8694f555d6ceacc4a4c32d2.avif`,
    width: 100,
    height: 32,
  },
  { name: "Snef", src: `${CDN}/69273d1bf906339f22c10174_logo_snef_v3.avif`, width: 96, height: 32 },
];
