import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://salon-u-doma.ru"),
  title: {
    default: "Парикмахерская У Дома",
    template: "%s | Парикмахерская У Дома",
  },
  description: "Локальная парикмахерская: стрижки, укладки, окрашивание и удобная онлайн-запись.",
  keywords: ["парикмахерская", "стрижка", "окрашивание", "укладка", "запись в парикмахерскую"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://salon-u-doma.ru/",
    siteName: "Парикмахерская У Дома",
    title: "Парикмахерская У Дома",
    description: "Стрижки, окрашивание и укладки рядом с домом. Быстрая запись по телефону и в WhatsApp.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Парикмахерская У Дома",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Парикмахерская У Дома",
    description: "Стрижки, окрашивание и укладки рядом с домом. Быстрая запись по телефону и в WhatsApp.",
    images: ["/opengraph-image"],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
