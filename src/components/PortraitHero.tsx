"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Globe2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/Language";
import "./portrait-hero.css";

export function PortraitHero() {
  const { t, locale } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [intro, setIntro] = useState(true);
  const stage = useRef<HTMLElement>(null);
  const name = locale === "ar" ? "عمر عبدالله" : "Omar Abdullah";

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const scene = stage.current;
    if (!scene) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = scene!.getBoundingClientRect();
        const offset = motion.matches || bounds.bottom <= 0 ? 0 : Math.min(48, Math.max(0, -bounds.top * .14));
        scene!.style.setProperty("--portrait-drift", `${offset}px`);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); motion.removeEventListener("change", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={stage} className="portrait-stage" aria-labelledby="hero-title" data-marquee-paused={paused}>
    <div className="portrait-image"><Image src="/portraits/omar-abdullah.webp" alt={t("Portrait of Omar Abdullah")} width={1080} height={1080} priority sizes="(max-width: 700px) 105vw, 760px" /></div>
    <div className="portrait-top wrap"><span><span className="portrait-dot" />{t("INDEPENDENT CREATIVE / AMMAN, JORDAN")}</span><span>{t("PORTFOLIO —")} {new Date().getFullYear()}</span></div>
    <div className="portrait-role"><Globe2 size={19} aria-hidden="true" /><span>{t("Based in Amman, Jordan")}</span></div>
    <div className="portrait-copy"><p>{t("Design, film & AI")}</p><span>{t("Ideas brought to life through visuals and motion.")}</span></div>
    <h1 id="hero-title" className="sr-only">{name}</h1>
    <div className="portrait-marquee" aria-hidden="true" dir="ltr">
      <div className="portrait-track" key={locale}>
        {[0, 1].map(group => <div className="portrait-run" key={group}>{[0, 1, 2].map(index => <span key={index}><bdi>{name}</bdi><span className="portrait-star">✳</span></span>)}</div>)}
      </div>
      <span className="portrait-static-name" dir="auto">{name}</span>
    </div>
    <div className="portrait-bottom wrap">
      <div className="hero-actions"><a href="#portfolio" className="button portrait-cta">{t("Explore my portfolio")}<ArrowUpRight size={17} aria-hidden="true" /></a><a href="#stories-title" className="portrait-scroll">{t("Selected work")}<ArrowDown size={15} aria-hidden="true" /></a></div>
      <button className="portrait-pause" type="button" aria-pressed={paused} aria-label={t("Pause name animation")} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</button>
    </div>
    {intro && <div className="portrait-curtain" aria-hidden="true" onAnimationEnd={() => setIntro(false)}><span><i />{t("Hello.")}</span></div>}
  </section>;
}
