import { Wallet } from "lucide-react";

type PricePillProps = {
  price: string;
  label?: string;
};

export function PricePill({ price, label = "par siège" }: PricePillProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-[#fff1e4] px-3 py-2 text-[#ff7a00]">
      <Wallet className="size-4" aria-hidden="true" />
      <span className="text-sm font-black">{price}</span>
      <span className="text-xs font-semibold text-[#68716c]">{label}</span>
    </div>
  );
}
