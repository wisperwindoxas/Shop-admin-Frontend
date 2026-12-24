"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiBarChart2,
  FiCoffee,
  FiCpu,
  FiCreditCard,
  FiDownload,
  FiHelpCircle,
  FiPackage,
  FiPieChart,
  FiPrinter,
  FiSearch,
  FiShield,
  FiShoppingBag,
  FiSliders,
  FiTool,
  FiUsers,
  FiCheckCircle,
  FiList,
} from "react-icons/fi";
import { FaAndroid, FaApple, FaTelegramPlane, FaWindows } from "react-icons/fa";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LeadModal from "@/components/LeadModal";

const SECTIONS = [
  { id: "all", name: "Barcha bo‘limlar", icon: FiList },
  { id: "installation", name: "1. O‘rnatish va kirish", icon: FiDownload },
  { id: "directions", name: "2. 4 ta biznes yo‘nalishi", icon: FiSliders },
  { id: "scales", name: "3. Elektron tarozi sozlash", icon: FiCpu },
  { id: "scanners-printers", name: "4. Skaner va chek printeri", icon: FiPrinter },
  { id: "pos", name: "5. Kassa, POS sotuv va PIN", icon: FiShoppingBag },
  { id: "inventory", name: "6. Ombor va kirim", icon: FiPackage },
  { id: "debts", name: "7. Nasiya (qarz) va SMS", icon: FiUsers },
  { id: "finance", name: "8. Moliya va Z-hisobot", icon: FiBarChart2 },
  { id: "telegram", name: "9. Telegram bot xabarlari", icon: FaTelegramPlane },
  { id: "security", name: "10. Xodimlar va huquqlar", icon: FiShield },
];

export default function GuidePage() {
  const [activeSection, setActiveSection] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [leadOpen, setLeadOpen] = useState<boolean>(false);

  const normalizedQuery = query.trim().toLowerCase();
  const isVisible = (id: string, keywords: string) => {
    if (normalizedQuery) {
      return keywords.toLowerCase().includes(normalizedQuery);
    }
    return activeSection === "all" || activeSection === id;
  };

  const anyVisible =
    isVisible("installation", "ornatish kirish windows macos android ios play store app store login parol oflayn") ||
    isVisible("directions", "biznes yonalish dokon kafe restoran shirinlik qandolat avto zapchast vin oem") ||
    isVisible("scales", "tarozi shtrih print cas lan ip plu vazn") ||
    isVisible("scanners-printers", "skaner shtrix kod printer termal 58mm 80mm esc pos xprinter") ||
    isVisible("pos", "kassa pos sotuv pin kod naqd karta aralash nasiya tolov") ||
    isVisible("inventory", "ombor kirim prixod excel taminotchi kam qoldiq") ||
    isVisible("debts", "nasiya qarz sms eslatma mijoz balans") ||
    isVisible("finance", "moliya kassa balans smena z-hisobot sof foyda xarajat") ||
    isVisible("telegram", "telegram bot xabar shop_admin_uz_bot support") ||
    isVisible("security", "xodim rol rbac admin menejer kassir xavfsizlik");

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <SiteHeader onOpenRegister={() => setLeadOpen(true)} />

      {/* Top Hero Banner */}
      <section className="border-b border-[#E5E9ED] bg-[#F7F9FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E9ED] text-[12px] font-semibold text-[#13A89E] mb-4">
              <FiHelpCircle className="w-3.5 h-3.5" />
              Qo‘llanma (Docs)
            </div>
            <h1 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.15] text-[#172B3A]">
              ShopAdmin bo‘yicha to‘liq qo‘llanma
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#64748B] leading-relaxed">
              Dasturni o‘rnatish, skaner va tarozilarni ulash, kassa operatsiyalari hamda hisobotlarni yuritish bo‘yicha bosqichma-bosqich ko‘rsatmalar.
            </p>

            {/* Quick search */}
            <div className="mt-6 relative max-w-md">
              <FiSearch className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Bo‘lim qidirish (masalan: tarozi, printer, PIN)..."
                className="w-full h-11 pl-10 pr-4 rounded-[10px] border border-[#E5E9ED] bg-white text-[14px] text-[#172B3A] placeholder:text-[#94A3B8] focus:border-[#13A89E] transition-colors outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-4">
            <div className="rounded-2xl border border-[#E5E9ED] bg-white p-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B] px-3 py-2">
                Mundarija
              </h2>
              <nav aria-label="Qo‘llanma bo‘limlari" className="space-y-0.5 max-h-[65vh] overflow-y-auto">
                {SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const active = !normalizedQuery && activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setActiveSection(sec.id);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[10px] text-[13px] font-medium text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#EBF7F6] text-[#0F8E85] font-semibold"
                          : "text-[#64748B] hover:bg-[#F7F9FA] hover:text-[#172B3A]"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#13A89E]" : "text-[#94A3B8]"}`} />
                      <span className="truncate">{sec.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Support Box */}
            <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-5 space-y-3">
              <div className="w-9 h-9 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center">
                <FaTelegramPlane className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[#172B3A]">Savolingiz bormi?</h3>
                <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                  Texnik mutaxassislarimiz dasturni o‘rnatish va sozlashda yordam beradi.
                </p>
              </div>
              <a
                href="https://t.me/shop_admin_support_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="sa-btn-primary w-full py-2 text-[13px]"
              >
                <FaTelegramPlane className="w-3.5 h-3.5" />
                Yordam olish
              </a>
            </div>
          </aside>

          {/* Right Content */}
          <main className="lg:col-span-9 space-y-6">
            {!anyVisible && (
              <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-10 text-center">
                <p className="text-[15px] font-semibold text-[#172B3A]">
                  &ldquo;{query}&rdquo; bo‘yicha bo‘lim topilmadi
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="sa-btn-secondary mt-4 px-4 py-2 text-[13px] cursor-pointer"
                >
                  Qidiruvni tozalash
                </button>
              </div>
            )}

            {/* 1. O‘RNATISH VA KIRISH */}
            {isVisible("installation", "ornatish kirish windows macos android ios play store app store login parol oflayn") && (
              <section id="installation" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiDownload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">1-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Dasturni o‘rnatish va tizimga kirish
                    </h2>
                  </div>
                </div>

                <p className="text-[14.5px] leading-relaxed text-[#64748B] mb-6">
                  ShopAdmin tizimi <strong className="text-[#172B3A]">Windows (10/11)</strong>, <strong className="text-[#172B3A]">macOS</strong>, <strong className="text-[#172B3A]">Android</strong> va <strong className="text-[#172B3A]">iOS</strong> qurilmalari uchun mavjud.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[#172B3A] mb-2">
                        <FaWindows className="w-4 h-4 text-[#13A89E]" /> Windows
                      </div>
                      <p className="text-[13px] text-[#64748B] leading-relaxed">
                        <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">Setup.exe</code> faylini yuklab oling va o‘rnating.
                      </p>
                    </div>
                    <a
                      href="http://189.74.99.97/uploads/Shop-Admin.uz_POS_Setup.exe"
                      download="Shop-Admin.uz_POS_Setup.exe"
                      className="mt-3 text-[13px] font-semibold text-[#13A89E] hover:underline"
                    >
                      Yuklab olish →
                    </a>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[#172B3A] mb-2">
                        <FaApple className="w-4 h-4 text-[#13A89E]" /> macOS va iOS
                      </div>
                      <p className="text-[13px] text-[#64748B] leading-relaxed">
                        Mac uchun <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">.dmg</code>, iPhone/iPad uchun App Store’dan o‘rnating.
                      </p>
                    </div>
                    <a
                      href="https://apps.apple.com/ci/app/admin-shop/id6840893995"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-[13px] font-semibold text-[#13A89E] hover:underline"
                    >
                      App Store →
                    </a>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[#172B3A] mb-2">
                        <FaAndroid className="w-4 h-4 text-[#13A89E]" /> Android
                      </div>
                      <p className="text-[13px] text-[#64748B] leading-relaxed">
                        Google Play’dan o‘rnatib, Bluetooth printer va skaner bilan ishlating.
                      </p>
                    </div>
                    <a
                      href="https://play.google.com/store/apps/details?id=uz.kelishamizgroup.shop.admin&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-[13px] font-semibold text-[#13A89E] hover:underline"
                    >
                      Google Play →
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-[#13A89E]/25 bg-[#EBF7F6] p-4 text-[13.5px] text-[#172B3A] space-y-1.5">
                  <div className="font-semibold flex items-center gap-2 mb-1">
                    <FiCheckCircle className="w-4 h-4 text-[#13A89E]" />
                    Boshlang‘ich tizimga kirish
                  </div>
                  <p className="text-[#475569]">• <strong>Login:</strong> Ro‘yxatdan o‘tgan telefon raqamingiz</p>
                  <p className="text-[#475569]">• <strong>Parol:</strong> Admin tomonidan berilgan maxfiy parol</p>
                  <p className="text-[#475569]">• <strong>Oflayn rejim:</strong> Internet uzilganda ham savdo to‘xtamaydi, aloqa tiklanganda avtomatik sinxronlanadi.</p>
                </div>
              </section>
            )}

            {/* 2. 4 TA BIZNES YO‘NALISHI */}
            {isVisible("directions", "biznes yonalish dokon kafe restoran shirinlik qandolat avto zapchast vin oem") && (
              <section id="directions" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiSliders className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">2-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      4 ta biznes yo‘nalishi
                    </h2>
                  </div>
                </div>

                <p className="text-[14.5px] text-[#64748B] mb-5">
                  Har bir yo‘nalish mustaqil interfeys va kerakli modullar bilan ishlaydi:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5">
                    <h3 className="text-[15px] font-semibold text-[#172B3A] flex items-center gap-2 mb-2">
                      <FiShoppingBag className="text-[#13A89E]" /> 1. Do‘konlar
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] leading-relaxed">
                      Shtrix-kodli va vaznli mahsulotlar, Shtrih-Print / CAS tarozi integratsiyasi, nasiya daftari va ombor nazorati.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5">
                    <h3 className="text-[15px] font-semibold text-[#172B3A] flex items-center gap-2 mb-2">
                      <FiCoffee className="text-[#13A89E]" /> 2. Kafe va restoranlar
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] leading-relaxed">
                      Stollar xaritasi, oshxona KDS ekrani, QR-menyu, xizmat haqi (%) va ofitsiantlar boshqaruvi.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5">
                    <h3 className="text-[15px] font-semibold text-[#172B3A] flex items-center gap-2 mb-2">
                      <FiPieChart className="text-[#13A89E]" /> 3. Qandolat va shirinliklar
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] leading-relaxed">
                      Maxsus tort buyurtmalari, avans to‘lovi, dona va gramm bo‘yicha savdo, retseptura va sex partiyalari.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5">
                    <h3 className="text-[15px] font-semibold text-[#172B3A] flex items-center gap-2 mb-2">
                      <FiTool className="text-[#13A89E]" /> 4. Avto ehtiyot qismlar
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] leading-relaxed">
                      VIN va OEM kod qidiruvi, Chakana / Usta (STO) / Optom narxlar hamda stellaj va polka manzili hisobi.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* 3. ELEKTRON TAROZI SOZLASH */}
            {isVisible("scales", "tarozi shtrih print cas lan ip plu vazn") && (
              <section id="scales" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiCpu className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">3-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Shtrih-Print va elektron tarozilarni ulash
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#172B3A]">1. Tarmoq sozlamalari (IP-manzil)</h3>
                    <p>• Tarozini LAN kabel orqali routerga ulang va statik IP bering (masalan: <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">192.168.1.120</code>, port <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">1111</code>).</p>
                    <p>• Sozlamalardagi «Tarozilar» bo‘limida IP-manzilni kiritib, aloqani tekshiring.</p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#172B3A]">2. Tovarlarni taroziga yuklash (PLU)</h3>
                    <p>• Vaznli tovarlarni belgilab «Taroziga yuklash» tugmasini bosing — narx, nom va kodlar taroziga yuboriladi.</p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#172B3A]">3. Jonli vazn olish</h3>
                    <p>• Kassa oynasida vaznli tovarni tanlaganda tarozidagi barqaror vazn avtomatik qo‘shiladi.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 4. SKANER VA CHEK PRINTER */}
            {isVisible("scanners-printers", "skaner shtrix kod printer termal 58mm 80mm esc pos xprinter") && (
              <section id="scanners-printers" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiPrinter className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">4-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Shtrix-kod skaner va chek printerlar
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5 space-y-2">
                    <h3 className="font-semibold text-[#172B3A]">Shtrix-kod skaner</h3>
                    <p>• USB va Bluetooth 1D/2D skanerlar drayversiz (Plug &amp; Play) ishlaydi.</p>
                    <p>• Tarozi chiqargan <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">22XXXXXWWWWWK</code> formatidagi koddan tovar va vazn avtomatik ajratiladi.</p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-5 space-y-2">
                    <h3 className="font-semibold text-[#172B3A]">Termal chek printer (58mm / 80mm)</h3>
                    <p>• ESC/POS standartidagi Xprinter, Rongta va Epson printerlari qo‘llab-quvvatlanadi.</p>
                    <p>• Chekda do‘kon nomi, ro‘yxat, QR-kod va qarz qoldig‘i chop etiladi.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 5. KASSA VA POS */}
            {isVisible("pos", "kassa pos sotuv pin kod naqd karta aralash nasiya tolov") && (
              <section id="pos" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">5-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Kassa operatsiyalari va PIN-kod nazorati
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#172B3A]">Xavfsizlik PIN-kodi</h3>
                    <p>Savatdan tovarni o‘chirishda yoki miqdorini nolga tushirishda tizim menejer yoki admin PIN-kodini so‘raydi.</p>
                  </div>

                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#172B3A]">To‘lov turlari</h3>
                    <p>• <strong className="text-[#172B3A]">Naqd:</strong> Qaytim avtomatik hisoblanadi.</p>
                    <p>• <strong className="text-[#172B3A]">Karta:</strong> Uzcard va Humo terminallari orqali.</p>
                    <p>• <strong className="text-[#172B3A]">Aralash:</strong> Qisman naqd, qisman karta.</p>
                    <p>• <strong className="text-[#172B3A]">Nasiya:</strong> Mijoz hisobiga qarz sifatida yozish.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 6. OMBOR VA KIRIM */}
            {isVisible("inventory", "ombor kirim prixod excel taminotchi kam qoldiq") && (
              <section id="inventory" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiPackage className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">6-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Ombor hisobi va kirim (prixod)
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <p>• Ta’minotchi tanlanadi, tannarx va sotish narxi kiritiladi — ustama foizi avtomatik hisoblanadi.</p>
                    <p>• Excel orqali ko‘p tovarlarni bir vaqtda yuklash imkoniyati mavjud.</p>
                    <p>• Kritik miqdordan kam qolgan tovarlar alohida ro‘yxatda ogohlantiriladi.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 7. NASIYA VA SMS */}
            {isVisible("debts", "nasiya qarz sms eslatma mijoz balans") && (
              <section id="debts" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiUsers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">7-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Nasiya daftari va SMS eslatmalar
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <p>• Har bir mijoz uchun telefon raqam, xaridlar tarixi va qarz limiti yuritiladi.</p>
                    <p>• Qarz muddati yaqinlashganda va to‘lov qabul qilinganda SMS bildirishnoma yuboriladi.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 8. MOLIYA VA Z-HISOBOT */}
            {isVisible("finance", "moliya kassa balans smena z-hisobot sof foyda xarajat") && (
              <section id="finance" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiBarChart2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">8-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Moliya, kassa balansi va Z-hisobot
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-[14px] text-[#64748B]">
                  <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 space-y-1.5">
                    <p>• Kunlik kirimlar va xarajatlar (ijara, oylik va boshqalar) alohida qayd etiladi.</p>
                    <p>• Smena yopilganda Z-hisobot shakllantirilib, naqd summa dastur bilan solishtiriladi.</p>
                    <p>• Sotilgan tovarlar tannarxi chegirilib, sof foyda hisoblanadi.</p>
                  </div>
                </div>
              </section>
            )}

            {/* 9. TELEGRAM BOT */}
            {isVisible("telegram", "telegram bot xabar shop_admin_uz_bot support") && (
              <section id="telegram" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FaTelegramPlane className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">9-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Telegram bot integratsiyasi
                    </h2>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 text-[14px] text-[#64748B] space-y-1.5">
                  <p>• <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">@shop_admin_uz_bot</code> ga kirib <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E9ED] text-[12px]">/start</code> bosing va telefon raqamingizni yuboring.</p>
                  <p>• Yangi savdo, kassa qoldig‘i, nasiyalar va kam qolgan tovarlar haqida xabarnomalar Telegramga boradi.</p>
                </div>
              </section>
            )}

            {/* 10. XODIMLAR VA HUQUQLAR */}
            {isVisible("security", "xodim rol rbac admin menejer kassir xavfsizlik") && (
              <section id="security" className="sa-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EBF7F6] text-[#13A89E] flex items-center justify-center shrink-0">
                    <FiShield className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#13A89E]">10-qadam</p>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#172B3A]">
                      Xodimlar huquqlari (RBAC) va xavfsizlik
                    </h2>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E9ED] bg-[#F7F9FA] p-4 text-[14px] text-[#64748B] space-y-1.5">
                  <p>• <strong className="text-[#172B3A]">Admin (ega):</strong> To‘liq boshqaruv, foyda, tannarx va sozlamalar.</p>
                  <p>• <strong className="text-[#172B3A]">Menejer:</strong> Ombor kirimi, narxlarni tahrirlash va o‘chirish huquqi.</p>
                  <p>• <strong className="text-[#172B3A]">Kassir:</strong> Faqat savdo va chek chiqarish; tannarx va umumiy foydani ko‘ra olmaydi.</p>
                </div>
              </section>
            )}

            {/* Bottom CTA */}
            <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-[18px] font-bold text-[#172B3A]">Tizimni ishga tushirishga tayyormisiz?</h3>
                <p className="text-[14px] text-[#64748B] mt-1">14 kunlik bepul sinov akkauntini oching.</p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setLeadOpen(true)}
                  className="sa-btn-primary px-5 py-2.5 text-[14px] cursor-pointer"
                >
                  Bepul sinab ko‘rish
                </button>
                <Link href="/narxlar" className="sa-btn-secondary px-5 py-2.5 text-[14px]">
                  Tariflar
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>

      <SiteFooter />
      <LeadModal open={leadOpen} onClose={() => setLeadOpen(false)} />
    </div>
  );
}
