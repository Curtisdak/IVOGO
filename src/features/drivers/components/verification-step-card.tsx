import Link from "next/link";
import { CheckCircle2, ChevronRight, Circle } from "lucide-react";

type VerificationStepCardProps = {
  title: string;
  description: string;
  href?: string;
  completed: boolean;
};

export function VerificationStepCard({
  title,
  description,
  href,
  completed,
}: VerificationStepCardProps) {
  const content = (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      {completed ? (
        <CheckCircle2 className="size-5 shrink-0 text-ivogo-green" />
      ) : (
        <Circle className="size-5 shrink-0 text-slate-300" />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ivogo-black">{title}</p>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
      {href ? <ChevronRight className="size-5 shrink-0 text-slate-400" /> : null}
    </div>
  );

  if (!href) {
    return content;
  }

  return <Link href={href}>{content}</Link>;
}
