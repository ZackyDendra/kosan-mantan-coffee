import React from "react";
import { Phone, Instagram, ArrowUpRight, MapPin, Clock } from "lucide-react";

const LOGO_SRC = encodeURI("/images/Kosan logo.jpeg");

export default function Footer({ socials }) {
  const info = socials || {
    instagram: "@kosanmantan",
    instagramUrl: "https://instagram.com/kosanmantan",
    tiktok: "@kosanmantan",
    tiktokUrl: "https://tiktok.com/@kosanmantan",
    contactPerson: "0851-8365-2040",
    whatsappUrl: "https://wa.me/6285183652040",
  };

  return (
    <footer
      id="footer"
      className="bg-espresso-900 border-t border-gold-500/20 text-latte-200 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-espresso-700/60">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_SRC}
                alt="Kosan Mantan Logo"
                className="w-12 h-12 rounded-full object-cover border border-gold-500/60 bg-white"
              />
              <div>
                <h3 className="font-serif text-xl font-bold text-latte-100 tracking-wide">
                  Kosan Mantan Coffee
                </h3>
                <p className="text-xs text-gold-400 tracking-widest uppercase">
                  Warmth in Every Cup
                </p>
              </div>
            </div>
            <p className="text-sm text-latte-300 leading-relaxed">
              Tempat di mana aroma kopi pilihan bertemu dengan kenyamanan ruang
              klasik yang elegan. Hadir menemani cerita dan produktivitas Anda
              setiap hari.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-gold-400">
              Jam Operasional
            </h4>
            <ul className="space-y-3 text-sm text-latte-200">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-latte-100">Senin – Jumat</p>
                  <p className="text-latte-300">09.00 – 23.00 WIB</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-latte-100">Sabtu – Minggu</p>
                  <p className="text-latte-300">08.00 – 00.00 WIB</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>Kosan Mantan Kopi — Indonesia</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-gold-400">
              Terhubung Dengan Kami
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={info.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-espresso-950/70 border border-espresso-700/60 hover:border-gold-500/60 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-gold-400" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-latte-300">
                      Instagram
                    </span>
                    <span className="font-medium text-latte-100">
                      {info.instagram}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-latte-300 group-hover:text-gold-400 transition-colors" />
              </a>

              <a
                href={info.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-espresso-950/70 border border-espresso-700/60 hover:border-gold-500/60 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-gold-400 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-latte-300">
                      TikTok
                    </span>
                    <span className="font-medium text-latte-100">
                      {info.tiktok}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-latte-300 group-hover:text-gold-400 transition-colors" />
              </a>

              <a
                href={info.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-espresso-950/70 border border-espresso-700/60 hover:border-gold-500/60 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gold-400" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-latte-300">
                      Contact Person (WhatsApp)
                    </span>
                    <span className="font-medium text-latte-100">
                      {info.contactPerson}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-latte-300 group-hover:text-gold-400 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-latte-300/80 gap-4">
          <p>
            © {new Date().getFullYear()} Kosan Mantan Coffee. All Rights
            Reserved.
          </p>
          <p className="text-gold-400/80">
            Crafted with Passion & Finest Beans
          </p>
        </div>
      </div>
    </footer>
  );
}