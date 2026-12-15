"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  FiShoppingBag,
  FiCoffee,
  FiTool,
  FiHeart,
  FiPlay,
  FiPause,
  FiGrid,
  FiMonitor,
  FiPackage,
  FiFileText,
  FiBarChart2,
  FiDollarSign,
  FiUsers,
  FiLayers,
  FiBookOpen,
  FiCheckCircle,
  FiMaximize2,
  FiX,
  FiCreditCard,
} from "react-icons/fi";

export type ShowcaseDirection = "retail" | "cafe" | "auto" | "bakery";

interface StepItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface DirectionConfig {
  id: ShowcaseDirection;
  name: string;
  shortName: string;
  tagline: string;
  accentBg: string;
  accentText: string;
  accentRing: string;
  accentGlow: string;
  pillGradient: string;
  icon: React.ComponentType<{ className?: string }>;
  steps: StepItem[];
}

const DIRECTION_DATA: Record<ShowcaseDirection, DirectionConfig> = {
  retail: {
    id: "retail",
    name: "Do‘kon",
    shortName: "Do‘kon",
    tagline: "Chakana savdo, shtrix-kod va tezkor kassa tizimi",
    accentBg: "bg-emerald-500",
    accentText: "text-emerald-400",
    accentRing: "ring-emerald-500/40",
    accentGlow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    pillGradient: "from-emerald-500 to-teal-500",
    icon: FiShoppingBag,
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Real vaqtdagi do‘kon nazorati",
        subtitle: "Kunlik tushum, cheklar soni, o‘rtacha chek va foyda ko‘rsatkichlari yagona ekranda.",
        image: "/screenshots/retail/dashboard.png",
        badge: "Dashboard",
        icon: FiGrid,
      },
      {
        id: "pos",
        label: "Kassa (POS)",
        title: "Shtrix-kod bilan 2 soniyada sotuv",
        subtitle: "Naqd, karta, nasiya va aralash to‘lovlar, chek chiqarish va tezkor chegirma berish.",
        image: "/screenshots/retail/pos.png",
        badge: "POS Terminal",
        icon: FiMonitor,
      },
      {
        id: "inventory",
        label: "Ombor va Tovarlar",
        title: "Qoldiqlar va narxlarni aniq boshqarish",
        subtitle: "Kam qolgan tovarlar ogohlantirishi, partiyalar va shtrix-kod yorliqlarini chop etish.",
        image: "/screenshots/retail/inventory.png",
        badge: "Omborxona",
        icon: FiPackage,
      },
      {
        id: "sales",
        label: "Savdolar tarixi",
        title: "Har bir chek va qaytarishlar nazorati",
        subtitle: "Kassirlar kesimidagi barcha operatsiyalar, qaytarilgan tovarlar va to‘lov turlari.",
        image: "/screenshots/retail/sales.png",
        badge: "Cheklar",
        icon: FiFileText,
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Eng xaridorgir tovarlar tahlili",
        subtitle: "ABC-tahlil, soatlik savdo dinamikasi va sof foyda hisobotlari.",
        image: "/screenshots/retail/statistics.png",
        badge: "Analitika",
        icon: FiBarChart2,
      },
      {
        id: "finance",
        label: "Moliya va Nasiya",
        title: "Kassa qoldig‘i va qarzdorlik hisobi",
        subtitle: "Mijozlar nasiyasi, ta’minotchilarga to‘lovlar va xarajatlar daftari.",
        image: "/screenshots/retail/finance.png",
        badge: "Moliya",
        icon: FiDollarSign,
      },
      {
        id: "debts",
        label: "Qarzlar (Nasiya)",
        title: "Nasiyalar va qarzdorliklarni nazorat qilish",
        subtitle: "Jami nasiya, undirilgan summa, qoldiq va qarzdor mijozlar bo‘yicha aniq hisob.",
        image: "/screenshots/retail/debts.png",
        badge: "Qarzlar",
        icon: FiCreditCard,
      },
      {
        id: "customers",
        label: "Mijozlar (CRM)",
        title: "Doimiy mijozlar bazasi va xarid tarixi",
        subtitle: "Har bir mijozning xaridlar soni, savdo hajmi, bonusi va nasiya holati.",
        image: "/screenshots/retail/customers.png",
        badge: "Mijozlar",
        icon: FiUsers,
      },
    ],
  },
  cafe: {
    id: "cafe",
    name: "Kafe & Restoran",
    shortName: "Kafe",
    tagline: "Stollar, oshxona ekrani (KDS) va QR-menyu tizimi",
    accentBg: "bg-violet-500",
    accentText: "text-violet-400",
    accentRing: "ring-violet-500/40",
    accentGlow: "from-violet-500/20 via-purple-500/10 to-transparent",
    pillGradient: "from-violet-500 to-purple-600",
    icon: FiCoffee,
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Kafe va zal holatini jonli kuzatish",
        subtitle: "Band stollar, faol buyurtmalar, kunlik kassa va oshxona yuklamasi bir joyda.",
        image: "/screenshots/cafe/dashboard.png",
        badge: "Dashboard",
        icon: FiGrid,
      },
      {
        id: "pos",
        label: "Kafe POS",
        title: "Buyurtmani tasdiqlash va tezkor to‘lov",
        subtitle: "Stol tanlash, taomlarni oshxonaga yuborish (Tasdiqlash) va hisobni yopish.",
        image: "/screenshots/cafe/pos.png",
        badge: "POS Kassa",
        icon: FiMonitor,
      },
      {
        id: "kitchen",
        label: "Oshxona (KDS)",
        title: "Oshpazlar uchun jonli buyurtmalar ekrani",
        subtitle: "Yangi cheklar ovozli signal bilan tushadi, tayyor bo‘lganda ofitsiantga xabar boradi.",
        image: "/screenshots/cafe/kitchen.png",
        badge: "KDS Ekran",
        icon: FiLayers,
      },
      {
        id: "qr-menu",
        label: "QR-Menyu",
        title: "Stoldan turib buyurtma berish",
        subtitle: "Mijoz QR-kodni skanerlaydi, rasmli menyudan tanlaydi va buyurtma kassaga tushadi.",
        image: "/screenshots/cafe/qr-menu.png",
        badge: "QR Menyu",
        icon: FiBookOpen,
      },
      {
        id: "waiter",
        label: "Ofitsiantlar",
        title: "Xodimlar samaradorligi va foiz hisobi",
        subtitle: "Har bir ofitsiantning xizmat ko‘rsatgan stollari, savdosi va KPI ko‘rsatkichlari.",
        image: "/screenshots/cafe/waiter.png",
        badge: "Jamoa",
        icon: FiUsers,
      },
      {
        id: "reports",
        label: "Hisobotlar",
        title: "Taomlar rentabelligi va tushum hisoboti",
        subtitle: "Eng ko‘p sotilgan taomlar, bekor qilingan buyurtmalar va smena yopish.",
        image: "/screenshots/cafe/reports.png",
        badge: "Hisobot",
        icon: FiBarChart2,
      },
      {
        id: "debts",
        label: "Qarzlar (Nasiya)",
        title: "Doimiy mehmonlar va korporativ nasiyalar",
        subtitle: "Qarzga yopilgan buyurtmalar, to‘lov muddatlari va undirilgan summalar hisobi.",
        image: "/screenshots/cafe/debts.png",
        badge: "Qarzlar",
        icon: FiCreditCard,
      },
      {
        id: "customers",
        label: "Mijozlar (CRM)",
        title: "Kafe mehmonlari bazasi va sodiqlik tizimi",
        subtitle: "Mehmonlarning telefon raqami, tashriflar tarixi va o‘rtacha cheki.",
        image: "/screenshots/cafe/customers.png",
        badge: "Mijozlar",
        icon: FiUsers,
      },
    ],
  },
  auto: {
    id: "auto",
    name: "Avto Ehtiyot Qismlari",
    shortName: "Avto Zapchast",
    tagline: "VIN/OEM qidiruv, Chakana/Usta/Optom narxlar va polka hisobi",
    accentBg: "bg-amber-500",
    accentText: "text-amber-400",
    accentRing: "ring-amber-500/40",
    accentGlow: "from-amber-500/20 via-orange-500/10 to-transparent",
    pillGradient: "from-amber-500 to-orange-600",
    icon: FiTool,
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Avto do‘kon va ombor statistikasi",
        subtitle: "Kunlik savdo, usta (STO) buyurtmalari va eng ko‘p so‘ralgan ehtiyot qismlar.",
        image: "/screenshots/auto/dashboard.png",
        badge: "Dashboard",
        icon: FiGrid,
      },
      {
        id: "pos",
        label: "Zapchast POS",
        title: "Chakana, Usta (STO) va Optom narxlar",
        subtitle: "VIN va OEM kod bo‘yicha qidiruv, avtomobil modeliga moslik va bir bosishda narx turi.",
        image: "/screenshots/auto/pos.png",
        badge: "Zapchast POS",
        icon: FiMonitor,
      },
      {
        id: "inventory",
        label: "Ombor va Polka",
        title: "Har bir detal qaysi polkada turganini biling",
        subtitle: "Artikul, OEM raqam, brend va ombor manzili (stellaj/polka) bo‘yicha aniq hisob.",
        image: "/screenshots/auto/inventory.png",
        badge: "Ombor / Polka",
        icon: FiPackage,
      },
      {
        id: "sales",
        label: "Savdolar va cheklar",
        title: "Mijoz va ustalarga berilgan cheklar nazorati",
        subtitle: "Qaysi avtomobil uchun qaysi zapchast sotilgani va qaytarish tarixi.",
        image: "/screenshots/auto/sales.png",
        badge: "Savdolar",
        icon: FiFileText,
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Brendlar va toifalar bo‘yicha daromad",
        subtitle: "Motor moylari, xodovoy va kuzov qismlarining aylanma tezligi tahlili.",
        image: "/screenshots/auto/statistics.png",
        badge: "Analitika",
        icon: FiBarChart2,
      },
      {
        id: "reports",
        label: "Hisobotlar",
        title: "Ustalar bonusi va sof foyda hisoboti",
        subtitle: "Hamkor ustalar (STO) bilan hisob-kitob, nasiya va smena yakuni.",
        image: "/screenshots/auto/reports.png",
        badge: "Hisobotlar",
        icon: FiDollarSign,
      },
      {
        id: "debts",
        label: "Qarzlar (Nasiya)",
        title: "Ustalar (STO) va xaridorlar nasiyasi",
        subtitle: "Nasiyaga berilgan ehtiyot qismlar, qisman to‘lovlar va qoldiq nazorati.",
        image: "/screenshots/auto/debts.png",
        badge: "Qarzlar",
        icon: FiCreditCard,
      },
      {
        id: "customers",
        label: "Mijozlar (CRM)",
        title: "Avto egalari va hamkor ustalar bazasi",
        subtitle: "Mijozlar, STO ustalarining xarid hajmi va biriktirilgan narx turlari.",
        image: "/screenshots/auto/customers.png",
        badge: "Mijozlar",
        icon: FiUsers,
      },
    ],
  },
  bakery: {
    id: "bakery",
    name: "Shirinlik POS",
    shortName: "Shirinlik",
    tagline: "Qandolatchilik, buyurtma tortlar, retsept va ishlab chiqarish",
    accentBg: "bg-rose-500",
    accentText: "text-rose-400",
    accentRing: "ring-rose-500/40",
    accentGlow: "from-rose-500/20 via-pink-500/10 to-transparent",
    pillGradient: "from-rose-500 to-pink-600",
    icon: FiHeart,
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Qandolat do‘koni va sex nazorati",
        subtitle: "Vitrina sotuvi, maxsus tort buyurtmalari va kunlik ishlab chiqarish hajmi.",
        image: "/screenshots/bakery/dashboard.png",
        badge: "Dashboard",
        icon: FiGrid,
      },
      {
        id: "pos",
        label: "Shirinlik POS",
        title: "Dona va vazn (kg) bo‘yicha tezkor savdo",
        subtitle: "Pirojniy, tort va ichimliklarni rasmli vitrinadan bir tegishda chekka qo‘shish.",
        image: "/screenshots/bakery/pos.png",
        badge: "Shirinlik POS",
        icon: FiMonitor,
      },
      {
        id: "orders",
        label: "Maxsus buyurtmalar",
        title: "To‘y va tug‘ilgan kun tortlari nazorati",
        subtitle: "Oldindan to‘lov (avans), topshirish vaqti, bezak izohi va tayyorlik bosqichlari.",
        image: "/screenshots/bakery/bakery-orders.png",
        badge: "Buyurtmalar",
        icon: FiCheckCircle,
      },
      {
        id: "production",
        label: "Ishlab chiqarish",
        title: "Sexdan vitrinagacha partiya hisobi",
        subtitle: "Kunlik pishirilgan mahsulotlar, yaroqlilik muddati va filiallarga tarqatish.",
        image: "/screenshots/bakery/bakery-production.png",
        badge: "Sex / Partiya",
        icon: FiLayers,
      },
      {
        id: "recipes",
        label: "Retseptlar (Kalkulyatsiya)",
        title: "Har bir tortning aniq tannarxi",
        subtitle: "Un, shakar, krem va meva sarfi sotuv paytida ombordan avtomatik yechiladi.",
        image: "/screenshots/bakery/recipes.png",
        badge: "Retseptura",
        icon: FiBookOpen,
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Eng talabgir shirinliklar va foyda",
        subtitle: "Qaysi shirinlik ko‘proq daromad keltirayotgani va mavsumiy tahlil.",
        image: "/screenshots/bakery/statistics.png",
        badge: "Analitika",
        icon: FiBarChart2,
      },
      {
        id: "debts",
        label: "Qarzlar (Nasiya)",
        title: "Buyurtmalar bo‘yicha avans va qarzlar",
        subtitle: "Qisman to‘langan tort buyurtmalari, qoldiq summalar va to‘lovlar nazorati.",
        image: "/screenshots/bakery/debts.png",
        badge: "Qarzlar",
        icon: FiCreditCard,
      },
      {
        id: "customers",
        label: "Mijozlar (CRM)",
        title: "Buyurtmachilar bazasi va sodiq mijozlar",
        subtitle: "Doimiy buyurtma beruvchi mijozlar, xaridlar soni va umumiy savdo hajmi.",
        image: "/screenshots/bakery/customers.png",
        badge: "Mijozlar",
        icon: FiUsers,
      },
    ],
  },
};

const DIRECTION_ORDER: ShowcaseDirection[] = ["retail", "cafe", "auto", "bakery"];

interface DictatorShowcaseProps {
  theme: "dark" | "light";
  direction: ShowcaseDirection;
  onChangeDirection: (dir: ShowcaseDirection) => void;
}

export default function DictatorShowcase({
  theme,
  direction,
  onChangeDirection,
}: DictatorShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentDir = DIRECTION_DATA[direction] || DIRECTION_DATA.retail;
  const steps = currentDir.steps;
  const currentStepData = steps[activeStep] || steps[0];

  // Reset to step 0 when switching direction
  useEffect(() => {
    setActiveStep(0);
  }, [direction]);

  // Scroll listener for sticky track on desktop
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current || window.innerWidth < 1024) return;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.max(0, Math.min(totalScrollable, -rect.top));
      const progress = scrolled / totalScrollable;
      const nextStep = Math.min(
        steps.length - 1,
        Math.max(0, Math.floor(progress * steps.length * 0.999))
      );
      setActiveStep(nextStep);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [steps.length]);

  // Auto-play mode
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, steps.length]);

  const jumpToStep = useCallback(
    (index: number) => {
      setIsAutoPlaying(false);
      setActiveStep(index);
      if (!trackRef.current || window.innerWidth < 1024) return;
      const trackTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
      const totalScrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const targetProgress = (index + 0.15) / steps.length;
      const targetY = trackTop + totalScrollable * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [steps.length]
  );

  const isDark = theme === "dark";

  return (
    <section
      id="story"
      ref={trackRef}
      className={`relative lg:min-h-[480vh] py-12 lg:py-0 transition-colors duration-300 ${
        isDark ? "bg-[#090d16] text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Sticky Stage (locked on desktop while scrolling through 6 steps) */}
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Ambient Accent Glow */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-12 mx-auto h-72 w-[70%] rounded-full bg-gradient-to-b ${currentDir.accentGlow} blur-3xl opacity-60 transition-all duration-700`}
        />

        {/* Top Bar: 4 Business Directions Switcher */}
        <div className="relative z-10 flex flex-col items-center gap-4 mb-6">
          <div
            className={`inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border backdrop-blur-xl shadow-lg ${
              isDark
                ? "bg-slate-900/90 border-white/10"
                : "bg-white/90 border-slate-200"
            }`}
          >
            {DIRECTION_ORDER.map((dirKey) => {
              const cfg = DIRECTION_DATA[dirKey];
              const Icon = cfg.icon;
              const isSelected = direction === dirKey;
              return (
                <button
                  key={dirKey}
                  type="button"
                  onClick={() => onChangeDirection(dirKey)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isSelected
                      ? `bg-gradient-to-r ${cfg.pillGradient} text-white shadow-md scale-[1.02]`
                      : isDark
                        ? "text-slate-300 hover:text-white hover:bg-white/5"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{cfg.name}</span>
                </button>
              );
            })}
          </div>

          {/* Morphing Step Title & Subtitle (Dictator style) */}
          <div className="text-center max-w-3xl mx-auto min-h-[76px] flex flex-col items-center justify-center">
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                  isDark
                    ? "bg-white/10 text-slate-200"
                    : "bg-slate-200/80 text-slate-700"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${currentDir.accentBg}`} />
                {currentDir.name} • {activeStep + 1} / {steps.length}
              </span>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
                  isDark
                    ? "border-white/15 bg-white/5 hover:bg-white/10 text-slate-300"
                    : "border-slate-300 bg-white hover:bg-slate-100 text-slate-700"
                }`}
              >
                {isAutoPlaying ? (
                  <>
                    <FiPause className="w-3 h-3" /> To‘xtatish
                  </>
                ) : (
                  <>
                    <FiPlay className="w-3 h-3" /> Avto-ijro
                  </>
                )}
              </button>
            </div>

            <h2
              key={`${direction}-${currentStepData.id}-title`}
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight animate-[fadeSlideUp_0.38s_ease-out]"
            >
              {currentStepData.title}
            </h2>
            <p
              key={`${direction}-${currentStepData.id}-sub`}
              className={`mt-1 text-xs sm:text-sm lg:text-base max-w-2xl animate-[fadeSlideUp_0.45s_ease-out] ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {currentStepData.subtitle}
            </p>
          </div>
        </div>

        {/* Main Showcase Stage + Right Vertical Dots */}
        <div className="relative z-10 flex items-center gap-4 lg:gap-6 w-full">
          {/* Desktop / App Window Frame (.dsim style) */}
          <div
            className={`flex-1 rounded-2xl lg:rounded-3xl border overflow-hidden shadow-2xl transition-colors duration-300 ${
              isDark
                ? "bg-[#161b26] border-white/10 shadow-black/60"
                : "bg-white border-slate-200/90 shadow-slate-300/60"
            }`}
          >
            {/* macOS Window Titlebar */}
            <div
              className={`flex items-center justify-between px-4 py-2.5 border-b ${
                isDark
                  ? "bg-[#111622] border-white/10"
                  : "bg-slate-100/90 border-slate-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span
                  className={`ml-3 text-xs font-medium hidden sm:inline ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Shop-Admin POS — {currentDir.name} ({currentStepData.badge})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                  isDark
                    ? "text-slate-300 hover:bg-white/10"
                    : "text-slate-600 hover:bg-slate-200/70"
                }`}
                title="Kattalashtirib ko‘rish"
              >
                <FiMaximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Kattalashtirish</span>
              </button>
            </div>

            {/* Body: Left Animated Sidebar + Right Real Screenshot */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Sidebar (Desktop) / Horizontal Pills (Mobile) */}
              <div
                className={`lg:col-span-3 border-b lg:border-b-0 lg:border-r p-3 lg:p-4 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible ${
                  isDark
                    ? "bg-[#131824] border-white/10"
                    : "bg-slate-50/80 border-slate-200"
                }`}
              >
                <div className="hidden lg:block px-2 pb-2 mb-1 border-b border-white/5">
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Bo‘limlar
                  </p>
                </div>

                {/* Desktop animated sliding highlight pill container */}
                <div className="relative flex lg:flex-col gap-1.5 min-w-max lg:min-w-0">
                  {/* Sliding Pill (Desktop only) */}
                  <div
                    className={`hidden lg:block absolute left-0 right-0 h-11 rounded-xl bg-gradient-to-r ${currentDir.pillGradient} shadow-lg transition-transform duration-500 [transition-timing-function:cubic-bezier(0.3,1.2,0.4,1)] pointer-events-none`}
                    style={{
                      transform: `translateY(${activeStep * 50}px)`,
                    }}
                  />

                  {steps.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isActive = idx === activeStep;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => jumpToStep(idx)}
                        className={`relative z-10 flex items-center gap-2.5 px-3 py-2.5 lg:h-11 rounded-xl text-left text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                          isActive
                            ? `text-white lg:bg-transparent bg-gradient-to-r ${currentDir.pillGradient}`
                            : isDark
                              ? "text-slate-400 hover:text-white hover:bg-white/5"
                              : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                        }`}
                      >
                        <StepIcon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-white" : currentDir.accentText
                          }`}
                        />
                        <span className="truncate">{step.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Sidebar Bottom Hint */}
                <div
                  className={`hidden lg:flex mt-auto pt-4 px-2 flex-col gap-1 text-[11px] ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  <span>Sichqonchani pastga aylantiring</span>
                  <div className="w-full h-1 rounded-full bg-slate-700/30 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${currentDir.pillGradient} transition-all duration-300`}
                      style={{
                        width: `${((activeStep + 1) / steps.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Right Main Viewport: Real 1440x900 Screenshots */}
              <div
                className={`lg:col-span-9 relative aspect-[16/10] w-full overflow-hidden ${
                  isDark ? "bg-[#0c101a]" : "bg-slate-100"
                }`}
              >
                {steps.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <div
                      key={`${direction}-${step.id}`}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        isActive
                          ? "opacity-100 scale-100 translate-y-0 z-10"
                          : idx < activeStep
                            ? "opacity-0 scale-[0.98] -translate-y-2 z-0 pointer-events-none"
                            : "opacity-0 scale-[1.02] translate-y-2 z-0 pointer-events-none"
                      }`}
                    >
                      <img
                        src={step.image}
                        alt={`${currentDir.name} — ${step.label}`}
                        loading={idx === 0 ? "eager" : "lazy"}
                        className="w-full h-full object-cover object-top select-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Vertical Dots Navigation (.dots from Dictator) */}
          <div className="hidden lg:flex flex-col items-center gap-2.5 py-4">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  aria-label={`${step.label} bo‘limiga o‘tish`}
                  title={step.label}
                  className={`group relative flex items-center justify-center transition-all duration-300 ${
                    isActive ? "h-8 w-2.5" : "h-2.5 w-2.5 hover:scale-125"
                  }`}
                >
                  <span
                    className={`block w-full h-full rounded-full transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-b ${currentDir.pillGradient} shadow-md`
                        : isDark
                          ? "bg-white/25 group-hover:bg-white/60"
                          : "bg-slate-300 group-hover:bg-slate-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0f1420] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm font-semibold text-white">
                {currentDir.name} — {currentStepData.label}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <img
              src={currentStepData.image}
              alt={`${currentDir.name} — ${currentStepData.label}`}
              className="w-full h-auto max-h-[82vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
