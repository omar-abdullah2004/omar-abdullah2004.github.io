"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowDown, Play, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/Language";

export function StudioEffects({ activeTab }: { activeTab: string }) {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".portfolio");
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.06 });
    root.querySelectorAll(".section-heading,.section-label,.project,.experience-list article,.practice-list,.skills-grid,.creative-category,.cafe-tile,.featured-card,.studio-invitation,.contact-stage").forEach(element => {
      element.classList.add("reveal-item");
      observer.observe(element);
    });
    root.classList.add("motion-ready");
    let card: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let frame = 0;
    function clearMagnet() { if (magnet) { magnet.style.removeProperty("translate"); magnet = null; } }
    function clearCard() {
      if (card) { card.style.setProperty("--tilt-x", "0deg"); card.style.setProperty("--tilt-y", "0deg"); card = null; }
    }
    function move(event: PointerEvent) {
      if (reduced.matches || !fine.matches || event.pointerType === "touch") return;
      const target = event.target as Element;
      const next = target.closest<HTMLElement>("[data-interactive]");
      if (next !== card) { clearCard(); card = next; }
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--pointer-x", `${x * 100}%`);
        card.style.setProperty("--pointer-y", `${y * 100}%`);
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
      }
      const nextMagnet = target.closest<HTMLElement>(".button,.language-switch,.studio-contact-button");
      if (nextMagnet !== magnet) { clearMagnet(); magnet = nextMagnet; }
      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        magnet.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.10}px ${(event.clientY - rect.top - rect.height / 2) * 0.15}px`;
      }
    }
    function updateProgress() {
      const height = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${height > 0 ? scrollY / height : 0})`;
    }
    function scroll() { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateProgress); }
    function leave() { clearMagnet(); clearCard(); }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    updateProgress();
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame); leave();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [activeTab]);
  return <div className="reading-track" aria-hidden="true"><div ref={progress} /></div>;
}

export function OrbitScene() {
  const { t } = useLanguage();
  return <div className="hero-art studio-orbit" data-interactive role="img" aria-label={t("Abstract orbit sculpture representing the intersection of intelligence and imagination")}>
    <div className="scene-grid" aria-hidden="true" />
    <div className="scene-halo" aria-hidden="true" />
    <div className="scene-coordinate scene-coordinate-top" aria-hidden="true"><span>01 / OMAR STUDIO</span><span>31.95° N · 35.93° E</span></div>
    <div className="orbit-universe" aria-hidden="true">
      <div className="orbit-path path-one"><span /></div>
      <div className="orbit-path path-two"><span /></div>
      <div className="orbit-path path-three"><span /></div>
      <div className="orbit-globe"><div className="globe-latitude" /><div className="globe-longitude" /><span className="globe-monogram">om<span>✳</span></span><span className="globe-caption">IDEAS IN ORBIT</span></div>
      <span className="scene-star star-one">✳</span><span className="scene-star star-two">+</span>
    </div>
    <div className="orbit-project orbit-project-design" aria-hidden="true"><Image src="/portfolio/y-cafe-july/2.webp" alt="" width={180} height={225} priority sizes="(max-width: 600px) 90px, 135px" /><span>01 — DESIGN</span></div>
    <div className="orbit-project orbit-project-film" aria-hidden="true"><Image src="/portfolio/great-videos/film-01.jpg" alt="" width={180} height={250} priority sizes="(max-width: 600px) 80px, 115px" /><span><Play size={10} fill="currentColor" />02 — FILM</span></div>
    <div className="scene-caption"><span className="status-dot" /><span>{t("Human imagination. Infinite possibilities.")}</span><Sparkles size={14} /></div>
    <div className="scene-coordinate scene-coordinate-bottom" aria-hidden="true"><span>DESIGN × MOTION × AI</span><span>↗</span></div>
  </div>;
}

type Case = { id: string; brand: string; kind: string; title: string; image: string; category: "design" | "creation"; video?: string };
const cases: Case[] = [
  { id: "film-01", brand: "GREAT", kind: "AI BRAND FILM", title: "From heat to a feeling.", image: "/portfolio/great-videos/film-01.jpg", category: "creation", video: "/portfolio/great-videos/film-01.mp4" },
  { id: "y-cafe-july", brand: "Y Café", kind: "VISUAL CAMPAIGN", title: "A summer you can taste.", image: "/portfolio/y-cafe-july/2.webp", category: "design" },
  { id: "zya-july", brand: "ZYA Jewelry", kind: "AI ART DIRECTION", title: "A different kind of brilliance.", image: "/portfolio/zya-july/lifestyle-1.webp", category: "design" },
];

function FeaturedCard({ item, onOpen }: { item: Case; onOpen: (id: string, category: string) => void }) {
  const { t } = useLanguage();
  const preview = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  useEffect(() => {
    if (previewing) void preview.current?.play().catch(() => {});
    else preview.current?.pause();
  }, [previewing]);
  function start() {
    if (!item.video || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPreviewing(true);
  }
  function stop() { preview.current?.pause(); setPreviewing(false); }
  return <a href="#portfolio" className="featured-card" data-interactive onPointerEnter={start} onPointerLeave={stop} onClick={event => { event.preventDefault(); stop(); onOpen(item.id, item.category); }}>
    <div className="featured-visual"><Image src={item.image} alt={t(item.title)} width={560} height={700} sizes="(max-width:700px) 90vw, 32vw" />
      {item.video && <video ref={preview} src={previewing ? item.video : undefined} poster={item.image} className={previewing ? "preview-is-playing" : ""} muted loop playsInline preload="none" aria-hidden="true" onCanPlay={() => { if (previewing) void preview.current?.play().catch(() => {}); }} />}
      <span className="featured-index">0{cases.indexOf(item) + 1}</span><span className="featured-kind">{t(item.kind)}</span>
      <span className="media-cursor"><ArrowUpRight size={25} /><span>{t(item.video ? "Watch film" : "View project")}</span></span>
      <div className="featured-visual-label"><strong>{item.brand}</strong><ArrowUpRight size={28} /></div>
    </div>
    <div className="featured-caption"><h3>{t(item.title)}</h3><span>{t(item.category === "design" ? "DESIGN" : "FILM")} / 2026</span></div>
  </a>;
}

export function SelectedStories({ onOpen }: { onOpen: (id: string, category: string) => void }) {
  const { t } = useLanguage();
  return <section className="selected-stories wrap section-space" aria-labelledby="stories-title">
    <div className="section-label"><span>{t("A FEW SELECTED STORIES")}</span><span>{t("IMAGINED. CRAFTED. BROUGHT TO LIFE.")}</span></div>
    <div className="section-heading"><h2 id="stories-title">{t("The work speaks.")}<br /><em>{t("Take a closer look.")}</em></h2><a href="#portfolio" className="text-link">{t("Explore my portfolio")}<ArrowUpRight size={19} /></a></div>
    <div className="featured-grid">{cases.map(item => <FeaturedCard item={item} onOpen={onOpen} key={item.id} />)}</div>
    <div className="studio-invitation"><div className="invitation-character"><Image src="/tour/omar-guide.webp" alt="" width={260} height={240} sizes="(max-width:700px) 100px, 150px" /></div><div><span className="invitation-eyebrow">{t("YOUR NEXT IDEA STARTS HERE")}</span><h3>{t("A little curiosity can go a long way.")}</h3><p>{t("Explore the films, visuals, and experiments behind my creative world.")}</p></div><a className="button button-dark" href="#portfolio">{t("Step inside")}<ArrowUpRight size={19} /></a></div>
  </section>;
}

export function ContactCharacter() {
  const { t } = useLanguage();
  return <div className="contact-stage"><div className="contact-orbit" aria-hidden="true" /><div className="contact-character"><Image src="/tour/omar-poses.webp" alt="" width={1536} height={1024} sizes="(max-width:700px) 510px, 840px" /></div><span className="contact-character-note">{t("You bring the idea. I’ll bring it to life.")}<ArrowDown size={18} /></span><span className="contact-stamp" aria-hidden="true">LET’S CREATE<br />SOMETHING<br /><b>✳</b> GREAT.</span></div>;
}

export function CategoryCover({ image }: { image: string }) {
  return <div className="category-cover" aria-hidden="true"><Image src={image} alt="" width={500} height={300} sizes="(max-width:700px) 90vw, 25vw" /><span><ArrowUpRight size={24} /></span></div>;
}
