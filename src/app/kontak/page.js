"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  MapPin,
  Clock,
  Phone,
  Instagram,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowLeft,
} from "lucide-react";

const WHATSAPP_NUMBER = "6285183652040";
const DISPLAY_PHONE = "0851-8365-2040";

export default function KontakPage() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    keperluan: "Pertanyaan Umum & Kunjungan",
    pesan: "",
  });

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_PHONE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin nomor:", err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Halo Kosan Mantan Coffee & Roastery, saya ${
      formData.nama || "Pengunjung"
    } (${formData.keperluan}).\n\nPesan:\n${formData.pesan}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      text
    )}`;
    setSubmitted(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-classic-grid text-latte-100 selection:bg-gold-500 selection:text-espresso-950 overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-24 px-6 max-w-7xl mx-auto space-y-10">
        {/* Header Halaman Kontak */}
        <section className="relative rounded-[2.25rem] bg-gradient-to-br from-espresso-900/95 via-[#1c110b]/95 to-espresso-950/95 backdrop-blur-md border border-gold-500/45 ring-1 ring-inset ring-gold-400/20 shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-7 sm:p-11">
          <div className="pointer-events-none absolute inset-3.5 rounded-[1.75rem] border border-gold-500/15 hidden sm:block" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-espresso-950/90 border border-gold-500/45">
              <span className="text-gold-400 text-xs">✦</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-gold-400 font-semibold">
                Hubungi Kami • Kosan Mantan Coffee &amp; Roastery
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-latte-100 leading-tight">
              Mari Terhubung &amp;{" "}
              <span className="italic font-normal text-gold-300">
                Berkunjung
              </span>
            </h1>

            <p className="text-sm sm:text-base text-latte-200/90 leading-relaxed">
              Punya pertanyaan seputar ruang kami, jadwal acara komunitas, atau
              ingin menyapa tim Kosan Mantan Coffee &amp; Roastery? Sampaikan
              melalui kanal resmi di bawah ini.
            </p>

            <div className="pt-1">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold-400 hover:text-gold-300 font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Grid Info Kontak & Form Pesan */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Info Kontak, Jam Operasional & Lokasi */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-[0.26em] text-gold-400 font-semibold block">
                  Informasi Resmi
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-latte-100">
                  Kanal Komunikasi
                </h2>
              </div>

              {/* WhatsApp + Tombol Salin */}
              <div className="rounded-2xl bg-espresso-950/80 border border-gold-500/25 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center text-gold-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-gold-400 font-semibold block">
                      WhatsApp Contact Person
                    </span>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-lg sm:text-xl font-bold text-latte-100 hover:text-gold-300 transition-colors"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-espresso-900 border border-gold-500/35 text-xs text-latte-200 hover:text-gold-400 transition-colors shrink-0"
                >
                  {copied ? (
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

              {/* Instagram & TikTok */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://instagram.com/kosanmantan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-espresso-950/80 border border-gold-500/25 hover:border-gold-400/60 p-4 flex items-center gap-3 transition-all"
                >
                  <Instagram className="w-5 h-5 text-gold-400 shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400 block">
                      Instagram
                    </span>
                    <span className="text-sm font-medium text-latte-100">
                      @kosanmantan
                    </span>
                  </div>
                </a>

                <a
                  href="https://tiktok.com/@kosanmantan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-espresso-950/80 border border-gold-500/25 hover:border-gold-400/60 p-4 flex items-center gap-3 transition-all"
                >
                  <span className="w-5 h-5 flex items-center justify-center font-serif font-bold text-gold-400 shrink-0">
                    ♪
                  </span>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400 block">
                      TikTok
                    </span>
                    <span className="text-sm font-medium text-latte-100">
                      @kosanmantan
                    </span>
                  </div>
                </a>
              </div>

              {/* Jam Operasional & Lokasi */}
              <div className="pt-4 border-t border-espresso-800 space-y-4 text-sm text-latte-200">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-400 mt-1 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-semibold text-latte-100">
                      Jam Operasional
                    </p>
                    <p>Senin – Jumat: 09.00 – 23.00 WIB</p>
                    <p>Sabtu – Minggu: 08.00 – 00.00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-400 mt-1 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-semibold text-latte-100">Lokasi</p>
                    <p>Jl Nyi Mas Melati 10 15111 Sukarasa Banten</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Form Kirim Pesan Singkat */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] bg-gradient-to-b from-espresso-900/95 to-espresso-950/95 backdrop-blur-sm border border-gold-500/35 ring-1 ring-inset ring-gold-400/15 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-[0.26em] text-gold-400 font-semibold block">
                  Pesan Langsung
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-latte-100">
                  Kirim Catatan ke Tim Kami
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-gold-300 mb-2">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    placeholder="Contoh: Raihel Bagus Kingkong"
                    className="w-full rounded-xl bg-espresso-950/90 border border-gold-500/30 focus:border-gold-400 outline-none px-4 py-3 text-sm text-latte-100 placeholder:text-latte-400/60"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-gold-300 mb-2">
                    Topik / Keperluan
                  </label>
                  <select
                    value={formData.keperluan}
                    onChange={(e) =>
                      setFormData({ ...formData, keperluan: e.target.value })
                    }
                    className="w-full rounded-xl bg-espresso-950/90 border border-gold-500/30 focus:border-gold-400 outline-none px-4 py-3 text-sm text-latte-100"
                  >
                    <option value="Pertanyaan Umum & Kunjungan">
                      Pertanyaan Umum &amp; Kunjungan
                    </option>
                    <option value="Acara Komunitas & Live Stage">
                      Acara Komunitas &amp; Live Stage
                    </option>
                    <option value="Kolaborasi & Media">
                      Kolaborasi &amp; Media
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-gold-300 mb-2">
                    Pesan
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.pesan}
                    onChange={(e) =>
                      setFormData({ ...formData, pesan: e.target.value })
                    }
                    placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                    className="w-full rounded-xl bg-espresso-950/90 border border-gold-500/30 focus:border-gold-400 outline-none px-4 py-3 text-sm text-latte-100 placeholder:text-latte-400/60 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-700 text-espresso-950 font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] hover:brightness-110 transition-all shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim via WhatsApp</span>
                </button>

                {submitted && (
                  <p className="inline-flex items-center gap-2 text-xs text-emerald-400 pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      Pesan disiapkan dan diarahkan ke WhatsApp Kosan Mantan.
                    </span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}