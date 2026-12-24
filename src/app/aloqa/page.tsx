import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FiPhone,
  FiMail,
  FiClock,
  FiMessageSquare,
  FiArrowRight,
  FiMapPin,
  FiHelpCircle,
} from "react-icons/fi";
import { FaTelegramPlane } from "react-icons/fa";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Biz bilan bog‘laning | ShopAdmin qo‘llab-quvvatlash markazi",
  description:
    "ShopAdmin POS tizimi mutaxassislari bilan bog‘laning. Bepul konsultatsiya, dasturni o‘rnatib berish va tezkor texnik yordam.",
  alternates: {
    canonical: "https://shop-admin.uz/aloqa",
  },
  openGraph: {
    title: "Biz bilan bog‘laning | ShopAdmin qo‘llab-quvvatlash markazi",
    description:
      "Savollaringiz bormi? Mutaxassislarimiz sizga do‘kon, kafe, qandolat yoki avto ehtiyot qismlar kassa tizimini tanlashda yordam beradi.",
    url: "https://shop-admin.uz/aloqa",
  },
};

export default function ContactPage() {
  const contactCards = [
    {
      title: "Telefon orqali aloqa",
      desc: "Mutaxassis bilan to‘g‘ridan-to‘g‘ri suhbat",
      value: "+998 70 315 55 65",
      link: "tel:+998703155565",
      external: false,
      icon: FiPhone,
      cta: "Qo‘ng‘iroq qilish",
    },
    {
      title: "Telegram orqali yordam",
      desc: "Tezkor javob va o‘rnatish bo‘yicha yordam",
      value: "@shop_admin_support_bot",
      link: "https://t.me/shop_admin_support_bot",
      external: true,
      icon: FaTelegramPlane,
      cta: "Telegramda yozish",
    },
    {
      title: "Elektron pochta",
      desc: "Hamkorlik va rasmiy takliflar uchun",
      value: "info@shop-admin.uz",
      link: "mailto:info@shop-admin.uz",
      external: false,
      icon: FiMail,
      cta: "Xat yuborish",
    },
    {
      title: "Ish vaqti",
      desc: "Dushanba – shanba",
      value: "09:00 – 19:00",
      link: null,
      external: false,
      icon: FiClock,
      cta: "Toshkent vaqti",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <SiteHeader />

      <main>
        {/* Top Hero Banner */}
        <section className="border-b border-[#E5E9ED] bg-[#F7F9FA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E9ED] text-[12px] font-semibold text-[#13A89E] mb-4">
              <FiMessageSquare className="w-3.5 h-3.5" />
              Biz bilan bog‘laning
            </div>

            <h1 className="text-[32px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.15] text-[#172B3A] max-w-3xl mx-auto">
              Sizga yordam berishdan mamnunmiz
            </h1>

            <p className="mt-4 text-[15px] sm:text-[17px] text-[#64748B] max-w-2xl mx-auto leading-relaxed">
              Dasturni o‘rnatish, qurilmalarni sozlash (printer, skaner, tarozi) yoki tarif tanlash
              bo‘yicha savollaringiz bormi? Mutaxassislarimiz sizga yordam beradi.
            </p>
          </div>
        </section>

        {/* Contact Cards Grid */}
        <section className="py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="sa-card sa-card-interactive p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-[16px] font-semibold text-[#172B3A]">
                        {card.title}
                      </h2>
                      <p className="text-[13.5px] text-[#64748B] mt-1">
                        {card.desc}
                      </p>
                      <p className="text-[15px] font-semibold text-[#172B3A] mt-4 break-all">
                        {card.value}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E9ED]">
                      {card.link ? (
                        <a
                          href={card.link}
                          target={card.external ? "_blank" : undefined}
                          rel={card.external ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#13A89E] hover:text-[#0F8E85] transition-colors"
                        >
                          <span>{card.cta}</span>
                          <FiArrowRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#64748B]">
                          <FiMapPin className="w-4 h-4 text-[#13A89E]" />
                          Toshkent, O‘zbekiston
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Extra Help Section */}
            <div className="mt-10 rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-xl">
                <div className="w-11 h-11 rounded-[10px] bg-white border border-[#E5E9ED] text-[#13A89E] flex items-center justify-center shrink-0">
                  <FiHelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[19px] font-bold text-[#172B3A]">
                    Ko‘p so‘raladigan savollar va yo‘riqnomalar
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#64748B] leading-relaxed">
                    Dasturni o‘rnatish, elektron tarozi, skaner va chek printerini ulash bo‘yicha
                    batafsil qo‘llanmani ko‘rib chiqing.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                <Link
                  href="/guide"
                  className="sa-btn-secondary px-5 py-2.5 text-[14px]"
                >
                  Qo‘llanmani ochish
                </Link>
                <a
                  href="https://t.me/shop_admin_support_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sa-btn-primary px-5 py-2.5 text-[14px]"
                >
                  <FaTelegramPlane className="w-4 h-4" />
                  Telegramda yozish
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
