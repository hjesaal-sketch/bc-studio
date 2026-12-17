import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Breidy Cobo · Pintura contemporánea",
  description:
    "Sitio oficial de la artista venezolana Breidy Cobo, radicada en Jena, Alemania.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${instrument.variable} ${interTight.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}