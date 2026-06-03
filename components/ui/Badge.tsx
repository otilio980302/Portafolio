import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "cyan" | "copper" | "moss" | "neutral";
};

const toneClasses = {
  cyan: "border-signal/30 bg-signal/10 text-[#b8fff7]",
  copper: "border-copper/35 bg-copper/10 text-[#ffd7aa]",
  moss: "border-moss/35 bg-moss/10 text-[#dff5c5]",
  neutral: "border-white/12 bg-white/6 text-mist",
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}
