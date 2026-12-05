"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import arabic from "./ar.json";

export type Locale = "ar" | "en";
const LanguageContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({ locale: "ar", setLocale: () => {} });
const dictionary = new Map(Object.entries(arabic).map(([key, value]) => [key.toLowerCase(), value]));

export function translate(text: string, locale: Locale): string {
  if (locale === "en") return text;
  const exact = dictionary.get(text.trim().toLowerCase());
  if (exact) return exact;
  return text.replace(/ — Film /g, " — فيلم ").replace(/ — Campaign Film/g, " — فيلم الحملة").replace(/ — Motion Graphics Film/g, " — فيلم موشن جرافيك").replace(/ — Travel Film/g, " — فيلم سياحي").replace(/ — Final/g, " — النسخة النهائية").replace(/On the green — /g, "على المساحات الخضراء — ").replace(/Studio collection — /g, "مجموعة الاستوديو — ").replace(/ZYA Jewelry July lifestyle campaign design (\d+), featuring jewelry in a sunlit golf setting/g, "تصميم $1 من حملة يوليو لمجوهرات ZYA في أجواء جولف مشمسة").replace(/ZYA Jewelry July product campaign design (\d+), featuring diamond jewelry against a dark studio backdrop/g, "تصميم $1 من حملة يوليو لمجوهرات ZYA يعرض مجوهرات ألماسية في استوديو داكن");
}

export function localize<T>(value: T, locale: Locale): T {
  if (typeof value === "string") return translate(value, locale) as T;
  if (Array.isArray(value)) return value.map(item => localize(item, locale)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, ["id", "art", "tab", "target", "open", "file", "source", "poster", "thumbnail", "categories", "tech", "email", "socials", "link"].includes(key) ? item : localize(item, locale)])) as T;
  return value;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Keep server output and the first client render Arabic, including on GitHub Pages.
  const [locale, updateLocale] = useState<Locale>("ar");
  useEffect(() => {
    try { const saved = localStorage.getItem("omar-language"); if (saved === "en" || saved === "ar") updateLocale(saved); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = locale === "ar" ? "عمر عبدالله | تصميم وفيديو بالذكاء الاصطناعي ومونتاج" : "Omar | AI Designer, AI Video Maker & Video Editor";
  }, [locale]);
  function setLocale(next: Locale) {
    updateLocale(next);
    try { localStorage.setItem("omar-language", next); } catch {}
  }
  return <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  return { ...context, t: (text: string) => translate(text, context.locale) };
}

export function LanguageSwitch() {
  const { locale, setLocale } = useLanguage();
  return <button type="button" className="language-switch" onClick={() => setLocale(locale === "ar" ? "en" : "ar")} lang={locale === "ar" ? "en" : "ar"} aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}>{locale === "ar" ? "English" : "العربية"}</button>;
}
