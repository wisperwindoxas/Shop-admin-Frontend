"use client";

import React, { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ShowcaseDirKey } from "./ProductShowcase";

interface HeroSlide {
  id: ShowcaseDirKey;
  label: string;
  title: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "retail",
    label: "Do‘konlar",
    title: "shop-admin.uz — Do‘konlar boshqaruv paneli",
    image: "/screenshots/retail/dashboard.png",
  },
  {
    id: "cafe",
    label: "Kafe va restoranlar",
    title: "shop-admin.uz — Kafe va restoranlar paneli",
    image: "/screenshots/cafe/dashboard.png",
  },
  {
    id: "bakery",
    label: "Qandolat va shirinliklar",
    title: "shop-admin.uz — Shirinliklar va qandolat paneli",
    image: "/screenshots/bakery/dashboard.png",
  },
  {
    id: "auto",
    label: "Avto ehtiyot qismlar",
    title: "shop-admin.uz — Avto ehtiyot qismlar paneli",
    image: "/screenshots/auto/dashboard.png",
  },
];

interface HeroPreviewSliderProps {
  onSelectDirection?: (dir: ShowcaseDirKey) => void;
}

export default function HeroPreviewSlider({ onSelectDirection }: HeroPreviewSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[index];

  const goPrev = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <div
      className="mt-12 sm:mt-14 space-y-4 sa-fade-up"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top compact direction pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {HERO_SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-colors duration-200 cursor-pointer ${
                active
                  ? "bg-[#13A89E] border-[#13A89E] text-white"
                  : "bg-[#F7F9FA] border-[#E5E9ED] text-[#64748B] hover:text-[#172B3A]"
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      {/* Preview Frame */}
      <div className="rounded-2xl border border-[#E5E9ED] bg-[#F7F9FA] p-2 sm:p-3">
        <div className="rounded-xl border border-[#E5E9ED] bg-white overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E9ED] bg-[#F7F9FA]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E9ED]" />
              </span>
              <span className="text-[12px] text-[#64748B] ml-2 truncate">
                {current.title}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Oldingi slayd"
                className="w-7 h-7 rounded-lg border border-[#E5E9ED] bg-white text-[#64748B] hover:text-[#172B3A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Keyingi slayd"
                className="w-7 h-7 rounded-lg border border-[#E5E9ED] bg-white text-[#64748B] hover:text-[#172B3A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative aspect-[16/10] w-full bg-[#F7F9FA] overflow-hidden cursor-pointer"
            onClick={() => onSelectDirection?.(current.id)}
            title="Barcha bo‘limlarni ko‘rish"
          >
            {HERO_SLIDES.map((slide, i) => {
              const active = i === index;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transform-gpu transition-all duration-500 ease-out ${
                    active
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-[1.01] z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={`ShopAdmin — ${slide.label}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom dot indicators */}
      <div className="flex items-center justify-center gap-2">
        {HERO_SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${slide.label} slaydiga o‘tish`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                active ? "w-6 bg-[#13A89E]" : "w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
