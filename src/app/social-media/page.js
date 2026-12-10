"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Instagram, ExternalLink, Sparkles, Film } from "lucide-react";

const BG_LIVE_PHOTOS = [
  {
    src: "/images/Kosan suasana.jpeg",
    alt: "Suasana Nongkrong Kosan Mantan Kopi",
  },
  {
    src: "/images/barang kenangan mantan.jpeg",
    alt: "Barang Kenangan Mantan & Grinder Bar",
  },
  {
    src: "/images/kosan mantan panggung.jpeg",
    alt: "Area Panggung & Ruang Kosan Mantan",
  },
  {
    src: "/images/agat expresso .jpeg",
    alt: "Persiapan Espresso di Bar Kosan Mantan",
  },
];

const TIKTOK_VIDEOS = [
  {
    id: "7706828378816498965",
    label: "TikTok #1",
    url: "https://www.tiktok.com/@kosanmantankopi/video/7706828378816498965?is_from_webapp=1&sender_device=pc&web_id=7653909883461076498",
    embedUrl: "https://www.tiktok.com/embed/v2/7706828378816498965",
  },
  {
    id: "7690159013115333908",
    label: "TikTok #2",
    url: "https://www.tiktok.com/@kosanmantankopi/video/7690159013115333908?is_from_webapp=1&sender_device=pc&web_id=7653909883461076498",
    embedUrl: "https://www.tiktok.com/embed/v2/7690159013115333908",
  },
  {
    id: "7445245089955220743",
    label: "TikTok #3",
    url: "https://www.tiktok.com/@kosanmantankopi/video/7445245089955220743?is_from_webapp=1&sender_device=pc&web_id=7653909883461076498",
    embedUrl: "https://www.tiktok.com/embed/v2/7445245089955220743",
  },
];

const INSTAGRAM_REELS = [
  {
    id: "DgKrATSs2HK",
    label: "Instagram Reel #1",
    url: "https://www.instagram.com/reel/DgKrATSs2HK/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    embedUrl: "https://www.instagram.com/reel/DgKrATSs2HK/embed/captioned/",
  },
  {
    id: "DakrX_whWft",
    label: "Instagram Reel #2",
    url: "https://www.instagram.com/reel/DakrX_whWft/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    embedUrl: "https://www.instagram.com/reel/DakrX_whWft/embed/captioned/",
  },
];

export default function SocialMediaPage() {
  const [companyData, setCompanyData] = useState(null);
  const [bgIndex, setBgIndex] = useState(0);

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

  // Live slide background berganti otomatis setiap 4.5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BG_LIVE_PHOTOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-espresso-950 text-latte-100 selection:bg-gold-500 selection:text-espresso-950 overflow-x-hidden">

    {/* LIVE TRANSPARENT PHOTO SLIDE BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {BG_LIVE_PHOTOS.map((photo, idx) => (
          <img
            key={photo.src}
            src={encodeURI(photo.src)}
            alt={photo.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
              bgIndex === idx
                ? "opacity-65 scale-105"
                : "opacity-0 scale-100"
            }`}
          />
        ))}
        {/* Overlay tipis agar foto tetap jelas & teks/tombol tetap mudah dibaca */}
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/45 via-espresso-950/25 to-espresso-950/55" />
      </div>

      {/* KONTEN HALAMAN */}
      <div className="relative z-10">
        <Navbar />

        {/* HEADER */}
        <section className="pt-28 pb-10 px-6 max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-espresso-900/85 border border-gold-500/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
              Our Social Media • @kosanmantankopi
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-latte-100">
            Our Social <span className="text-gold-400 italic">Media</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="https://www.tiktok.com/@kosanmantankopi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg"
            >
              <Film className="w-4 h-4" />
              TikTok @kosanmantankopi
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.instagram.com/kosanmantankopi/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso-900/85 border border-gold-500/40 text-latte-100 font-medium text-xs uppercase tracking-wider hover:bg-espresso-800 transition-all backdrop-blur-md"
            >
              <Instagram className="w-4 h-4 text-gold-400" />
              Instagram @kosanmantankopi
              <ExternalLink className="w-3.5 h-3.5 text-gold-400" />
            </a>
          </div>
        </section>

        {/* 1. TIKTOK DI ATAS */}
        <section className="py-10 px-6 max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-3">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
                TikTok Official
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-latte-100 mt-0.5">
                Video TikTok
              </h2>
            </div>
            <span className="text-xs text-latte-300">3 Konten</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIKTOK_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="rounded-3xl bg-espresso-900/80 backdrop-blur-md border border-gold-500/35 shadow-xl p-3.5 flex flex-col justify-between gap-3.5"
              >
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold px-1">
                  {vid.label}
                </span>

                <div className="rounded-2xl overflow-hidden bg-espresso-950 border border-espresso-800">
                  <iframe
                    src={vid.embedUrl}
                    title={vid.label}
                    className="w-full h-[560px]"
                    allow="encrypted-media; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-gradient-to-r from-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
                >
                  <span>Buka di TikTok</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 2. INSTAGRAM DI BAWAH */}
        <section className="pt-8 pb-24 px-6 max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-3">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
                Instagram Reels
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-latte-100 mt-0.5">
                Instagram Reels
              </h2>
            </div>
            <span className="text-xs text-latte-300">2 Konten</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTAGRAM_REELS.map((reel) => (
              <div
                key={reel.id}
                className="rounded-3xl bg-espresso-900/80 backdrop-blur-md border border-gold-500/35 shadow-xl p-3.5 flex flex-col justify-between gap-3.5"
              >
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold px-1">
                  {reel.label}
                </span>

                <div className="rounded-2xl overflow-hidden bg-espresso-950 border border-espresso-800">
                  <iframe
                    src={reel.embedUrl}
                    title={reel.label}
                    className="w-full h-[580px]"
                    allow="encrypted-media; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-gradient-to-r from-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
                >
                  <span>Buka di Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <Footer socials={companyData?.socials} />
      </div>
    </div>
  );
}