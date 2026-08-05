"use client";

import { showDemoNotice } from "./DemoToast";

interface DemoButtonProps {
  message?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

/** Knop die in de demo een "binnenkort beschikbaar"-melding toont in plaats van echte functionaliteit. */
export function DemoButton({ message, className, children, ariaLabel }: DemoButtonProps) {
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      onClick={() => showDemoNotice(message)}
    >
      {children}
    </button>
  );
}
