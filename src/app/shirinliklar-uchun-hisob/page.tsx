import React from "react";
import type { Metadata } from "next";
import DirectionDetailView, { DirectionDetailConfig } from "@/components/DirectionDetailView";

export const metadata: Metadata = {
  title: "Qandolat va shirinlik do‘konlari uchun POS tizimi | ShopAdmin",
  description:
    "Qandolatchilik, tort ustaxonalari va shirinlik do‘konlari uchun maxsus POS dasturi. Dona/vazn sotuvi, tort buyurtmalari, avans, retseptura va ishlab chiqarish.",
  alternates: {
    canonical: "https://shop-admin.uz/shirinliklar-uchun-hisob",
  },
  openGraph: {
    title: "Qandolat va shirinlik do‘konlari uchun POS tizimi | ShopAdmin",
    description:
      "Maxsus tort buyurtmalari, avans to‘lovi, retseptura va sex partiyalarini yagona tizimda boshqaring.",
    url: "https://shop-admin.uz/shirinliklar-uchun-hisob",
  },
};

const CONFIG: DirectionDetailConfig = {
  planKey: "sweets",
  leadBiz: "bakery",
  badge: "Qandolat va shirinliklar",
  title: "Qandolat va shirinlik do‘konlari uchun POS hisob",
  subtitle:
    "Tayyor vitrina sotuvi, maxsus tort buyurtmalari, oldindan to‘lov (avans), retseptura va ishlab chiqarish partiyalarini bitta qulay tizimda yuriting.",
  heroImage: "/screenshots/bakery/dashboard.png",
  highlights: [
    "Dona, quti va gramm (kg) bo‘yicha qulay sotuv",
    "Maxsus tort buyurtmalari, avans va topshirish kalendari",
    "Retseptura (kalkulyatsiya) va sex ishlab chiqarish nazorati",
  ],
  whoIsItFor: [
    "Qandolat do‘konlari",
    "Tort va pishiriq ustaxonalari",
    "Desert va kruassan kafeteriylari",
    "Konfet va vaznli shirinliklar rastalari",
    "Shirinlik sexi va tarmoq filiallar",
  ],
  workflow: [
    {
      step: "01",
      title: "Retsept va xomashyo kirimi",
      desc: "Un, shakar, krem va meva qoldig‘i kiritilib, har bir tort uchun tex-karta tuziladi.",
    },
    {
      step: "02",
      title: "Ishlab chiqarish (sex)",
      desc: "Tayyorlangan partiyalar va yaroqlilik muddati qayd etilib, vitrinaga chiqariladi.",
    },
    {
      step: "03",
      title: "Vitrina va zakaz sotuvi",
      desc: "Oddiy sotuv yoki tabrik yozuvi va avans to‘loviga ega maxsus tort buyurtmasi olinadi.",
    },
    {
      step: "04",
      title: "Topshirish va tahlil",
      desc: "Qoldiq summa yopiladi, eng xaridorgir shirinliklar va sof foyda hisoblanadi.",
    },
  ],
  features: [
    {
      title: "Shirinliklar POS oynasi",
      desc: "Stollarsiz, rasmli vitrinadan dona yoki vazn bo‘yicha bir bosishda sotuv.",
    },
    {
      title: "Maxsus tort buyurtmalari",
      desc: "Yetkazib berish vaqti, bezak izohi, tabrik yozuvi va tayyorlik bosqichlarini kuzatish.",
    },
    {
      title: "Oldindan to‘lov (avans)",
      desc: "Zakaz paytida avans cheki, topshirishda esa qolgan summa uchun yakuniy chek.",
    },
    {
      title: "Ishlab chiqarish va partiyalar",
      desc: "Sexdan vitrinagacha tayyor mahsulot soni va yaroqlilik muddatini nazorat qilish.",
    },
    {
      title: "Retseptlar (kalkulyatsiya)",
      desc: "Har bir mahsulot tannarxi va sotuv paytida masalliqlarning avtomatik yechilishi.",
    },
    {
      title: "Mijozlar va nasiyalar",
      desc: "Doimiy buyurtmachilar bazasi, xaridlar tarixi va qisman to‘langan buyurtmalar.",
    },
  ],
  screenshots: [
    {
      label: "Boshqaruv paneli",
      desc: "Vitrina sotuvi, zakazlar va sex faoliyati bir ekranda.",
      image: "/screenshots/bakery/dashboard.png",
    },
    {
      label: "Shirinlik POS",
      desc: "Dona va vazn bo‘yicha tezkor savdo oynasi.",
      image: "/screenshots/bakery/pos.png",
    },
    {
      label: "Maxsus buyurtmalar",
      desc: "Tort buyurtmalari, avans va topshirish nazorati.",
      image: "/screenshots/bakery/bakery-orders.png",
    },
    {
      label: "Retseptlar",
      desc: "Xomashyo sarfi va mahsulot tannarxi kalkulyatsiyasi.",
      image: "/screenshots/bakery/recipes.png",
    },
  ],
  faqs: [
    {
      q: "Elektron tarozi ulanadimi?",
      a: "Ha, vaznli shirinliklar va pechenyelarni gramm aniqligida sotish uchun tarozilar qo‘llab-quvvatlanadi.",
    },
    {
      q: "Avans to‘langanida alohida chek chiqadimi?",
      a: "Ha, buyurtma olinganda avans cheki, topshirilganda yakuniy to‘lov cheki chiqariladi.",
    },
    {
      q: "Retseptura orqali xomashyo o‘zi ayriladimi?",
      a: "Ha, tex-karta asosida mahsulot sotilganida yoki ishlab chiqarilganda masalliqlar ombordan yechiladi.",
    },
    {
      q: "Bir nechta filialni boshqarish mumkinmi?",
      a: "Ha, Standart tarifda bir nechta kassa va shoxobchani yagona tizimda kuzatishingiz mumkin.",
    },
  ],
};

export default function SweetsBakeryPosLanding() {
  return <DirectionDetailView config={CONFIG} />;
}
