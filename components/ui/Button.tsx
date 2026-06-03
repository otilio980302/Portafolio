import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

export function buttonStyles(variant: ButtonVariant = "primary", className = "") {
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-signal text-ink shadow-[0_12px_34px_rgba(79,209,197,0.2)] hover:bg-[#72e4d9] focus-visible:outline-signal",
    secondary:
      "border border-white/14 bg-white/7 text-mist hover:border-signal/50 hover:bg-white/10 focus-visible:outline-signal",
    ghost:
      "text-mist hover:bg-white/8 focus-visible:outline-signal",
  };

  return `${base} ${variants[variant]} ${className}`;
}

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <a className={buttonStyles(variant, className)} {...props}>
      {children}
    </a>
  );
}
