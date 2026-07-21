import Image from "next/image";

import { cn } from "@/lib/utils";

type IvoGoLogoProps = {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
  priority?: boolean;
};

type IvoGoMarkProps = {
  className?: string;
  priority?: boolean;
  decorative?: boolean;
};

export function IvoGoMark({
  className,
  priority = false,
  decorative = false,
}: IvoGoMarkProps) {
  return (
    <Image
      src="/logo/Ivogo-logo.svg"
      alt={decorative ? "" : "IvoGo"}
      width={540}
      height={720}
      priority={priority}
      className={cn("h-12 w-9 object-contain", className)}
      aria-hidden={decorative ? "true" : undefined}
    />
  );
}

export function IvoGoLogo({
  className,
  iconClassName,
  wordmarkClassName,
  priority = false,
}: IvoGoLogoProps) {
  return (
    <div
      className={cn("inline-flex w-fit items-center gap-2", className)}
      aria-label="IvoGo"
    >
      <IvoGoMark
        decorative
        priority={priority}
        className={cn("shrink-0", iconClassName)}
      />
      <span
        className={cn(
          "text-3xl font-black leading-none tracking-normal",
          wordmarkClassName
        )}
      >
        <span className="text-current">Ivo</span>
        <span className="text-ivogo-orange">Go</span>
      </span>
    </div>
  );
}
