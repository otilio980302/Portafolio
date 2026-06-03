import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-lg border border-white/10 bg-white/[0.045] shadow-soft backdrop-blur ${className}`}>
      {children}
    </div>
  );
}
