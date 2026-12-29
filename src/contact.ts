export const DOCTOLIB_URL =
  "https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral";
export const PHONE_LABEL = "06 51 81 72 64";
export const PHONE_HREF = "tel:+33651817264";
export const EMAIL = "drjunesmarie@gmail.com";

export interface Cabinet {
  name: string;
  street: string;
  city: string;
  days: string;
  phoneLabel: string;
  phoneHref: string;
}

// Source unique des adresses : section Contact et pied de page
export const CABINETS: Cabinet[] = [
  {
    name: "Cabinet dentaire de Noisy-le-Roi",
    street: "4 rue André Lebourblanc",
    city: "78590 Noisy-le-Roi",
    days: "Tous les lundis",
    phoneLabel: PHONE_LABEL,
    phoneHref: PHONE_HREF,
  },
  {
    name: "Centre GSmile",
    street: "37 rue des États Généraux",
    city: "78000 Versailles",
    days: "Tous les mardis",
    phoneLabel: PHONE_LABEL,
    phoneHref: PHONE_HREF,
  },
  {
    name: "Centre dentaire Cemedis Balard",
    street: "61 rue Balard",
    city: "75015 Paris",
    days: "Jours de présence à confirmer",
    phoneLabel: "01 40 60 88 10",
    phoneHref: "tel:+33140608810",
  },
];
