"use client";

import React, { useEffect, useState } from "react";
import { FiMaximize2, FiX } from "react-icons/fi";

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
  const [stepIndex, setStepIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentDir = SHOWCASE_DIRS[direction] || SHOWCASE_DIRS.retail;
  const currentStep = currentDir.steps[stepIndex] || currentDir.steps[0];

  useEffect(() => {
    setStepIndex(0);
  }, [direction]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="space-y-8">
      {/* Direction Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E9ED] pb-4">
        {DIR_ORDER.map((dirKey) => {
          const active = direction === dirKey;
          return (
            <button
              key={dirKey}
              type="button"
              onClick={() => onDirectionChange(dirKey)}
              className={`px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                active
                  ? "bg-[#13A89E] text-white"
                  : "bg-[#F7F9FA] text-[#64748B] hover:text-[#172B3A] border border-[#E5E9ED]"
              }`}
            >
              {SHOWCASE_DIRS[dirKey].name}
            </button>
          );
        })}
      </div>

      {/* Main Split Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Module List */}
        <div className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {currentDir.steps.map((step, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`text-left px-3.5 py-2.5 rounded-[10px] text-[14px] whitespace-nowrap lg:whitespace-normal transition-colors duration-150 cursor-pointer border ${
                  active
                    ? "bg-[#EBF7F6] border-[#13A89E]/40 text-[#172B3A] font-semibold"
                    : "bg-white border-transparent text-[#64748B] hover:bg-[#F7F9FA] hover:text-[#172B3A]"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Right: Real Screenshot Frame */}
        <div className="lg:col-span-9 space-y-4">
          <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] overflow-hidden">
            {/* Minimal Window Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E9ED] bg-white">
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
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-medium text-[#64748B] hover:text-[#172B3A] hover:bg-[#F7F9FA] transition-colors cursor-pointer shrink-0"
              >
                <FiMaximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Kattalashtirish</span>
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden">
              <img
                key={`${direction}-${currentStep.id}`}
                src={currentStep.image}
                alt={`ShopAdmin ${currentDir.name} — ${currentStep.label}`}
                loading="lazy"
                className="w-full h-full object-cover object-top sa-fade-in"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div>
              <h3 className="text-[18px] font-semibold text-[#172B3A] tracking-[-0.01em]">
                {currentStep.title}
              </h3>
              <p className="text-[14px] text-[#64748B] mt-0.5">
                {currentStep.description}
              </p>
            </div>
            <span className="text-[13px] text-[#64748B] shrink-0">
              {stepIndex + 1} / {currentDir.steps.length}
            </span>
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
