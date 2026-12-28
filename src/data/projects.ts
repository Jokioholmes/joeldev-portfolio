export type Capture = { src: string; alt: string; width: number; height: number };
export type Project = {
  name: string;
  status: string;
  summary: string;
  stack?: string;
  captures?: Capture[];
  link?: { href: string; label: string };
};

function capture(name: string, alt: string, height = 900): Capture {
  return { src: `/projects/${name}.webp`, alt, width: 1440, height };
}

export const showcased: Project[] = [
  {
    name: "Garage Expert",
    status: "Déployé",
    summary: "Le suivi d’un parc automobile et de son atelier : véhicules, techniciens et interventions.",
    stack: "Laravel, Tailwind CSS, PostgreSQL",
    captures: [
      capture("garage", "Tableau de bord de Garage Expert avec des données de démonstration"),
      capture("garage-parc", "Liste des véhicules de démonstration dans Garage Expert"),
    ],
  },
  {
    name: "ABLONI-To",
    status: "Première version",
    summary: "Ventes, ravitaillements et dépenses d’une commerçante au Togo, conservés sur son appareil.",
    stack: "JavaScript, IndexedDB, PWA",
    captures: [capture("abloni", "Écran d’accueil d’ABLONI-To")],
    link: { href: "https://abloni-to.vercel.app", label: "Essayer ABLONI-To" },
  },
  {
    name: "QR Atelier",
    status: "Web et APK de test",
    summary: "Un générateur de QR codes personnalisables pour les liens, le Wi-Fi et les contacts.",
    stack: "JavaScript, Vite, Capacitor",
    captures: [capture("qr", "Générateur de QR Atelier avec son aperçu")],
    link: { href: "https://jokioholmes.github.io/Generateur-de-code-QR/", label: "Essayer QR Atelier" },
  },
];

export const upcoming: Project[] = [
  { name: "EcoBudget", status: "En développement", summary: "Une application de budget personnel et familial." },
  { name: "ReNova", status: "Recherche des collaborateurs", summary: "Une marketplace électronique pour l’Afrique francophone." },
];
