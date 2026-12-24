"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiHelpCircle,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { DIRECTION_PLANS, BusinessDirection } from "@/config/plans";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LeadModal, { LeadBusinessType, LeadPlanType } from "./LeadModal";

export interface DirectionFeatureItem {
  title: string;
  desc: string;
}

export interface DirectionWorkflowStep {
  step: string;
  title: string;
  desc: string;
}

export interface DirectionScreenshotItem {
  label: string;
  desc: string;
  image: string;
}

export interface DirectionFaqItem {
  q: string;
  a: string;
}

export interface DirectionDetailConfig {
  planKey: BusinessDirection;
  leadBiz: LeadBusinessType;
  badge: string;
  title: string;
  subtitle: string;
  heroImage: string;
  highlights: string[];
  whoIsItFor: string[];
  workflow: DirectionWorkflowStep[];
  features: DirectionFeatureItem[];
  screenshots: DirectionScreenshotItem[];
  faqs: DirectionFaqItem[];
}

export default function DirectionDetailView({
  config,
}: {
  config: DirectionDetailConfig;
}) {
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadPlan, setLeadPlan] = useState<LeadPlanType>("standard");
  const [previewImg, setPreviewImg] = useState<DirectionScreenshotItem | null>(null);

  const planSet = DIRECTION_PLANS[config.planKey];

  const openModal = (plan: LeadPlanType = "standard") => {
    setLeadPlan(plan);
    setLeadOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <SiteHeader onOpenRegister={() => openModal("standard")} />

      <main>
        {/* Hero Section */}
        <section className="border-b border-[#E5E9ED] bg-[#F7F9FA] py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <Link
              href="/#directions"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#64748B] hover:text-[#172B3A] mb-6 transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              Barcha yo‘nalishlarga qaytish
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E9ED] text-[12px] font-semibold text-[#13A89E]">
                  {config.badge}
                </div>

                <h1 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.15] text-[#172B3A]">
                  {config.title}
                </h1>

                <p className="text-[15.5px] sm:text-[17px] text-[#64748B] leading-relaxed">
                  {config.subtitle}
                </p>

                <ul className="space-y-2 pt-1">
                  {config.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[#172B3A]"
                    >
                      <FiCheck className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openModal("standard")}
                    className="sa-btn-primary px-6 h-12 text-[14.5px] cursor-pointer"
                  >
                    14 kun bepul sinab ko‘rish
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/guide"
                    className="sa-btn-secondary px-6 h-12 text-[14.5px]"
                  >
                    Qo‘llanmani o‘qish
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#E5E9ED] bg-white p-2 overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#E5E9ED] bg-[#F7F9FA]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                    <span className="text-[11.5px] text-[#64748B] ml-2">
                      ShopAdmin — {planSet.title}
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F9FA]">
                    <img
                      src={config.heroImage}
                      alt={config.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kimlar uchun mos */}
        <section className="py-14 border-b border-[#E5E9ED]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#64748B] mb-5">
              Kimlar uchun mos?
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {config.whoIsItFor.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full border border-[#E5E9ED] bg-[#F7F9FA] text-[14px] font-medium text-[#172B3A]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Ish jarayoni (Workflow) */}
        <section className="py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Ish jarayoni
              </p>
              <h2 className="mt-2 text-[26px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#172B3A]">
                Tizim qanday ishlaydi?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {config.workflow.map((w) => (
                <div key={w.step} className="sa-card p-6">
                  <div className="w-9 h-9 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] font-bold text-[14px] flex items-center justify-center mb-4">
                    {w.step}
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#172B3A]">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Asosiy imkoniyatlar */}
        <section className="py-16 sm:py-20 bg-[#F7F9FA] border-y border-[#E5E9ED]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Batafsil imkoniyatlar
              </p>
              <h2 className="mt-2 text-[26px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#172B3A]">
                {planSet.title} uchun barcha kerakli vositalar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {config.features.map((feat) => (
                <div key={feat.title} className="sa-card p-6">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center mb-3.5">
                    <FiCheck className="w-4 h-4" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#172B3A]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#64748B] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Real Screenshots Gallery */}
        <section className="py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                Haqiqiy ko‘rinish
              </p>
              <h2 className="mt-2 text-[26px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#172B3A]">
                Dastur sahifalaridan skrinshotlar
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B]">
                Rasmni bosib kattalashtirib ko‘rishingiz mumkin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.screenshots.map((shot) => (
                <button
                  key={shot.image}
                  type="button"
                  onClick={() => setPreviewImg(shot)}
                  className="sa-card sa-card-interactive overflow-hidden text-left cursor-pointer group"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden border-b border-[#E5E9ED]">
                    <img
                      src={shot.image}
                      alt={`${planSet.title} — ${shot.label}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 border border-[#E5E9ED] text-[12px] font-medium text-[#172B3A] opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiMaximize2 className="w-3.5 h-3.5" />
                      Kattalashtirish
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[16px] font-semibold text-[#172B3A]">
                      {shot.label}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#64748B]">
                      {shot.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Tariflar */}
        <section className="py-16 sm:py-20 bg-[#F7F9FA] border-y border-[#E5E9ED]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                  Tariflar
                </p>
                <h2 className="mt-2 text-[26px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#172B3A]">
                  {planSet.title} uchun narxlar
                </h2>
              </div>
              <Link
                href="/narxlar"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#13A89E] hover:text-[#0F8E85]"
              >
                Barcha tariflarni taqqoslash
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[planSet.basic, planSet.standard].map((plan) => {
                const isRec = Boolean(plan.recommended);
                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl bg-white p-7 border flex flex-col justify-between ${
                      isRec
                        ? "border-[#13A89E] ring-1 ring-[#13A89E]/20"
                        : "border-[#E5E9ED]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[20px] font-bold text-[#172B3A]">
                          {plan.name}
                        </h3>
                        {isRec && (
                          <span className="px-2.5 py-1 rounded-full bg-[#EBF7F6] text-[#13A89E] text-[12px] font-semibold">
                            Tavsiya etiladi
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[14px] text-[#64748B]">
                        {plan.description}
                      </p>
                      <div className="mt-5 pb-5 border-b border-[#E5E9ED] flex items-baseline gap-2">
                        <span className="text-[34px] font-bold text-[#172B3A]">
                          {plan.priceFormatted}
                        </span>
                        <span className="text-[14px] text-[#64748B]">
                          {plan.period}
                        </span>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {plan.features.slice(0, 6).map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-[14px]">
                            <FiCheck className="w-4 h-4 text-[#13A89E] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal(plan.id)}
                      className={`mt-7 w-full h-11 text-[14px] cursor-pointer ${
                        isRec ? "sa-btn-primary" : "sa-btn-secondary"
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

        {/* FAQ */}
        <section className="py-16 sm:py-20">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F9FA] border border-[#E5E9ED] text-[12px] font-semibold text-[#13A89E] mb-3">
                <FiHelpCircle className="w-3.5 h-3.5" />
                Ko‘p so‘raladigan savollar
              </div>
              <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#172B3A]">
                Savollarga javoblar
              </h2>
            </div>

            <div className="space-y-4">
              {config.faqs.map((faq) => (
                <div key={faq.q} className="sa-card p-6">
                  <h3 className="text-[16px] font-semibold text-[#172B3A]">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        defaultBusinessType={config.leadBiz}
        defaultPlan={leadPlan}
        basicPrice={planSet.basic.priceFormatted}
        standardPrice={planSet.standard.priceFormatted}
      />

      {previewImg && (
        <div
          className="fixed inset-0 z-[110] bg-[#172B3A]/75 backdrop-blur-sm flex items-center justify-center p-4 sa-fade-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImg(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full bg-white rounded-2xl border border-[#E5E9ED] overflow-hidden sa-modal-in"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E9ED]">
              <span className="text-[14px] font-semibold text-[#172B3A]">
                {planSet.title} — {previewImg.label}
              </span>
              <button
                type="button"
                onClick={() => setPreviewImg(null)}
                aria-label="Yopish"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#172B3A] hover:bg-[#F7F9FA] cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <img
              src={previewImg.image}
              alt={previewImg.label}
              className="w-full h-auto max-h-[82vh] object-contain bg-[#F7F9FA]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
