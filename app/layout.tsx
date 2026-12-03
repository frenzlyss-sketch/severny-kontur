import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://frenzlyss-sketch.github.io/severny-kontur";
const IMG = "/severny-kontur/images/hero-barnhouse.webp";

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Северный Контур | Каркасные дома и бани для жизни круглый год",
  description:
    "Проектирование и строительство каркасных домов, барнхаусов и бань по всей России с ориентиром на Москву и СПб. Доска камерной сушки 12%, договор, фиксированная смета и гарантия 10 лет.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Северный Контур",
    title: "Северный Контур | Архитектурные каркасные дома и бани",
    description:
      "Каталог проектов от 48 до 168 м2, калькулятор сметы, заводской домокомплект и сдача под ключ с гарантией 10 лет.",
    images: [{ url: IMG, width: 1376, height: 768, alt: "Каркасный барнхаус Северный Контур" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Северный Контур | Каркасные дома и бани по РФ",
    description: "Строим теплые дома ПМЖ и СПА-бани из сухой строганой доски по СП 31-105.",
    images: [IMG],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${playfair.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full bg-[#F5F3EE] text-[#1C201B] selection:bg-[#2F5D46] selection:text-white">
        {children}
      </body>
    </html>
  );
}
