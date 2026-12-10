import { NextResponse } from "next/server";

export async function GET() {
  const companyData = {
    name: "Kosan Mantan Coffee",
    tagline: "Setiap Tegukan Menyimpan Cerita, Setiap Sudut Menghadirkan Rasa.",
    description:
      "Berawal dari bangunan klasik yang hangat dan penuh kenangan, Kosan Mantan Coffee hadir memadukan seni seduh manual berkualitas tinggi dengan atmosfer nyaman untuk bekerja, berdiskusi, maupun melepas penat.",
    highlights: [
      {
        title: "Manual Brew & Specialty Beans",
        desc: "Biji kopi pilihan Nusantara yang diseduh presisi dengan metode V60 dan pour-over oleh barista berpengalaman.",
      },
      {
        title: "Ambiance Klasik & Homey",
        desc: "Arsitektur bernuansa rumah klasik yang dipadukan dengan sentuhan interior cokelat hangat dan elegan.",
      },
      {
        title: "Signature Creations",
        desc: "Racikan kopi susu gula aren dan minuman non-kopi premium dengan komposisi rasa yang seimbang.",
      },
    ],
    featuredMenu: [
      {
        id: 1,
        name: "Kopi Kenangan Mantan (Signature)",
        category: "Espresso Based",
        price: "Rp 24.000",
        note: "Espresso house blend, susu segar creamy, dan gula aren organik.",
      },
      {
        id: 2,
        name: "V60 Single Origin Nusantara",
        category: "Manual Brew",
        price: "Rp 28.000",
        note: "Diseduh manual dengan teknik pour-over untuk menonjolkan karakter floral & fruity.",
      },
      {
        id: 3,
        name: "Caramel Macchiato Velvet",
        category: "Artisan Coffee",
        price: "Rp 29.000",
        note: "Perpaduan espresso pekat, steamed milk lembut, dan saus karamel buatan sendiri.",
      },
      {
        id: 4,
        name: "Dark Choco Hazelnut",
        category: "Non-Coffee",
        price: "Rp 26.000",
        note: "Cokelat Belgia pekat dengan aroma kacang hazelnut panggang yang mewah.",
      },
    ],
    socials: {
      instagram: "@kosanmantan",
      instagramUrl: "https://instagram.com/kosanmantan",
      tiktok: "@kosanmantan",
      tiktokUrl: "https://tiktok.com/@kosanmantan",
      contactPerson: "0851-8365-2040",
      whatsappUrl: "https://wa.me/6285183652040",
    },
  };

  return NextResponse.json(companyData, { status: 200 });
}
