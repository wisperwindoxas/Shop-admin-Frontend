"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import BrandLogo from "./BrandLogo";

interface SiteHeaderProps {
  onOpenRegister?: () => void;
}

const NAV_ITEMS = [
  { label: "Yo‘nalishlar", href: "/#directions" },
  { label: "Imkoniyatlar", href: "/#features" },
  { label: "Tizim", href: "/#showcase" },
  { label: "Tariflar", href: "/#pricing" },
  { label: "Yuklab olish", href: "/#download" },
  { label: "Aloqa", href: "/aloqa" },
];

export default function SiteHeader({ onOpenRegister }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <div className={`max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-200 ${scrolled ? "h-14" : "h-[72px]"}`}>
        {/* Left: Logo */}
        <BrandLogo />

        {/* Center: Navigation */}
        <nav aria-label="Asosiy navigatsiya" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-[14px] font-medium text-[#64748B] hover:text-[#172B3A] rounded-lg hover:bg-[#F7F9FA] transition-colors duration-150 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Auth buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="http://189.74.99.97:3000/login"
            className="px-4 py-2 text-[14px] font-medium text-[#172B3A] hover:text-[#13A89E] rounded-[10px] transition-colors duration-150 whitespace-nowrap"
          >
            Kirish
          </a>
          {onOpenRegister ? (
            <button
              type="button"
              onClick={handleRegisterClick}
              className="sa-btn-primary px-4 py-2 text-[14px] whitespace-nowrap cursor-pointer"
            >
              Ro‘yxatdan o‘tish
            </button>
          ) : (
            <Link href="/#pricing" className="sa-btn-primary px-4 py-2 text-[14px] whitespace-nowrap">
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
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[#E5E9ED] bg-white sa-fade-in"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-[15px] font-medium text-[#172B3A] hover:bg-[#F7F9FA] rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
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
