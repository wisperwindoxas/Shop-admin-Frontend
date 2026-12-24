import React from "react";
import type { Metadata } from "next";
import DirectionDetailView, { DirectionDetailConfig } from "@/components/DirectionDetailView";

export const metadata: Metadata = {
  title: "Kafe va restoranlar uchun POS tizimi | ShopAdmin",
  description:
    "Kafe, restoran, fastfud va qahvaxonalar uchun POS kassa tizimi. Stollar xaritasi, oshxona KDS ekrani, QR-menyu va ofitsiantlar boshqaruvi.",
  alternates: {
    canonical: "https://shop-admin.uz/kafe-restoran-uchun-pos",
  },
  openGraph: {
    title: "Kafe va restoranlar uchun POS tizimi | ShopAdmin",
    description:
      "Stollarni boshqaring, buyurtmani oshxonaga tez yuboring va xizmat haqini avtomatik hisoblang.",
    url: "https://shop-admin.uz/kafe-restoran-uchun-pos",
  },
};

const CONFIG: DirectionDetailConfig = {
  planKey: "cafe",
  leadBiz: "cafe",
  badge: "Kafe va restoranlar",
  title: "Kafe, restoran va fastfud uchun POS tizimi",
  subtitle:
    "Zal va stollarni tartibli boshqaring, buyurtmalarni oshxona KDS ekrani va printerlarga darhol yuboring, ofitsiantlar hamda tushumni real vaqtda kuzating.",
  heroImage: "/screenshots/cafe/dashboard.png",
  highlights: [
    "Zallar va stollar xaritasi (bo‘sh, band, bron)",
    "Oshxona KDS ekrani va alohida chek printerlari",
    "QR-menyu, xizmat haqi (%) va retseptura (tex-karta)",
  ],
  whoIsItFor: [
    "Milliy taomlar va choyxonalar",
    "Fastfud va burgerxonalar",
    "Qahvaxona (Coffee shop)",
    "Kafe va oilaviy restoranlar",
    "Pitseriya va olib ketish (Takeaway)",
  ],
  workflow: [
    {
      step: "01",
      title: "Stol va buyurtmani tanlash",
      desc: "Kassir yoki ofitsiant stolni tanlab, taomlar va modifikatorlarni savatga qo‘shadi.",
    },
    {
      step: "02",
      title: "Oshxona va barga yuborish",
      desc: "Buyurtma tasdiqlanganda taomlar oshxona KDS ekraniga va tegishli chek printeriga tushadi.",
    },
    {
      step: "03",
      title: "Tayyorlik va xizmat ko‘rsatish",
      desc: "Oshpaz tayyor deb belgilaydi, xizmat haqi (%) avtomatik hisoblanadi.",
    },
    {
      step: "04",
      title: "To‘lov va hisobot",
      desc: "Hisobni yopish (naqd, karta, aralash), stolni bo‘shatish va kunlik savdo hisoboti.",
    },
  ],
  features: [
    {
      title: "Stollar xaritasi va zallar",
      desc: "Asosiy zal, VIP xona va terassa bo‘yicha stollar holatini bitta ekranda ko‘rish.",
    },
    {
      title: "Oshxona KDS ekrani",
      desc: "Yangi buyurtmalar tartibli tushadi, oshpazlar tayyorlanish bosqichini belgilaydi.",
    },
    {
      title: "QR-menyu boshqaruvi",
      desc: "Mehmonlar stoldagi QR-kodni skanerlab, rasmli elektron menyuni ko‘ra oladi.",
    },
    {
      title: "Ofitsiantlar nazorati",
      desc: "Har bir ofitsiant xizmat ko‘rsatgan stollar va savdo ko‘rsatkichlari hisobi.",
    },
    {
      title: "Xizmat haqi va chegirmalar",
      desc: "Xizmat haqi foizini (%) avtomatik qo‘shish va chekni bo‘lib to‘lash imkoniyati.",
    },
    {
      title: "Oflayn ishlash",
      desc: "Internet uzilganida ham lokal tarmoq orqali zal va oshxona ishini davom ettiradi.",
    },
  ],
  screenshots: [
    {
      label: "Boshqaruv paneli",
      desc: "Zal holati, faol buyurtmalar va kunlik kassa ko‘rsatkichlari.",
      image: "/screenshots/cafe/dashboard.png",
    },
    {
      label: "Kafe POS",
      desc: "Buyurtmani qabul qilish, tasdiqlash va to‘lov oynasi.",
      image: "/screenshots/cafe/pos.png",
    },
    {
      label: "Oshxona (KDS)",
      desc: "Oshpazlar uchun jonli buyurtmalar ekrani.",
      image: "/screenshots/cafe/kitchen.png",
    },
    {
      label: "QR-menyu",
      desc: "Mehmonlar uchun rasmli elektron menyu boshqaruvi.",
      image: "/screenshots/cafe/qr-menu.png",
    },
  ],
  faqs: [
    {
      q: "Oshxona va barga alohida chek chiqarish mumkinmi?",
      a: "Ha, taomlar toifasiga qarab oshxona va bar printerlariga avtomatik bo‘linib yuboriladi.",
    },
    {
      q: "Ofitsiantlar planshet yoki telefondan foydalana oladimi?",
      a: "Ha, Android va iOS planshet hamda telefonlarida qulay ishlaydi.",
    },
    {
      q: "Internet uzilsa buyurtmalar to‘xtaydimi?",
      a: "Yo‘q, oflayn rejimda ham savdo va buyurtma olish davom etadi.",
    },
    {
      q: "Kafe uchun qaysi tarif mos keladi?",
      a: "1 ta terminal uchun Basic, stollar xaritasi, KDS va QR-menyu uchun Standart tarifi tavsiya etiladi.",
    },
  ],
};

export default function CafeRestaurantPosLanding() {
  return <DirectionDetailView config={CONFIG} />;
}
