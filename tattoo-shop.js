import React, { useState } from "react";

export default function TattooShop() {
  const translations = {
    en: {
      home: "Home",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
      welcome: "Welcome to Ink Haven",
      tagline: "Bold. Creative. Timeless.",
      viewPortfolio: "View Portfolio",
      aboutUs: "About Us",
      aboutText:
        "At Ink Haven, we turn ideas into permanent art. Our artists specialize in custom designs, from traditional to modern tattoo styles.",
      contactUs: "Contact Us",
      address: "123 Tattoo Street, Your City",
      email: "Email: hello@inkhaven.com",
      phone: "Phone: +1 234 567 890",
    },
    fr: {
      home: "Accueil",
      portfolio: "Portfolio",
      about: "À Propos",
      contact: "Contact",
      welcome: "Bienvenue à Ink Haven",
      tagline: "Audacieux. Créatif. Intemporel.",
      viewPortfolio: "Voir le Portfolio",
      aboutUs: "À Propos",
      aboutText:
        "Chez Ink Haven, nous transformons les idées en art permanent. Nos artistes se spécialisent dans les designs personnalisés, du traditionnel au moderne.",
      contactUs: "Contact",
      address: "123 Rue du Tatouage, Votre Ville",
      email: "Email: hello@inkhaven.com",
      phone: "Téléphone: +1 234 567 890",
    },
  };

  const [lang, setLang] = useState("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-gray-800 sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Ink Haven</h1>
        <nav className="flex items-center space-x-6">
          <a href="#portfolio" className="hover:text-red-500">{t.portfolio}</a>
          <a href="#about" className="hover:text-red-500">{t.about}</a>
          <a href="#contact" className="hover:text-red-500">{t.contact}</a>
          <select
            className="ml-4 p-1 rounded bg-gray-700 text-white"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
        </nav>
      </header>

      {/* Hero */}
      <section
        className="h-[80vh] bg-cover bg-center flex flex-col justify-center items-center text-center"
        style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?tattoo')" }}
      >
        <h2 className="text-5xl font-bold drop-shadow-lg">{t.welcome}</h2>
        <p className="mt-4 text-xl drop-shadow-md">{t.tagline}</p>
        <a
          href="#portfolio"
          className="mt-6 px-6 py-3 bg-red-600 rounded-2xl shadow-lg hover:bg-red-700 transition"
        >
          {t.viewPortfolio}
        </a>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 px-6 bg-gray-800">
        <h3 className="text-3xl font-bold text-center mb-12">{t.portfolio}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {["dragon", "flower", "geometric"].map((item, i) => (
            <div key={i} className="p-6 bg-gray-700 rounded-2xl shadow-md hover:shadow-xl transition">
              <img
                src={`https://source.unsplash.com/400x400/?tattoo,${item}`}
                alt={`${item} tattoo`}
                className="w-full h-64 object-cover rounded-lg"
              />
              <h4 className="text-xl font-semibold mt-4">{item.charAt(0).toUpperCase() + item.slice(1)} Tattoo</h4>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-gray-900 text-center">
        <h3 className="text-3xl font-bold mb-6">{t.aboutUs}</h3>
        <p className="max-w-3xl mx-auto text-gray-300">{t.aboutText}</p>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-gray-800 text-center">
        <h3 className="text-3xl font-bold mb-6">{t.contactUs}</h3>
        <p className="text-gray-300 mb-4">{t.address}</p>
        <p className="text-gray-300 mb-4">{t.email}</p>
        <p className="text-gray-300">{t.phone}</p>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-900 text-center text-gray-400">
        © {new Date().getFullYear()} Ink Haven. All rights reserved.
      </footer>
    </div>
  );
}
