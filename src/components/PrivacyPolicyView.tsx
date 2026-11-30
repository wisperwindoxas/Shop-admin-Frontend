"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiShield, FiGlobe } from "react-icons/fi";

interface PrivacyPolicyViewProps {
  defaultLang?: "uz" | "en";
}

export default function PrivacyPolicyView({ defaultLang = "uz" }: PrivacyPolicyViewProps) {
  const [lang, setLang] = useState<"uz" | "en">(defaultLang);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-white">
      {/* HEADER */}
      <header className="border-b border-white/10 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-emerald-500/20">
              S
            </span>
            <span className="font-black text-xl tracking-tight text-white">
              Shop<span className="text-emerald-400">Admin</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="inline-flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang("uz")}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                  lang === "uz" ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-300 hover:text-white"
                }`}
              >
                <FiGlobe className="w-3.5 h-3.5" />
                O‘zbekcha
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  lang === "en" ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-300 hover:text-white"
                }`}
              >
                English
              </button>
            </div>

            <Link
              href="/"
              className="hidden sm:inline-block text-xs font-bold text-slate-300 hover:text-white transition"
            >
              {lang === "en" ? "← Back to Home" : "← Bosh sahifaga qaytish"}
            </Link>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold mb-4">
          <FiShield className="w-3.5 h-3.5" />
          {lang === "en" ? "Last updated: 2026" : "Hujjat oxirgi yangilanishi: 2026-yil"}
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-8">
          {lang === "en" ? "Privacy Policy" : "Maxfiylik siyosati (Privacy Policy)"}
        </h1>

        {lang === "en" ? (
          <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-white mb-3">1. General Provisions</h2>
              <p>
                This Privacy Policy describes how ShopAdmin POS &amp; ERP (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                &ldquo;Service&rdquo; — available on web, desktop, and the ShopAdmin mobile application) collects,
                processes, and protects user personal and business information. We strictly respect user data
                privacy and comply with applicable data protection laws of the Republic of Uzbekistan.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">2. Information We Collect</h2>
              <p>While using the Service, we may collect the following categories of data:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
                <li>Full name and phone number (for account registration, authentication, and support);</li>
                <li>Business name, branch details, and address of your store, cafe, or bakery;</li>
                <li>Product catalog, inventory, and sales transaction data entered for POS operations;</li>
                <li>Camera access (used solely on demand for scanning product barcodes and QR codes);</li>
                <li>Technical diagnostic logs for troubleshooting application crashes and improving stability.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">3. Confidentiality of Commercial Data</h2>
              <p>
                Your sales turnover, cost prices, profit margins, and customer lists are treated as strictly
                confidential trade secrets. ShopAdmin does not sell, rent, or disclose your commercial or
                personal data to third parties for advertising or marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">4. Data Security &amp; Offline Storage</h2>
              <p>
                All data transmitted between your device and our servers is encrypted using modern SSL/TLS
                protocols. In offline mode, operational data is stored securely in local storage on your device
                and synchronized safely once internet connectivity is restored.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">5. Data Retention &amp; Deletion</h2>
              <p>
                We retain your account and business data only as long as your account remains active or as
                needed to provide the Service. You may request account and data deletion at any time by
                contacting our support team.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us via our{" "}
                <Link href="/aloqa" className="text-emerald-400 underline">
                  Contact page
                </Link>
                , by email at{" "}
                <a href="mailto:info@shop-admin.uz" className="text-emerald-400 underline">
                  info@shop-admin.uz
                </a>
                , or by phone at +998 70 315-55-65.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-white mb-3">1. Umumiy qoidalar</h2>
              <p>
                Ushbu Maxfiylik siyosati ShopAdmin POS va ERP tizimi („Biz“, „Bizning xizmat“ — veb, desktop va
                ShopAdmin mobil ilovasi) orqali foydalanuvchilarning shaxsiy hamda biznes ma’lumotlarini
                to‘plash, qayta ishlash va himoya qilish tartibini belgilaydi. Biz foydalanuvchilarimizning
                ma’lumotlari daxlsizligini qat’iy hurmat qilamiz va O‘zbekiston Respublikasining „Shaxsga doir
                ma’lumotlar to‘g‘risida“gi Qonuni talablariga to‘liq rioya qilamiz.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">2. Qanday ma’lumotlar to‘planadi?</h2>
              <p>Xizmatdan foydalanish jarayonida quyidagi ma’lumotlar to‘planishi mumkin:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
                <li>Ism, familiya va telefon raqami (ro‘yxatdan o‘tish, tizimga kirish va bog‘lanish uchun);</li>
                <li>Do‘kon, kafe yoki qandolat biznesining nomi, filiali va manzili;</li>
                <li>Dastur ishlashi uchun kiritilgan mahsulotlar nomi, ombor va savdo ma’lumotlari;</li>
                <li>Kamera ruxsati (faqat mahsulot shtrix-kodlari va QR-kodlarni skanerlash uchun);</li>
                <li>Tizim nosozliklarini tahlil qilish uchun texnik jurnallar (logs).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">3. Tijoriy ma’lumotlar daxlsizligi</h2>
              <p>
                Sizning savdo aylanmangiz, tovarlaringiz tannarxi, foyda miqdoringiz va mijozlaringiz
                ro‘yxati qat’iy tijorat siri hisoblanadi. ShopAdmin ushbu ma’lumotlarni uchinchi
                shaxslarga oshkor qilmaydi, sotmaydi yoki reklama maqsadlarida foydalanmaydi.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">4. Ma’lumotlar xavfsizligi</h2>
              <p>
                Barcha uzatilayotgan ma’lumotlar zamonaviy SSL/TLS shifrlash protokollari orqali
                himoyalangan. Oflayn rejimda foydalanilayotgan ma’lumotlar faqatgina sizning
                qurilmangizda lokal ravishda xavfsiz saqlanadi.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">5. Ma’lumotlarni saqlash va o‘chirish</h2>
              <p>
                Sizning akkaunt va biznes ma’lumotlaringiz xizmatdan foydalanayotgan davringizda saqlanadi.
                Istalgan vaqtda qo‘llab-quvvatlash xizmatiga murojaat qilib, akkaunt va ma’lumotlaringizni
                o‘chirishni so‘rashingiz mumkin.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-3">6. Bog‘lanish</h2>
              <p>
                Maxfiylik siyosati yuzasidan savollar bo‘lsa, biz bilan{" "}
                <Link href="/aloqa" className="text-emerald-400 underline">
                  Aloqa sahifasi
                </Link>
                ,{" "}
                <a href="mailto:info@shop-admin.uz" className="text-emerald-400 underline">
                  info@shop-admin.uz
                </a>{" "}
                elektron pochtasi yoki +998 70 315-55-65 raqami orqali bog‘lanishingiz mumkin.
              </p>
            </section>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} ShopAdmin POS.{" "}
          {lang === "en" ? "All rights reserved." : "Barcha huquqlar himoyalangan."}
        </p>
      </footer>
    </div>
  );
}
