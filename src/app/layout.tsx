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
  metadataBase: new URL("https://digitalhilfe-paulina.at"),
  applicationName: "Digitalhilfe Paulina",
  title: {
    default: "Digitalhilfe Paulina | Persönliche Hilfe bei Handy, PC & Internet",
    template: "%s | Digitalhilfe Paulina",
  },
  description:
    "Geduldige, persönliche Digitalhilfe für Senioren und Einsteiger in Wien & Bisamberg + Umgebung. Smartphone, Laptop, ID Austria & Sicherheit direkt bei Ihnen zu Hause.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "de_AT",
    url: "https://digitalhilfe-paulina.at",
    siteName: "Digitalhilfe Paulina",
    title: "Digitalhilfe Paulina | Persönliche Hilfe bei Handy, PC & Internet",
    description:
      "Geduldige, persönliche Digitalhilfe für Senioren und Einsteiger in Wien & Bisamberg + Umgebung. Smartphone, Laptop, ID Austria & Sicherheit direkt bei Ihnen zu Hause.",
  },
  twitter: {
    card: "summary",
    title: "Digitalhilfe Paulina | Persönliche Hilfe bei Handy, PC & Internet",
    description:
      "Geduldige, persönliche Digitalhilfe für Senioren und Einsteiger in Wien & Bisamberg + Umgebung.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Digitalhilfe Paulina",
      alternateName: "DigitalBrücke e.U.",
      url: "https://digitalhilfe-paulina.at",
    },
    {
      "@type": "LocalBusiness",
      name: "Digitalhilfe Paulina",
      legalName: "DigitalBrücke e.U.",
      url: "https://digitalhilfe-paulina.at",
      telephone: "+4367762940769",
      email: "digitalhilfepaulina@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Schulgasse 39",
        postalCode: "2102",
        addressLocality: "Bisamberg",
        addressCountry: "AT",
      },
      areaServed: ["Wien", "Bisamberg", "Korneuburg", "Langenzersdorf"],
      sameAs: ["https://www.linkedin.com/in/paulina-glantschnig-b99855328/"],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={nunitoSans.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#1a2026] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
