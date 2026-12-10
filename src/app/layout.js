import {
  Cinzel,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-classic",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-luxury",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-luxury",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Kosan Mantan Coffee — Tangerang",
    template: "%s | Kosan Mantan Coffee",
  },
  description:
    "Warmth in Every Cup — Company profile Kosan Mantan Coffee di Tangerang. Seduhan kopi hangat, ruang kumpul nyaman, area baca, dan spot santai.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="font-sans antialiased bg-espresso-950 text-latte-100">
        {children}
      </body>
    </html>
  );
}