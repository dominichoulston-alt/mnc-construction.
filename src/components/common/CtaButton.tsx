// ─────────────────────────────────────────────────────────────────────────────
//  CtaButton — reusable CTA button (teal filled or outline)
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { type ReactNode } from "react";

interface CtaButtonProps {
  href:      string;
  children:  ReactNode;
  variant?:  "primary" | "outline" | "ghost";
  external?: boolean;
  className?: string;
}

export function CtaButton({
  href,
  children,
  variant   = "primary",
  external  = false,
  className = "",
}: CtaButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold text-sm rounded-md transition-all duration-200";

  const styles = {
    primary: "btn-primary",
    outline: "btn-outline",
    ghost:   "text-[#2A9D8F] hover:text-[#1F7268] underline-offset-4 hover:underline text-sm font-medium transition-colors",
  };

  const cls = `${base} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
