import React from "react";
import type { Metadata } from "next";
import DirectionDetailView, { DirectionDetailConfig } from "@/components/DirectionDetailView";

export const metadata: Metadata = {
  title: "Do‘konlar uchun POS kassa va ombor hisobi | ShopAdmin",
  description:
    "Oziq-ovqat, maishiy texnika, kiyim va chakana savdo do‘konlari uchun tezkor POS dastur. Shtrix-kod skaner, elektron tarozi, nasiya daftari va oflayn rejim.",
  alternates: {
    canonical: "https://shop-admin.uz/do-kon-uchun-pos",
  },
  openGraph: {
    title: "Do‘konlar uchun POS kassa va ombor hisobi | ShopAdmin",
    description:
      "Shtrix-kod skaner bilan tezkor savdo, ombor qoldig‘i va nasiya nazorati yagona tizimda.",
    url: "https://shop-admin.uz/do-kon-uchun-pos",
  },
};

const CONFIG: DirectionDetailConfig = {
  planKey: "retail",
  leadBiz: "retail",
  badge: "Do‘konlar va supermarketlar",
  title: "Do‘kon uchun POS kassa va ombor boshqaruvi",
  subtitle:
    "Oziq-ovqat do‘koni, minimarket, kiyim-kechak yoki maishiy mollar savdo nuqtasini tartibli boshqaring. Internet o‘chganida ham savdo to‘xtamaydi.",
  heroImage: "/screenshots/retail/dashboard.png",
  highlights: [
    "USB va Bluetooth shtrix-kod skaner bilan tezkor sotuv",
    "Shtrih-Print va CAS elektron tarozilar integratsiyasi",
    "Ombor qoldig‘i, kirim-chiqim, nasiya va sof foyda hisobi",
  ],
  whoIsItFor: [
    "Oziq-ovqat do‘konlari",
    "Minimarket va supermarketlar",
    "Kiyim-kechak va poyabzal do‘konlari",
    "Maishiy kimyo va kosmetika",
    "Xo‘jalik va qurilish mollari",
  ],
  workflow: [
    {
      step: "01",
      title: "Tovar kiritish va narx belgilash",
      desc: "Shtrix-kod, kategoriya, tannarx va sotish narxini kiritasiz yoki Excel orqali ommaviy yuklaysiz.",
    },
    {
      step: "02",
      title: "Kassada tezkor sotuv",
      desc: "Tovar skanerlanadi yoki tarozidan tortiladi; naqd, karta, aralash yoki nasiyaga sotiladi.",
    },
    {
      step: "03",
      title: "Ombor va qarz nazorati",
      desc: "Har bir savdodan keyin ombor qoldig‘i va mijoz qarzi avtomatik yangilanadi.",
    },
    {
      step: "04",
      title: "Smena va foyda hisoboti",
      desc: "Kun yakunida Z-hisobot, sof foyda va eng ko‘p sotilgan tovarlar ko‘rinadi.",
    },
  ],
  features: [
    {
      title: "Tezkor shtrix-kod savdosi",
      desc: "USB va Bluetooth skanerlar drayversiz ishlaydi, chek chiqarish va qaytim hisoblash avtomatik bajariladi.",
    },
    {
      title: "Elektron tarozi integratsiyasi",
      desc: "Shtrih-Print va CAS tarozilari bilan LAN orqali ishlab, vaznli shtrix-kodlarni to‘g‘ri o‘qiydi.",
    },
    {
      title: "Ombor va inventarizatsiya",
      desc: "Kirim-chiqim hujjatlari, kam qolgan tovarlar ogohlantirishi va kamomad tahlili.",
    },
    {
      title: "Nasiya daftari va SMS",
      desc: "Mijozlar qarzlari, qisman to‘lovlar va to‘lov muddati eslatmalari.",
    },
    {
      title: "Xodimlar va PIN-kod nazorati",
      desc: "Savatdan tovar o‘chirish yoki chegirma berishni menejer/admin PIN-kodi bilan cheklash.",
    },
    {
      title: "Oflayn rejim",
      desc: "Internet uzilganida ham savdo va chek chop etish davom etadi, aloqa tiklanganda sinxronlanadi.",
    },
  ],
  screenshots: [
    {
      label: "Boshqaruv paneli",
      desc: "Kunlik tushum, cheklar soni va do‘kon ko‘rsatkichlari.",
      image: "/screenshots/retail/dashboard.png",
    },
    {
      label: "POS kassa",
      desc: "Shtrix-kod skaner, to‘lov turlari va chek chiqarish.",
      image: "/screenshots/retail/pos.png",
    },
    {
      label: "Ombor va tovarlar",
      desc: "Qoldiqlar, tannarx va narxlar boshqaruvi.",
      image: "/screenshots/retail/inventory.png",
    },
    {
      label: "Nasiya va qarzlar",
      desc: "Qarzdor mijozlar, qisman to‘lov va qoldiq summalar.",
      image: "/screenshots/retail/debts.png",
    },
  ],
  faqs: [
    {
      q: "Qanday kompyuter yoki apparatlarda ishlaydi?",
      a: "ShopAdmin Windows, macOS, Android va iOS qurilmalarida ishlaydi. Oddiy noutbuk, monoblok yoki planshet yetarli.",
    },
    {
      q: "Internet o‘chib qolsa savdo to‘xtaydimi?",
      a: "Yo‘q. Tizim oflayn rejimda ishlaydi va barcha ma’lumotlar internet tiklanganda serverga avtomatik yuboriladi.",
    },
    {
      q: "Shtrix-kod skaner va chek printerni ulash qiyinmi?",
      a: "Standart USB va Bluetooth skanerlar hamda 58mm/80mm termal printerlar tez va oson ulanadi.",
    },
    {
      q: "Bepul sinov muddati bormi?",
      a: "Ha, yangi foydalanuvchilar uchun 14 kunlik bepul sinov muddati taqdim etiladi.",
    },
  ],
};

export default function RetailPosLanding() {
  return <DirectionDetailView config={CONFIG} />;
}
