"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  MapPin,
  Navigation,
  ExternalLink,
  Copy,
  Check,
  Clock,
  ArrowLeft,
  Compass,
} from "lucide-react";

const LAT = -6.172518;
const LNG = 106.633293;
const COORDINATES_TEXT = `${LAT}, ${LNG}`;
const PLACE_NAME = "Kosan Mantan Coffee";
const ADDRESS_TEXT =
  "Jalan Nyi Mas Melati 10, Sukarasa, Tangerang, Banten 15111, Indonesia";
const FULL_DESTINATION = `${PLACE_NAME}, ${ADDRESS_TEXT} (${LAT}, ${LNG})`;

const GOOGLE_MAPS_VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  FULL_DESTINATION
)}`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  FULL_DESTINATION
)}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${LAT},${LNG}`
)}&hl=id&z=17&output=embed`;

const LOCATION_LIVE_PHOTOS = [
  {
    src: "/images/kosan mantan coffee.webp",
    tag: "FAÇADE & ENTRANCE",
    title: "Wajah Depan Kosan Mantan Coffee",
  },
  {
    src: "/images/kosan mantan panggung.jpeg",
    tag: "LIVE STAGE & SPACE",
    title: "Area Panggung & Ruang Kumpul",
  },
  {
    src: "/images/Kosan suasana.jpeg",
    tag: "EVENING AMBIANCE",
    title: "Suasana Hangat di Malam Hari",
  },
  {
    src: "/images/Indoor kosan.jpeg",
    tag: "INDOOR SPACE",
    title: "Ruang Dalam Kosan Mantan",
  },
  {
    src: "/images/Area Game .jpeg",
    tag: "GAME CORNER",
    title: "Area Game & Seru-Seruan",
  },
  {
    src: "/images/Area membaca.jpeg",
    tag: "READING CORNER",
    title: "Area Membaca & Santai",
  },
];

export default function LocationPage() {
  const [copiedCoord, setCopiedCoord] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [activeBgIndex, setActiveBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % LOCATION_LIVE_PHOTOS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCoordinate = async () => {
    try {
      await navigator.clipboard.writeText(COORDINATES_TEXT);
      setCopiedCoord(true);
      setTimeout(() => setCopiedCoord(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin koordinat:", err);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${PLACE_NAME}, ${ADDRESS_TEXT}`);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin alamat:", err);
    }
  };

  const marqueeItems = [...LOCATION_LIVE_PHOTOS, ...LOCATION_LIVE_PHOTOS];

  return (
    <div className="relative min-h-screen bg-classic-grid text-latte-100 selection:bg-gold-500 selection:text-espresso-950 overflow-x-hidden">
      {/* Live Photo Background Berganti Halus */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {LOCATION_LIVE_PHOTOS.map((item, idx) => {
          const isActive = idx === activeBgIndex;
          return (
            <img
              key={item.src}
              src={encodeURI(item.src)}
              alt={item.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                isActive
                  ? "opacity-55 scale-105 brightness-95 contrast-105"
                  : "opacity-0 scale-100"
              }`}
            />
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/65 via-[#120b07]/50 to-espresso-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(12,7,4,0.68)_100%)]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="pt-28 pb-20 px-6 max-w-6xl mx-auto space-y-7">
          {/* Header Halaman Location (Lebar Kecil/Ramping Sesuai Garis Ungu) */}
          <section className="flex justify-center">
            <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-espresso-900/95 via-[#1c110b]/95 to-espresso-950/95 backdrop-blur-md border border-gold-500/45 ring-1 ring-inset ring-gold-400/20 shadow-[0_20px_50px_rgba(0,0,0,0.75)] px-5 py-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold-400 font-semibold">
                  <span>✦</span>
                  <span>Location • Kosan Mantan Coffee</span>
                </span>

                <Link
                  href="/"
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-gold-400 hover:text-gold-300 font-semibold transition-colors"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Beranda</span>
                </Link>
              </div>

              <h1 className="font-serif text-xl sm:text-2xl font-bold text-latte-100 leading-snug">
                Temukan{" "}
                <span className="italic font-normal text-gold-300">
                  Kosan Mantan Coffee
                </span>{" "}
                di Tangerang
              </h1>

              <p className="font-serif italic text-xs text-latte-200/90 leading-snug border-l border-gold-500/40 pl-3">
                “Mampir ke Kosan Mantan Coffee untuk menikmati seduhan kopi dan suasana ruang yang hangat.”
              </p>
            </div>
          </section>

          {/* Grid Detail Lokasi & Peta */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Kiri: Detail Alamat, Koordinat & Aksi Peta */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-5 sm:p-6 shadow-2xl flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-gold-400 font-semibold block">
                    Titik Lokasi Resmi
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-latte-100">
                    {PLACE_NAME}
                  </h2>
                </div>

                {/* Alamat Lengkap */}
                <div className="rounded-2xl bg-espresso-950/80 border border-gold-500/25 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-400 font-semibold">
                      <MapPin className="w-3.5 h-3.5" />
                      Alamat
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-[11px] text-latte-300 hover:text-gold-400 transition-colors"
                    >
                      {copiedAddr ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-latte-100 leading-relaxed">
                    {ADDRESS_TEXT}
                  </p>
                </div>

                {/* Koordinat GPS */}
                <div className="rounded-2xl bg-espresso-950/80 border border-gold-500/25 p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-400 font-semibold">
                      <Compass className="w-3.5 h-3.5" />
                      Koordinat Maps
                    </span>
                    <p className="font-mono text-xs sm:text-sm text-latte-100 mt-0.5">
                      {COORDINATES_TEXT}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCoordinate}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-espresso-900 border border-gold-500/35 text-xs text-latte-200 hover:text-gold-400 transition-colors shrink-0"
                  >
                    {copiedCoord ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Jam Kunjungan */}
                <div className="pt-2.5 border-t border-espresso-800 flex items-start gap-3 text-xs sm:text-sm text-latte-200">
                  <Clock className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-latte-100">
                      Jam Kunjungan
                    </p>
                    <p>Senin – Jumat: 09.00 – 23.00 WIB</p>
                    <p>Sabtu – Minggu: 08.00 – 00.00 WIB</p>
                  </div>
                </div>
              </div>

              {/* Tombol Maps */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={GOOGLE_MAPS_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs uppercase tracking-[0.14em] hover:brightness-110 transition-all shadow-lg"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Maps</span>
                </a>

                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-espresso-950/90 border border-gold-500/45 text-latte-100 font-medium text-xs uppercase tracking-[0.14em] hover:border-gold-400 hover:text-gold-300 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5 text-gold-400" />
                  <span>Rute</span>
                </a>
              </div>
            </div>

            {/* Kanan: Peta Google Maps + Card Info Kosan Mantan */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-3 sm:p-4 shadow-2xl flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] rounded-2xl overflow-hidden bg-espresso-950 border border-gold-500/25">
                <div className="hidden sm:block absolute top-3 left-3 z-10 max-w-[260px] rounded-2xl bg-espresso-950/95 backdrop-blur-md border border-gold-500/40 shadow-2xl p-3.5 space-y-1.5">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.22em] text-gold-400 font-semibold block">
                      Coffee &amp; Space
                    </span>
                    <h3 className="font-serif text-sm font-bold text-latte-100 leading-snug">
                      {PLACE_NAME}
                    </h3>
                  </div>

                  <p className="text-[11px] text-latte-200/90 leading-snug">
                    {ADDRESS_TEXT}
                  </p>

                  <div className="pt-1 flex items-center gap-2">
                    <a
                      href={GOOGLE_MAPS_VIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/20 border border-gold-500/40 text-[10px] font-semibold text-gold-300 hover:bg-gold-500/30 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Open in Maps</span>
                    </a>
                    <a
                      href={GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-espresso-900 border border-gold-500/25 text-[10px] font-medium text-latte-200 hover:text-gold-300 transition-colors"
                    >
                      <Navigation className="w-3 h-3 text-gold-400" />
                      <span>Rute</span>
                    </a>
                  </div>
                </div>

                <iframe
                  title="Peta Lokasi Kosan Mantan Coffee"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2.5 text-xs text-latte-300">
                <span className="text-gold-300/90 font-medium">
                  {PLACE_NAME} • Sukarasa, Kota Tangerang, Banten 15111
                </span>
                <span className="font-mono text-[11px] text-latte-400">
                  {COORDINATES_TEXT}
                </span>
              </div>
            </div>
          </section>

          {/* Live Photo Bergeser Khusus Foto Lokasi */}
          <section className="space-y-4">
            <div className="rounded-2xl bg-espresso-950/75 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-end justify-between gap-3 shadow-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold-400 font-semibold">
                  <span>✦</span>
                  <span>Live Spot Preview</span>
                  <span>✦</span>
                </div>
                <h2 className="font-serif text-xl sm:text-3xl font-bold text-latte-100">
                  Potret{" "}
                  <span className="italic font-normal text-gold-300">
                    Lokasi &amp; Area
                  </span>{" "}
                  Kosan
                </h2>
              </div>

              <p className="font-serif italic text-xs sm:text-sm text-latte-200/90 max-w-sm border-l border-gold-500/40 pl-3.5">
                “Tampilan depan kedai, panggung, ruang dalam, area game, dan sudut baca.”
              </p>
            </div>

            <div className="relative overflow-hidden py-1.5">
              <div className="animate-kosan-marquee gap-4 items-start">
                {marqueeItems.map((card, i) => (
                  <div
                    key={`${card.src}-${i}`}
                    className="w-[240px] sm:w-[265px] shrink-0 rounded-2xl bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-3 shadow-xl flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="rounded-xl overflow-hidden bg-espresso-950 h-[195px] sm:h-[210px] w-full border border-gold-500/15">
                      <img
                        src={encodeURI(card.src)}
                        alt={card.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="pt-3 px-1 pb-0.5 space-y-1 text-center">
                      <span className="text-[9px] uppercase tracking-[0.24em] text-gold-400/90 font-semibold block">
                        {card.tag}
                      </span>
                      <div className="w-8 h-[1px] bg-gold-500/40 mx-auto" />
                      <h3 className="font-serif italic text-sm sm:text-base font-semibold text-latte-100 leading-snug">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}