import React from "react";
import type { Metadata } from "next";
import DirectionDetailView, { DirectionDetailConfig } from "@/components/DirectionDetailView";

export const metadata: Metadata = {
  title: "Avto ehtiyot qismlar va boshqa savdo bizneslari uchun POS | ShopAdmin",
  description:
    "Avto ehtiyot qismlari, xo‘jalik mollari va ulgurji-chakana savdo nuqtalari uchun POS tizimi. VIN/OEM qidiruv, Chakana/Usta/Optom narxlar va polka manzili.",
  alternates: {
    canonical: "https://shop-admin.uz/avto-ehtiyot-qismlar-uchun-pos",
  },
  openGraph: {
    title: "Avto ehtiyot qismlar va boshqa savdo bizneslari uchun POS | ShopAdmin",
    description:
      "Artikul, OEM va VIN kod bo‘yicha qidiruv, ko‘p darajali narxlar va ombor polka manzillari hisobi.",
    url: "https://shop-admin.uz/avto-ehtiyot-qismlar-uchun-pos",
  },
};

const CONFIG: DirectionDetailConfig = {
  planKey: "auto",
  leadBiz: "auto",
  badge: "Avto ehtiyot qismlar va boshqa savdo",
  title: "Avto ehtiyot qismlar va xizmat ko‘rsatish bizneslari uchun POS",
  subtitle:
    "Minglab detallar ichidan keraklisini OEM, artikul yoki VIN kod bo‘yicha soniyalarda toping, Chakana, Usta (STO) va Optom narxlarda soting.",
  heroImage: "/screenshots/auto/dashboard.png",
  highlights: [
    "Artikul, OEM va VIN kod bo‘yicha tezkor qidiruv",
    "3 xil narx darajasi: Chakana, Usta (STO) va Optom",
    "Ombor stellaj va polka manzili bo‘yicha aniq joylashuv",
  ],
  whoIsItFor: [
    "Avto ehtiyot qismlar do‘konlari",
    "Avtomoy va filtr savdo nuqtalari",
    "STO va servis hamkor do‘konlari",
    "Santexnika va elektrotexnika mollari",
    "Ulgurji va chakana savdo omborlari",
  ],
  workflow: [
    {
      step: "01",
      title: "Detal va polka manzilini kiritish",
      desc: "Artikul, OEM raqam, brend, mos avtomobil modeli va ombor polkasi biriktiriladi.",
    },
    {
      step: "02",
      title: "Tezkor qidiruv va narx turi",
      desc: "Sotuv paytida kod yoki model bo‘yicha topib, Chakana, Usta yoki Optom narx tanlanadi.",
    },
    {
      step: "03",
      title: "Nasiya va ustalar hisobi",
      desc: "Hamkor ustalarga (STO) berilgan qismlar, bonus va qarzdorlik alohida yuritiladi.",
    },
    {
      step: "04",
      title: "Tahlil va hisobotlar",
      desc: "Brendlar bo‘yicha aylanma, smena yakuni va sof foyda hisobotlari tayyorlanadi.",
    },
  ],
  features: [
    {
      title: "VIN / OEM va artikul qidiruv",
      desc: "Original va analog ehtiyot qismlarni avtomobil modeliga mosligi bilan tez topish.",
    },
    {
      title: "Ko‘p darajali narxlar",
      desc: "Bitta tovar uchun Chakana, Usta (STO) va Optom narxlarni alohida belgilash.",
    },
    {
      title: "Stellaj va polka manzili",
      desc: "Ombor ichida har bir detal qaysi qator va polkada turganini bir zumda ko‘rish.",
    },
    {
      title: "Ustalar va mijozlar bazasi",
      desc: "Hamkor ustalar (STO) xaridi, chegirma toifasi va nasiya tarixi.",
    },
    {
      title: "Qaytarish va almashtirish",
      desc: "Avtomobilga tushmagan qismlarni chek bo‘yicha tez qaytarish va omborga tiklash.",
    },
    {
      title: "Oflayn ishlash",
      desc: "Internet bo‘lmaganida ham qidiruv, sotuv va chek chiqarish to‘xtamaydi.",
    },
  ],
  screenshots: [
    {
      label: "Boshqaruv paneli",
      desc: "Savdo hajmi, buyurtmalar va ombor ko‘rsatkichlari.",
      image: "/screenshots/auto/dashboard.png",
    },
    {
      label: "Zapchast POS",
      desc: "Chakana, Usta (STO) va Optom narxlarda sotuv.",
      image: "/screenshots/auto/pos.png",
    },
    {
      label: "Ombor va polka",
      desc: "Artikul, OEM raqam va polka manzili bilan hisob.",
      image: "/screenshots/auto/inventory.png",
    },
    {
      label: "Statistika",
      desc: "Brendlar va toifalar kesimida savdo tahlili.",
      image: "/screenshots/auto/statistics.png",
    },
  ],
  faqs: [
    {
      q: "Analog va original qismlarni bog‘lash mumkinmi?",
      a: "Ha, OEM kod va artikul orqali bir-biriga mos keluvchi qismlarni tez topishingiz mumkin.",
    },
    {
      q: "Ustalarga alohida narx berish osonmi?",
      a: "Ha, kassada bir bosishda Chakana, Usta (STO) yoki Optom narx rejimiga o‘tiladi.",
    },
    {
      q: "Ombor polkalarini ko‘rsatsa bo‘ladimi?",
      a: "Ha, har bir tovarga stellaj/polka manzili yoziladi va qidiruvda darhol ko‘rinadi.",
    },
    {
      q: "Narxi qancha?",
      a: "Start tarifi 100 000 so‘m/oy, Standart tarifi 150 000 so‘m/oy. 14 kunlik bepul sinov mavjud.",
    },
  ],
};

export default function AutoPartsPosLanding() {
  return <DirectionDetailView config={CONFIG} />;
}
