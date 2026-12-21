"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import confetti from "canvas-confetti";
import { PRICING_PLANS, DIRECTION_PLANS } from "@/config/plans";
import { GiCakeSlice } from "react-icons/gi";
import {
  FiDownload,
  FiMonitor,
  FiSmartphone,
  FiZap,
  FiShield,
  FiWifiOff,
  FiTrendingUp,
  FiCheckCircle,
  FiArrowRight,
  FiPlay,
  FiBarChart2,
  FiUsers,
  FiUser,
  FiPackage,
  FiCreditCard,
  FiShoppingBag,
  FiHelpCircle,
  FiExternalLink,
  FiCheck,
  FiSun,
  FiMoon,
  FiCoffee,
  FiPieChart,
  FiLayers,
  FiClock,
  FiPercent,
  FiPhoneCall,
  FiMessageSquare,
  FiX,
  FiStar,
  FiMenu,
  FiInfo,
  FiTool,
} from "react-icons/fi";
import {
  FaApple,
  FaWindows,
  FaAndroid,
  FaTelegramPlane,
} from "react-icons/fa";

import SmartPosTerminalHub from "@/components/SmartPosTerminalHub";
import DictatorShowcase from "@/components/DictatorShowcase";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import LiveSalesTicker from "@/components/LiveSalesTicker";
import ProductManagement3D from "@/components/ProductManagement3D";
import DashboardAnalytics from "@/components/DashboardAnalytics";
import FeaturesShowcase from "@/components/FeaturesShowcase";
import BusinessModesShowcase from "@/components/BusinessModesShowcase";
import CtaSection from "@/components/CtaSection";

type BusinessDirection = "retail" | "cafe" | "auto" | "bakery";

export default function LandingPage() {
  // Theme state: dark | light (persisted in localStorage)
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  // Active Business Direction (3 Directions: Do‘kon, Kafe, Shirinliklar)
  const [direction, setDirection] = useState<BusinessDirection>("retail");

  // 3D Visualizer display mode: webgl | terminal
  const [view3DMode, setView3DMode] = useState<"webgl" | "terminal">("webgl");

  // Platform download tab
  const [activeTab, setActiveTab] = useState<"win" | "mac" | "android" | "ios">("win");

  // Interactive POS Demo State
  const [demoCart, setDemoCart] = useState<
    Array<{ id: number; name: string; price: number; qty: number; unit: string; note?: string }>
  >([
    { id: 1, name: "Olma Qizil (Qizil Shirin)", price: 18000, qty: 1.25, unit: "kg" },
    { id: 2, name: "Sut 3.2% Toshkent 1L", price: 11000, qty: 2, unit: "dona" },
    { id: 3, name: "Non Tandir Samarqand", price: 4000, qty: 3, unit: "dona" },
  ]);
  const [selectedPayment, setSelectedPayment] = useState<"cash" | "card" | "click" | "debt">("click");
  const [paymentDone, setPaymentDone] = useState(false);

  // Lead modal state
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    businessName: "",
    businessType: "retail",
    plan: "standard",
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Calculator State
  const [calcDailyChecks, setCalcDailyChecks] = useState<number>(85);
  const [calcAvgCheck, setCalcAvgCheck] = useState<number>(65000);

  // Mobile Menu & Active Nav for smooth animated scroll
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("directions");
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 120;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Scroll spy to highlight active nav scene & trigger pricing typewriter + sticky header state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
      const sections = [
        "directions",
        "cinematic-story",
        "features",
        "analytics",
        "products",
        "business-types",
        "comparison",
        "pos-demo",
        "pricing",
        "download",
      ];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(sections[i]);
          if (sections[i] === "pricing") {
            setPricingTriggered(true);
          }
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Pricing Direction & Typewriter State
  const [pricingDir, setPricingDir] = useState<"retail" | "cafe" | "auto" | "sweets">("retail");
  const [pricingTriggered, setPricingTriggered] = useState(false);
  const [typedBasicLine, setTypedBasicLine] = useState(0);
  const [typedBasicChar, setTypedBasicChar] = useState(0);
  const [typedStandardLine, setTypedStandardLine] = useState(0);
  const [typedStandardChar, setTypedStandardChar] = useState(0);

  const currentPricing = DIRECTION_PLANS[pricingDir];
  const basicPlanList = currentPricing.basic.features;
  const standardPlanList = currentPricing.standard.features;

  const handlePricingDirChange = (newDir: "retail" | "cafe" | "auto" | "sweets") => {
    setPricingDir(newDir);
    setTypedBasicLine(DIRECTION_PLANS[newDir].basic.features.length + 1);
    setTypedStandardLine(DIRECTION_PLANS[newDir].standard.features.length + 1);
  };

  // Sequential typing loop when pricing is viewed
  useEffect(() => {
    if (!pricingTriggered) return;

    // Type Basic plan sequentially
    const basicInterval = setInterval(() => {
      setTypedBasicLine((curLine) => {
        if (curLine >= basicPlanList.length) {
          clearInterval(basicInterval);
          return curLine;
        }
        const lineText = basicPlanList[curLine];
        setTypedBasicChar((curChar) => {
          if (curChar < lineText.length) {
            return curChar + 1;
          } else {
            // Next line
            setTypedBasicLine((l) => l + 1);
            return 0;
          }
        });
        return curLine;
      });
    }, 22);

    // Type Standard plan sequentially
    const stdInterval = setInterval(() => {
      setTypedStandardLine((curLine) => {
        if (curLine >= standardPlanList.length) {
          clearInterval(stdInterval);
          return curLine;
        }
        const lineText = standardPlanList[curLine];
        setTypedStandardChar((curChar) => {
          if (curChar < lineText.length) {
            return curChar + 1;
          } else {
            // Next line
            setTypedStandardLine((l) => l + 1);
            return 0;
          }
        });
        return curLine;
      });
    }, 20);

    return () => {
      clearInterval(basicInterval);
      clearInterval(stdInterval);
    };
  }, [pricingTriggered]);

  const handleSkipPricingTypewriter = () => {
    setTypedBasicLine(basicPlanList.length + 1);
    setTypedStandardLine(standardPlanList.length + 1);
  };

  // Initialize theme on mount
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("shop_admin_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("shop_admin_theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  // Direction Switch Effect for Demo
  const handleDirectionChange = (newDir: BusinessDirection, shouldScroll = false) => {
    setDirection(newDir);
    setPaymentDone(false);
    if (newDir === "retail") {
      setDemoCart([
        { id: 1, name: "Olma Qizil (Qizil Shirin)", price: 18000, qty: 1.25, unit: "kg" },
        { id: 2, name: "Sut 3.2% Toshkent 1L", price: 11000, qty: 2, unit: "dona" },
        { id: 3, name: "Non Tandir Samarqand", price: 4000, qty: 3, unit: "dona" },
      ]);
    } else if (newDir === "cafe") {
      setDemoCart([
        { id: 10, name: "Cappuccino Grand (250ml)", price: 24000, qty: 2, unit: "dona", note: "Kam shakarli" },
        { id: 11, name: "Lavash Standart Mol Go‘shti", price: 34000, qty: 1, unit: "dona", note: "Achchiqsiz" },
        { id: 12, name: "Moxito Limonli Muz bilan", price: 18000, qty: 2, unit: "dona" },
      ]);
    } else if (newDir === "bakery") {
      setDemoCart([
        { id: 20, name: "Qulupnayli Biskvit Tort", price: 165000, qty: 1, unit: "dona", note: "Yozuv: 'Tug‘ilgan kuningiz bilan!'" },
        { id: 21, name: "Medovik Klassik (Asalli)", price: 22000, qty: 3, unit: "bo‘lak" },
        { id: 22, name: "Kruassan Shokoladli", price: 14000, qty: 2, unit: "dona" },
      ]);
    } else if (newDir === "auto") {
      setDemoCart([
        { id: 30, name: "Cobalt Old Tormoz Kolodka (OEM)", price: 240000, qty: 1, unit: "komplekt", note: "Usta (STO) narxi • Polka B-14" },
        { id: 31, name: "Castrol 5W-30 Motor Moyi 4L", price: 380000, qty: 1, unit: "dona" },
        { id: 32, name: "Gentra Havo Filtri Original", price: 55000, qty: 2, unit: "dona" },
      ]);
    }
    if (shouldScroll) {
      setTimeout(() => scrollToSection("pos-demo"), 80);
    }
  };

  type DemoCatalogItem = {
    id: number;
    name: string;
    price: number;
    unit: string;
    note?: string;
  };

  const demoItemsCatalog: Record<BusinessDirection, DemoCatalogItem[]> = {
    retail: [
      { id: 4, name: "Banan Ekvador (Tarozi)", price: 23000, unit: "kg" },
      { id: 5, name: "Tuxum 10 talik C-1", price: 16000, unit: "pachka" },
      { id: 6, name: "Coca-Cola 1.5L Klassik", price: 14500, unit: "dona" },
    ],
    cafe: [
      { id: 13, name: "Cheeseburger Double", price: 38000, unit: "dona", note: "Pishloqli" },
      { id: 14, name: "Americano Qora Kofe", price: 16000, unit: "dona" },
      { id: 15, name: "Kartoshka Fri Katta", price: 17000, unit: "dona" },
    ],
    bakery: [
      { id: 23, name: "Napoleon Qatlamli Tort", price: 140000, unit: "dona", note: "Maxsus quti bilan" },
      { id: 24, name: "Ekler Krem-Bryule", price: 12000, unit: "dona" },
      { id: 25, name: "Pechenye Kurabe (Tarozi)", price: 45000, unit: "kg" },
    ],
    auto: [
      { id: 33, name: "Lacetti Moy Filtri Bosch", price: 45000, unit: "dona", note: "Polka A-03" },
      { id: 34, name: "Spark Sham (Svecha) NGK", price: 120000, unit: "komplekt" },
      { id: 35, name: "Antifriz Felix 5kg Qizil", price: 95000, unit: "dona" },
    ],
  };

  const addDemoItem = (item: { id: number; name: string; price: number; unit: string; note?: string }) => {
    setPaymentDone(false);
    setDemoCart((prev) => {
      const idx = prev.findIndex((p) => p.id === item.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx].qty = parseFloat((next[idx].qty + 1).toFixed(2));
        return next;
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeDemoItem = (id: number) => {
    setPaymentDone(false);
    setDemoCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateDemoQty = (id: number, delta: number) => {
    setPaymentDone(false);
    setDemoCart((prev) =>
      prev
        .map((p) => {
          if (p.id === id) {
            const nextQty = parseFloat((p.qty + delta).toFixed(2));
            return nextQty > 0 ? { ...p, qty: nextQty } : null;
          }
          return p;
        })
        .filter(Boolean) as any
    );
  };

  const rawSubtotal = demoCart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const serviceFeePercent = direction === "cafe" ? 10 : 0;
  const serviceFeeAmount = Math.round((rawSubtotal * serviceFeePercent) / 100);
  const demoTotal = rawSubtotal + serviceFeeAmount;

  const handleDemoCheckout = () => {
    if (demoCart.length === 0) return;
    setPaymentDone(true);
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#10b981", "#06b6d4", "#f97316", "#f43f5e"],
      });
    } catch {}
  };

  const [leadLoading, setLeadLoading] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadLoading(true);
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadForm),
      });
      setLeadSubmitted(true);
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
        });
      } catch {}
      setTimeout(() => {
        setIsLeadModalOpen(false);
        setLeadSubmitted(false);
        setLeadForm({
          name: "",
          phone: "",
          businessName: "",
          businessType: "retail",
          plan: "standard",
        });
      }, 2600);
    } catch (err) {
      console.error("Lead error:", err);
      setLeadSubmitted(true);
      setTimeout(() => {
        setIsLeadModalOpen(false);
        setLeadSubmitted(false);
      }, 2600);
    } finally {
      setLeadLoading(false);
    }
  };

  // Direction Color Tokens
  const dirColors = {
    retail: {
      badge: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
      accent: "#10b981",
      border: "border-emerald-500",
      glow: "neon-glow-emerald",
      bgSoft: "bg-emerald-500/5",
      btnGrad: "from-emerald-500 to-teal-500",
      title: "Do‘kon & Supermarket",
      desc: "Oziq-ovqat, maishiy do‘konlar, kiyim-kechak va chakana savdo tarmoqlari uchun to‘liq kassa va omborxona ERP tizimi.",
    },
    cafe: {
      badge: "bg-orange-500/10 text-orange-500 border-orange-500/30",
      accent: "#f97316",
      border: "border-orange-500",
      glow: "neon-glow-orange",
      bgSoft: "bg-orange-500/5",
      btnGrad: "from-orange-500 to-amber-500",
      title: "Kafe & Restoran & Fast Food",
      desc: "Interaktiv stollar xaritasi, ofitsiant rejimi, oshxona KDS ekrani, taom modifikatorlari va xizmat haqi % avtomatik hisobi.",
    },
    bakery: {
      badge: "bg-rose-500/10 text-rose-500 border-rose-500/30",
      accent: "#f43f5e",
      border: "border-rose-500",
      glow: "neon-glow-rose",
      bgSoft: "bg-rose-500/5",
      btnGrad: "from-rose-500 to-pink-500",
      title: "Shirinliklar & Qandolat (Bakery)",
      desc: "Tort buyurtmalari, tabrik yozuvlari, grammli/vaznli pishiriqlar, oldindan to‘lov (avans) va qandolatchi sexiga buyurtma uzatish.",
    },
    auto: {
      badge: "bg-amber-500/10 text-amber-500 border-amber-500/30",
      accent: "#f59e0b",
      border: "border-amber-500",
      glow: "neon-glow-orange",
      bgSoft: "bg-amber-500/5",
      btnGrad: "from-amber-500 to-orange-500",
      title: "Avto Ehtiyot Qismlari (Zapchast)",
      desc: "VIN va OEM kod bo‘yicha qidiruv, Chakana/Usta (STO)/Optom narx darajalari, ombor polka manzili va ustalar bonusi hisobi.",
    },
  };

  // Monthly Estimated Profit / Time Saved Calculation
  const monthlyRevenue = calcDailyChecks * calcAvgCheck * 30;
  const monthlyTimeSavedHours = Math.round(calcDailyChecks * 0.05 * 30);
  const monthlyLossPrevented = Math.round(monthlyRevenue * 0.035);

  return (
    <div className={`min-h-screen ${theme === "dark" ? "bg-[#070b12] text-slate-100" : "bg-[#f8fafc] text-slate-900"} relative grid-bg transition-colors duration-300`}>
      {/* Ambient Glows Container (clips glow circles without breaking position:sticky on page) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[140px]" />
      </div>

      {/* STICKY TOP NAVIGATION WRAPPER (Scroll paytida doim tepadagi menyu qotib turadi) */}
      <div
        className={`sticky top-0 z-50 backdrop-blur-xl transition-all duration-300 ${
          isScrolled
            ? theme === "dark"
              ? "bg-[#070b12]/95 shadow-xl shadow-black/40 border-b border-white/10"
              : "bg-white/95 shadow-lg shadow-slate-200/80 border-b border-slate-200"
            : theme === "dark"
            ? "bg-[#070b12] border-b border-white/10"
            : "bg-white border-slate-200"
        }`}
      >
        {/* TOP BRAND HEADER (Logo, Bog‘lanish, Rejim o‘zgartirish va 14 Kun Bepul CTA) */}
        <header className="transition-all duration-300">
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
              isScrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
            }`}
          >
            {/* Logo & Brand (Always on Left) */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <div
                className={`flex items-center justify-center group-hover:scale-105 transition-all duration-300 shrink-0 ${
                  isScrolled ? "w-9 h-9 sm:w-10 sm:h-10" : "w-10 h-10 sm:w-11 sm:h-11"
                }`}
              >
                <Image
                  src="/logo.png"
                  alt="Shop-Admin.uz Logo"
                  width={44}
                  height={44}
                  priority
                  className="w-full h-full object-contain drop-shadow-md"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-black tracking-tight transition-all duration-300 ${
                      isScrolled ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
                    } ${theme === "dark" ? "text-white" : "text-slate-900"}`}
                  >
                    Shop-Admin<span className="text-emerald-500">.uz</span>
                  </span>
                </div>
                <span
                  className={`hidden sm:block text-[10px] font-bold tracking-wider uppercase ${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Do‘kon • Kafe • Shirinliklar
                </span>
              </div>
            </Link>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Direct Telegram Support link */}
              <a
                href="https://t.me/shop_admin_uz_bot"
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  theme === "dark"
                    ? "bg-slate-900 border-slate-700/80 text-cyan-400 hover:bg-slate-800"
                    : "bg-slate-50 border-slate-200 text-cyan-600 hover:bg-slate-100"
                }`}
              >
                <FaTelegramPlane className="text-sm" />
                <span>Bog‘lanish</span>
              </a>

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                aria-label="Tungi/Kunduzgi rejim"
                className={`p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-slate-900 border-slate-700/80 text-amber-400 hover:bg-slate-800 shadow-sm"
                    : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 shadow-sm"
                }`}
                title={theme === "dark" ? "Kunduzgi rejimga o‘tish" : "Tungi rejimga o‘tish"}
              >
                {theme === "dark" ? <FiSun className="text-base sm:text-lg" /> : <FiMoon className="text-base sm:text-lg" />}
              </button>

              {/* Quick 14 Kun Bepul CTA Button */}
              <button
                onClick={() => setIsLeadModalOpen(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:opacity-95 shadow-md shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer shrink-0 ${
                  isScrolled ? "px-3.5 sm:px-4 py-2" : "px-4 sm:px-5 py-2.5"
                }`}
              >
                <FiZap className="text-sm" />
                <span>14 Kun Bepul</span>
              </button>
            </div>
          </div>
        </header>

        {/* SECONDARY STICKY SUB-NAVBAR */}
        <nav
          className={`border-t transition-all duration-300 ${
            theme === "dark" ? "border-white/10" : "border-slate-200/80"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6">
            <div className="flex items-center justify-start xl:justify-center py-2 overflow-x-auto no-scrollbar gap-1">
              {[
                { id: "directions", label: "Bosh sahifa", icon: FiLayers, color: "text-emerald-500" },
                { id: "cinematic-story", label: "Hikoya", icon: FiPlay, color: "text-brand-500", isLive: true },
                { id: "features", label: "Imkoniyatlar", icon: FiZap, color: "text-cyan-500" },
                { id: "analytics", label: "Tahlil", icon: FiBarChart2, color: "text-amber-500" },
                { id: "products", label: "Mahsulotlar", icon: FiPackage, color: "text-purple-500" },
                { id: "comparison", label: "Taqqoslash", icon: FiCheckCircle, color: "text-emerald-500" },
                { id: "pos-demo", label: "POS Demo", icon: FiPlay, color: "text-emerald-500" },
                { id: "pricing", label: "Tariflar", icon: FiCreditCard, color: "text-rose-500" },
                { id: "download", label: "Yuklab olish", icon: FiDownload, color: "text-blue-500" },
              ].map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 group ${
                      isActive
                        ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30 font-black"
                        : theme === "dark"
                        ? "text-slate-300 hover:text-white hover:bg-slate-800/80"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <span className={`text-sm xl:text-base transition-transform duration-200 group-hover:scale-110 flex items-center justify-center ${
                      isActive ? "text-white" : item.color
                    }`}>
                      <item.icon />
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                    {item.isLive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping ml-0.5" />
                    )}
                  </button>
                );
              })}

              <Link
                href="/guide"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-bold transition-all duration-200 shrink-0 group ${
                  theme === "dark"
                    ? "text-slate-300 hover:text-white hover:bg-slate-800/80"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span className="text-sm xl:text-base text-cyan-500 transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
                  <FiHelpCircle />
                </span>
                <span className="whitespace-nowrap">Qo‘llanma</span>
              </Link>

              <Link
                href="/privacy-policy"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-bold transition-all duration-200 shrink-0 group ${
                  theme === "dark"
                    ? "text-slate-300 hover:text-white hover:bg-slate-800/80"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span className="text-sm xl:text-base text-emerald-500 transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
                  <FiShield />
                </span>
                <span className="whitespace-nowrap">Maxfiylik</span>
              </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* HERO SECTION */}
      <section id="directions" className="scene-section scroll-mt-24 relative pt-10 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Top Direction Pills */}
        <div className="flex items-center justify-center mb-8">
          <div className={`p-1.5 rounded-2xl border flex items-center gap-1.5 flex-wrap justify-center shadow-lg ${
            theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-slate-200"
          }`}>
            <button
              onClick={() => handleDirectionChange("retail")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                direction === "retail"
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30 scale-102"
                  : "text-slate-500 hover:text-emerald-500"
              }`}
            >
              <span>🛒</span>
              <span>Do‘kon & Supermarket</span>
            </button>
            <button
              onClick={() => handleDirectionChange("cafe")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                direction === "cafe"
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/30 scale-102"
                  : "text-slate-500 hover:text-orange-500"
              }`}
            >
              <span>☕</span>
              <span>Kafe & Restoran</span>
            </button>
            <button
              onClick={() => handleDirectionChange("bakery")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                direction === "bakery"
                  ? "bg-rose-500 text-white shadow-md shadow-rose-500/30 scale-102"
                  : "text-slate-500 hover:text-rose-500"
              }`}
            >
              <span>🍰</span>
              <span>Shirinliklar & Qandolat</span>
            </button>
            <button
              onClick={() => handleDirectionChange("auto")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                direction === "auto"
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 scale-102"
                  : "text-slate-500 hover:text-amber-500"
              }`}
            >
              <span>🔧</span>
              <span>Avto Ehtiyot Qismlari</span>
            </button>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline and Pitch */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-black uppercase tracking-wider ${dirColors[direction].badge}`}>
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: dirColors[direction].accent }} />
              {dirColors[direction].title} uchun maxsus ishlab chiqilgan
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12]">
              Biznesingizni bitta POS orqali boshqaring
            </h1>

            <p className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              Do‘kon, kafe, avto ehtiyot qismlari va shirinliklar biznesi uchun zamonaviy savdo boshqaruv tizimi.
            </p>

            {/* Feature Bullets for the active direction */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
              {direction === "retail" && (
                <>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-emerald-500 text-lg shrink-0" />
                    <span>Shtrih-Print tarozilar integratsiyasi (UDP)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-emerald-500 text-lg shrink-0" />
                    <span>Tezkor USB shtrix-kod skaner (0.1 soniya)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-emerald-500 text-lg shrink-0" />
                    <span>Nasiya (Qarz) daftari + SMS eslatma</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-emerald-500 text-lg shrink-0" />
                    <span>100% Oflayn rejim (internet uzilsa ham ishlaydi)</span>
                  </div>
                </>
              )}
              {direction === "cafe" && (
                <>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-orange-500 text-lg shrink-0" />
                    <span>Interaktiv stollar xaritasi va zallar</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-orange-500 text-lg shrink-0" />
                    <span>Oshxona & Bar KDS displeyi (Buyurtmalar)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-orange-500 text-lg shrink-0" />
                    <span>Xizmat haqi % foizini avtomatik hisoblash</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-orange-500 text-lg shrink-0" />
                    <span>Taom modifikatorlari (sutsiz, shakarsiz, pishloq)</span>
                  </div>
                </>
              )}
              {direction === "bakery" && (
                <>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-rose-500 text-lg shrink-0" />
                    <span>Tort buyurtmalari va tabrik yozuvlari</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-rose-500 text-lg shrink-0" />
                    <span>Oldindan to‘lov (Avans) va tayyor bo‘lish vaqti</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-rose-500 text-lg shrink-0" />
                    <span>Vaznli (gramm) va bo‘laklab sotish</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-rose-500 text-lg shrink-0" />
                    <span>Qandolat sexiga avtomatik buyurtma kvitansiyasi</span>
                  </div>
                </>
              )}
              {direction === "auto" && (
                <>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-amber-500 text-lg shrink-0" />
                    <span>VIN-kod, artikul va OEM raqam bo‘yicha qidiruv</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-amber-500 text-lg shrink-0" />
                    <span>Chakana, Usta (STO) va Optom narx darajalari</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-amber-500 text-lg shrink-0" />
                    <span>Ombor stellaj va polka manzili bo‘yicha hisob</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                    <FiCheckCircle className="text-amber-500 text-lg shrink-0" />
                    <span>Ustalar bonusi va nasiya nazorati</span>
                  </div>
                </>
              )}
            </div>

            {/* CTA Buttons (Requested in Prompt Section 2) */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#cinematic-story"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-brand-500 via-indigo-600 to-brand-600 hover:opacity-95 shadow-xl shadow-brand-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <FiZap className="text-lg" />
                POS tizimini ko‘rish
              </a>
              <a
                href="#pos-demo"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-sm border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-slate-900/80 hover:bg-slate-800 text-white border-slate-700"
                    : "bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs"
                }`}
              >
                <FiPlay className="text-emerald-500" />
                Demo ko‘rish
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-semibold flex-wrap">
              <div className="flex items-center gap-2">
                <FiShield className="text-emerald-500 text-base" />
                <span>100% Ma’lumot xavfsizligi</span>
              </div>
              <div className="flex items-center gap-2">
                <FiWifiOff className="text-cyan-500 text-base" />
                <span>Oflayn rejim kafolatlangan</span>
              </div>
              <div className="flex items-center gap-2">
                <FiStar className="text-amber-400 text-base" />
                <span>1,000+ do‘konlar ishonchi</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Terminal & Three.js WebGL Interactive Canvas */}
          {/* Right Column: Smart Cloud POS Terminal & Live Store Monitor */}
          <div className="lg:col-span-5 relative">
            <SmartPosTerminalHub
              mode={direction}
              theme={theme}
              onOpenDemo={() => scrollToSection("pos-demo")}
            />
          </div>
        </div>
      </section>

      {/* 1. DICTATOR-STYLE STICKY SCROLL SHOWCASE (REAL SCREENSHOTS) */}
      <div
        id="cinematic-story"
        className={`scene-section scroll-mt-24 border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <DictatorShowcase
          theme={theme}
          direction={direction}
          onChangeDirection={(newDir) => handleDirectionChange(newDir)}
        />
      </div>

      {/* 2. 6 CORE FEATURES SHOWCASE (PROMPT SECTION 7) */}
      <section
        id="features"
        className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <FeaturesShowcase theme={theme} />
      </section>

      {/* 3. DASHBOARD SHOWCASE & ANALYTICS CHARTS (PROMPT SECTIONS 8 & 10) */}
      <section
        id="analytics"
        className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <DashboardAnalytics theme={theme} />
      </section>

      {/* 4. 3D PRODUCT MANAGEMENT ON DESK WITH FLOATING SPECS HUD (PROMPT SECTION 9) */}
      <section
        id="products"
        className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <ProductManagement3D theme={theme} />
      </section>

      {/* 5. 3 BUSINESS TYPES WITH 3D CARDS (PROMPT SECTION 11) */}
      <section
        id="business-types"
        className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <BusinessModesShowcase
          theme={theme}
          currentMode={direction}
          onSelectMode={(m) => handleDirectionChange(m, true)}
        />
      </section>

      {/* 6. BEFORE / AFTER COMPARISON SLIDER (PROMPT SECTION 12) */}
      <section
        id="comparison"
        className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${
          theme === "dark" ? "border-white/5" : "border-slate-200"
        }`}
      >
        <BeforeAfterSlider theme={theme} />
      </section>

      {/* INTERACTIVE POS DEMO SECTION (JONLI KASSA TESTI) */}
      <section id="pos-demo" className={`scene-section scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${theme === "dark" ? "border-white/5" : "border-slate-200"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-black uppercase tracking-wider mb-4">
            Interaktiv sinov rejimi
          </div>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight ${
            theme === "dark" ? "text-white" : "text-slate-900"
          }`}>
            Jonli POS kassani hozir sinab ko‘ring
          </h2>
          <p className={`mt-4 text-base ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Quyida tovarlarni savatga qo‘shing, miqdorini o‘zgartiring va chek chiqarib ko‘ring.
          </p>
        </div>

        {/* The POS Sandbox Container */}
        <div className={`glass-panel rounded-3xl p-6 sm:p-8 border shadow-2xl transition-all ${
          theme === "dark" ? "border-slate-800 bg-[#070b12]/80" : "border-slate-200 bg-white/95 shadow-slate-200/70"
        }`}>
          {/* Top Bar inside Demo */}
          <div className={`flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${
            theme === "dark" ? "border-white/10" : "border-slate-200"
          }`}>
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <span className={`text-sm font-black ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                  KASSA #01 — {dirColors[direction].title}
                </span>
                <span className={`block text-[11px] font-medium ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                  Smena: Ochiq • Kassir: Malika R.
                </span>
              </div>
            </div>

            {/* Direction Quick Pills inside POS */}
            <div className={`p-1 rounded-xl border flex items-center gap-1 text-xs font-bold ${
              theme === "dark" ? "bg-slate-900 border-slate-700" : "bg-slate-100 border-slate-200"
            }`}>
              <button
                onClick={() => handleDirectionChange("retail")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  direction === "retail"
                    ? "bg-emerald-500 text-white shadow-xs font-bold"
                    : theme === "dark"
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🛒 Do‘kon
              </button>
              <button
                onClick={() => handleDirectionChange("cafe")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  direction === "cafe"
                    ? "bg-orange-500 text-white shadow-xs font-bold"
                    : theme === "dark"
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                ☕ Kafe
              </button>
              <button
                onClick={() => handleDirectionChange("bakery")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  direction === "bakery"
                    ? "bg-rose-500 text-white shadow-xs font-bold"
                    : theme === "dark"
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🍰 Shirinlik
              </button>
              <button
                onClick={() => handleDirectionChange("auto")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  direction === "auto"
                    ? "bg-amber-500 text-slate-950 shadow-xs font-bold"
                    : theme === "dark"
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🔧 Avto
              </button>
            </div>
          </div>

          {/* Catalog & Cart Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
            {/* Catalog (Left 7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <span className={`text-xs font-black uppercase tracking-wider block ${
                theme === "dark" ? "text-slate-400" : "text-slate-500"
              }`}>
                Tezkor Mahsulotlar Katalogi (Bir marta bosing):
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {demoItemsCatalog[direction].map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => addDemoItem(prod)}
                    className={`p-4 rounded-2xl border text-left transition-all hover:scale-102 active:scale-98 cursor-pointer flex flex-col justify-between ${
                      theme === "dark"
                        ? "bg-slate-900/80 hover:bg-slate-800/90 border-slate-800 hover:border-emerald-500/40 text-white"
                        : "bg-white hover:bg-slate-50 border-slate-200 shadow-xs hover:border-emerald-500 text-slate-900"
                    }`}
                  >
                    <div>
                      <div className={`text-xs font-extrabold line-clamp-2 ${
                        theme === "dark" ? "text-white" : "text-slate-900"
                      }`}>
                        {prod.name}
                      </div>
                      {prod.note && (
                        <span className="text-[10px] text-amber-500 font-bold block mt-1">
                          📝 {prod.note}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs font-black text-emerald-500">
                        {prod.price.toLocaleString("uz-UZ")} so‘m
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        theme === "dark" ? "text-slate-400 bg-slate-500/10" : "text-slate-600 bg-slate-100"
                      }`}>
                        +{prod.unit}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Extra Features Pill bar inside demo */}
              <div className={`p-4 rounded-2xl border text-xs flex flex-wrap items-center justify-between gap-3 ${
                theme === "dark" ? "bg-slate-900/50 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}>
                <div className={`flex items-center gap-2 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                  <FiZap className="text-emerald-500" />
                  <span>Skaner signali: <strong className={theme === "dark" ? "text-white" : "text-slate-900"}>Faol (USB / UDP)</strong></span>
                </div>
                {direction === "cafe" && (
                  <span className="text-orange-500 font-bold">
                    ☕ Stol #04 (Asosiy Zal) • +10% Xizmat haqi
                  </span>
                )}
                {direction === "bakery" && (
                  <span className="text-rose-500 font-bold">
                    🎂 Tort buyurtmasi: Tayyor bo‘lishi 18:00
                  </span>
                )}
                {direction === "retail" && (
                  <span className="text-emerald-500 font-bold">
                    ⚖️ Tarozi: Shtrih-Print Jonli ulangan (UDP 1111)
                  </span>
                )}
                {direction === "auto" && (
                  <span className="text-amber-500 font-bold">
                    🔧 VIN / OEM qidiruv faol • Usta (STO) narxi
                  </span>
                )}
              </div>
            </div>

            {/* Cart & Receipt (Right 5 Cols) */}
            <div className={`lg:col-span-5 rounded-2xl p-5 border flex flex-col justify-between ${
              theme === "dark" ? "bg-slate-950/70 border-slate-800 text-white" : "bg-white border-slate-200 shadow-md text-slate-900"
            }`}>
              <div>
                <div className={`flex items-center justify-between pb-3 border-b ${
                  theme === "dark" ? "border-white/10" : "border-slate-200"
                }`}>
                  <span className={`text-xs font-black uppercase tracking-wider ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}>
                    Savat ({demoCart.length} xil)
                  </span>
                  <button
                    onClick={() => setDemoCart([])}
                    className="text-[11px] text-rose-500 hover:underline font-bold"
                  >
                    Tozalash
                  </button>
                </div>

                {/* Cart Rows */}
                <div className={`divide-y max-h-[220px] overflow-y-auto my-2 pr-1 ${
                  theme === "dark" ? "divide-white/5" : "divide-slate-100"
                }`}>
                  {demoCart.length === 0 ? (
                    <div className={`py-8 text-center text-xs ${
                      theme === "dark" ? "text-slate-400" : "text-slate-500"
                    }`}>
                      Savat bo‘sh. Chapdagi tovarlardan tanlang.
                    </div>
                  ) : (
                    demoCart.map((item) => (
                      <div key={item.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                        <div className="flex-1 min-w-0">
                          <span className={`font-extrabold truncate block ${
                            theme === "dark" ? "text-white" : "text-slate-900"
                          }`}>
                            {item.name}
                          </span>
                          <span className={`text-[11px] ${
                            theme === "dark" ? "text-slate-400" : "text-slate-500"
                          }`}>
                            {item.price.toLocaleString("uz-UZ")} so‘m × {item.qty} {item.unit}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => updateDemoQty(item.id, -1)}
                            className={`w-6 h-6 rounded flex items-center justify-center font-bold transition-all ${
                              theme === "dark"
                                ? "bg-slate-800 hover:bg-slate-700 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-xs"
                            }`}
                          >
                            -
                          </button>
                          <span className={`font-black px-1 ${
                            theme === "dark" ? "text-white" : "text-slate-900"
                          }`}>
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateDemoQty(item.id, 1)}
                            className={`w-6 h-6 rounded flex items-center justify-center font-bold transition-all ${
                              theme === "dark"
                                ? "bg-slate-800 hover:bg-slate-700 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-xs"
                            }`}
                          >
                            +
                          </button>
                          <span className="font-black text-emerald-500 ml-2 min-w-[70px] text-right">
                            {Math.round(item.price * item.qty).toLocaleString("uz-UZ")} so‘m
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Subtotal and Calculation */}
                {demoCart.length > 0 && (
                  <div className={`pt-3 border-t space-y-1.5 text-xs ${
                    theme === "dark" ? "border-white/10" : "border-slate-200"
                  }`}>
                    <div className={`flex justify-between ${
                      theme === "dark" ? "text-slate-400" : "text-slate-600"
                    }`}>
                      <span>Oraliq summa:</span>
                      <span className={`font-bold ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                        {rawSubtotal.toLocaleString("uz-UZ")} so‘m
                      </span>
                    </div>
                    {serviceFeePercent > 0 && (
                      <div className="flex justify-between text-orange-500 font-bold">
                        <span>Xizmat haqi ({serviceFeePercent}%):</span>
                        <span>+{serviceFeeAmount.toLocaleString("uz-UZ")} so‘m</span>
                      </div>
                    )}
                    <div className={`flex justify-between text-base font-black pt-1 border-t ${
                      theme === "dark" ? "border-white/10 text-white" : "border-slate-200 text-slate-900"
                    }`}>
                      <span>Jami to‘lov:</span>
                      <span className="text-emerald-500 font-black">
                        {demoTotal.toLocaleString("uz-UZ")} so‘m
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Type Selection & Checkout */}
              <div className="pt-4 space-y-3">
                <div className="grid grid-cols-4 gap-1 text-[11px] font-bold">
                  {[
                    { id: "cash", label: "Naqd" },
                    { id: "card", label: "Humo/Uz" },
                    { id: "click", label: "O‘tkazma" },
                    { id: "debt", label: "Nasiya" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPayment(p.id as any)}
                      className={`py-1.5 rounded-lg border transition-all text-center ${
                        selectedPayment === p.id
                          ? "bg-emerald-500 text-slate-950 font-black border-emerald-400 shadow-xs"
                          : theme === "dark"
                          ? "border-slate-800 text-slate-400 hover:text-white bg-slate-900/50"
                          : "border-slate-200 text-slate-600 hover:text-slate-900 bg-slate-50"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <button
                  disabled={demoCart.length === 0}
                  onClick={handleDemoCheckout}
                  className={`w-full py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                    demoCart.length === 0
                      ? theme === "dark"
                        ? "opacity-50 cursor-not-allowed bg-slate-800 text-slate-500"
                        : "opacity-50 cursor-not-allowed bg-slate-200 text-slate-400"
                      : "bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 hover:opacity-95 shadow-emerald-500/20 active:scale-98 cursor-pointer"
                  }`}
                >
                  <FiCheckCircle className="text-lg" />
                  {paymentDone ? "✅ Chek Chiqarildi!" : `Chek Chiqarish — ${demoTotal.toLocaleString("uz-UZ")} so‘m`}
                </button>

                {paymentDone && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold text-center animate-bounce">
                    🎉 Kvitansiya muvaffaqiyatli chop etildi va ombordan hisobdan chiqarildi!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION (3 YO‘NALISH BO‘YICHA ALOHIDA 100k / 150k TARIFLAR) */}
      <section id="pricing" className={`scene-section scroll-mt-24 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${theme === "dark" ? "border-white/5" : "border-slate-200"}`}>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-xs font-black uppercase tracking-wider mb-4">
            Shaffof va yo‘nalish bo‘yicha alohida narxlar
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Biznesingiz yo‘nalishiga mos moslashuvchan tariflar
          </h2>
          <p className={`mt-4 text-base ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Har bir yo‘nalish o‘ziga xos kassa va ombor imkoniyatlariga ega. Kerakli yo‘nalishni tanlang:
          </p>
        </div>

        {/* 3 DIRECTION TOGGLE BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            onClick={() => handlePricingDirChange("retail")}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
              pricingDir === "retail"
                ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30 scale-105 border border-emerald-400"
                : theme === "dark"
                ? "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300"
            }`}
          >
            <FiShoppingBag className="text-base" />
            <span>Do‘kon & Supermarket</span>
          </button>

          <button
            onClick={() => handlePricingDirChange("cafe")}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
              pricingDir === "cafe"
                ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 scale-105 border border-amber-400"
                : theme === "dark"
                ? "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300"
            }`}
          >
            <FiCoffee className="text-base" />
            <span>Kafe & Restoran</span>
          </button>

          <button
            onClick={() => handlePricingDirChange("sweets")}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
              pricingDir === "sweets"
                ? "bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/30 scale-105 border border-pink-400"
                : theme === "dark"
                ? "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300"
            }`}
          >
            <GiCakeSlice className="text-base" />
            <span>Shirinliklar & Qandolat</span>
          </button>

          <button
            onClick={() => handlePricingDirChange("auto")}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
              pricingDir === "auto"
                ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 scale-105 border border-amber-400"
                : theme === "dark"
                ? "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300"
            }`}
          >
            <FiTool className="text-base" />
            <span>Avto Ehtiyot Qismlari</span>
          </button>
        </div>

        {/* DIRECTION NOTICE BOX */}
        <div className="max-w-2xl mx-auto mb-10 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs text-amber-300/90 leading-relaxed">
          <FiInfo className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>Muhim qoida:</strong> 150 000 so‘mlik Standart tarif faqat tanlangan{" "}
            <strong>{currentPricing.title}</strong> yo‘nalishi uchun to‘liq imkoniyatlarni taqdim etadi. 4 xil yo‘nalish bitta tarifda aralashtirib berilmaydi, har bir yo‘nalish uchun alohida to‘lanadi.
          </span>
        </div>

        {/* 2 Plans Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* PLAN 1: BASIC (100 ming so‘m) */}
          <div className={`glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border flex flex-col justify-between card-3d ${
            theme === "dark" ? "border-slate-800" : "border-slate-200"
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-500/15 text-slate-400 border border-slate-500/20">
                  {currentPricing.basic.badge}
                </span>
                <span className="text-xs text-slate-400 font-bold">{currentPricing.basic.posLimit}</span>
              </div>

              <h3 className="text-2xl font-black mt-4">{currentPricing.basic.name}</h3>
              <p className={`text-xs mt-1 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                {currentPricing.basic.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-tight">{currentPricing.basic.priceFormatted}</span>
                <span className="text-xs text-slate-400 font-extrabold uppercase">{currentPricing.basic.period}</span>
              </div>

              <div className="mt-2 text-[11px] text-slate-400 font-medium">
                {currentPricing.basic.directionNotice}
              </div>

              {/* Sequential Typewriter Features List for Basic Plan */}
              <div
                onClick={handleSkipPricingTypewriter}
                className="mt-8 space-y-3.5 text-xs font-semibold cursor-pointer select-none"
                title="Barchasini tez ko‘rish uchun bosing"
              >
                {basicPlanList.map((item, idx) => {
                  const isDone = idx < typedBasicLine;
                  const isCurrent = idx === typedBasicLine;
                  const isPending = idx > typedBasicLine;

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-2.5 transition-all duration-300 ${
                        isPending ? "opacity-25" : "opacity-100"
                      }`}
                    >
                      {isDone ? (
                        <FiCheck className="text-emerald-500 text-base shrink-0" />
                      ) : isCurrent ? (
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin shrink-0" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0 ml-1 mr-1" />
                      )}

                      <span className="leading-snug">
                        {isDone ? (
                          item
                        ) : isCurrent ? (
                          <>
                            {item.slice(0, typedBasicChar)}
                            <span className="animate-cursor text-emerald-400 font-black ml-0.5">|</span>
                          </>
                        ) : (
                          <span className="text-slate-500">{item}</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <button
                onClick={() => {
                  setLeadForm((prev) => ({
                    ...prev,
                    plan: "basic",
                    businessType: pricingDir === "sweets" ? "bakery" : pricingDir,
                  }));
                  setIsLeadModalOpen(true);
                }}
                className={`w-full py-4 rounded-xl font-black text-sm border transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-slate-900 hover:bg-slate-800 text-white border-slate-700"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
                }`}
              >
                {currentPricing.basic.name}ni tanlash (100 000 so‘m)
              </button>
            </div>
          </div>

          {/* PLAN 2: STANDART (150 ming so‘m) — RECOMMENDED */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border-2 border-emerald-500 relative flex flex-col justify-between shadow-2xl shadow-emerald-500/15 card-3d">
            {/* Top Recommended Tag */}
            <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 font-black text-[11px] uppercase tracking-wider shadow-md">
              ENG TAVSIYA ETILADIGAN
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                  {currentPricing.standard.badge}
                </span>
                <span className="text-xs text-emerald-500 font-extrabold">{currentPricing.standard.posLimit}</span>
              </div>

              <h3 className="text-2xl font-black mt-4">{currentPricing.standard.name}</h3>
              <p className={`text-xs mt-1 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                {currentPricing.standard.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-black text-emerald-500 tracking-tight">{currentPricing.standard.priceFormatted}</span>
                <span className="text-xs text-slate-400 font-extrabold uppercase">{currentPricing.standard.period}</span>
              </div>

              <div className="mt-2 text-[11px] text-amber-400/90 font-medium">
                {currentPricing.standard.directionNotice}
              </div>

              {/* Sequential Typewriter Features List for Standard Plan */}
              <div
                onClick={handleSkipPricingTypewriter}
                className="mt-8 space-y-3.5 text-xs font-semibold cursor-pointer select-none"
                title="Barchasini tez ko‘rish uchun bosing"
              >
                {standardPlanList.map((item, idx) => {
                  const isDone = idx < typedStandardLine;
                  const isCurrent = idx === typedStandardLine;
                  const isPending = idx > typedStandardLine;

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-2.5 transition-all duration-300 ${
                        isPending ? "opacity-25" : "opacity-100"
                      }`}
                    >
                      {isDone ? (
                        <FiCheck className="text-emerald-500 text-base shrink-0" />
                      ) : isCurrent ? (
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin shrink-0" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0 ml-1 mr-1" />
                      )}

                      <span className="leading-snug">
                        {isDone ? (
                          item
                        ) : isCurrent ? (
                          <>
                            {item.slice(0, typedStandardChar)}
                            <span className="animate-cursor text-emerald-400 font-black ml-0.5">|</span>
                          </>
                        ) : (
                          <span className="text-slate-500">{item}</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <button
                onClick={() => {
                  setLeadForm((prev) => ({
                    ...prev,
                    plan: "standard",
                    businessType: pricingDir === "sweets" ? "bakery" : pricingDir,
                  }));
                  setIsLeadModalOpen(true);
                }}
                className="w-full py-4 rounded-xl font-black text-sm bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 hover:opacity-95 shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                14 kun bepul boshlash ({currentPricing.standard.name})
              </button>
            </div>
          </div>
        </div>

        {/* LINK TO DETAILED PRICING PAGE */}
        <div className="mt-12 text-center">
          <Link
            href="/narxlar"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition underline underline-offset-4"
          >
            Barcha yo‘nalishlar bo‘yicha to‘liq taqqoslash jadvali va batafsil ma’lumotlar (/narxlar) →
          </Link>
        </div>
      </section>

      {/* CALCULATOR: ESTIMATED REVENUE & TIME SAVED */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${theme === "dark" ? "border-white/5" : "border-slate-200"}`}>
        <div className={`glass-panel rounded-3xl p-8 sm:p-12 border ${theme === "dark" ? "border-slate-800" : "border-slate-200"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Inputs */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-500 block">
                Foyda kalkulyatori
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight">
                Shop-Admin.uz bilan qancha mablag‘ tejaladi?
              </h3>
              <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                O‘g‘irliklar, hisob-kitobdagi xatolar va ortiqcha xarajatlarning oldini oling.
              </p>

              {/* Slider 1: Daily Checks */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-black">
                  <span>Kunlik cheklar soni:</span>
                  <span className="text-emerald-500 text-sm">{calcDailyChecks} ta chek</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="5"
                  value={calcDailyChecks}
                  onChange={(e) => setCalcDailyChecks(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Slider 2: Average Check Amount */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-black">
                  <span>O‘rtacha bitta chek summasi:</span>
                  <span className="text-emerald-500 text-sm">{calcAvgCheck.toLocaleString("uz-UZ")} so‘m</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="5000"
                  value={calcAvgCheck}
                  onChange={(e) => setCalcAvgCheck(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Right Results */}
            <div className={`lg:col-span-6 rounded-2xl p-6 sm:p-8 border grid grid-cols-1 sm:grid-cols-2 gap-6 text-center sm:text-left ${
              theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-slate-50 border-slate-200"
            }`}>
              <div>
                <span className="text-xs text-slate-400 font-bold block mb-1">
                  Taxminiy Oylik Tushum:
                </span>
                <span className="text-2xl sm:text-3xl font-black text-white">
                  {monthlyRevenue.toLocaleString("uz-UZ")} so‘m
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-bold block mb-1">
                  Yo‘qotishdan Saqlanadi:
                </span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-500">
                  +{monthlyLossPrevented.toLocaleString("uz-UZ")} so‘m
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-bold block mb-1">
                  Tejalgan Ish Vaqti:
                </span>
                <span className="text-2xl sm:text-3xl font-black text-cyan-400">
                  ~{monthlyTimeSavedHours} soat / oy
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-bold block mb-1">
                  Standart Tarif Narxi:
                </span>
                <span className="text-2xl sm:text-3xl font-black text-orange-400">
                  150 000 so‘m
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOWNLOAD SECTION (WINDOWS, ANDROID, MACOS, IOS) */}
      <section id="download" className={`scene-section scroll-mt-24 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t ${theme === "dark" ? "border-white/5" : "border-slate-200"}`}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-xs font-black uppercase tracking-wider mb-4">
            Barcha qurilmalar uchun
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Ilovani hoziroq o‘rnating
          </h2>
          <p className={`mt-4 text-base ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Kompyuter, noutbuk, monoblok yoki planshet — o‘zingizga qulay qurilmani tanlang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Windows Package */}
          <div className={`glass-panel glass-panel-hover rounded-3xl p-8 border flex flex-col justify-between ${
            theme === "dark" ? "border-slate-800" : "border-slate-200"
          }`}>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center text-3xl mb-6 shadow-md">
                <FaWindows />
              </div>
              <h3 className="text-2xl font-black">Windows Kassa (.exe)</h3>
              <p className={`text-xs mt-2 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                Kassa monobloklari, kassa noutbuklari, Windows 10 va 11 uchun to‘liq o‘rnatish paketi.
              </p>

              <div className="mt-6 space-y-2 text-xs font-bold text-slate-400">
                <div>✓ Termal printerlar (58mm/80mm)</div>
                <div>✓ Shtrih-Print tarmoq tarozilari (UDP)</div>
                <div>✓ USB shtrix-kod skanerlar</div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href="http://189.74.99.97/uploads/Shop-Admin.uz_POS_Setup.exe"
                download="Shop-Admin.uz_POS_Setup.exe"
                className="w-full py-3.5 rounded-xl font-black text-xs bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 hover:opacity-95 flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all transform hover:-translate-y-0.5"
              >
                <FiDownload className="text-base" />
                Windows Setup Yuklab Olish (.exe)
              </a>
              <a
                href="https://drive.google.com/file/d/1yB4Sg9SijQtf1T6WN_wkzNQhEP_GFoqy/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-xl font-bold text-[11px] border flex items-center justify-center gap-2 transition-all ${
                  theme === "dark" ? "border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/50" : "border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                Google Drive orqali yuklash (zaxira)
              </a>
              <span className="text-[11px] text-center block text-slate-400 font-medium">
                v0.1.24 • Windows 10 / 11 (64-bit) uchun to‘liq kassa dasturi
              </span>
            </div>
          </div>

          {/* Android App */}
          <div className={`glass-panel glass-panel-hover rounded-3xl p-8 border flex flex-col justify-between ${
            theme === "dark" ? "border-slate-800" : "border-slate-200"
          }`}>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center text-3xl mb-6 shadow-md">
                <FaAndroid />
              </div>
              <h3 className="text-2xl font-black">Android Mobil Kassa</h3>
              <p className={`text-xs mt-2 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                Telefon va planshet orqali savdo qilish, kamera orqali shtrix-kod skanerlash va monitoring.
              </p>

              <div className="mt-6 space-y-2 text-xs font-bold text-slate-400">
                <div>✓ Android 8.0 va undan yuqori</div>
                <div>✓ Bluetooth chek printerlar</div>
                <div>✓ Do‘kon egasi uchun jonli statistika</div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href="http://189.74.99.97/uploads/Shop-Admin.uz_Mobile.apk"
                download="Shop-Admin.uz_Mobile.apk"
                className={`w-full py-3.5 rounded-xl font-black text-xs border flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 ${
                  theme === "dark" ? "bg-slate-900 hover:bg-slate-800 text-white border-slate-700" : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
                }`}
              >
                <FiSmartphone className="text-base text-emerald-500" />
                Android APK Yuklab Olish (.apk)
              </a>
              <a
                href="https://drive.google.com/file/d/1oMJt4wtP8aPm3ZeT3AX5rTQRs_uOGPno/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-xl font-bold text-[11px] border flex items-center justify-center gap-2 transition-all ${
                  theme === "dark" ? "border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/50" : "border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                Google Drive orqali yuklash (zaxira)
              </a>
              <span className="text-[11px] text-center block text-slate-400 font-medium">
                Barcha Android telefon va planshetlar uchun
              </span>
            </div>
          </div>

          {/* macOS & iOS Web */}
          <div className={`glass-panel glass-panel-hover rounded-3xl p-8 border flex flex-col justify-between ${
            theme === "dark" ? "border-slate-800" : "border-slate-200"
          }`}>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-slate-500/15 text-slate-300 flex items-center justify-center text-3xl mb-6 shadow-md">
                <FaApple />
              </div>
              <h3 className="text-2xl font-black">macOS & iOS (Apple)</h3>
              <p className={`text-xs mt-2 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                MacBook va iMac kompyuterlari uchun DMG ilova, hamda iPad/iPhone brauzer PWA kassa.
              </p>

              <div className="mt-6 space-y-2 text-xs font-bold text-slate-400">
                <div>✓ Apple Silicon (M1/M2/M3/M4) va Intel</div>
                <div>✓ iPad uchun to‘liq sensorli kassa</div>
                <div>✓ Bulutli tezkor sinxronizatsiya</div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href="http://189.74.99.97/uploads/Shop-Admin.uz_POS.dmg"
                download="Shop-Admin.uz_POS.dmg"
                className={`w-full py-3.5 rounded-xl font-black text-xs border flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 ${
                  theme === "dark" ? "bg-slate-900 hover:bg-slate-800 text-white border-slate-700" : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
                }`}
              >
                <FaApple className="text-base" />
                macOS DMG Yuklab Olish (.dmg)
              </a>
              <a
                href="https://apps.apple.com/ci/app/admin-shop/id6840893995"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl font-black text-xs bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:opacity-95 flex items-center justify-center gap-2 shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <FaApple className="text-base" />
                App Store’dan yuklab olish (iPhone / iPad)
              </a>
              <span className="text-[11px] text-center block text-slate-400 font-medium">
                v0.1.24 • Apple Silicon (M1–M4), Intel Mac va iOS uchun
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION (PROMPT SECTION 14) */}
      <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <CtaSection
          theme={theme}
          onOpenLeadModal={(plan) => {
            if (plan) setLeadForm((p) => ({ ...p, plan }));
            setIsLeadModalOpen(true);
          }}
          onOpenDemo={() => scrollToSection("pos-demo")}
        />
      </section>

      {/* FOOTER */}
      <footer className={`border-t py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-xs ${
        theme === "dark" ? "border-white/10 text-slate-400" : "border-slate-200 text-slate-600"
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Shop-Admin.uz Logo"
                width={36}
                height={36}
                className="w-9 h-9 object-contain drop-shadow-sm"
              />
              <span className={`font-black text-lg ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                Shop-Admin<span className="text-emerald-500">.uz</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              O‘zbekistondagi do‘kon, kafe va qandolat korxonalari uchun 100% oflayn ishlaydigan
              zamonaviy POS kassa va ombor hisobi dasturi.
            </p>
            <div className="pt-2">
              <a
                href="https://t.me/shop_admin_uz_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-bold"
              >
                <FaTelegramPlane /> @shop_admin_uz_bot
              </a>
            </div>
          </div>

          {/* Col 2: Yo‘nalishlar */}
          <div>
            <h4 className={`font-black text-sm uppercase tracking-wider mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Biznes yo‘nalishlari
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/do-kon-uchun-pos" className="hover:text-emerald-400 transition">
                  Do‘kon & Supermarket POS
                </Link>
              </li>
              <li>
                <Link href="/kafe-restoran-uchun-pos" className="hover:text-amber-400 transition">
                  Kafe & Restoran POS
                </Link>
              </li>
              <li>
                <Link href="/shirinliklar-uchun-hisob" className="hover:text-pink-400 transition">
                  Shirinliklar & Qandolat POS
                </Link>
              </li>
              <li>
                <Link href="/offline-pos" className="hover:text-cyan-400 transition">
                  Oflayn kassa imkoniyati
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Mahsulot va Tariflar */}
          <div>
            <h4 className={`font-black text-sm uppercase tracking-wider mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Mahsulot & Narxlar
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/narxlar" className="hover:text-emerald-400 transition">
                  Shaffof tariflar (100 000 / 150 000 so‘m)
                </Link>
              </li>
              <li>
                <a href="#pos-demo" onClick={(e) => { e.preventDefault(); scrollToSection("pos-demo"); }} className="hover:text-emerald-400 transition">
                  Interaktiv POS demo
                </a>
              </li>
              <li>
                <a href="#download" onClick={(e) => { e.preventDefault(); scrollToSection("download"); }} className="hover:text-emerald-400 transition">
                  Ilovani yuklab olish (Win / Mac)
                </a>
              </li>
              <li>
                <Link href="/guide" className="hover:text-emerald-400 transition">
                  Foydalanish qo‘llanmasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Bog‘lanish va Huquqiy */}
          <div>
            <h4 className={`font-black text-sm uppercase tracking-wider mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Yordam & Huquqiy
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/aloqa" className="hover:text-emerald-400 transition">
                  Qo‘llab-quvvatlash va aloqa
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-emerald-400 transition">
                  Maxfiylik siyosati (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link href="/foydalanish-shartlari" className="hover:text-emerald-400 transition">
                  Foydalanish shartlari (Oferta)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <p>© {new Date().getFullYear()} Shop-Admin.uz. Barcha huquqlar himoyalangan.</p>
          <p className="text-[11px]">O‘zbekiston bozoriga moslashtirilgan milliy ERP tizimi.</p>
        </div>
      </footer>

      {/* LIVE SALES TICKER (PROMPT SECTION 6) */}
      <LiveSalesTicker />

      {/* LEAD MODAL (14 KUN BEPUL RO‘YXATDAN O‘TISH) */}
      {isLeadModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto"
          onClick={() => setIsLeadModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden my-auto ${
              theme === "dark"
                ? "bg-slate-900 border-white/10 text-white shadow-black/70"
                : "bg-white border-slate-200 text-slate-900 shadow-slate-300/60"
            }`}
          >
            {/* Decorative Top Gradient Header */}
            <div className={`relative px-6 pt-6 pb-5 border-b ${
              theme === "dark"
                ? "bg-gradient-to-br from-emerald-500/15 via-cyan-500/10 to-slate-900 border-white/10"
                : "bg-gradient-to-br from-emerald-50 via-teal-50/70 to-white border-slate-200"
            }`}>
              <button
                type="button"
                onClick={() => setIsLeadModalOpen(false)}
                aria-label="Oynani yopish"
                className={`absolute top-4 right-4 p-2 rounded-xl transition-all cursor-pointer ${
                  theme === "dark"
                    ? "text-slate-400 hover:text-white hover:bg-white/10"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/70"
                }`}
              >
                <FiX className="text-lg" />
              </button>

              <div className="flex items-center gap-3.5 pr-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/25 shrink-0">
                  <FiZap />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-black uppercase tracking-wider text-emerald-500">
                    <FiStar className="w-3 h-3" />
                    14 kun bepul sinov
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mt-1 tracking-tight">
                    Biznesingizni hoziroq ulang
                  </h3>
                </div>
              </div>
              <p className={`text-xs mt-2.5 leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                Ma’lumotlaringizni qoldiring — 5 daqiqada kassa dasturi va shaxsiy kabinetingizni tayyorlab beramiz.
              </p>
            </div>

            <div className="p-6">
              {leadSubmitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-500/30 text-emerald-500 mx-auto flex items-center justify-center text-3xl shadow-lg">
                    <FiCheckCircle />
                  </div>
                  <h4 className="text-2xl font-black">Arizangiz qabul qilindi!</h4>
                  <p className={`text-xs max-w-xs mx-auto leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                    Mutaxassisimiz tez orada siz bilan bog‘lanib, 14 kunlik bepul sinov akkauntingizni ochib beradi.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsLeadModalOpen(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:opacity-90 transition cursor-pointer"
                  >
                    Yopish
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  {/* Name & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold mb-1.5">Ismingiz</label>
                      <div className="relative">
                        <FiUser className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder="Masalan: Sardor"
                          value={leadForm.name}
                          onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm outline-none transition ${
                            theme === "dark"
                              ? "bg-slate-950 border-slate-800 focus:border-emerald-500"
                              : "bg-slate-50 border-slate-300 focus:border-emerald-500"
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Telefon raqamingiz</label>
                      <div className="relative">
                        <FiPhoneCall className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          placeholder="+998 90 123 45 67"
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm outline-none transition ${
                            theme === "dark"
                              ? "bg-slate-950 border-slate-800 focus:border-emerald-500"
                              : "bg-slate-50 border-slate-300 focus:border-emerald-500"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Business Type Icon Cards */}
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Biznes yo‘nalishingiz</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "retail", label: "Do‘kon", sub: "Savdo & Market", icon: FiShoppingBag, active: "border-emerald-500 bg-emerald-500/15 text-emerald-400" },
                        { id: "cafe", label: "Kafe & Oshxona", sub: "Stol & KDS", icon: FiCoffee, active: "border-orange-500 bg-orange-500/15 text-orange-400" },
                        { id: "auto", label: "Avto Zapchast", sub: "VIN / OEM & STO", icon: FiTool, active: "border-amber-500 bg-amber-500/15 text-amber-400" },
                        { id: "bakery", label: "Shirinlik POS", sub: "Tort & Qandolat", icon: GiCakeSlice, active: "border-rose-500 bg-rose-500/15 text-rose-400" },
                      ].map((biz) => {
                        const BizIcon = biz.icon;
                        const isSelected = leadForm.businessType === biz.id;
                        return (
                          <button
                            key={biz.id}
                            type="button"
                            onClick={() => setLeadForm({ ...leadForm, businessType: biz.id })}
                            className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? biz.active
                                : theme === "dark"
                                  ? "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isSelected
                                ? "bg-white/10"
                                : theme === "dark" ? "bg-slate-900 text-slate-400" : "bg-white text-slate-500 border border-slate-200"
                            }`}>
                              <BizIcon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-black truncate">{biz.label}</div>
                              <div className={`text-[10px] truncate ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{biz.sub}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Plan Selection Cards */}
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Tanlangan tarif</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setLeadForm({ ...leadForm, plan: "basic" })}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          leadForm.plan === "basic"
                            ? "bg-emerald-500/15 border-emerald-500 ring-1 ring-emerald-500/40"
                            : theme === "dark"
                              ? "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black">
                            <FiZap className="text-emerald-500" /> Basic
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">1 kassa</span>
                        </div>
                        <div className="mt-1 text-sm font-black text-emerald-500">
                          100 000 <span className="text-[10px] font-semibold text-slate-400">so‘m/oy</span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setLeadForm({ ...leadForm, plan: "standard" })}
                        className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          leadForm.plan === "standard"
                            ? "bg-gradient-to-br from-emerald-500/20 to-teal-500/15 border-emerald-500 ring-1 ring-emerald-500/40"
                            : theme === "dark"
                              ? "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[9px] font-black uppercase">
                          Ommabop
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black">
                            <FiStar className="text-amber-400" /> Standart
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">3 kassa</span>
                        </div>
                        <div className="mt-1 text-sm font-black text-emerald-500">
                          150 000 <span className="text-[10px] font-semibold text-slate-400">so‘m/oy</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={leadLoading}
                    className="w-full py-3.5 rounded-xl font-black text-sm bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {leadLoading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                        <span>Yuborilmoqda...</span>
                      </>
                    ) : (
                      <>
                        <FiCheckCircle className="text-base" />
                        <span>Hoziroq faollashtirish (14 kun bepul)</span>
                      </>
                    )}
                  </button>

                  {/* Trust Badges */}
                  <div className={`flex items-center justify-center gap-4 pt-1 text-[11px] font-semibold ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                    <span className="inline-flex items-center gap-1"><FiShield className="text-emerald-500" /> Karta talab etilmaydi</span>
                    <span className="inline-flex items-center gap-1"><FiClock className="text-cyan-500" /> 5 daqiqada tayyor</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
