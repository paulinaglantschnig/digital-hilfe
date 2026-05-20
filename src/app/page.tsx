"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, Shield, Brain, Clock, 
  Mail, Phone, CheckCircle2, ChevronDown, 
  Smile, Heart, ShieldCheck, Star, ExternalLink, Quote,
  ChevronLeft, ChevronRight 
} from 'lucide-react';

export default function DigitalhilfeWebsite() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentReview, setCurrentReview] = useState(0); // NEU: Merkt sich, welche Bewertung gerade gezeigt wird

  const reviews = [
    {
      name: "Dieter & Renate B.",
      location: "Wien",
      text: `Liebe Paulina, du hast uns bei ID Austria und ChatGPT sehr geholfen und uns neue Funktionen verständlich erklärt.
            Gerade auch für „ältere“ Menschen ist deine Unterstützung wirklich eine große Hilfe.
Wir können dich von Herzen weiterempfehlen.
Danke`,
    },
    {
      name: "Hedwig H.",
      location: "Wien",
      text: "Sehr geduldig, kompetent, eine große Hilfe für überforderte digitale User der älteren Generation, wir werden sicher wieder Hilfe in Anspruch nehmen! 🙏🤩 ",
    },
    {
      name: "Estella P.",
      location: "Bisamberg",
      text: "Super Toll! Sehr zu empfehlen und unglaublich lieber Mensch!!",
    },
    {
      name: "Heidemarie H.",
      location: "Bisamberg",
      text: "Ganz breites Wissen im digitalen Bereich gepaart mit der Fähigkeiten Menschen dort abzuholen, wo sie stehen und ihnen dorthin zu helfen, wo sie hinwollen. Nicht lange herumärgern, statt dessen Hilfe holen!",
    },
    {
      name: "Ian I.",
      location: "Bisamberg",
      text: "Fand den Support super… kann ich nur weiterempfehlen!",
    }
    
  ];
  // NEU: Lässt das Karussell alle 6 Sekunden automatisch weiterblättern
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const problems = [
    "Passwörter vergessen?", "Angst, etwas falsch zu machen?", 
    "SMS-Betrug erkennen?", "KI verstehen?", 
    "Überfordert vom Start?", "Scham beim Fragen?",
    "ID Austria Probleme?", "Plötzlich geht nichts mehr?"
  ];

  const cards = [
    { title: "Geräte & Konten", icon: Smartphone, items: ["Smartphone & Laptop Setup", "E-Mail & Apps einrichten", "Sichere Passwort-Systeme", "Backups & Cloud-Ordnung"] },
    { title: "Alltag & Behörden", icon: Clock, items: ["ID Austria & ELGA Hilfe", "Öffi-Apps & Tickets", "Sicher Online-Shoppen"] },
    { title: "Digitale Sicherheit", icon: Shield, items: ["Betrugsmaschen erkennen", "Sichere Bezahlwege", "Abo-Fallen & Privatsphäre"] },
    { title: "Medien & KI", icon: Brain, items: ["KI als Alltagshelfer", "Fake-News erkennen", "WhatsApp richtig nutzen"] },
  ];

   
  
  

  const faqs = [
    { 
      q: "Muss ich ein Profi-Gerät haben?", 
      a: "Nein, überhaupt nicht. Ich helfe Ihnen genau bei den Geräten, die Sie bereits zu Hause haben und im Alltag nutzen möchten." 
    },
    { 
      q: "Kommen Sie direkt zu mir nach Hause?", 
      a: "Ja, ich besuche Sie gerne in Ihrer gewohnten Umgebung in Bisamberg und der näheren Umgebung (Korneuburg, Langenzersdorf, etc.) sowie in Wien." 
    },
    { 
      q: "Was ist, wenn ich danach wieder etwas vergesse?", 
      a: "Keine Sorge! Wir erstellen gemeinsam eine individuelle Merkkarte mit den wichtigsten Handgriffen, damit Sie alles in Ruhe nachlesen können." 
    }
  ];

  // NEU: Referenz und Funktion für das Leistungen-Karussell
  const leistungenRef = useRef<HTMLDivElement>(null);
  // Smarte Scroll-Funktion, die sich an die Handy-Breite anpasst
  const scrollLeistungen = (direction: 'left' | 'right') => {
    if (leistungenRef.current) {
      // 1. Wir holen uns die erste Karte in der Liste
      const firstCard = leistungenRef.current.firstElementChild as HTMLElement;
      
      if (firstCard) {
        // 2. Wir berechnen die exakte Breite der Karte + 24px Abstand (gap-6)
        const scrollAmount = firstCard.offsetWidth + 24; 
        
        // 3. Wir scrollen exakt um eine Kartenbreite weiter
        leistungenRef.current.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] text-slate-900 font-sans selection:bg-sky-100">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="font-bold text-xl md:text-2xl tracking-tight text-sky-600">Digitalhilfe Paulina</span>
          
          {/* Rechter Bereich: Sterne + Button */}
          <div className="flex items-center gap-6">
            
            {/* Google Sterne (Sichtbar ab Tablet/Desktop) */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200">
              <span className="font-bold text-slate-900 text-sm">5.0</span>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={14} className="mx-0.5" />
                ))}
              </div>
              <span className="text-slate-400 text-xs font-semibold ml-0.5">Google</span>
            </div>

            {/* Anfrage Button */}
            <a href="#kontakt" className="hidden sm:block bg-sky-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-sky-700 transition shadow-md shadow-sky-100">
              Jetzt anfragen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-8 md:pt-24 pb-16 md:pb-24 px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          
          <span className="inline-block py-1.5 px-4 rounded-full bg-sky-50 text-sky-700 text-xs md:text-sm font-bold mb-6 md:mb-8 tracking-wider uppercase border border-sky-100">
            Geduldig • Kompetent • Individuell
          </span>
          
          {/* Korrigierte Überschrift: Mehr Abstand, angepasste Linien-Dicke fürs Handy */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 mb-6 md:mb-8 tracking-tight leading-[1.15]">
            Digitales verstehen, <br className="hidden sm:block" />
            <span className="text-sky-600 underline decoration-sky-200 decoration-4 md:decoration-8 underline-offset-4 md:underline-offset-8">ganz ohne Stress.</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-12 md:mb-16 leading-relaxed">
            Ich helfe Senioren und Einsteigern dabei, die Technik sicher und mit Freude zu bedienen.
          </p>

          {/* Die Hürden als natürlicher, kompakter Textblock – nimmt kaum Platz weg */}
          <div className="max-w-2xl mx-auto bg-sky-50/50 border border-sky-100 p-6 md:p-8 rounded-3xl mt-12 md:mt-16 text-left md:text-center">
            <p className="text-slate-700 text-[15px] md:text-lg leading-relaxed">
              <span className="font-bold text-sky-800 uppercase tracking-wide text-xs md:text-sm mb-2 block">Kennen Sie das?</span> 
              Sie haben ein <b>Passwort vergessen</b>, wissen nicht, ob eine <b>SMS echt oder Betrug</b> ist, sind mit der <b>ID Austria</b> überfordert oder haben einfach <b>Angst, etwas falsch zu machen</b>. Vielleicht schämen Sie sich auch, schon wieder um Hilfe zu bitten. <br/>
            </p>
            <p className="mt-4 font-bold text-sky-700 text-base md:text-xl">
              Sie sind damit nicht allein. Wir lösen das gemeinsam!
            </p>
          </div>
        </div>
      </section>

      {/* Mein Versprechen */}
      <section className="py-12 md:py-20 bg-sky-50/50 border-y border-sky-100 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { icon: Smile, title: "Kein Fach-Chinesisch", text: "Ich erkläre alles in einfachen Worten, ganz ohne komplizierte IT-Begriffe." },
            { icon: Heart, title: "Geduld-Garantie", text: "Wir wiederholen jeden Schritt so oft, bis Sie sich wirklich sicher fühlen." },
            { icon: ShieldCheck, title: "Sicherheit zuerst", text: "Gemeinsam sorgen wir dafür, dass Ihre Daten und Ihre Privatsphäre geschützt sind." }
          ].map((v, i) => (
            <div key={i} className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-5 md:gap-0">
              
              {/* Das Icon: Auf dem Handy links, auf dem Laptop oben */}
              <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 bg-white rounded-2xl shadow-sm flex items-center justify-center md:mb-6 text-sky-600 mt-1 md:mt-0">
                <v.icon size={28} />
              </div>
              
              {/* Der Textblock */}
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-slate-900">{v.title}</h3>
                <p className="text-slate-600 leading-relaxed text-[15px] md:text-lg">{v.text}</p>
              </div>
              
            </div>
          ))}
        </div>
      </section>
{/* Leistungen */}
      <section className="py-12 md:py-28 bg-white px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 italic">Wie ich Sie stärke</h2>
            <div className="w-24 h-2 bg-sky-600 mx-auto rounded-full"></div>
          </div>

          {/* Responsive Leistungen: Wischen auf dem Handy, Raster auf dem Desktop */}
          <div 
            ref={leistungenRef}
            className="flex overflow-x-auto pb-6 snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 -mx-6 px-6 md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none' /* Versteckt den hässlichen Scrollbalken auf Android/Firefox */ }}
          >
            {cards.map((card, idx) => (
              <div key={idx} className="min-w-[85vw] sm:min-w-[300px] md:min-w-0 snap-center group p-8 md:p-10 rounded-[2.5rem] bg-[#f8fafc] border border-slate-100 hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-500">
                <div className="w-14 h-14 bg-sky-600 text-white rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:rotate-6 transition-transform">
                  <card.icon size={28} />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold mb-4 md:mb-6 tracking-tight">{card.title}</h3>
                <ul className="space-y-3 md:space-y-4">
                  {card.items.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-600 font-medium text-sm md:text-base">
                      <CheckCircle2 className="w-5 h-5 text-sky-500 mr-3 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* NEU: Pfeil-Navigation (Sichtbar auf Handys, unsichtbar auf Laptops) */}
          <div className="flex justify-center gap-6 mt-4 md:hidden">
            <button 
              onClick={() => scrollLeistungen('left')}
              className="w-14 h-14 flex items-center justify-center bg-sky-50 text-sky-600 rounded-full border-2 border-sky-100 hover:bg-sky-100 active:scale-95 transition-all shadow-sm"
              aria-label="Zurück blättern"
            >
              <ChevronLeft size={28} />
            </button>
            <button 
              onClick={() => scrollLeistungen('right')}
              className="w-14 h-14 flex items-center justify-center bg-sky-50 text-sky-600 rounded-full border-2 border-sky-100 hover:bg-sky-100 active:scale-95 transition-all shadow-sm"
              aria-label="Weiter blättern"
            >
              <ChevronRight size={28} />
            </button>
          </div>

        </div>
      </section>

 
         
      

      {/* Über mich */}
      <section className="py-12 md:py-28 px-6 bg-[#0f172a] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          
          {/* Bild-Bereich */}
          <div className="relative max-w-[280px] sm:max-w-sm md:max-w-none mx-auto w-full mt-4 md:mt-0">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border-4 md:border-8 border-slate-800">
              <img src="/paulina.jpg" alt="Paulina" className="w-full h-full object-cover" />
            </div>
            
            {/* Zitat-Box: Auf dem Handy kleiner und anders platziert, auf Laptop groß */}
            <div className="absolute -bottom-5 -right-4 md:-bottom-8 md:-right-8 bg-sky-600 p-4 md:p-8 rounded-2xl md:rounded-[2rem] shadow-xl z-20 max-w-[180px] md:max-w-xs">
              <p className="font-bold text-base md:text-2xl leading-snug md:leading-normal">&quot;Geduld ist meine größte Stärke.&quot;</p>
            </div>
          </div>
          
          {/* Text-Bereich */}
          <div className="space-y-5 md:space-y-8 mt-6 md:mt-0 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">Hallo, ich bin Paulina.</h2>
            
            {/* TEXT FÜR HANDY: Kompakt als ein Absatz */}
            <div className="md:hidden text-[15px] sm:text-base text-slate-300 leading-relaxed font-light">
              <p>
                Als IT-Schülerin an der <span className="text-white font-semibold underline decoration-sky-500 underline-offset-4">HTL Spengergasse</span> erlebe ich täglich, wie schnell sich die digitale Welt dreht. Ich sehe oft, dass Technik Menschen eher trennt als verbindet, wenn die Bedienung zur Hürde wird. <b className="text-white">Das möchte ich ändern.</b>
              </p>
            </div>

            {/* TEXT FÜR LAPTOP: Großzügig als zwei Absätze (wie dein Original) */}
            <div className="hidden md:block space-y-6 text-xl text-slate-300 leading-relaxed font-light">
              <p>
                Als IT-Schülerin an der <span className="text-white font-semibold underline decoration-sky-500 underline-offset-4">HTL Spengergasse</span> erlebe ich täglich, wie schnell sich die digitale Welt dreht.
              </p>
              <p>
                Ich sehe aber oft, dass Technik Menschen eher trennt als verbindet, wenn die Bedienung zur Hürde wird. <b>Das möchte ich ändern.</b>
              </p>
            </div>
            
            {/* EIGENSCHAFTEN FÜR HANDY: Kompakte Pillen nebeneinander */}
            <div className="md:hidden pt-2 flex flex-wrap justify-center gap-2">
              {["18 Jahre, Bisamberg", "IT-Expertise", "Senioren-Erfahrung", "Verlässlich"].map((t, i) => (
                <div key={i} className="flex items-center space-x-1.5 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700/50">
                  <CheckCircle2 className="text-sky-400 shrink-0" size={16} />
                  <span className="font-medium text-slate-200 text-[13px]">{t}</span>
                </div>
              ))}
            </div>

            {/* EIGENSCHAFTEN FÜR LAPTOP: Großes Raster (wie dein Original) */}
            <div className="hidden md:grid pt-6 grid-cols-2 gap-4">
              {["18 Jahre, Bisamberg", "IT-Expertise", "Senioren-Erfahrung", "Absolut verlässlich"].map((t, i) => (
                <div key={i} className="flex items-center space-x-3 bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                  <CheckCircle2 className="text-sky-400 shrink-0" size={20} />
                  <span className="font-semibold text-slate-200 text-base">{t}</span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

       {/* Kundenstimmen Karussell */}
      <section className="py-12 md:py-24 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* Das Google-Rating-Banner über der Überschrift */}
          <div className="flex flex-col items-center justify-center gap-2 mb-4 md:mb-6">
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-slate-200 shadow-sm">
              <span className="font-bold text-slate-900 text-base md:text-lg">5.0</span>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={16} className="mx-0.5 md:w-[18px] md:h-[18px]" />
                ))}
              </div>
              <span className="text-slate-400 text-xs md:text-sm font-medium ml-1">Google Reviews</span>
            </div>
          </div>

          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-3 md:mb-4 text-slate-900 tracking-tight">Was Kunden sagen</h2>
            <p className="text-base md:text-lg text-slate-500 font-medium">Echte Erfahrungen von echten Menschen</p>
          </div>
          
          <div className="max-w-4xl mx-auto relative">
            {/* Das eigentliche Karussell (Grid-Stapel-Trick mit korrigierter vertikaler Zentrierung) */}
            <div className="grid grid-cols-1 grid-rows-1 w-full items-stretch">
              {reviews.map((rev, index) => (
                <div 
                  key={index}
                  className={`col-start-1 row-start-1 w-full flex flex-col transition-all duration-700 ease-in-out px-2 md:px-12 ${
                    index === currentReview 
                      ? 'opacity-100 translate-x-0 z-10 pointer-events-auto' 
                      : 'opacity-0 translate-x-8 -z-10 pointer-events-none'
                  }`}
                >
                  {/* flex-1 zwingt die weiße Box, die komplette Höhe des Grid-Feldes einzunehmen */}
                  <div className="bg-white p-6 sm:p-8 md:p-12 rounded-3xl md:rounded-[2.5rem] border border-slate-200 shadow-lg text-center relative flex-1 flex flex-col justify-between">
                    <Quote className="absolute top-4 left-4 md:top-6 md:left-6 text-sky-100 w-10 h-10 md:w-16 md:h-16 -z-10 rotate-180 opacity-50" />
                    
                    {/* Oberer Bereich: Sterne */}
                    <div className="flex justify-center mb-4 md:mb-6 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} fill="currentColor" size={20} className="mx-0.5 md:w-6 md:h-6" />
                      ))}
                    </div>
                    
                    {/* Mittlerer Bereich: Der Text wächst (flex-1) und zentriert sich selbst perfekt vertikal (flex items-center justify-center) */}
                    <div className="flex-1 flex items-center justify-center my-auto min-h-[60px]">
                      <p className="text-slate-700 italic leading-relaxed text-[17px] sm:text-lg md:text-2xl font-light">
                        &quot;{rev.text}&quot;
                      </p>
                    </div>
                    
                    {/* Unterer Bereich: Name und Ort */}
                    <div className="mt-4 md:mt-6">
                      <p className="font-bold text-slate-900 text-base md:text-lg">{rev.name}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigations-Punkte (Dots) unterm Karussell */}
            <div className="flex justify-center gap-2.5 md:gap-3 mt-6 md:mt-8">
              {reviews.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentReview(idx)}
                  className={`transition-all duration-300 rounded-full h-2.5 md:h-3 ${
                    idx === currentReview ? 'w-6 md:w-8 bg-sky-600' : 'w-2.5 md:w-3 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Gehe zu Bewertung ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Der Google-Button */}
          <div className="mt-10 md:mt-16 text-center flex justify-center px-4 md:px-0">
            {/* WICHTIG: Ersetze den Link im href="" mit deinem echten Google Maps Link! */}
            <a 
              href="https://maps.app.goo.gl/mz5DXbdUde3h25DW9" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 md:gap-3 bg-white border-2 border-slate-200 text-slate-700 px-5 py-3.5 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-base hover:border-sky-600 hover:text-sky-600 hover:shadow-lg transition-all group"
            >
              <Star className="text-yellow-400 group-hover:scale-110 transition-transform shrink-0" fill="currentColor" size={18} />
              <span>Alle Bewertungen auf Google ansehen</span>
              <ExternalLink size={18} className="text-slate-400 group-hover:text-sky-600 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Preis */}
      <section className="py-8 md:py-24 bg-white px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-5 md:mb-12 tracking-tight">Fair & Transparent</h2>
          
          {/* Die Preis-Box: Radikal verkleinert für das Handy */}
          <div className="bg-sky-50 p-5 md:p-12 rounded-2xl md:rounded-[3rem] border-2 border-sky-100 max-w-[260px] md:max-w-none mx-auto shadow-sm">
            <div className="flex flex-col items-center">
              <span className="text-sky-600 font-bold uppercase tracking-widest text-[11px] md:text-sm mb-2 md:mb-4 italic text-center">
                Persönliche Hilfe vor Ort
              </span>
              
              {/* Die Zahl ist auf dem Handy jetzt massiv kleiner (text-5xl) */}
              <div className="text-5xl md:text-7xl font-black text-slate-900 mb-2 md:mb-6 flex items-end justify-center">
                38€<span className="text-sm md:text-2xl text-slate-400 mb-1 md:mb-2 ml-1 md:ml-2 font-medium leading-none">/ Std.</span>
              </div>
              
              <p className="text-[13px] md:text-lg text-slate-600 max-w-md font-medium mt-1 md:mt-0">
                Keine versteckten Kosten.
              </p>
            </div>
          </div>
          
        </div>
      </section>

      {/* FAQ */}
      <section className="py-8 md:py-24 px-4 md:px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-6 md:mb-12 text-center tracking-tight">Häufige Fragen</h2>
          <div className="space-y-3 md:space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 md:p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors outline-none"
                >
                  <span className="font-bold text-[15px] md:text-lg text-slate-800 pr-4">{faq.q}</span>
                  <ChevronDown className={`text-sky-600 transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} size={20} />
                </button>
                {openFaq === i && (
                  <div className="p-4 md:p-6 pt-0 md:pt-0 text-slate-600 text-[14px] md:text-lg leading-relaxed border-t border-slate-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-8 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl md:rounded-[3.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] md:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden grid lg:grid-cols-2 border border-slate-100">
          
          {/* Linke Seite (Kontakt-Infos) */}
          <div className="p-6 md:p-12 lg:p-16 bg-sky-600 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-2 md:mb-8 leading-tight tracking-tight text-white">Fragen kostet nichts.</h2>
            <p className="text-[15px] md:text-xl text-sky-50 mb-6 md:mb-12 leading-relaxed opacity-90 font-medium">
              Schreiben Sie mir einfach – wir finden gemeinsam heraus, wie ich Ihnen am besten helfen kann.
            </p>
            
            <div className="space-y-3 md:space-y-8">
              {/* Telefon Button */}
              <a href="tel:+4367762940769" className="flex items-center p-3 md:p-6 bg-white/10 rounded-xl md:rounded-2xl hover:bg-white/20 transition backdrop-blur-sm border border-white/20 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg md:rounded-xl flex items-center justify-center mr-3 md:mr-6 text-sky-600 shadow-lg group-hover:scale-110 transition-transform shrink-0">
                  <Phone size={18} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-[11px] md:text-sm font-bold uppercase tracking-wider text-sky-100 opacity-80 mb-0 md:mb-1">Anrufen oder SMS</p>
                  <span className="text-lg md:text-2xl font-bold text-white tracking-wide">+43 677 62940769</span>
                </div>
              </a>
              
              {/* E-Mail Button */}
              <a href="mailto:digitalhilfepaulina@gmail.com" className="flex items-center p-3 md:p-6 bg-white/10 rounded-xl md:rounded-2xl hover:bg-white/20 transition backdrop-blur-sm border border-white/20 group overflow-hidden">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg md:rounded-xl flex items-center justify-center mr-3 md:mr-6 text-sky-600 shadow-lg group-hover:scale-110 transition-transform shrink-0">
                  <Mail size={18} className="md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] md:text-sm font-bold uppercase tracking-wider text-sky-100 opacity-80 mb-0 md:mb-1">E-Mail schicken</p>
                  <span className="text-[15px] sm:text-lg md:text-xl font-bold text-white truncate block">digitalhilfepaulina@gmail.com</span>
                </div>
              </a>
            </div>
          </div>
          
          {/* Rechte Seite (Formular) */}
          <div className="p-6 md:p-12 lg:p-16">
            <form action="https://formspree.io/f/xkgrdzrl" method="POST" className="space-y-4 md:space-y-6">
              <div>
                <label className="block text-[11px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2 uppercase tracking-wide italic">Ihr Name</label>
                <input type="text" name="name" placeholder="Vor- und Nachname" required className="w-full p-3 md:p-5 bg-slate-50 border-2 border-slate-100 rounded-lg md:rounded-2xl focus:border-sky-600 focus:bg-white outline-none transition-all text-[15px] md:text-base" />
              </div>
              <div>
                <label className="block text-[11px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2 uppercase tracking-wide italic">E-Mail Adresse</label>
                <input type="email" name="email" placeholder="beispiel@mail.at" required className="w-full p-3 md:p-5 bg-slate-50 border-2 border-slate-100 rounded-lg md:rounded-2xl focus:border-sky-600 focus:bg-white outline-none transition-all text-[15px] md:text-base" />
              </div>
              <div>
                <label className="block text-[11px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2 uppercase tracking-wide italic">Ihre Nachricht</label>
                <textarea name="message" placeholder="Wie kann ich Ihnen helfen?" required className="w-full p-3 md:p-5 bg-slate-50 border-2 border-slate-100 rounded-lg md:rounded-2xl h-24 md:h-40 focus:border-sky-600 focus:bg-white outline-none transition-all resize-none text-[15px] md:text-base" />
              </div>
              <button type="submit" className="w-full bg-sky-600 text-white font-black py-3 md:py-5 rounded-lg md:rounded-2xl hover:bg-sky-700 transition shadow-md md:shadow-xl shadow-sky-200 text-sm md:text-lg uppercase tracking-widest mt-1 md:mt-0">
                Nachricht senden
              </button>
            </form>
          </div>
          
        </div>
      </section>

      <footer className="py-12 text-center">
        <div className="w-20 h-1 bg-slate-200 mx-auto mb-8 rounded-full"></div>
        <p className="text-slate-400 font-bold tracking-widest text-xs uppercase">
          © {new Date().getFullYear()} Digitalhilfe Paulina 
        </p>
        <a href="/impressum" className="text-sky-600 hover:text-sky-800 transition font-medium text-sm">
          Impressum
        </a>
      </footer>
    </div>
  );
}