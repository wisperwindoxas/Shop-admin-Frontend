"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheck,
  FiCoffee,
  FiCreditCard,
  FiDownload,
  FiGrid,
  FiLayers,
  FiMonitor,
  FiPackage,
  FiPieChart,
  FiShield,
  FiShoppingBag,
  FiSmartphone,
  FiTag,
  FiTool,
  FiUsers,
  FiWifiOff,
  FiGitBranch,
} from "react-icons/fi";
import { FaAndroid, FaApple, FaWindows } from "react-icons/fa";
import { GiCakeSlice } from "react-icons/gi";
import { DIRECTION_PLANS, BusinessDirection as PlanDirection } from "@/config/plans";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductShowcase, { ShowcaseDirKey } from "@/components/ProductShowcase";
import LeadModal, { LeadBusinessType, LeadPlanType } from "@/components/LeadModal";

interface DirectionCardItem {
  id: ShowcaseDirKey;
  title: string;
  description: string;
  points: string[];
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BUSINESS_DIRECTIONS: DirectionCardItem[] = [
  {
    id: "retail",
    title: "Do‘konlar",
    description:
      "Oziq-ovqat, maishiy texnika, kiyim va chakana savdo nuqtalari uchun tezkor kassa va ombor hisobi.",
    points: [
      "Shtrix-kod skaner orqali tezkor sotuv",
      "Elektron tarozi bilan vaznli savdo",
      "Nasiya daftari va qoldiq nazorati",
    ],
    href: "/do-kon-uchun-pos",
    icon: FiShoppingBag,
  },
  {
    id: "cafe",
    title: "Kafe va restoranlar",
    description:
      "Umumiy ovqatlanish joylari uchun stollar boshqaruvi, oshxona buyurtmalari va QR-menyu.",
    points: [
      "Zallar va stollar bo‘yicha buyurtmalar",
      "Oshxona ekrani (KDS) va chek chop etish",
      "Ofitsiantlar va xizmat haqi hisobi",
    ],
    href: "/kafe-restoran-uchun-pos",
    icon: FiCoffee,
  },
  {
    id: "bakery",
    title: "Qandolat va shirinlik do‘konlari",
    description:
      "Pishiriq va tort do‘konlari uchun maxsus buyurtmalar, avans to‘lovi va retseptura hisobi.",
    points: [
      "Dona va gramm bo‘yicha sotish",
      "Maxsus tort buyurtmalari va avans",
      "Xomashyo sarfi va sex partiyalari",
    ],
    href: "/shirinliklar-uchun-hisob",
    icon: GiCakeSlice,
  },
  {
    id: "auto",
    title: "Boshqa savdo va xizmat ko‘rsatish bizneslari",
    description:
      "Avto ehtiyot qismlari, xo‘jalik mollari va bir nechta narx turida ishlaydigan savdo nuqtalari uchun.",
    points: [
      "Artikul, OEM va VIN kod bo‘yicha qidiruv",
      "Chakana, usta va ulgurji narx darajalari",
      "Ombor stellaj va polka manzili hisobi",
    ],
    icon: FiTool,
  },
];

const FEATURE_MODULES = [
  {
    title: "POS kassa",
    description: "Tezkor savdo oynasi, naqd, karta va aralash to‘lovlar hamda chek chiqarish.",
    icon: FiMonitor,
  },
  {
    title: "Ombor boshqaruvi",
    description: "Kirim-chiqim hujjatlari, inventarizatsiya va haqiqiy tovar qoldiqlarini nazorat qilish.",
    icon: FiPackage,
  },
  {
    title: "Tovarlar va kategoriyalar",
    description: "Mahsulotlarni guruhlash, narxlar, o‘lchov birliklari va shtrix-kodlarni tartibli yuritish.",
    icon: FiTag,
  },
  {
    title: "Mijozlar bazasi",
    description: "Xaridorlar kontaktlari, xaridlar tarixi va umumiy savdo hajmini bir joyda saqlash.",
    icon: FiUsers,
  },
  {
    title: "Nasiya va qarzdorlik",
    description: "Mijozlar qarzlari, qisman to‘lovlar va qoldiq summalar bo‘yicha aniq hisob-kitob.",
    icon: FiCreditCard,
  },
  {
    title: "Xodimlar va rollar",
    description: "Kassir, omborchi va boshqaruvchilar uchun alohida kirish huquqlari va nazorat.",
    icon: FiShield,
  },
  {
    title: "Moliyaviy hisobotlar",
    description: "Kassa qoldig‘i, xarajatlar, ta’minotchilar bilan hisob-kitob va sof foyda hisobi.",
    icon: FiPieChart,
  },
  {
    title: "Savdo statistikasi",
    description: "Kunlik va oylik tushum, eng ko‘p sotilgan tovarlar va savdo dinamikasi tahlili.",
    icon: FiBarChart2,
  },
  {
    title: "Filiallar boshqaruvi",
    description: "Bir nechta savdo nuqtasi va omborlarning qoldiq hamda savdolarini yagona tizimda ko‘rish.",
    icon: FiGitBranch,
  },
  {
    title: "Skaner va tarozi integratsiyasi",
    description: "USB shtrix-kod skanerlar, chek printerlari va elektron tarozilar bilan ishlash.",
    icon: FiLayers,
  },
  {
    title: "Oflayn ishlash",
    description: "Internet uzilganda ham savdo to‘xtamaydi, aloqa tiklanganda ma’lumotlar sinxronlanadi.",
    icon: FiWifiOff,
  },
];

const PRICING_TABS: Array<{ id: PlanDirection; label: string }> = [
  { id: "retail", label: "Do‘konlar" },
  { id: "cafe", label: "Kafe va restoranlar" },
  { id: "sweets", label: "Qandolat va shirinlik" },
  { id: "auto", label: "Avto ehtiyot qismlar" },
];

export default function LandingPage() {
  const [showcaseDir, setShowcaseDir] = useState<ShowcaseDirKey>("retail");
  const [pricingDir, setPricingDir] = useState<PlanDirection>("retail");

  const [leadOpen, setLeadOpen] = useState(false);
  const [leadBiz, setLeadBiz] = useState<LeadBusinessType>("retail");
  const [leadPlan, setLeadPlan] = useState<LeadPlanType>("standard");

  const currentPricing = DIRECTION_PLANS[pricingDir];

  const openLeadModal = (
    biz: LeadBusinessType = "retail",
    plan: LeadPlanType = "standard"
  ) => {
    setLeadBiz(biz);
    setLeadPlan(plan);
    setLeadOpen(true);
  };

  const mapPlanDirToLead = (dir: PlanDirection): LeadBusinessType => {
    if (dir === "sweets") return "bakery";
    return dir;
  };

  const handleSelectDirectionCard = (dir: ShowcaseDirKey) => {
    setShowcaseDir(dir);
    const el = document.getElementById("showcase");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <SiteHeader onOpenRegister={() => openLeadModal("retail", "standard")} />

      <main>
        {/* HERO SECTION */}
        <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#E5E9ED]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center sa-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E5E9ED] bg-[#F7F9FA] text-[12px] font-medium text-[#64748B] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#13A89E]" aria-hidden="true" />
                Yagona savdo va boshqaruv tizimi
              </div>

              <h1 className="text-[36px] sm:text-[52px] lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.1] text-[#172B3A]">
                Biznesingizni boshqarish endi osonroq.
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#64748B] max-w-2xl mx-auto">
                Savdo, ombor, moliya va xodimlar nazorati — barchasi yagona boshqaruv tizimida.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openLeadModal("retail", "standard")}
                  className="sa-btn-primary w-full sm:w-auto px-6 h-12 text-[15px] cursor-pointer"
                >
                  Bepul sinab ko‘rish
                  <FiArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#showcase"
                  className="sa-btn-secondary w-full sm:w-auto px-6 h-12 text-[15px]"
                >
                  Tizimni ko‘rish
                </a>
              </div>
            </div>

            {/* Real ShopAdmin Dashboard Preview */}
            <div className="mt-14 sm:mt-16 rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-2 sm:p-3 sa-fade-up">
              <div className="rounded-xl border border-[#E5E9ED] bg-white overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#E5E9ED] bg-[#F7F9FA]">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                  </span>
                  <span className="text-[12px] text-[#64748B] ml-2">
                    shop-admin.uz — Boshqaruv paneli
                  </span>
                </div>
                <div className="aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden">
                  <img
                    src="/screenshots/retail/dashboard.png"
                    alt="ShopAdmin boshqaruv paneli haqiqiy interfeysi"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BIZNES YO‘NALISHLARI */}
        <section id="directions" className="py-20 sm:py-24 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Biznes yo‘nalishlari
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
                Har bir soha uchun moslashtirilgan ish jarayoni
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#64748B] leading-relaxed">
                O‘z biznesingiz turini tanlang — kassa, ombor va hisobotlar shu sohaga xos tartibda ishlaydi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BUSINESS_DIRECTIONS.map((dir) => {
                const Icon = dir.icon;
                return (
                  <article
                    key={dir.id}
                    className="sa-card sa-card-interactive p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-[20px] font-semibold text-[#172B3A] tracking-[-0.015em]">
                        {dir.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
                        {dir.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {dir.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#172B3A]">
                            <FiCheck className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E5E9ED] flex items-center justify-between gap-3">
                      {dir.href ? (
                        <Link
                          href={dir.href}
                          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#13A89E] hover:text-[#0F8E85] transition-colors"
                        >
                          Batafsil ma’lumot
                          <FiArrowRight className="w-4 h-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSelectDirectionCard(dir.id)}
                          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#13A89E] hover:text-[#0F8E85] transition-colors cursor-pointer"
                        >
                          Interfeysni ko‘rish
                          <FiArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSelectDirectionCard(dir.id)}
                        className="text-[13px] font-medium text-[#64748B] hover:text-[#172B3A] transition-colors cursor-pointer"
                      >
                        Skrinshotlar
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* TIZIM KO‘RINISHI (REAL SCREENSHOTS) */}
        <section
          id="showcase"
          className="py-20 sm:py-24 bg-[#F7F9FA] border-y border-[#E5E9ED] scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Tizim ko‘rinishi
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
                Haqiqiy interfeys bilan tanishing
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#64748B] leading-relaxed">
                Har bir bo‘limning ishchi holatdagi skrinshotlari — yo‘nalish va modulni tanlab ko‘ring.
              </p>
            </div>

            <ProductShowcase
              direction={showcaseDir}
              onDirectionChange={setShowcaseDir}
            />
          </div>
        </section>

        {/* IMKONIYATLAR (11 MODULES) */}
        <section id="features" className="py-20 sm:py-24 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Imkoniyatlar
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
                Kundalik boshqaruv uchun zarur modullar
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#64748B] leading-relaxed">
                Savdo nuqtasidan tortib moliyaviy hisobotlargacha — barcha asosiy jarayonlar bitta tizimda jamlangan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURE_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="sa-card sa-card-interactive p-6"
                  >
                    <div className="w-10 h-10 rounded-[10px] bg-[#F7F9FA] border border-[#E5E9ED] text-[#13A89E] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#172B3A]">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                      {mod.description}
                    </p>
                  </div>
                );
              })}

              {/* Guide Link Card */}
              <Link
                href="/guide"
                className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-6 flex flex-col justify-between hover:border-[#13A89E] transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center mb-4">
                    <FiGrid className="w-5 h-5" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#172B3A]">
                    To‘liq qo‘llanma
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                    Tizimni sozlash, qurilmalarni ulash va ishlash bo‘yicha bosqichma-bosqich ko‘rsatmalar.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#13A89E]">
                  Qo‘llanmani ochish
                  <FiArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* TARIFLAR */}
        <section
          id="pricing"
          className="py-20 sm:py-24 bg-[#F7F9FA] border-y border-[#E5E9ED] scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                  Tariflar
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
                  Shaffof va tushunarli narxlar
                </h2>
                <p className="mt-3 text-[15px] text-[#64748B]">
                  Har bir biznes yo‘nalishi alohida tariflanadi. Boshlash uchun 14 kunlik bepul sinov mavjud.
                </p>
              </div>
              <Link
                href="/narxlar"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#13A89E] hover:text-[#0F8E85] shrink-0"
              >
                Batafsil taqqoslash jadvali
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Direction switcher */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {PRICING_TABS.map((tab) => {
                const active = pricingDir === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPricingDir(tab.id)}
                    className={`px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer border ${
                      active
                        ? "bg-[#172B3A] border-[#172B3A] text-white"
                        : "bg-white border-[#E5E9ED] text-[#64748B] hover:text-[#172B3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[currentPricing.basic, currentPricing.standard].map((plan) => {
                const isRecommended = Boolean(plan.recommended);
                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between border transition-colors ${
                      isRecommended
                        ? "border-[#13A89E] ring-1 ring-[#13A89E]/20"
                        : "border-[#E5E9ED]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-[20px] font-bold text-[#172B3A]">
                          {plan.name}
                        </h3>
                        {isRecommended ? (
                          <span className="px-2.5 py-1 rounded-full bg-[#EBF7F6] text-[#13A89E] text-[12px] font-semibold">
                            Tavsiya etiladi
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-[#F7F9FA] text-[#64748B] text-[12px] font-medium border border-[#E5E9ED]">
                            {plan.posLimit}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                        {plan.description}
                      </p>

                      <div className="mt-6 pb-6 border-b border-[#E5E9ED]">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[36px] font-bold tracking-[-0.03em] text-[#172B3A]">
                            {plan.priceFormatted}
                          </span>
                          <span className="text-[14px] text-[#64748B]">
                            {plan.period}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#64748B] mt-1">
                          {plan.posLimit} • {currentPricing.title}
                        </p>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-[14px] text-[#172B3A]">
                            <FiCheck className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openLeadModal(mapPlanDirToLead(pricingDir), plan.id)}
                      className={`mt-8 w-full h-11 text-[14px] cursor-pointer ${
                        isRecommended ? "sa-btn-primary" : "sa-btn-secondary"
                      }`}
                    >
                      14 kun bepul ulanish
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* YUKLAB OLISH */}
        <section id="download" className="py-20 sm:py-24 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Yuklab olish
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.2] text-[#172B3A]">
                Barcha qurilmalarda ishlaydi
              </h2>
              <p className="mt-3 text-[15px] text-[#64748B]">
                Kompyuter, monoblok, planshet yoki telefon uchun o‘zingizga mos ilovani o‘rnating.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Windows */}
              <div className="sa-card p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FA] border border-[#E5E9ED] text-[#172B3A] flex items-center justify-center mb-5">
                    <FaWindows className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#172B3A]">Windows</h3>
                  <p className="mt-1.5 text-[14px] text-[#64748B] leading-relaxed">
                    Windows 10 va 11 (64-bit) kompyuter hamda monobloklar uchun kassa dasturi.
                  </p>
                </div>
                <div className="mt-6 space-y-2.5">
                  <a
                    href="http://189.74.99.97/uploads/Shop-Admin.uz_POS_Setup.exe"
                    download="Shop-Admin.uz_POS_Setup.exe"
                    className="sa-btn-primary w-full h-11 text-[14px]"
                  >
                    <FiDownload className="w-4 h-4" />
                    Yuklab olish (.exe)
                  </a>
                  <p className="text-[12px] text-[#64748B] text-center">v0.1.24</p>
                </div>
              </div>

              {/* Android */}
              <div className="sa-card p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FA] border border-[#E5E9ED] text-[#172B3A] flex items-center justify-center mb-5">
                    <FaAndroid className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#172B3A]">Android</h3>
                  <p className="mt-1.5 text-[14px] text-[#64748B] leading-relaxed">
                    Telefon va planshetlarda savdo qilish, skanerlash va hisobotlarni kuzatish uchun.
                  </p>
                </div>
                <div className="mt-6 space-y-2.5">
                  <a
                    href="https://play.google.com/store/apps/details?id=uz.kelishamizgroup.shop.admin&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sa-btn-primary w-full h-11 text-[14px]"
                  >
                    <FaAndroid className="w-4 h-4" />
                    Google Play
                  </a>
                  <a
                    href="http://189.74.99.97/uploads/Shop-Admin.uz_Mobile.apk"
                    download="Shop-Admin.uz_Mobile.apk"
                    className="sa-btn-secondary w-full h-11 text-[14px]"
                  >
                    <FiSmartphone className="w-4 h-4" />
                    Yuklab olish (.apk)
                  </a>
                </div>
              </div>

              {/* macOS & iOS */}
              <div className="sa-card p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F9FA] border border-[#E5E9ED] text-[#172B3A] flex items-center justify-center mb-5">
                    <FaApple className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#172B3A]">macOS va iOS</h3>
                  <p className="mt-1.5 text-[14px] text-[#64748B] leading-relaxed">
                    MacBook, iMac uchun DMG ilova hamda iPhone va iPad uchun App Store ilovasi.
                  </p>
                </div>
                <div className="mt-6 space-y-2.5">
                  <a
                    href="http://189.74.99.97/uploads/Shop-Admin.uz_POS.dmg"
                    download="Shop-Admin.uz_POS.dmg"
                    className="sa-btn-secondary w-full h-11 text-[14px]"
                  >
                    <FiDownload className="w-4 h-4" />
                    macOS (.dmg)
                  </a>
                  <a
                    href="https://apps.apple.com/ci/app/admin-shop/id6840893995"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sa-btn-primary w-full h-11 text-[14px]"
                  >
                    <FaApple className="w-4 h-4" />
                    App Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="pb-20 sm:pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#172B3A]">
                  Ishni bugundan tartibli boshlang
                </h2>
                <p className="mt-2 text-[15px] text-[#64748B]">
                  14 kun davomida tizim imkoniyatlarini bepul sinab ko‘ring. Mutaxassislarimiz sozlashda yordam beradi.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openLeadModal("retail", "standard")}
                  className="sa-btn-primary px-6 h-12 text-[15px] cursor-pointer"
                >
                  Bepul sinab ko‘rish
                </button>
                <Link
                  href="/aloqa"
                  className="sa-btn-secondary px-6 h-12 text-[15px]"
                >
                  Bog‘lanish
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        defaultBusinessType={leadBiz}
        defaultPlan={leadPlan}
        basicPrice={currentPricing.basic.priceFormatted}
        standardPrice={currentPricing.standard.priceFormatted}
      />
    </div>
  );
}
