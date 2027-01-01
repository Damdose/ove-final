/** Ovedex intervient partout en France. Cette liste couvre ses deux régions principales. */

export type RegionId = "idf" | "normandie";

export interface Department {
  code: string;
  name: string;
  /** Nom précédé de sa préposition : « dans le Calvados ». */
  inName: string;
  region: RegionId;
}

export const REGION_LABELS: Record<RegionId, string> = { idf: "Île-de-France", normandie: "Normandie" };

export const DEPARTMENTS: readonly Department[] = [
  { code: "75", name: "Paris", inName: "à Paris", region: "idf" },
  { code: "77", name: "Seine-et-Marne", inName: "en Seine-et-Marne", region: "idf" },
  { code: "78", name: "Yvelines", inName: "dans les Yvelines", region: "idf" },
  { code: "91", name: "Essonne", inName: "dans l’Essonne", region: "idf" },
  { code: "92", name: "Hauts-de-Seine", inName: "dans les Hauts-de-Seine", region: "idf" },
  { code: "93", name: "Seine-Saint-Denis", inName: "en Seine-Saint-Denis", region: "idf" },
  { code: "94", name: "Val-de-Marne", inName: "dans le Val-de-Marne", region: "idf" },
  { code: "95", name: "Val-d’Oise", inName: "dans le Val-d’Oise", region: "idf" },
  { code: "14", name: "Calvados", inName: "dans le Calvados", region: "normandie" },
  { code: "27", name: "Eure", inName: "dans l’Eure", region: "normandie" },
  { code: "50", name: "Manche", inName: "dans la Manche", region: "normandie" },
  { code: "61", name: "Orne", inName: "dans l’Orne", region: "normandie" },
  { code: "76", name: "Seine-Maritime", inName: "en Seine-Maritime", region: "normandie" },
];

export const POSTAL_CODE_RE = /^\d{5}$/;

/** Département des deux régions principales correspondant à un code postal, ou `null` pour le reste de la France. */
export function departmentOf(postalCode: string): Department | null {
  return DEPARTMENTS.find((d) => d.code === postalCode.trim().slice(0, 2)) ?? null;
}
