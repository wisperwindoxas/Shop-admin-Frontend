"use client";

import React, { useState } from "react";
import { DIRECTION_PLANS, BusinessDirection } from "@/config/plans";
import { FiCheck, FiX, FiArrowRight, FiInfo } from "react-icons/fi";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LeadModal, { LeadBusinessType, LeadPlanType } from "@/components/LeadModal";

const DIRECTION_TABS: Array<{ id: BusinessDirection; label: string }> = [
  { id: "retail", label: "Do‘konlar" },
  { id: "cafe", label: "Kafe va restoranlar" },
  { id: "sweets", label: "Qandolat va shirinlik" },
  { id: "auto", label: "Avto ehtiyot qismlar" },
];

export default function PricingPage() {
  const [direction, setDirection] = useState<BusinessDirection>("retail");
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadPlan, setLeadPlan] = useState<LeadPlanType>("standard");

  const currentSet = DIRECTION_PLANS[direction];

  const comparisonData: Record<
    BusinessDirection,
    Array<{ name: string; basic: string | boolean; standard: string | boolean }>
  > = {
    retail: [
      { name: "Savdo nuqtalari (kassalar soni)", basic: "1 ta kassa", standard: "3 tagacha kassa" },
      { name: "Cheksiz tovarlar va shtrix-kodlar", basic: true, standard: true },
      { name: "Oflayn rejim va chek chop etish", basic: true, standard: true },
      { name: "Shtrix-kod skaner (USB / Bluetooth)", basic: true, standard: true },
      { name: "Kassa smenasi (ochish/yopish, Z-hisobot)", basic: true, standard: true },
      { name: "Omborxona qoldiqlari va tannarx hisobi", basic: true, standard: true },
      { name: "Nasiya (qarz) daftari + eslatmalar", basic: false, standard: true },
      { name: "Elektron tarozi integratsiyasi", basic: false, standard: true },
      { name: "Inventarizatsiya va kamomad nazorati", basic: false, standard: true },
      { name: "Ta’minotchilar va xaridlar", basic: false, standard: true },
      { name: "Telegram bot hisobotlari", basic: false, standard: true },
      { name: "14 kunlik bepul sinov", basic: true, standard: true },
    ],
    cafe: [
      { name: "Terminallar va planshetlar soni", basic: "1 ta terminal", standard: "3 tagacha kassa / planshet" },
      { name: "Tezkor kassa savdosi va chek chiqarish", basic: true, standard: true },
      { name: "Oflayn rejimda buyurtma olish", basic: true, standard: true },
      { name: "Taomlar menyusi va rasmlari", basic: true, standard: true },
      { name: "Xodimlar PIN kodi himoyasi", basic: true, standard: true },
      { name: "Stollar xaritasi va zallar", basic: false, standard: true },
      { name: "Oshxona KDS ekrani va chek printeri", basic: false, standard: true },
      { name: "QR-menyu boshqaruvi", basic: false, standard: true },
      { name: "Xizmat haqi (%) hisobi", basic: false, standard: true },
      { name: "Taom retseptlari (tex-karta)", basic: false, standard: true },
      { name: "Telegram bot hisobotlari", basic: false, standard: true },
      { name: "14 kunlik bepul sinov", basic: true, standard: true },
    ],
    sweets: [
      { name: "Savdo nuqtalari (kassalar soni)", basic: "1 ta kassa", standard: "3 tagacha kassa" },
      { name: "Pishiriq va shirinliklar katalogi", basic: true, standard: true },
      { name: "Oflayn rejim va chek chop etish", basic: true, standard: true },
      { name: "Kassa smenasi va kunlik hisobot", basic: true, standard: true },
      { name: "Vizual shirinliklar POS oynasi", basic: false, standard: true },
      { name: "Elektron tarozi bilan vaznli savdo", basic: false, standard: true },
      { name: "Maxsus tort buyurtmalari", basic: false, standard: true },
      { name: "Oldindan to‘lov (avans) hisobi", basic: false, standard: true },
      { name: "Sex partiyalari va yaroqlilik nazorati", basic: false, standard: true },
      { name: "Retseptura (kalkulyatsiya)", basic: false, standard: true },
      { name: "Telegram bot hisobotlari", basic: false, standard: true },
      { name: "14 kunlik bepul sinov", basic: true, standard: true },
    ],
    auto: [
      { name: "Savdo nuqtalari (kassalar soni)", basic: "1 ta kassa", standard: "3 tagacha kassa" },
      { name: "Artikul, OEM va shtrix-kod qidiruvi", basic: true, standard: true },
      { name: "Oflayn rejim va chek chop etish", basic: true, standard: true },
      { name: "Ombor stellaj va polka manzili", basic: true, standard: true },
      { name: "Kassa smenasi va Z-hisobot", basic: true, standard: true },
      { name: "VIN-kod va model bo‘yicha moslik", basic: false, standard: true },
      { name: "Chakana, usta (STO) va ulgurji narxlar", basic: false, standard: true },
      { name: "Ustalar bonusi va nasiya hisobi", basic: false, standard: true },
      { name: "Analog va original qismlarni bog‘lash", basic: false, standard: true },
      { name: "Telegram bot hisobotlari", basic: false, standard: true },
      { name: "14 kunlik bepul sinov", basic: true, standard: true },
    ],
  };

  const leadBiz: LeadBusinessType = direction === "sweets" ? "bakery" : direction;

  const openModal = (plan: LeadPlanType) => {
    setLeadPlan(plan);
    setLeadOpen(true);
  };

  const renderCell = (val: string | boolean) => {
    if (typeof val === "boolean") {
      return val ? (
        <FiCheck className="w-4 h-4 text-[#13A89E] mx-auto" />
      ) : (
        <FiX className="w-4 h-4 text-[#CBD5E1] mx-auto" />
      );
    }
    return <span className="text-[13px] font-medium text-[#172B3A]">{val}</span>;
  };

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <SiteHeader onOpenRegister={() => openModal("standard")} />

      <main className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Heading */}
          <div className="max-w-2xl mb-10">
            <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
              Tariflar va narxlar
            </p>
            <h1 className="mt-2 text-[32px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.15]">
              Biznesingiz hajmiga mos tarifni tanlang
            </h1>
            <p className="mt-3 text-[16px] text-[#64748B]">
              Har bir yo‘nalish alohida tariflanadi. Boshlash uchun 14 kunlik bepul sinov taqdim etiladi.
            </p>
          </div>

          {/* Direction Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {DIRECTION_TABS.map((tab) => {
              const active = direction === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDirection(tab.id)}
                  className={`px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#13A89E] border-[#13A89E] text-white"
                      : "bg-[#F7F9FA] border-[#E5E9ED] text-[#64748B] hover:text-[#172B3A]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mb-10 inline-flex items-start gap-2.5 px-4 py-3 rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] text-[13px] text-[#64748B] max-w-2xl">
            <FiInfo className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
            <span>
              Tanlangan tarif faqat <strong className="text-[#172B3A]">{currentSet.title}</strong> yo‘nalishi uchun amal qiladi.
            </span>
          </div>

          {/* Plan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {[currentSet.basic, currentSet.standard].map((plan) => {
              const isRecommended = Boolean(plan.recommended);
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl bg-white p-7 sm:p-8 border flex flex-col justify-between ${
                    isRecommended
                      ? "border-[#13A89E] ring-1 ring-[#13A89E]/20"
                      : "border-[#E5E9ED]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-[22px] font-bold">{plan.name}</h2>
                      {isRecommended && (
                        <span className="px-2.5 py-1 rounded-full bg-[#EBF7F6] text-[#13A89E] text-[12px] font-semibold">
                          Tavsiya etiladi
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[14px] text-[#64748B]">{plan.description}</p>

                    <div className="mt-6 pb-6 border-b border-[#E5E9ED]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[38px] font-bold tracking-[-0.03em]">
                          {plan.priceFormatted}
                        </span>
                        <span className="text-[14px] text-[#64748B]">{plan.period}</span>
                      </div>
                      <p className="text-[13px] text-[#64748B] mt-1">{plan.posLimit}</p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[14px]">
                          <FiCheck className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(plan.id)}
                    className={`mt-8 w-full h-11 text-[14px] cursor-pointer ${
                      isRecommended ? "sa-btn-primary" : "sa-btn-secondary"
                    }`}
                  >
                    Ulanish
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="rounded-2xl border border-[#E5E9ED] overflow-hidden bg-white">
            <div className="px-6 py-5 border-b border-[#E5E9ED] bg-[#F7F9FA]">
              <h2 className="text-[18px] font-bold text-[#172B3A]">
                Imkoniyatlar taqqoslash jadvali — {currentSet.title}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E9ED] text-[13px] font-semibold text-[#64748B]">
                    <th className="py-3.5 px-6">Imkoniyat</th>
                    <th className="py-3.5 px-4 text-center w-44">{currentSet.basic.name}</th>
                    <th className="py-3.5 px-4 text-center w-44 text-[#13A89E]">
                      {currentSet.standard.name}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E9ED]">
                  {comparisonData[direction].map((row) => (
                    <tr key={row.name} className="hover:bg-[#F7F9FA]/70 transition-colors">
                      <td className="py-3.5 px-6 text-[14px] text-[#172B3A]">{row.name}</td>
                      <td className="py-3.5 px-4 text-center">{renderCell(row.basic)}</td>
                      <td className="py-3.5 px-4 text-center bg-[#EBF7F6]/30">
                        {renderCell(row.standard)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        defaultBusinessType={leadBiz}
        defaultPlan={leadPlan}
        basicPrice={currentSet.basic.priceFormatted}
        standardPrice={currentSet.standard.priceFormatted}
      />
    </div>
  );
}
