import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Enlace saliente dofollow.
 * `rel` se limita a noopener: sin nofollow ni sponsored.
 */
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn(
        "text-ethos-gold underline decoration-ethos-gold/40 underline-offset-4 transition-colors hover:text-ethos-gold-light",
        className
      )}
    >
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
