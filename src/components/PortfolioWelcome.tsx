"use client";

import { useEffect, useState, type CSSProperties } from "react";
import "./portfolio-welcome.css";

const greetings = [
  { language: "ar", text: "أهلاً وسهلاً" },
  { language: "en", text: "Welcome" },
  { language: "fr", text: "Bienvenue" },
  { language: "es", text: "Bienvenidos" },
  { language: "de", text: "Willkommen" },
  { language: "it", text: "Benvenuti" },
  { language: "pt", text: "Bem-vindos" },
] as const;

export function PortfolioWelcome() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const hash = window.location.hash;
    if ((hash && hash !== "#home" && hash !== "#top") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    function dismiss() { setVisible(false); }
    const events = ["pointerdown", "keydown", "wheel"] as const;
    for (const event of events) window.addEventListener(event, dismiss, { passive: true });
    return () => {
      for (const event of events) window.removeEventListener(event, dismiss);
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <div
      className="portfolio-welcome"
      aria-hidden="true"
      style={{ "--welcome-count": greetings.length } as CSSProperties}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="portfolio-welcome-words">
        {greetings.map(({ language, text }, index) => (
          <span key={language} lang={language} dir="auto" style={{ "--welcome-index": index } as CSSProperties}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
