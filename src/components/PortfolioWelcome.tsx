"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/Language";
import "./portfolio-welcome.css";

const arabic = { language: "ar", text: "أهلاً وسهلاً" };
const english = { language: "en", text: "Welcome" };
const french = { language: "fr", text: "Bienvenue" };
const spanish = { language: "es", text: "Bienvenidos" };

export function PortfolioWelcome() {
  const { locale } = useLanguage();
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
  const greetings = locale === "ar"
    ? [arabic, english, french, spanish]
    : [english, arabic, french, spanish];

  return (
    <div className="portfolio-welcome" aria-hidden="true" onAnimationEnd={event => {
      if (event.target === event.currentTarget) setVisible(false);
    }}>
      <div className="portfolio-welcome-words">
        {greetings.map(({ language, text }) => <span key={language} lang={language} dir="auto">{text}</span>)}
      </div>
    </div>
  );
}
