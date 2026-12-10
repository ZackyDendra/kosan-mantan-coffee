"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Coffee } from "lucide-react";

const MENU_CATEGORIES = [
  {
    id: "espresso",
    title: "Espresso Based",
    subtitle: "Racikan espresso house blend dengan tekstur seimbang",
    items: [
      {
        name: "Kopi Kenangan Mantan (Signature)",
        price: "Rp 24.000",
        desc: "Espresso house blend, susu segar creamy, dan gula aren organik.",
      },
      {
        name: "Americano / Long Black",
        price: "Rp 20.000",
        desc: "Ekstraksi espresso murni dengan air panas/dingin yang clean dan aromatic.",
      },
    ],
  },
  {
    id: "manual-brew",
    title: "Manual Brew",
    subtitle: "Seduhan presisi untuk karakter single origin terbaik",
    items: [
      {
        name: "V60 Single Origin Nusantara",
        price: "Rp 28.000",
        desc: "Diseduh manual dengan teknik pour-over untuk menonjolkan karakter floral & fruity.",
      },
      {
        name: "Japanese Iced Coffee",
        price: "Rp 28.000",
        desc: "Diseduh langsung di atas es untuk menjaga aroma dan kejelasan rasa biji kopi.",
      },
    ],
  },
  {
    id: "artisan-non-coffee",
    title: "Artisan Coffee & Non-Coffee",
    subtitle: "Pilihan rasa creamy & hangat untuk segala suasana",
    items: [
      {
        name: "Caramel Macchiato Velvet",
        price: "Rp 29.000",
        desc: "Perpaduan espresso pekat, steamed milk lembut, dan saus karamel buatan sendiri.",
      },
      {
        name: "Dark Choco Hazelnut",
        price: "Rp 26.000",
        desc: "Cokelat pekat dengan aroma kacang hazelnut panggang yang mewah.",
      },
    ],
  },
];

export default function OurMenuPage() {
  const [companyData, setCompanyData] = useState(null);

  useEffect(() => {
    async function loadCompany() {
      try {
        const res = await fetch("/api/company");
        const json = await res.json();
        setCompanyData(json);
      } catch (err) {
        console.error("Gagal memuat data:", err);
      }
    }
    loadCompany();
  }, []);

  return (
    <div className="min-h-screen bg-espresso-950 text-latte-100 selection:bg-gold-500 selection:text-espresso-950">
      <Navbar />

      <section className="pt-28 pb-10 px-6 max-w-6xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-espresso-900 border border-gold-500/40">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Curated Selection
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-latte-100">
          Our <span className="text-gold-400 italic">Menu</span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-latte-200">
          Diracik langsung dari biji kopi pilihan untuk memberikan pengalaman rasa
          yang berkelas di Kosan Mantan Coffee.
        </p>
      </section>

      <section className="pb-24 px-6 max-w-6xl mx-auto space-y-14">
        {MENU_CATEGORIES.map((cat) => (
          <div key={cat.id} className="space-y-6">
            <div className="border-b border-espresso-800 pb-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-latte-100">
                {cat.title}
              </h2>
              <p className="text-xs sm:text-sm text-latte-300 mt-1">
                {cat.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-3xl bg-gradient-to-b from-espresso-900 to-espresso-950 border border-gold-500/30 p-6 flex flex-col justify-between gap-4 shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
                        {cat.title}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-latte-100">
                        {item.name}
                      </h3>
                      <p className="text-sm text-latte-200 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <span className="px-3.5 py-1.5 rounded-full bg-espresso-950 border border-gold-500/40 text-xs sm:text-sm font-bold text-gold-400 shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <a
                      href={`https://wa.me/6285183652040?text=${encodeURIComponent(
                        `Halo Kosan Mantan, saya ingin memesan ${item.name} (${item.price})`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-gold-400 hover:text-gold-300"
                    >
                      <Coffee className="w-3.5 h-3.5" />
                      <span>Pesan Sekarang</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <Footer socials={companyData?.socials} />
    </div>
  );
}