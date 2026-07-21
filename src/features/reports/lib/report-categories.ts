import type { ReportCategory } from "@/features/reports/types";

export type ReportCategoryOption = {
  value: ReportCategory;
  label: string;
  description: string;
};

export const reportCategories: ReportCategoryOption[] = [
  {
    value: "DRIVER_NO_SHOW",
    label: "Le conducteur n'est pas venu",
    description: "Le conducteur ne s'est pas présenté au point de départ.",
  },
  {
    value: "TRAVELER_NO_SHOW",
    label: "Un voyageur n'est pas venu",
    description: "Un voyageur confirmé ne s'est pas présenté au départ.",
  },
  {
    value: "PRICE_CHANGED",
    label: "Le prix a changé",
    description: "Le conducteur a demandé un prix différent de celui affiché.",
  },
  {
    value: "DANGEROUS_BEHAVIOR",
    label: "Conduite dangereuse",
    description: "La conduite ou une situation pendant le trajet était dangereuse.",
  },
  {
    value: "HARASSMENT",
    label: "Comportement inapproprié",
    description: "Insultes, menaces, harcèlement ou comportement dangereux.",
  },
  {
    value: "FAKE_PROFILE",
    label: "Faux profil",
    description: "Les informations ou la photo du profil semblent fausses.",
  },
  {
    value: "VEHICLE_NOT_MATCHING",
    label: "Véhicule non conforme",
    description: "Le véhicule ou la plaque ne correspondait pas à l'annonce.",
  },
  {
    value: "QR_CODE_PROBLEM",
    label: "Problème de QR Code",
    description: "Le QR Code d'embarquement ne fonctionnait pas correctement.",
  },
  {
    value: "PAYMENT_CONFUSION",
    label: "Problème de paiement",
    description: "Le paiement ou les frais de réservation ne sont pas clairs.",
  },
  {
    value: "SUSPICIOUS_CANCELLATION",
    label: "Annulation suspecte",
    description: "Le trajet semble avoir été annulé alors qu'il a peut-être eu lieu.",
  },
  {
    value: "REVIEW_ABUSE",
    label: "Avis abusif",
    description: "Un avis contient des informations fausses ou inappropriées.",
  },
  {
    value: "CHAT_ABUSE",
    label: "Abus dans le chat",
    description: "Un message du chat est menaçant, inapproprié ou frauduleux.",
  },
  {
    value: "OTHER",
    label: "Autre problème",
    description: "Le problème ne correspond à aucune autre catégorie.",
  },
];

export function getReportCategory(category: ReportCategory) {
  return reportCategories.find((item) => item.value === category) ?? reportCategories.at(-1)!;
}
