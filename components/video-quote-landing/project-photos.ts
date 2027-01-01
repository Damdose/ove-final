export type PhotoGroup = "magasin" | "reserve" | "bureaux" | "exterieur";

export interface ProjectPhoto {
  /** Nom du fichier, sans extension, dans `public/realisations`. */
  file: string;
  group: PhotoGroup;
  title: string;
  /** Omis quand le lieu n’est pas connu avec certitude. */
  place?: string;
  alt: string;
}

export const PHOTO_GROUPS: readonly { id: PhotoGroup; label: string }[] = [
  { id: "magasin", label: "Magasins" },
  { id: "reserve", label: "Réserves et locaux" },
  { id: "bureaux", label: "Bureaux" },
  { id: "exterieur", label: "Extérieur" },
];

/** Uniquement des photos où une caméra de vidéosurveillance est visible, sans visage ni données GPS. */
export const PROJECT_PHOTOS: readonly ProjectPhoto[] = [
  { file: "camera-dome-accueil-bureaux-paris", group: "bureaux", title: "Accueil de bureaux", place: "Paris", alt: "Caméra dôme de vidéosurveillance au plafond d’un accueil de bureaux à Paris" },
  { file: "camera-motorisee-exterieure-cour", group: "exterieur", title: "Caméra motorisée, cour", alt: "Caméra de vidéosurveillance motorisée au-dessus d’une cour" },
  { file: "camera-surveillance-supermarche-paris", group: "magasin", title: "Supermarché", place: "Paris", alt: "Caméra de surveillance suspendue dans un supermarché à Paris" },
  { file: "camera-dome-rayon-eaux", group: "magasin", title: "Rayon eaux", alt: "Caméra dôme de vidéosurveillance au-dessus d’un rayon de magasin" },
  { file: "camera-tube-entree-magasin", group: "magasin", title: "Entrée de magasin", alt: "Caméra de surveillance tube à l’entrée d’un magasin" },
  { file: "camera-motorisee-exterieure-toiture", group: "exterieur", title: "Caméra motorisée, toiture", alt: "Caméra de vidéosurveillance motorisée fixée en toiture" },
  { file: "camera-dome-couloir-personnel", group: "reserve", title: "Couloir du personnel", alt: "Caméra dôme dans le couloir du personnel d’un magasin" },
  { file: "camera-surveillance-rayon-supermarche", group: "magasin", title: "Rayon vins", alt: "Caméra de surveillance au-dessus du rayon vins d’un magasin" },
  { file: "camera-dome-hanwha-bureaux-paris", group: "bureaux", title: "Caméra dôme de bureaux", place: "Paris", alt: "Caméra dôme de vidéosurveillance Hanwha dans des bureaux à Paris" },
  { file: "cameras-surveillance-chemin-de-cables", group: "magasin", title: "Deux caméras sur chemin de câbles", alt: "Deux caméras de surveillance fixées à un chemin de câbles" },
  { file: "camera-dome-sortie-de-secours-magasin", group: "reserve", title: "Sortie de secours", place: "Île-de-France", alt: "Caméra dôme près de la sortie de secours d’un magasin en Île-de-France" },
  { file: "camera-dome-rayon-boissons-magasin", group: "magasin", title: "Allée de magasin", alt: "Caméra dôme au-dessus d’une allée de magasin" },
  { file: "camera-dome-facade-site-industriel", group: "exterieur", title: "Façade d’un site industriel", alt: "Caméra dôme de vidéosurveillance sur la façade d’un site industriel" },
  { file: "camera-surveillance-suspendue-magasin", group: "magasin", title: "Caméra suspendue", alt: "Caméra de surveillance suspendue au plafond d’un magasin" },
  { file: "camera-dome-espace-pesee-magasin", group: "magasin", title: "Espace de pesée", alt: "Caméra dôme au-dessus de l’espace de pesée d’un magasin" },
  { file: "cameras-surveillance-reserve-magasin", group: "reserve", title: "Réserve de magasin", alt: "Deux caméras de surveillance dans la réserve d’un magasin" },
  { file: "camera-dome-circulation-bureaux-paris", group: "bureaux", title: "Circulation de bureaux", place: "Paris", alt: "Caméra dôme de vidéosurveillance dans un couloir de bureaux à Paris" },
  { file: "camera-dome-local-technique", group: "reserve", title: "Local technique", alt: "Caméra dôme à l’angle d’un local technique" },
  { file: "camera-surveillance-entree-magasin-paris", group: "magasin", title: "Entrée de magasin", place: "Paris", alt: "Caméra de surveillance à l’entrée d’un magasin à Paris" },
  { file: "camera-surveillance-espace-hygiene", group: "magasin", title: "Espace hygiène", alt: "Caméra de surveillance sur un poteau dans l’espace hygiène d’un magasin" },
  { file: "camera-dome-vitrine-magasin", group: "magasin", title: "Vitrine de magasin", alt: "Caméra dôme près de la vitrine d’un magasin" },
  { file: "cameras-surveillance-porte-coupe-feu", group: "reserve", title: "Porte coupe-feu", alt: "Caméras de surveillance autour d’une porte coupe-feu" },
  { file: "camera-motorisee-exterieure-cour-logistique", group: "exterieur", title: "Cour vue d’en haut", alt: "Caméra motorisée surveillant une cour, vue de dessus" },
  { file: "camera-dome-supermarche-paris", group: "magasin", title: "Plafond de supermarché", place: "Paris", alt: "Caméra dôme au plafond d’un supermarché à Paris" },
  { file: "camera-dome-bureau-magasin", group: "reserve", title: "Bureau de magasin", alt: "Caméra dôme à l’angle d’un bureau de magasin" },
  { file: "camera-surveillance-magasin-grande-hauteur", group: "magasin", title: "Magasin à grande hauteur", alt: "Caméra de surveillance fixée à un poteau dans un magasin" },
  { file: "camera-dome-couloir-bureaux-paris", group: "bureaux", title: "Couloir de bureaux", place: "Paris", alt: "Caméra dôme de vidéosurveillance au plafond d’un couloir à Paris" },
  { file: "camera-surveillance-rayon-magasin", group: "magasin", title: "Rayon d’un magasin", alt: "Caméra de surveillance au plafond d’un magasin" },
  { file: "camera-surveillance-reserve", group: "reserve", title: "Accès à la réserve", alt: "Caméra de surveillance au-dessus de l’accès à une réserve" },
  { file: "cameras-dome-plafond-magasin", group: "magasin", title: "Plafond de magasin", place: "Île-de-France", alt: "Caméras dôme au plafond d’un magasin en Île-de-France" },
  { file: "camera-surveillance-charpente-magasin", group: "magasin", title: "Caméra sous charpente", alt: "Caméra de surveillance fixée sous la charpente d’un magasin" },
  { file: "camera-surveillance-local-magasin", group: "reserve", title: "Local d’un magasin", place: "Île-de-France", alt: "Caméra de surveillance dans un local de magasin en Île-de-France" },
  { file: "camera-surveillance-vitrine-magasin", group: "magasin", title: "Caméra près de la vitrine", alt: "Caméra de surveillance près de la vitrine d’un magasin" },
  { file: "camera-dome-rayon-boissons", group: "magasin", title: "Rayon boissons", place: "Île-de-France", alt: "Caméra dôme au-dessus d’un rayon boissons en Île-de-France" },
  { file: "camera-surveillance-espace-beaute", group: "magasin", title: "Espace beauté", alt: "Caméra de surveillance dans l’espace beauté d’un magasin" },
  { file: "camera-surveillance-reserve-deux-angles", group: "reserve", title: "Réserve, deux angles de vue", alt: "Deux caméras orientées vers des angles différents dans une réserve" },
  { file: "mini-dome-plafond-magasin", group: "magasin", title: "Mini-dôme", alt: "Petite caméra dôme au plafond d’un magasin" },
  { file: "camera-dome-angle-couloir-paris", group: "bureaux", title: "Angle de couloir", place: "Paris", alt: "Caméra dôme de vidéosurveillance à l’angle d’un couloir à Paris" },
];
