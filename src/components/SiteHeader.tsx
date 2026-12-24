"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiCompass,
  FiGrid,
  FiMonitor,
  FiTag,
  FiDownload,
  FiPhone,
} from "react-icons/fi";
import BrandLogo from "./BrandLogo";

interface SiteHeaderProps {
  onOpenRegister?: () => void;
}

const NAV_ITEMS = [
  { id: "directions", label: "Yo‘nalishlar", href: "/#directions", icon: FiCompass },
  { id: "showcase", label: "Tizim", href: "/#showcase", icon: FiMonitor },
  { id: "features", label: "Imkoniyatlar", href: "/#features", icon: FiGrid },
  { id: "pricing", label: "Tariflar", href: "/#pricing", icon: FiTag },
  { id: "download", label: "Yuklab olish", href: "/#download", icon: FiDownload },
  { id: "aloqa", label: "Aloqa", href: "/aloqa", icon: FiPhone },
];

export default function SiteHeader({ onOpenRegister }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== "/") return;
      const sectionIds = ["directions", "showcase", "features", "pricing", "download"];
      const probeY = window.scrollY + 140;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (probeY >= el.offsetTop) {
          current = id;
        }
      }
      setActiveId(current);
    };

    if (pathname === "/narxlar") {
      setActiveId("pricing");
    } else if (pathname === "/aloqa") {
      setActiveId("aloqa");
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleRegisterClick = () => {
    setMobileOpen(false);
    if (onOpenRegister) {
      onOpenRegister();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#E5E9ED]"
          : "bg-white border-transparent"
      }`}
    >
      <div
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-200 ${
          scrolled ? "h-14" : "h-[72px]"
        }`}
      >
        {/* Left: User Logo */}
        <BrandLogo />

        {/* Center: Navigation with SVG icons + active background */}
        <nav aria-label="Asosiy navigatsiya" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium rounded-[10px] transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? "bg-[#EBF7F6] text-[#0F8E85] font-semibold"
                    : "text-[#64748B] hover:text-[#172B3A] hover:bg-[#F7F9FA]"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive ? "text-[#13A89E]" : "text-[#94A3B8]"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Auth buttons */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href="http://189.74.99.97:3000/login"
            className="px-3.5 py-2 text-[13.5px] font-medium text-[#172B3A] hover:text-[#13A89E] rounded-[10px] transition-colors duration-150 whitespace-nowrap"
          >
            Kirish
          </a>
          {onOpenRegister ? (
            <button
              type="button"
              onClick={handleRegisterClick}
              className="sa-btn-primary px-4 py-2 text-[13.5px] whitespace-nowrap cursor-pointer"
            >
              Ro‘yxatdan o‘tish
            </button>
          ) : (
            <Link href="/#pricing" className="sa-btn-primary px-4 py-2 text-[13.5px] whitespace-nowrap">
              Ro‘yxatdan o‘tish
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E9ED] text-[#172B3A] hover:bg-[#F7F9FA] transition-colors cursor-pointer"
        >
          {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div id="mobile-nav" className="lg:hidden border-t border-[#E5E9ED] bg-white sa-fade-in">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 text-[15px] font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-[#EBF7F6] text-[#0F8E85] font-semibold"
                      : "text-[#172B3A] hover:bg-[#F7F9FA]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#13A89E]" : "text-[#64748B]"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-[#E5E9ED] flex flex-col gap-2">
              <a
                href="http://189.74.99.97:3000/login"
                className="sa-btn-secondary w-full py-2.5 text-[14px]"
              >
                Kirish
              </a>
              {onOpenRegister ? (
                <button
                  type="button"
                  onClick={handleRegisterClick}
                  className="sa-btn-primary w-full py-2.5 text-[14px] cursor-pointer"
                >
                  Ro‘yxatdan o‘tish
                </button>
              ) : (
                <Link
                  href="/#pricing"
                  onClick={() => setMobileOpen(false)}
                  className="sa-btn-primary w-full py-2.5 text-[14px]"
                >
                  Ro‘yxatdan o‘tish
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
