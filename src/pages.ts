// Source unique des pages : routes, balises SEO, fichiers HTML et sitemap.
export const SITE_URL = "https://drjunesmarie.net";

export interface Page {
  path: string;
  title: string;
  description: string;
}

const SUFFIX = "Dr Marie-Madeleine Junes, Versailles, Noisy-le-Roi & Paris 15e";

export const PAGES = {
  home: {
    path: "/",
    title:
      "Dr Marie-Madeleine Junes - Dentiste Parodontiste à Versailles, Noisy-le-Roi & Paris 15e",
    description:
      "Spécialiste en parodontologie à Versailles, Noisy-le-Roi et Paris 15e. Traitement des maladies parodontales sans douleur. Rendez-vous sur Doctolib. Cabinet moderne et expertise reconnue.",
  },
  therapieParodontale: {
    path: "/soins/therapie-parodontale",
    title: `Thérapie parodontale - ${SUFFIX}`,
    description:
      "Symptômes, bilan, étapes du traitement et séances de maintenance : comment se déroule la thérapie parodontale au cabinet du Dr Junes.",
  },
  assainissementParodontal: {
    path: "/soins/assainissement-parodontal",
    title: `Assainissement parodontal - ${SUFFIX}`,
    description:
      "Gencives qui saignent, rouges ou gonflées, dents qui bougent : l'assainissement parodontal au cabinet du Dr Junes.",
  },
  soinsPreventifs: {
    path: "/soins/soins-preventifs",
    title: `Soins préventifs - ${SUFFIX}`,
    description:
      "Hygiène bucco-dentaire au quotidien et élimination du tartre : les soins préventifs au cabinet du Dr Junes.",
  },
  esthetiqueDentaire: {
    path: "/soins/esthetique-dentaire",
    title: `Esthétique dentaire - ${SUFFIX}`,
    description:
      "Le blanchiment dentaire pour un sourire lumineux et naturel, dans le respect de l'émail, au cabinet du Dr Junes.",
  },
  alignementDentaire: {
    path: "/soins/alignement-dentaire",
    title: `Alignement dentaire - ${SUFFIX}`,
    description:
      "Des solutions d'alignement dentaire adaptées après une étude diagnostique, au cabinet du Dr Junes.",
  },
  faq: {
    path: "/faq",
    title: `Questions fréquentes - ${SUFFIX}`,
    description:
      "Tarifs, remboursement, intérêt d'une thérapie parodontale : les réponses aux questions fréquentes des patients du Dr Junes.",
  },
  mentionsLegales: {
    path: "/mentions-legales",
    title: `Mentions légales - ${SUFFIX}`,
    description:
      "Éditeur, hébergeur et informations professionnelles du site du Dr Marie-Madeleine Junes.",
  },
  confidentialite: {
    path: "/confidentialite",
    title: `Politique de confidentialité - ${SUFFIX}`,
    description:
      "Comment les données envoyées par le formulaire de contact du site du Dr Junes sont utilisées et protégées.",
  },
} satisfies Record<string, Page>;
