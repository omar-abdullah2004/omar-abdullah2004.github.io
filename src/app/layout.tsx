import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/i18n/Language";

const leagueSpartan = localFont({
  src: "./fonts/LeagueSpartan-Variable.ttf",
  variable: "--font-league-spartan",
  display: "swap",
});
const cairo = localFont({
  src: "./fonts/Cairo-Variable.ttf",
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "عمر عبدالله | تصميم وفيديو بالذكاء الاصطناعي ومونتاج",
  description: "أعمال عمر عبدالله في التصميم والفيديو بالذكاء الاصطناعي والمونتاج والموشن جرافيك في أبوظبي، الإمارات العربية المتحدة. Omar Abdullah — AI design, video production and editing in Abu Dhabi, UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className="scroll-smooth">
      <body className={`${leagueSpartan.variable} ${cairo.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
