"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FiBarChart2,
  FiBookOpen,
  FiCheckCircle,
  FiCreditCard,
  FiDollarSign,
  FiFileText,
  FiGrid,
  FiLayers,
  FiMaximize2,
  FiMonitor,
  FiPackage,
  FiShoppingBag,
  FiTrendingUp,
  FiUsers,
  FiX,
} from "react-icons/fi";

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: FiGrid,
  pos: FiMonitor,
  inventory: FiPackage,
  sales: FiShoppingBag,
  debts: FiCreditCard,
  customers: FiUsers,
  finance: FiDollarSign,
  statistics: FiTrendingUp,
  kitchen: FiLayers,
  "qr-menu": FiBookOpen,
  waiter: FiUsers,
  reports: FiBarChart2,
  orders: FiCheckCircle,
  production: FiLayers,
  recipes: FiFileText,
};

export type ShowcaseDirKey = "retail" | "cafe" | "bakery" | "auto";

interface ShowcaseStep {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

const SHOWCASE_DIRS: Record<
  ShowcaseDirKey,
  { name: string; steps: ShowcaseStep[] }
> = {
  retail: {
    name: "Do‘konlar",
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Kunlik savdo va ko‘rsatkichlar bir ekranda",
        description: "Tushum, cheklar soni va do‘kon faoliyati bo‘yicha asosiy ma’lumotlarni real vaqtda kuzating.",
        image: "/screenshots/retail/dashboard.png",
      },
      {
        id: "pos",
        label: "POS kassa",
        title: "Tezkor kassa va shtrix-kod orqali sotuv",
        description: "Naqd, karta va aralash to‘lovlarni qabul qiling, chek chop eting va navbatni tezlashtiring.",
        image: "/screenshots/retail/pos.png",
      },
      {
        id: "inventory",
        label: "Ombor va tovarlar",
        title: "Qoldiqlar va narxlarni tartibli boshqaring",
        description: "Tovar qoldig‘i, kirim-chiqim, shtrix-kod va kam qolgan mahsulotlar nazorati.",
        image: "/screenshots/retail/inventory.png",
      },
      {
        id: "sales",
        label: "Savdolar tarixi",
        title: "Har bir chek va qaytarishlar jurnali",
        description: "Sana, kassir va to‘lov turi bo‘yicha barcha savdolarni tez toping va tekshiring.",
        image: "/screenshots/retail/sales.png",
      },
      {
        id: "debts",
        label: "Nasiya va qarzlar",
        title: "Qarzdorlik va to‘lovlar hisobi",
        description: "Mijozlar nasiyasi, qisman to‘lovlar va umumiy qoldiq summalarni aniq yuriting.",
        image: "/screenshots/retail/debts.png",
      },
      {
        id: "customers",
        label: "Mijozlar bazasi",
        title: "Doimiy xaridorlar va xarid tarixi",
        description: "Har bir mijozning xaridlar soni, umumiy savdo hajmi va qarzdorligini ko‘ring.",
        image: "/screenshots/retail/customers.png",
      },
      {
        id: "finance",
        label: "Moliya",
        title: "Kassa qoldig‘i va xarajatlar nazorati",
        description: "Kirim, chiqim va ta’minotchilar bilan hisob-kitoblarni tartibga soling.",
        image: "/screenshots/retail/finance.png",
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Tovarlar kesimida savdo tahlili",
        description: "Eng ko‘p sotilgan mahsulotlar va savdo dinamikasini kuzatib boring.",
        image: "/screenshots/retail/statistics.png",
      },
    ],
  },
  cafe: {
    name: "Kafe va restoranlar",
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Zal va buyurtmalar holati",
        description: "Band stollar, faol buyurtmalar va kunlik kassa ko‘rsatkichlari bitta oynada.",
        image: "/screenshots/cafe/dashboard.png",
      },
      {
        id: "pos",
        label: "Kafe POS",
        title: "Buyurtmani qabul qilish va tasdiqlash",
        description: "Stol tanlash, taomlarni oshxonaga yuborish va hisobni tez yopish.",
        image: "/screenshots/cafe/pos.png",
      },
      {
        id: "kitchen",
        label: "Oshxona (KDS)",
        title: "Oshpazlar uchun buyurtmalar ekrani",
        description: "Yangi buyurtmalar tartibli ko‘rinadi, tayyor holatini bir bosishda belgilang.",
        image: "/screenshots/cafe/kitchen.png",
      },
      {
        id: "qr-menu",
        label: "QR-menyu",
        title: "Mehmonlar uchun elektron menyu",
        description: "Stoldagi QR-kod orqali rasmli menyuni ko‘rish va buyurtma yuborish.",
        image: "/screenshots/cafe/qr-menu.png",
      },
      {
        id: "waiter",
        label: "Ofitsiantlar",
        title: "Xodimlar va xizmat nazorati",
        description: "Har bir ofitsiantning buyurtmalari va ishlash ko‘rsatkichlari hisobi.",
        image: "/screenshots/cafe/waiter.png",
      },
      {
        id: "reports",
        label: "Hisobotlar",
        title: "Savdo va taomlar bo‘yicha hisobot",
        description: "Kunlik tushum, eng xaridorgir taomlar va smena yakuni.",
        image: "/screenshots/cafe/reports.png",
      },
      {
        id: "debts",
        label: "Nasiya va qarzlar",
        title: "Doimiy mijozlar va qarz hisobi",
        description: "Qarzga yopilgan buyurtmalar va to‘lov holatini boshqaring.",
        image: "/screenshots/cafe/debts.png",
      },
      {
        id: "customers",
        label: "Mijozlar bazasi",
        title: "Mehmonlar ro‘yxati va tarix",
        description: "Telefon raqami, tashriflar soni va buyurtmalar tarixi.",
        image: "/screenshots/cafe/customers.png",
      },
    ],
  },
  bakery: {
    name: "Qandolat va shirinliklar",
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Vitrina va sex faoliyati",
        description: "Kunlik sotuv, maxsus buyurtmalar va ishlab chiqarish jarayoni bir joyda.",
        image: "/screenshots/bakery/dashboard.png",
      },
      {
        id: "pos",
        label: "Shirinlik POS",
        title: "Dona va vazn bo‘yicha sotuv",
        description: "Tort va pishiriqlarni tez tanlang, vazn yoki dona bo‘yicha hisoblang.",
        image: "/screenshots/bakery/pos.png",
      },
      {
        id: "orders",
        label: "Maxsus buyurtmalar",
        title: "Tort buyurtmalari va avans nazorati",
        description: "Oldindan to‘lov, topshirish vaqti va buyurtma izohlarini saqlang.",
        image: "/screenshots/bakery/bakery-orders.png",
      },
      {
        id: "production",
        label: "Ishlab chiqarish",
        title: "Partiyalar va tayyor mahsulotlar",
        description: "Sexda tayyorlangan mahsulotlar va yaroqlilik muddatini kuzating.",
        image: "/screenshots/bakery/bakery-production.png",
      },
      {
        id: "recipes",
        label: "Retseptlar",
        title: "Xomashyo sarfi va kalkulyatsiya",
        description: "Har bir mahsulot tarkibi va tannarxini aniq hisoblab boring.",
        image: "/screenshots/bakery/recipes.png",
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Mahsulotlar kesimida tahlil",
        description: "Qaysi shirinlik ko‘proq sotilayotganini aniqlang.",
        image: "/screenshots/bakery/statistics.png",
      },
      {
        id: "debts",
        label: "Nasiya va qarzlar",
        title: "Qisman to‘langan buyurtmalar",
        description: "Avansdan qolgan summa va to‘lovlarni nazorat qiling.",
        image: "/screenshots/bakery/debts.png",
      },
      {
        id: "customers",
        label: "Mijozlar bazasi",
        title: "Buyurtmachilar va xarid tarixi",
        description: "Doimiy mijozlar va ularning buyurtmalarini bir joyda yuriting.",
        image: "/screenshots/bakery/customers.png",
      },
    ],
  },
  auto: {
    name: "Boshqa / Avto ehtiyot qismlar",
    steps: [
      {
        id: "dashboard",
        label: "Boshqaruv paneli",
        title: "Savdo va ombor ko‘rsatkichlari",
        description: "Kunlik tushum, buyurtmalar va ehtiyot qismlar qoldig‘i haqida umumiy ko‘rinish.",
        image: "/screenshots/auto/dashboard.png",
      },
      {
        id: "pos",
        label: "Zapchast POS",
        title: "Chakana, usta va ulgurji narxlar",
        description: "Artikul, OEM va VIN kod bo‘yicha tez toping va mos narx turini tanlang.",
        image: "/screenshots/auto/pos.png",
      },
      {
        id: "inventory",
        label: "Ombor va polka",
        title: "Har bir detalning aniq manzili",
        description: "Stellaj, polka, brend va qoldiq bo‘yicha tartibli ombor hisobi.",
        image: "/screenshots/auto/inventory.png",
      },
      {
        id: "sales",
        label: "Savdolar tarixi",
        title: "Barcha cheklar va qaytarishlar",
        description: "Mijoz va ustalarga sotilgan qismlar tarixini tez ko‘ring.",
        image: "/screenshots/auto/sales.png",
      },
      {
        id: "debts",
        label: "Nasiya va qarzlar",
        title: "Ustalar va xaridorlar qarzdorligi",
        description: "Nasiyaga berilgan mahsulotlar va qoldiq summalarni boshqaring.",
        image: "/screenshots/auto/debts.png",
      },
      {
        id: "customers",
        label: "Mijozlar bazasi",
        title: "Xaridorlar va hamkor ustalar",
        description: "Har bir mijozning xarid hajmi va narx toifasini saqlang.",
        image: "/screenshots/auto/customers.png",
      },
      {
        id: "statistics",
        label: "Statistika",
        title: "Brendlar va toifalar tahlili",
        description: "Mahsulotlar aylanmasi va savdo ko‘rsatkichlarini baholang.",
        image: "/screenshots/auto/statistics.png",
      },
      {
        id: "reports",
        label: "Hisobotlar",
        title: "Kunlik va oylik hisobotlar",
        description: "Smena yakuni, tushum va foyda bo‘yicha tayyor hisobotlar.",
        image: "/screenshots/auto/reports.png",
      },
    ],
  },
};

const DIR_ORDER: ShowcaseDirKey[] = ["retail", "cafe", "bakery", "auto"];

interface ProductShowcaseProps {
  direction: ShowcaseDirKey;
  onDirectionChange: (dir: ShowcaseDirKey) => void;
}

export default function ProductShowcase({
  direction,
  onDirectionChange,
}: ProductShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentDir = SHOWCASE_DIRS[direction] || SHOWCASE_DIRS.retail;
  const steps = currentDir.steps;
  const currentStep = steps[stepIndex] || steps[0];

  useEffect(() => {
    setStepIndex(0);
  }, [direction]);

  // Smooth rAF-throttled scroll-driven step switching (desktop lg+)
  useEffect(() => {
    const updateFromScroll = () => {
      rafRef.current = null;
      if (!trackRef.current || window.innerWidth < 1024) return;
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const next = Math.min(steps.length - 1, Math.floor(progress * steps.length * 0.999));
      setStepIndex((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateFromScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [steps.length]);

  const jumpToStep = useCallback(
    (idx: number) => {
      setStepIndex(idx);
      if (!trackRef.current || window.innerWidth < 1024) return;
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const targetY = top + scrollable * ((idx + 0.15) / steps.length);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [steps.length]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <div ref={trackRef} className="relative lg:min-h-[380vh]">
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center py-6 lg:py-8">
        {/* Heading */}
        <div className="max-w-2xl mb-6">
          <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
            Tizim ko‘rinishi
          </p>
          <h2 className="mt-1.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
            Haqiqiy interfeys bilan tanishing
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#64748B]">
            Sahifani pastga aylantiring — bo‘limlar va ekranlar avtomatik almashadi.
          </p>
        </div>

        {/* Direction Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E9ED] pb-4 mb-6">
          {DIR_ORDER.map((dirKey) => {
            const active = direction === dirKey;
            return (
              <button
                key={dirKey}
                type="button"
                onClick={() => onDirectionChange(dirKey)}
                className={`px-4 py-2 rounded-[10px] text-[13.5px] font-medium transition-colors duration-150 cursor-pointer border ${
                  active
                    ? "bg-[#13A89E] border-[#13A89E] text-white"
                    : "bg-white text-[#64748B] hover:text-[#172B3A] border-[#E5E9ED]"
                }`}
              >
                {SHOWCASE_DIRS[dirKey].name}
              </button>
            );
          })}
        </div>

        {/* Main Split Stage + Vertical Progress Dots */}
        <div className="flex items-center gap-4">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Animated Sidebar List */}
            <div className="lg:col-span-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {steps.map((step, idx) => {
                const active = idx === stepIndex;
                const StepIcon = STEP_ICONS[step.id] || FiGrid;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => jumpToStep(idx)}
                    className={`flex items-center gap-2.5 text-left px-3.5 py-2.5 rounded-[10px] text-[13.5px] whitespace-nowrap lg:whitespace-normal transition-all duration-200 cursor-pointer border ${
                      active
                        ? "bg-[#EBF7F6] border-[#13A89E]/45 text-[#172B3A] font-semibold translate-x-0.5"
                        : "bg-white border-transparent text-[#64748B] hover:bg-white hover:text-[#172B3A]"
                    }`}
                  >
                    <StepIcon
                      className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                        active ? "text-[#13A89E]" : "text-[#94A3B8]"
                      }`}
                    />
                    <span>{step.label}</span>
                  </button>
                );
              })}

              {/* Scroll progress bar (desktop) */}
              <div className="hidden lg:block mt-4 px-1">
                <div className="flex items-center justify-between text-[11.5px] text-[#64748B] mb-1.5">
                  <span>Jarayon</span>
                  <span>
                    {stepIndex + 1} / {steps.length}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-[#E5E9ED] overflow-hidden">
                  <div
                    className="h-full bg-[#13A89E] transition-all duration-300 ease-out"
                    style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Cross-fading Real Screenshot Frame */}
            <div className="lg:col-span-9 space-y-3.5">
              <div className="rounded-2xl border border-[#E5E9ED] bg-white overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E9ED] bg-[#F7F9FA]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    </span>
                    <span className="text-[12px] text-[#64748B] truncate ml-2">
                      ShopAdmin — {currentDir.name} / {currentStep.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-medium text-[#64748B] hover:text-[#172B3A] hover:bg-white transition-colors cursor-pointer shrink-0"
                  >
                    <FiMaximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Kattalashtirish</span>
                  </button>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden">
                  {steps.map((step, idx) => {
                    const active = idx === stepIndex;
                    return (
                      <div
                        key={`${direction}-${step.id}`}
                        className={`absolute inset-0 transform-gpu transition-all duration-300 ease-out ${
                          active
                            ? "opacity-100 scale-100 z-10"
                            : "opacity-0 scale-[0.99] z-0 pointer-events-none"
                        }`}
                      >
                        <img
                          src={step.image}
                          alt={`ShopAdmin ${currentDir.name} — ${step.label}`}
                          loading={idx === 0 ? "eager" : "lazy"}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div key={`${direction}-${currentStep.id}`} className="sa-fade-up">
                  <h3 className="text-[17px] font-semibold text-[#172B3A] tracking-[-0.01em]">
                    {currentStep.title}
                  </h3>
                  <p className="text-[13.5px] text-[#64748B] mt-0.5">
                    {currentStep.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Dots */}
          <div className="hidden xl:flex flex-col items-center gap-2">
            {steps.map((step, idx) => {
              const active = idx === stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  aria-label={`${step.label} bo‘limiga o‘tish`}
                  title={step.label}
                  className={`rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? "w-2 h-6 bg-[#13A89E]"
                      : "w-2 h-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[110] bg-[#172B3A]/75 backdrop-blur-sm flex items-center justify-center p-4 sa-fade-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full bg-white rounded-2xl border border-[#E5E9ED] overflow-hidden sa-modal-in"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E9ED]">
              <span className="text-[14px] font-semibold text-[#172B3A]">
                {currentDir.name} — {currentStep.label}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Yopish"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#172B3A] hover:bg-[#F7F9FA] cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <img
              src={currentStep.image}
              alt={`ShopAdmin ${currentDir.name} — ${currentStep.label}`}
              className="w-full h-auto max-h-[82vh] object-contain bg-[#F7F9FA]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
