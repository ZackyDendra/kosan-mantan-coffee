"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";

const COMPRO_VIDEO_SRC = "/videos/compro.mp4";
const COMPRO_POSTER_SRC = encodeURI("/images/Kosan suasana.jpeg");

// Baris 2: Live Photo Bergeser Menu & Signature (tanpa harga & tombol kasir)
const MENU_SHOWCASE_CARDS = [
  {
    src: "/images/FLAVOUR AMERICANO.png",
    tag: "SIGNATURE ESPRESSO",
    title: "Flavour Americano",
  },
  {
    src: "/images/MARIPOSA.png",
    tag: "BAR FAVORITE",
    title: "Mariposa",
  },
  {
    src: "/images/JIWA MANTAN PISANG.png",
    tag: "SWEET COMFORT",
    title: "Jiwa Mantan Pisang",
  },
  {
    src: "/images/TAHU ACI.png",
    tag: "SAVORY BITE",
    title: "Tahu Aci",
  },
  {
    src: "/images/TAHU BAKSO.png",
    tag: "WARM COMPANION",
    title: "Tahu Bakso",
  },
  {
    src: "/images/CHURROSS.png",
    tag: "GOLDEN CRISP",
    title: "Churros",
  },
];

// Baris 3: Di Balik Bar & Ruang Kami
const BAR_AND_SPACE_CARDS = [
  {
    src: "/images/kosan.webp",
    tag: "RACIKAN ANTI GALAU",
    title: "Seduhan Manual Penawar Rindu",
  },
  {
    src: "/images/barang kenangan mantan.jpeg",
    tag: "MUSEUM MASA LALU",
    title: "Barang Kenangan (Yang Susah Dibuang)",
  },
  {
    src: "/images/Indoor kosan.jpeg",
    tag: "ZONA NYAMAN",
    title: "Ruang Adem Buat Deep Talk",
  },
  {
    src: "/images/kosan mantan panggung.jpeg",
    tag: "PANGGUNG CURHAT",
    title: "Live Music & Karaoke Galau",
  },
  {
    src: "/images/Outdoor kosan.jpeg",
    tag: "TERAS SENJA",
    title: "Teras Santai Sambil Nunggu Kabar",
  },
  {
    src: "/images/di fotoin mantan.jpeg",
    tag: "POV MANTAN",
    title: "Sudut Estetik Bekas Difotoin Dia",
  },
];

export default function HomePage() {
  const [companyData, setCompanyData] = useState(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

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

  const menuMarqueeItems = [...MENU_SHOWCASE_CARDS, ...MENU_SHOWCASE_CARDS];
  const spaceMarqueeItems = [...BAR_AND_SPACE_CARDS, ...BAR_AND_SPACE_CARDS];

  return (
    <div className="min-h-screen bg-classic-grid text-latte-100 selection:bg-gold-500 selection:text-espresso-950 overflow-x-hidden">
      <Navbar />

      {/* 1. PALING ATAS: VIDEO COMPANY PROFILE */}
      <section className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
        <div className="relative rounded-[2.25rem] bg-gradient-to-br from-espresso-900/95 via-[#1c110b]/95 to-espresso-950/95 backdrop-blur-md border border-gold-500/45 ring-1 ring-inset ring-gold-400/20 shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-6 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute inset-3.5 rounded-[1.75rem] border border-gold-500/15 hidden sm:block" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-espresso-950/90 border border-gold-500/45 shadow-inner">
                <span className="text-gold-400 text-xs">✦</span>
                <span className="text-[11px] uppercase tracking-[0.26em] text-gold-400 font-semibold">
                  Kosan Mantan • Est. Chronicle
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-latte-100 leading-[1.12] tracking-wide">
                Cerita Kopi &amp;{" "}
                <span className="block sm:inline italic font-normal text-gold-300">
                  Ruang Hangat
                </span>
              </h1>

              <div className="w-16 h-[1px] bg-gradient-to-r from-gold-500/80 to-transparent" />

              <p className="text-sm sm:text-base text-latte-200/95 leading-relaxed">
                Selamat datang di{" "}
                <span className="text-gold-300 font-medium">
                  Kosan Mantan Coffee &amp; Roastery
                </span>
                . Cuplikan perjalanan seduhan, karakter rasa, dan kehangatan
                ruang yang selalu menyimpan cerita.
              </p>

              <p className="font-serif italic text-xs sm:text-sm text-gold-300/85">
                “Warmth in every cup — klasik dalam rasa, akrab dalam suasana.”
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/our-menu"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] hover:brightness-110 transition-all shadow-lg shadow-amber-950/60"
                >
                  <span>Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/tentang-kami"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-espresso-950/80 border border-gold-500/45 text-latte-100 font-medium text-xs sm:text-sm uppercase tracking-[0.14em] hover:border-gold-400 hover:text-gold-300 transition-all"
                >
                  <span>Tentang Kami</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-2 sm:p-2.5 rounded-[1.5rem] bg-espresso-950/90 border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                  <video
                    src={COMPRO_VIDEO_SRC}
                    poster={COMPRO_POSTER_SRC}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    controls
                    onPlay={() => setIsPlayingVideo(true)}
                    onPause={() => setIsPlayingVideo(false)}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 mt-3.5 px-2 text-xs text-latte-300">
                <span className="inline-flex items-center gap-2 text-gold-400 font-medium tracking-wide">
                  {isPlayingVideo ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                  <span className="uppercase text-[11px] tracking-[0.2em]">
                    Official Company Profile Film
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-espresso-950/90 border border-gold-500/35 text-latte-200 hover:text-gold-400 hover:border-gold-400/60 transition-colors"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BARIS KEDUA SETELAH COMPRO: LIVE PHOTO BERGESER MENU & SIGNATURE */}
      <section className="py-12 max-w-7xl mx-auto px-6 space-y-6">
        <div className="rounded-3xl bg-espresso-950/70 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 px-6 sm:px-8 py-6 flex flex-col md:flex-row md:items-end justify-between gap-5 shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.32em] text-gold-400 font-semibold">
              <span>✦</span>
              <span>Signature &amp; Bites</span>
              <span>✦</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-latte-100 tracking-wide leading-tight">
              Ragam <span className="italic font-normal text-gold-300">Sajian</span>{" "}
              Kosan Mantan
            </h2>
          </div>

          <p className="font-serif italic text-sm sm:text-base text-latte-200/90 max-w-sm border-l border-gold-500/40 pl-4 leading-relaxed">
            “Racikan kopi dan camilan hangat yang menemani obrolan tanpa buru-buru.”
          </p>
        </div>

        <div className="relative overflow-hidden py-3">
          <div className="animate-kosan-marquee gap-5 items-start">
            {menuMarqueeItems.map((card, i) => {
              const isTall = i % 2 === 0;
              return (
                <div
                  key={`${card.src}-${i}`}
                  className="w-[265px] sm:w-[295px] shrink-0 rounded-3xl bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-3.5 shadow-2xl flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`rounded-2xl overflow-hidden bg-espresso-950 w-full border border-gold-500/15 ${
                      isTall ? "h-[280px]" : "h-[245px]"
                    }`}
                  >
                    <img
                      src={encodeURI(card.src)}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="pt-4 px-1.5 pb-1 space-y-1.5 text-center">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-gold-400/90 font-semibold block">
                      {card.tag}
                    </span>
                    <div className="w-10 h-[1px] bg-gold-500/40 mx-auto" />
                    <h3 className="font-serif italic text-base sm:text-lg font-semibold text-latte-100 leading-snug tracking-wide">
                      {card.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BARIS KETIGA: DI BALIK BAR & RUANG KAMI (LIVE SLIDE) */}
      <section id="gallery" className="pt-4 pb-24 max-w-7xl mx-auto px-6 space-y-6">
        <div className="rounded-3xl bg-espresso-950/70 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 px-6 sm:px-8 py-6 flex flex-col md:flex-row md:items-end justify-between gap-5 shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.32em] text-gold-400 font-semibold">
              <span>✦</span>
              <span>The Kosan Chronicle</span>
              <span>✦</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-latte-100 tracking-wide leading-tight">
              Di Balik{" "}
              <span className="italic font-normal text-gold-300">
                Bar &amp; Ruang
              </span>{" "}
              Kami
            </h2>
          </div>

          <p className="font-serif italic text-sm sm:text-base text-latte-200/90 max-w-sm border-l border-gold-500/40 pl-4 leading-relaxed">
            “Setiap tegukan diracik perlahan—menjaga hangatnya ruang, cerita,
            dan rasa yang tak lekang waktu.”
          </p>
        </div>

        <div className="relative overflow-hidden py-3">
          <div className="animate-kosan-marquee gap-5 items-start">
            {spaceMarqueeItems.map((card, i) => {
              const isTall = i % 2 === 0;
              return (
                <div
                  key={`${card.src}-${i}`}
                  className="w-[265px] sm:w-[295px] shrink-0 rounded-3xl bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-3.5 shadow-2xl flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`rounded-2xl overflow-hidden bg-espresso-950 w-full border border-gold-500/15 ${
                      isTall ? "h-[280px]" : "h-[245px]"
                    }`}
                  >
                    <img
                      src={encodeURI(card.src)}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="pt-4 px-1.5 pb-1 space-y-1.5 text-center">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-gold-400/90 font-semibold block">
                      {card.tag}
                    </span>
                    <div className="w-10 h-[1px] bg-gold-500/40 mx-auto" />
                    <h3 className="font-serif italic text-base sm:text-lg font-semibold text-latte-100 leading-snug tracking-wide">
                      {card.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer socials={companyData?.socials} />
    </div>
  );
}