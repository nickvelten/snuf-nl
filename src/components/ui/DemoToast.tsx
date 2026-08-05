"use client";

import { useEffect, useState } from "react";

const EVENT_NAME = "snuf:demo-notice";

interface DemoNoticeDetail {
  message?: string;
}

/** Toon de "binnenkort beschikbaar"-melding. Aan te roepen vanuit elke client component. */
export function showDemoNotice(message?: string) {
  window.dispatchEvent(
    new CustomEvent<DemoNoticeDetail>(EVENT_NAME, { detail: { message } })
  );
}

const DEFAULT_MESSAGE =
  "Deze functie wordt geactiveerd zodra Snuf.nl live gaat.";

interface Toast {
  id: number;
  message: string;
}

export function DemoToastProvider() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    let counter = 0;
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<DemoNoticeDetail>).detail;
      const id = ++counter;
      setToasts((prev) => [
        ...prev.slice(-2),
        { id, message: detail?.message ?? DEFAULT_MESSAGE },
      ]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };
    window.addEventListener(EVENT_NAME, handler);
    return () => window.removeEventListener(EVENT_NAME, handler);
  }, []);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 px-4 w-full max-w-md pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto w-full flex items-start gap-3 bg-snuf-text text-white rounded-2xl px-4 py-3.5 shadow-xl shadow-black/20 animate-toast-in"
        >
          <span className="w-9 h-9 shrink-0 rounded-full bg-snuf-orange flex items-center justify-center text-lg">
            🐾
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold font-heading">Binnenkort beschikbaar</p>
            <p className="text-sm text-white/70 leading-snug">{toast.message}</p>
          </div>
          <button
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            className="shrink-0 p-1 text-white/50 hover:text-white transition-colors"
            aria-label="Melding sluiten"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
