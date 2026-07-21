import { Leaf, ShieldCheck, Star, Wallet } from "lucide-react";

const benefits = [
  {
    title: "Arrondir vos fins de mois",
    description: "Rentabilisez vos sièges libres sur vos trajets habituels.",
    Icon: Wallet,
  },
  {
    title: "Partager vos places libres",
    description: "Aidez d’autres voyageurs à rejoindre leur ville.",
    Icon: ShieldCheck,
  },
  {
    title: "Voyager plus écologique",
    description: "Moins de voitures vides, plus de trajets partagés.",
    Icon: Leaf,
  },
  {
    title: "Construire votre réputation",
    description: "Gagnez la confiance avec vos trajets bien notés.",
    Icon: Star,
  },
];

export function DriverBenefits() {
  return (
    <div className="grid gap-3">
      {benefits.map(({ title, description, Icon }) => (
        <div
          key={title}
          className="rounded-lg border border-white/10 bg-white/[0.06] p-4"
        >
          <div className="flex gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm leading-5 text-white/62">
                {description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
