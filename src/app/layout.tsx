import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digitalhilfe Paulina | Persönliche Hilfe bei Handy, PC & Internet",
  description:
    "Geduldige, persönliche Digitalhilfe für Senioren und Einsteiger in Wien sowie Bisamberg und Umgebung. Smartphone, Laptop, ID Austria & Sicherheit direkt bei Ihnen zu Hause.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={nunitoSans.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#1a2026] antialiased">
        {children}
      </body>
    </html>
  );
}
