"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Coffee, Home, Award, ArrowRight } from "lucide-react";

const PILLARS = [
  {
    icon: Coffee,
    title: "Manual Brew & Specialty Beans",
    desc: "Biji kopi pilihan Nusantara yang diseduh presisi dengan metode V60 dan pour-over oleh barista berpengalaman.",
  },
  {
    icon: Home,
    title: "Ambiance Klasik & Homey",
    desc: "Arsitektur bernuansa rumah klasik yang dipadukan dengan sentuhan interior cokelat hangat dan elegan.",
  },
  {
    icon: Award,
    title: "Signature Creations",
    desc: "Racikan kopi susu gula aren dan minuman non-kopi premium dengan komposisi rasa yang seimbang.",
  },
];

export default function TentangKamiPage() {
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

      <section className="pt-28 pb-24 px-6 max-w-7xl mx-auto space-y-14">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-espresso-900 border border-gold-500/40">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
              Tentang Kosan Mantan Coffee
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-latte-100">
            Cerita & <span className="text-gold-400 italic">Identitas Kami</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-gold-500/35 shadow-2xl bg-espresso-900">
              <img
                src={encodeURI("/images/Kosan suasana.jpeg")}
                alt="Bangunan Klasik Kosan Mantan Coffee"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
              Tentang Kosan Mantan Coffee
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-latte-100 leading-tight">
              Kehangatan Rumah Klasik dalam Balutan Kopi Berkualitas Tinggi
            </h2>

            <p className="text-sm sm:text-base text-latte-200 leading-relaxed">
              Berawal dari bangunan klasik yang hangat dan penuh kenangan, Kosan
              Mantan Coffee hadir memadukan seni seduh manual berkualitas tinggi
              dengan atmosfer nyaman untuk bekerja, berdiskusi, maupun melepas
              penat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-espresso-900/90 border border-gold-500/30 p-4 space-y-2"
                  >
                    <Icon className="w-5 h-5 text-gold-400" />
                    <h3 className="font-serif text-sm font-bold text-latte-100 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-latte-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/our-menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs sm:text-sm uppercase tracking-wider hover:brightness-110 transition-all"
              >
                <span>Lihat Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer socials={companyData?.socials} />
    </div>
  );
}