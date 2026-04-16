import React from 'react';

export default function Impressum() {
  return (
    <div className="min-h-screen bg-[#fcfdfe] text-slate-900 font-sans p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-4xl font-black mb-8 text-slate-900">Impressum</h1>
        
        <div className="space-y-6 text-slate-600 leading-relaxed">
          <section>
            <p className="font-bold text-slate-900">Informationspflicht laut §5 E-Commerce Gesetz, §14 Unternehmensgesetzbuch, §63 Gewerbeordnung und Offenlegungspflicht laut §25 Mediengesetz.</p>
          </section>

          <section>
            <p>Paulina Glantschnig</p>
            <p>Schulgasse 39</p>
            <p>A-2102 Bisamberg</p>
          </section>

          <section>
            <p><strong>Unternehmensgegenstand:</strong> Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik</p>
          </section>

          <section>
            <p><strong>Tel.: +43 677 62940769</strong></p>
            <p><strong>E-Mail: digitalhilfepaulina@gmail.com</strong></p>
          </section>

          <section>
            <p><strong>Mitglied bei:</strong> WKO Niederösterreich, Fachgruppe UBIT (Unternehmensberatung, Buchhaltung und Informationstechnologie)</p>
          </section>

          <section>
            <p><strong>Gewerbeordnung:</strong> <a href="https://www.ris.bka.gv.at" className="text-sky-600 hover:underline">www.ris.bka.gv.at</a></p>
          </section>

          <section>
            <p><strong>Aufsichtsbehörde/Gewerbebehörde:</strong></p>
            <p>Bezirkshauptmannschaft Korneuburg</p>
            <p><strong>GISA-Zahl:</strong> 39572677</p>
          </section>
          
          {/* Falls du Kleinunternehmerin bist, macht dieser Satz Sinn: */}
          <section>
            <p><strong>Umsatzsteuer:</strong></p>
            <p>Umsatzsteuerfrei aufgrund der Kleinunternehmerregelung gem. § 6 Abs. 1 Z 27 UStG.</p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100">
          <a href="/" className="text-sky-600 font-bold hover:text-sky-800 transition">
            &larr; Zurück zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}