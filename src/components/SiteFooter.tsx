import React from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#E5E9ED] bg-[#F7F9FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-[14px] leading-relaxed text-[#64748B] max-w-[260px]">
              Savdo, ombor, moliya va xodimlar nazorati uchun yagona boshqaruv tizimi.
            </p>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold text-[#172B3A] mb-3.5">Mahsulot</h3>
            <ul className="space-y-2.5 text-[14px] text-[#64748B]">
              <li><Link href="/#features" className="hover:text-[#172B3A] transition-colors">Imkoniyatlar</Link></li>
              <li><Link href="/#showcase" className="hover:text-[#172B3A] transition-colors">Tizim ko‘rinishi</Link></li>
              <li><Link href="/narxlar" className="hover:text-[#172B3A] transition-colors">Tariflar</Link></li>
              <li><Link href="/#download" className="hover:text-[#172B3A] transition-colors">Yuklab olish</Link></li>
              <li><Link href="/guide" className="hover:text-[#172B3A] transition-colors">Qo‘llanma</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold text-[#172B3A] mb-3.5">Yo‘nalishlar</h3>
            <ul className="space-y-2.5 text-[14px] text-[#64748B]">
              <li><Link href="/#directions" className="hover:text-[#172B3A] transition-colors">Do‘konlar</Link></li>
              <li><Link href="/#directions" className="hover:text-[#172B3A] transition-colors">Kafe va restoranlar</Link></li>
              <li><Link href="/#directions" className="hover:text-[#172B3A] transition-colors">Qandolat va shirinliklar</Link></li>
              <li><Link href="/#directions" className="hover:text-[#172B3A] transition-colors">Avto ehtiyot qismlar</Link></li>
              <li><Link href="/#features" className="hover:text-[#172B3A] transition-colors">Oflayn kassa</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold text-[#172B3A] mb-3.5">Aloqa va hujjatlar</h3>
            <ul className="space-y-2.5 text-[14px] text-[#64748B]">
              <li>
                <a href="tel:+998703155565" className="hover:text-[#172B3A] transition-colors">
                  +998 70 315 55 65
                </a>
              </li>
              <li>
                <a href="mailto:info@shop-admin.uz" className="hover:text-[#172B3A] transition-colors">
                  info@shop-admin.uz
                </a>
              </li>
              <li><Link href="/aloqa" className="hover:text-[#172B3A] transition-colors">Aloqa sahifasi</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#172B3A] transition-colors">Maxfiylik siyosati</Link></li>
              <li><Link href="/terms" className="hover:text-[#172B3A] transition-colors">Foydalanish shartlari</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E5E9ED] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#64748B]">
          <p>© {new Date().getFullYear()} ShopAdmin. Barcha huquqlar himoyalangan.</p>
          <p>Toshkent, O‘zbekiston</p>
        </div>
      </div>
    </footer>
  );
}
