"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Mail, Plus, Minus, ExternalLink } from "lucide-react";

const situations = [
  "„Ich habe Angst, etwas Falsches zu drücken.“",
  "„Ist diese SMS echt oder ein Betrugsversuch?“",
  "„Die ID Austria verstehe ich einfach nicht.“",
  "„Ich möchte meine Kinder nicht schon wieder fragen müssen.“",
  "„Ich habe mein Passwort vergessen und komme nicht weiter.“",
  "„Wozu brauche ich KI überhaupt?“",
];

const services = [
  {
    title: "Geräte & Konten",
    items: [
      "Smartphone, Tablet und Laptop einrichten",
      "E-Mail, WhatsApp und wichtige Apps verständlich nutzen",
      "Passwörter einfach und sicher verwalten",
      "Fotos sichern, ordnen und Speicherplatz schaffen",
    ],
  },
  {
    title: "Alltag & Behörden",
    items: [
      "ID Austria, ELGA und FinanzOnline Schritt für Schritt",
      "Öffi-Apps, Fahrpläne und Online-Tickets",
      "Sicher online einkaufen und Online-Banking nutzen",
      "Arzttermine und Formulare bequem von zu Hause",
    ],
  },
  {
    title: "Sicherheit & Privatsphäre",
    items: [
      "Betrugs-SMS, Phishing-Mails und falsche Anrufe erkennen",
      "Abo-Fallen vermeiden und sichere Bezahlwege erkennen",
      "Privatsphäre-Einstellungen und App-Berechtigungen prüfen",
    ],
  },
  {
    title: "Medien & KI verstehen",
    items: [
      "KI (z. B. ChatGPT) sinnvoll im Alltag einsetzen",
      "Fake News und täuschende Inhalte besser einschätzen",
      "Videotelefonie und Fotos teilen mit Familie und Enkelkindern",
    ],
  },
];

const reviews = [
  {
    name: "Dieter & Renate B.",
    text: "Liebe Paulina, du hast uns bei ID Austria und ChatGPT sehr geholfen und uns neue Funktionen verständlich erklärt. Gerade auch für „ältere“ Menschen ist deine Unterstützung wirklich eine große Hilfe. Wir können dich von Herzen weiterempfehlen. Danke",
  },
  {
    name: "Heidemarie H.",
    text: "Ganz breites Wissen im digitalen Bereich gepaart mit der Fähigkeit, Menschen dort abzuholen, wo sie stehen und ihnen dorthin zu helfen, wo sie hinwollen. Nicht lange herumärgern, stattdessen Hilfe holen!",
  },
  {
    name: "Hedwig H.",
    text: "Sehr geduldig, kompetent, eine große Hilfe für überforderte digitale User der älteren Generation, wir werden sicher wieder Hilfe in Anspruch nehmen!",
  },
  {
    name: "Estella P.",
    text: "Super toll! Sehr zu empfehlen und ein unglaublich lieber Mensch!",
  },
  {
    name: "Ian I.",
    text: "Fand den Support super … kann ich nur weiterempfehlen!",
  },
];

const faqs = [
  {
    q: "Muss ich ein neues oder besonderes Gerät haben?",
    a: "Nein, überhaupt nicht. Ich helfe Ihnen genau bei den Geräten, die Sie bereits zu Hause haben, egal ob Smartphone, Tablet, Laptop oder Computer.",
  },
  {
    q: "Kommen Sie direkt zu mir nach Hause?",
    a: "Ja, ich besuche Sie gerne in Ihrer gewohnten Umgebung in Wien sowie in Bisamberg und der näheren Umgebung (Korneuburg, Langenzersdorf, etc.).",
  },
  {
    q: "Was ist, wenn ich danach wieder etwas vergesse?",
    a: "Keine Sorge! Wir schreiben gemeinsam eine übersichtliche Merkkarte mit den wichtigsten Schritten, damit Sie alles jederzeit in Ruhe nachlesen können.",
  },
  {
    q: "Wie lange dauert ein Termin ungefähr?",
    a: "Meistens ein bis zwei Stunden, ganz je nachdem, was wir gemeinsam erledigen möchten. Es gibt keinen Zeitdruck.",
  },
  {
    q: "Kann ich auch für meine Eltern oder Großeltern anfragen?",
    a: "Ja, sehr gerne. Viele Angehörige melden sich für ihre Eltern oder Großeltern bei mir. Wir vereinbaren einfach gemeinsam einen passenden Termin.",
  },
];

export default function DigitalhilfeWebsite() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("digitalhilfe-font-scale");
      if (saved === "large") {
        setLargeText(true);
        document.documentElement.dataset.fontScale = "large";
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const toggleFontSize = () => {
    const next = !largeText;
    setLargeText(next);
    if (next) {
      document.documentElement.dataset.fontScale = "large";
    } else {
      delete document.documentElement.dataset.fontScale;
    }
    try {
      window.localStorage.setItem(
        "digitalhilfe-font-scale",
        next ? "large" : "normal"
      );
    } catch {
      // Ignore storage access issues
    }
  };

  return (
    <div id="oben" className="min-h-screen flex flex-col bg-white text-[#1a2026]">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#0b3d60] focus:text-white focus:px-5 focus:py-3 focus:rounded-md focus:font-bold"
      >
        Direkt zum Inhalt springen
      </a>

      {/* Klare, schlichte Kopfzeile */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#d8e1e9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-[#0b3d60] tracking-tight whitespace-nowrap shrink-0"
          >
            Digitalhilfe Paulina
          </Link>

          <nav
            aria-label="Hauptnavigation"
            className="hidden lg:flex items-center gap-5 text-base font-medium text-[#1a2026]"
          >
            <a href="#leistungen" className="whitespace-nowrap hover:text-[#1662c4] hover:underline underline-offset-4">
              Leistungen
            </a>
            <a href="#ueber-mich" className="whitespace-nowrap hover:text-[#1662c4] hover:underline underline-offset-4">
              Über mich
            </a>
            <a href="#bewertungen" className="whitespace-nowrap hover:text-[#1662c4] hover:underline underline-offset-4">
              Bewertungen
            </a>
            <a href="#preise" className="whitespace-nowrap hover:text-[#1662c4] hover:underline underline-offset-4">
              Preise
            </a>
            <a href="#kontakt" className="whitespace-nowrap hover:text-[#1662c4] hover:underline underline-offset-4">
              Kontakt
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleFontSize}
              aria-pressed={largeText}
              className="whitespace-nowrap px-3.5 py-2 text-sm sm:text-base font-semibold text-[#0b3d60] bg-[#f4f7fa] hover:bg-[#e7eef5] border border-[#b7c7d6] rounded-md transition-colors cursor-pointer"
            >
              {largeText ? "A− Schrift kleiner" : "A+ Schrift größer"}
            </button>

            <a
              href="tel:+4367762940769"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 text-base font-bold text-white bg-[#0b3d60] hover:bg-[#072b45] rounded-md transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>+43 677 62940769</span>
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Direkt-Leiste */}
        <nav
          aria-label="Schnellnavigation"
          className="lg:hidden border-t border-[#e6edf3] bg-[#f4f7fa]"
        >
          <div className="max-w-6xl mx-auto px-5 py-2.5 flex items-center gap-4 overflow-x-auto text-base font-semibold text-[#0b3d60]">
            <a href="#leistungen" className="whitespace-nowrap">Leistungen</a>
            <span className="text-[#a5b5c4]" aria-hidden="true">·</span>
            <a href="#ueber-mich" className="whitespace-nowrap">Über mich</a>
            <span className="text-[#a5b5c4]" aria-hidden="true">·</span>
            <a href="#bewertungen" className="whitespace-nowrap">Bewertungen</a>
            <span className="text-[#a5b5c4]" aria-hidden="true">·</span>
            <a href="#preise" className="whitespace-nowrap">Preise</a>
            <span className="text-[#a5b5c4]" aria-hidden="true">·</span>
            <a href="#kontakt" className="whitespace-nowrap">Kontakt</a>
          </div>
        </nav>
      </header>

      <main id="inhalt" className="flex-grow">
        {/* Einstieg: Direkt, persönlich, ohne Schnörkel */}
        <section className="py-12 sm:py-16 lg:py-20 px-5 sm:px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-5">
              <p className="text-base sm:text-lg font-semibold text-[#1662c4]">
                In Wien &amp; Bisamberg + Umgebung, direkt bei Ihnen zu Hause
              </p>

              <h1 className="text-3xl sm:text-[2.85rem] font-semibold text-[#0b3d60] leading-[1.2] tracking-tight">
                Handy, Laptop &amp; Internet einfach und in Ruhe erklärt.
              </h1>

              <p className="text-lg sm:text-xl text-[#2f3842] leading-relaxed">
                Ich helfe Senioren und Einsteigern geduldig dabei, Smartphone, Computer,
                ID Austria und das Internet sicher im Alltag zu nutzen. Ohne Fachchinesisch
                und ganz ohne Stress.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="tel:+4367762940769"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0b3d60] hover:bg-[#072b45] text-white font-bold text-lg px-6 py-4 rounded-md transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Anrufen: +43 677 62940769</span>
                </a>

                <a
                  href="#kontakt"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#f4f7fa] text-[#0b3d60] font-bold text-lg px-6 py-4 rounded-md border-2 border-[#0b3d60] transition-colors"
                >
                  Nachricht schreiben
                </a>
              </div>

              <p className="text-base text-[#4b5563] pt-2">
                <strong>5,0 ★ auf Google</strong> · <strong>38 € pro Stunde</strong> (ab 1.1.2027: 42 €) · Persönlich vor Ort
              </p>
            </div>

            {/* Paulinas Foto im runden blauen Rahmen – wie auf ihrem Flyer */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full border-[5px] border-[#1662c4] bg-white overflow-hidden flex items-end justify-center p-2">
                <img
                  src="/paulina.jpg"
                  alt="Paulina Glantschnig, Digitalhilfe Paulina"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
              <p className="mt-4 text-lg font-semibold text-[#0b3d60] text-center">
                Paulina Glantschnig
              </p>
              <p className="text-base text-[#4b5563] text-center">
                Ihre Ansprechpartnerin in Wien &amp; Bisamberg + Umgebung
              </p>
            </div>
          </div>
        </section>

        {/* Kennen Sie das? – Ruhig, typografisch, keine Kartenwand */}
        <section className="py-14 sm:py-16 px-5 sm:px-6 bg-[#f4f7fa] border-y border-[#d8e1e9]">
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0b3d60]">
                Kennen Sie das?
              </h2>
              <p className="text-lg text-[#2f3842] leading-relaxed">
                Viele Menschen fühlen sich von Technik überfordert. Nicht, weil sie etwas
                falsch machen, sondern weil niemand die Zeit hat, es in Ruhe zu zeigen.
              </p>
              <p className="text-lg font-bold text-[#0b3d60] pt-1">
                Bei mir gibt es keine dummen Fragen. Wir lösen das gemeinsam.
              </p>
            </div>

            <div className="md:col-span-7">
              <ul className="divide-y divide-[#d8e1e9] border-y border-[#d8e1e9]">
                {situations.map((line, i) => (
                  <li key={i} className="py-3.5 text-lg sm:text-[1.15rem] text-[#1a2026]">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Leistungen – Klare offene Spalten ohne Icon-Boxen */}
        <section id="leistungen" className="py-16 sm:py-20 px-5 sm:px-6 scroll-mt-24">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#0b3d60] mb-3">
              Wobei ich Ihnen helfe
            </h2>
            <p className="text-lg sm:text-xl text-[#4b5563] mb-10 sm:mb-12 max-w-2xl">
              Wir richten uns ganz nach dem, was Sie gerade brauchen, direkt an Ihrem eigenen Handy,
              Tablet oder Computer.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
              {services.map((group, idx) => (
                <div key={idx} className="border-t-2 border-[#0b3d60] pt-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0b3d60] mb-4">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5 text-lg text-[#1a2026]">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="w-2 h-2 rounded-full bg-[#1662c4] shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-10 pt-6 border-t border-[#d8e1e9] text-lg text-[#2f3842]">
              <strong>Ihr Thema ist nicht dabei?</strong> Rufen Sie mich einfach an, den Rest klären wir ganz entspannt gemeinsam.
            </p>
          </div>
        </section>

        {/* Über mich & Ablauf – Kompakt und echt */}
        <section
          id="ueber-mich"
          className="py-16 sm:py-20 px-5 sm:px-6 bg-[#f4f7fa] border-y border-[#d8e1e9] scroll-mt-24"
        >
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12">
            <div className="md:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0b3d60]">
                Hallo, ich bin Paulina.
              </h2>
              <p className="text-lg text-[#1a2026] leading-relaxed">
                Ich bin 18 Jahre alt, komme aus Bisamberg und besuche die IT-Abteilung der{" "}
                <strong>HTL Spengergasse</strong>. Im Alltag sehe ich oft, wie schnell Technik
                überfordert und dass sie Menschen eher trennt als verbindet, wenn niemand
                geduldig hilft.
              </p>
              <p className="text-lg text-[#1a2026] leading-relaxed">
                <strong>Das möchte ich ändern.</strong> Mir ist wichtig, dass Sie alles
                verstehen, sich wohlfühlen und wir jeden Schritt so oft wiederholen, wie Sie
                möchten. Ihre Daten und Ihre Privatsphäre bleiben dabei selbstverständlich
                absolut geschützt.
              </p>
              <p className="text-xl font-bold text-[#0b3d60] pt-2">
                „Geduld ist meine größte Stärke.“
              </p>
              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/in/paulina-glantschnig-b99855328/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#1662c4] hover:text-[#0b3d60] underline underline-offset-4"
                >
                  <span>Mein Profil auf LinkedIn</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-6 md:border-l md:border-[#d8e1e9] md:pl-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0b3d60] mb-6">
                So läuft ein Termin ab
              </h2>
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <span className="text-2xl font-bold text-[#1662c4] leading-snug shrink-0">
                    1.
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1a2026]">
                      Kurz anrufen oder schreiben
                    </h3>
                    <p className="text-base sm:text-lg text-[#4b5563] mt-1">
                      Sie schildern mir kurz Ihr Anliegen. Das erste Gespräch ist natürlich
                      kostenlos und unverbindlich.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span className="text-2xl font-bold text-[#1662c4] leading-snug shrink-0">
                    2.
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1a2026]">
                      Besuch bei Ihnen zu Hause
                    </h3>
                    <p className="text-base sm:text-lg text-[#4b5563] mt-1">
                      Ich komme zum vereinbarten Termin direkt zu Ihnen und wir arbeiten in
                      Ruhe an Ihren eigenen Geräten.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span className="text-2xl font-bold text-[#1662c4] leading-snug shrink-0">
                    3.
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1a2026]">
                      Persönliche Merkkarte zum Nachlesen
                    </h3>
                    <p className="text-base sm:text-lg text-[#4b5563] mt-1">
                      Die wichtigsten Handgriffe halten wir gemeinsam schriftlich fest, damit
                      Sie jederzeit nachschauen können.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Kundenstimmen – Einfach und ehrlich lesbar */}
        <section id="bewertungen" className="py-16 sm:py-20 px-5 sm:px-6 scroll-mt-24">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#0b3d60]">
                  Was Kundinnen und Kunden sagen
                </h2>
                <p className="text-lg text-[#4b5563] mt-1">
                  5,0 von 5 Sternen auf Google
                </p>
              </div>

              <a
                href="https://maps.app.goo.gl/mz5DXbdUde3h25DW9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[#1662c4] hover:text-[#0b3d60] underline underline-offset-4"
              >
                <span>Alle Bewertungen auf Google ansehen</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="divide-y divide-[#d8e1e9] border-y border-[#d8e1e9]">
              {reviews.map((rev, idx) => (
                <figure key={idx} className="py-6 sm:py-7 grid md:grid-cols-12 gap-3 md:gap-8">
                  <figcaption className="md:col-span-3">
                    <p className="font-bold text-lg text-[#0b3d60]">{rev.name}</p>
                    <p className="text-[#c5820a] text-base tracking-wider" aria-label="5 von 5 Sternen">
                      ★★★★★
                    </p>
                  </figcaption>
                  <blockquote className="md:col-span-9 text-lg text-[#1a2026] leading-relaxed">
                    „{rev.text}“
                  </blockquote>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Preis – Klarer blauer Balken ohne Schnörkel */}
        <section id="preise" className="py-14 sm:py-16 px-5 sm:px-6 bg-[#0b3d60] text-white scroll-mt-24">
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <p className="text-base uppercase tracking-wider text-[#b9d4ea] font-semibold">
                Fair &amp; transparent
              </p>
              <p className="text-5xl sm:text-6xl font-bold mt-2">
                38 € <span className="text-xl sm:text-2xl font-normal text-[#d4e5f4]">/ Stunde</span>
              </p>
              <p className="text-base sm:text-lg font-semibold text-white bg-white/15 inline-block px-3.5 py-1.5 rounded-md mt-3">
                Ab 1.1.2027: 42 € / Stunde
              </p>
              <p className="text-lg text-[#d4e5f4] mt-3">
                Persönliche Hilfe bei Ihnen vor Ort
              </p>
            </div>

            <div className="md:col-span-7 md:border-l md:border-white/25 md:pl-10">
              <ul className="space-y-2.5 text-lg text-white">
                <li>• Keine versteckten Kosten, kein Abo, keine Bindung</li>
                <li>• Kostenlose kurze Vorab-Abklärung am Telefon</li>
                <li>• Inklusive individueller Merkkarte zum Nachlesen</li>
                <li>• In Wien &amp; Bisamberg + Umgebung (Korneuburg, Langenzersdorf, etc.)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Häufige Fragen – Schlichte Liste mit feinen Linien */}
        <section className="py-16 sm:py-20 px-5 sm:px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#0b3d60] mb-8">
              Häufige Fragen
            </h2>

            <div className="divide-y divide-[#d8e1e9] border-y border-[#d8e1e9]">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${i}`}
                      className="w-full py-5 text-left flex justify-between items-center gap-4 hover:text-[#1662c4] transition-colors cursor-pointer"
                    >
                      <span className="text-lg sm:text-xl font-bold text-[#0b3d60]">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <Minus className="w-5 h-5 text-[#1662c4] shrink-0" aria-hidden="true" />
                      ) : (
                        <Plus className="w-5 h-5 text-[#1662c4] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${i}`}
                        className="pb-5 text-lg text-[#2f3842] leading-relaxed"
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Kontakt – Direkt & barrierearm */}
        <section
          id="kontakt"
          className="py-16 sm:py-20 px-5 sm:px-6 bg-[#f4f7fa] border-t border-[#d8e1e9] scroll-mt-24"
        >
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12 items-start">
            <div className="md:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#0b3d60] mb-3">
                  Fragen kostet nichts.
                </h2>
                <p className="text-lg text-[#2f3842] leading-relaxed">
                  Rufen Sie mich einfach an oder schreiben Sie mir. Wenn ich gerade in einem
                  Termin bin, rufe ich Sie verlässlich zurück.
                </p>
              </div>

              <div className="space-y-4 pt-1">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#4b5563]">
                    Telefon, SMS oder WhatsApp
                  </p>
                  <a
                    href="tel:+4367762940769"
                    className="inline-flex items-center gap-2 text-2xl font-bold text-[#0b3d60] hover:text-[#1662c4] underline underline-offset-4 mt-1"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>+43 677 62940769</span>
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#4b5563]">
                    E-Mail
                  </p>
                  <a
                    href="mailto:digitalhilfepaulina@gmail.com"
                    className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0b3d60] hover:text-[#1662c4] underline underline-offset-4 break-all mt-1"
                  >
                    <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>digitalhilfepaulina@gmail.com</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-[#d8e1e9] text-base text-[#4b5563]">
                  <strong>Einsatzgebiet:</strong> Wien &amp; Bisamberg + Umgebung (Korneuburg, Langenzersdorf, etc.)
                </div>
              </div>
            </div>

            <div className="md:col-span-7 bg-white border border-[#d8e1e9] rounded-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0b3d60] mb-2">
                Nachricht schicken
              </h3>
              <p className="text-base text-[#4b5563] mb-6">
                Geben Sie einfach Ihren Namen, Ihre E-Mail-Adresse und Ihr Anliegen ein. Ich melde mich rasch bei Ihnen.
              </p>

              <form
                action="https://formspree.io/f/xkgrdzrl"
                method="POST"
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-base sm:text-lg font-bold text-[#1a2026] mb-1.5"
                  >
                    Ihr Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Vor- und Nachname"
                    required
                    className="w-full px-4 py-3 text-lg bg-white border-2 border-[#9fb2c3] rounded-md text-[#1a2026] focus:border-[#0b3d60]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-base sm:text-lg font-bold text-[#1a2026] mb-1.5"
                  >
                    E-Mail-Adresse *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="beispiel@mail.at"
                    required
                    className="w-full px-4 py-3 text-lg bg-white border-2 border-[#9fb2c3] rounded-md text-[#1a2026] focus:border-[#0b3d60]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-base sm:text-lg font-bold text-[#1a2026] mb-1.5"
                  >
                    Ihre Nachricht *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Wie kann ich Ihnen helfen?"
                    required
                    className="w-full px-4 py-3 text-lg bg-white border-2 border-[#9fb2c3] rounded-md text-[#1a2026] focus:border-[#0b3d60] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#0b3d60] hover:bg-[#072b45] text-white font-bold text-lg px-8 py-3.5 rounded-md transition-colors cursor-pointer"
                >
                  Nachricht senden
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Schlichte Fußzeile */}
      <footer className="bg-white border-t border-[#d8e1e9] py-8 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-base text-[#4b5563]">
          <p>
            © {new Date().getFullYear()} Digitalhilfe Paulina · DigitalBrücke e.U. · Schulgasse 39, 2102 Bisamberg
          </p>
          <div className="flex flex-wrap items-center gap-6 font-semibold">
            <a
              href="https://www.linkedin.com/in/paulina-glantschnig-b99855328/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0b3d60] hover:text-[#1662c4] underline underline-offset-4"
            >
              LinkedIn
            </a>
            <Link
              href="/impressum"
              className="text-[#0b3d60] hover:text-[#1662c4] underline underline-offset-4"
            >
              Impressum
            </Link>
            <a
              href="#oben"
              className="text-[#4b5563] hover:text-[#0b3d60] underline underline-offset-4"
            >
              Nach oben ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
