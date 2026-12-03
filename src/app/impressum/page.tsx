import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum | DigitalBrücke e.U. | Digitalhilfe Paulina",
  description:
    "Impressum und gesetzliche Angaben gemäß § 5 ECG, § 14 UGB, § 63 GewO und § 25 MedienG für DigitalBrücke e.U. (Digitalhilfe Paulina).",
};

export default function ImpressumPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1a2026]">
      <header className="bg-white border-b border-[#d8e1e9]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-[#0b3d60] tracking-tight"
          >
            Digitalhilfe Paulina
          </Link>

          <Link
            href="/"
            className="text-base sm:text-lg font-bold text-[#0b3d60] hover:text-[#1662c4] underline underline-offset-4"
          >
            ← Zurück zur Startseite
          </Link>
        </div>
      </header>

      <main className="flex-grow py-12 sm:py-16 px-5 sm:px-6">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0b3d60] mb-4">
            Impressum
          </h1>
          <p className="text-base sm:text-lg text-[#4b5563] pb-6 mb-8 border-b border-[#d8e1e9]">
            Informationspflicht laut § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB),
            § 63 Gewerbeordnung (GewO) und Offenlegungspflicht laut § 25 Mediengesetz (MedienG).
          </p>

          <div className="space-y-8 text-base sm:text-lg leading-relaxed">
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b3d60] mb-3">
                Unternehmensangaben
              </h2>
              <p className="font-bold text-xl text-[#0b3d60]">DigitalBrücke e.U.</p>
              <p>Inhaberin: Paulina Glantschnig</p>
              <p>Rechtsform: Einzelunternehmer (eingetragenes Einzelunternehmen)</p>
              <p className="mt-2">
                Schulgasse 39
                <br />
                A-2102 Bisamberg
                <br />
                Österreich
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b3d60] mb-3">
                Kontakt
              </h2>
              <p>
                <strong>Telefon:</strong>{" "}
                <a
                  href="tel:+4367762940769"
                  className="text-[#0b3d60] font-semibold underline underline-offset-4 hover:text-[#1662c4]"
                >
                  +43 677 62940769
                </a>
              </p>
              <p className="mt-1">
                <strong>E-Mail:</strong>{" "}
                <a
                  href="mailto:digitalhilfepaulina@gmail.com"
                  className="text-[#0b3d60] font-semibold underline underline-offset-4 hover:text-[#1662c4]"
                >
                  digitalhilfepaulina@gmail.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b3d60] mb-3">
                Firmenbuch, UID &amp; Gewerbe
              </h2>
              <dl className="divide-y divide-[#d8e1e9] border-y border-[#d8e1e9]">
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Firmenbuchnummer</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">FN 693265h</dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Firmenbuchgericht</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">Landesgericht Korneuburg</dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Firmensitz</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">Bisamberg</dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">UID-Nummer</dt>
                  <dd className="sm:col-span-2 font-bold text-[#0b3d60]">ATU83969216</dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Umsatzsteuer</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">
                    Umsatzsteuerfrei aufgrund der Kleinunternehmerregelung gem. § 6 Abs. 1 Z 27 UStG.
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Unternehmensgegenstand</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">
                    Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">GISA-Zahl</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">39572677</dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Mitgliedschaft</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">
                    Wirtschaftskammer Niederösterreich (WKO NÖ), Fachgruppe UBIT
                    (Unternehmensberatung, Buchhaltung und Informationstechnologie)
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Aufsichts-/Gewerbebehörde</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">
                    Bezirkshauptmannschaft Korneuburg
                  </dd>
                </div>
                <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-bold text-[#1a2026]">Gewerbeordnung</dt>
                  <dd className="sm:col-span-2 text-[#2f3842]">
                    <a
                      href="https://www.ris.bka.gv.at"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0b3d60] font-semibold underline underline-offset-4 hover:text-[#1662c4]"
                    >
                      www.ris.bka.gv.at
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b3d60]">
                Rechtliche Hinweise
              </h2>
              <p className="text-[#2f3842]">
                <strong>Beschwerden &amp; Streitbeilegung:</strong> Verbraucherinnen und Verbraucher
                können allfällige Beschwerden jederzeit direkt an die oben angegebene E-Mail-Adresse
                richten.
              </p>
              <p className="text-[#2f3842]">
                <strong>Haftung &amp; Urheberrecht:</strong> Die Inhalte dieser Website wurden mit
                Sorgfalt erstellt, dennoch übernehmen wir keine Gewähr für Vollständigkeit oder
                Aktualität. Für Inhalte externer Links sind ausschließlich deren Betreiber
                verantwortlich. Alle Inhalte dieser Website unterliegen dem Urheberrecht der
                DigitalBrücke e.U.
              </p>
            </section>
          </div>

          <div className="mt-10 pt-6 border-t border-[#d8e1e9]">
            <Link
              href="/"
              className="inline-block bg-[#0b3d60] hover:bg-[#072b45] text-white font-bold text-lg px-6 py-3 rounded-md transition-colors"
            >
              ← Zurück zur Startseite
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
