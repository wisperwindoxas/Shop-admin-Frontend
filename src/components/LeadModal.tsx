"use client";

import React, { useEffect, useState } from "react";
import { FiCheckCircle, FiX, FiUser, FiPhone, FiShoppingBag, FiCoffee, FiTool } from "react-icons/fi";
import { GiCakeSlice } from "react-icons/gi";

export type LeadBusinessType = "retail" | "cafe" | "bakery" | "auto";
export type LeadPlanType = "basic" | "standard";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  defaultBusinessType?: LeadBusinessType;
  defaultPlan?: LeadPlanType;
  basicPrice?: string;
  standardPrice?: string;
}

const BUSINESS_OPTIONS: Array<{
  id: LeadBusinessType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "retail", label: "Do‘konlar", icon: FiShoppingBag },
  { id: "cafe", label: "Kafe va restoranlar", icon: FiCoffee },
  { id: "bakery", label: "Qandolat va shirinlik", icon: GiCakeSlice },
  { id: "auto", label: "Boshqa / Avto ehtiyot", icon: FiTool },
];

export default function LeadModal({
  open,
  onClose,
  defaultBusinessType = "retail",
  defaultPlan = "standard",
  basicPrice = "100 000",
  standardPrice = "150 000",
}: LeadModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState<LeadBusinessType>(defaultBusinessType);
  const [plan, setPlan] = useState<LeadPlanType>(defaultPlan);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setBusinessType(defaultBusinessType);
      setPlan(defaultPlan);
      setSubmitted(false);
      setError(null);
    }
  }, [open, defaultBusinessType, defaultPlan]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          businessType,
          plan,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Ariza yuborishda xatolik yuz berdi.");
      }
      setSubmitted(true);
      setName("");
      setPhone("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ariza yuborishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#172B3A]/45 backdrop-blur-[2px] sa-fade-in overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] bg-white border border-[#E5E9ED] rounded-2xl p-6 sm:p-7 relative sa-modal-in my-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#172B3A] hover:bg-[#F7F9FA] transition-colors cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#EBF7F6] text-[#13A89E] mx-auto flex items-center justify-center">
              <FiCheckCircle className="w-6 h-6" />
            </div>
            <h3 id="lead-modal-title" className="text-[20px] font-bold text-[#172B3A]">
              Arizangiz qabul qilindi
            </h3>
            <p className="text-[14px] text-[#64748B] max-w-xs mx-auto leading-relaxed">
              Mutaxassisimiz tez orada siz bilan bog‘lanib, tizimni ulab beradi.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="sa-btn-primary px-6 py-2.5 text-[14px] cursor-pointer"
            >
              Yopish
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <p className="text-[12px] font-semibold text-[#13A89E] uppercase tracking-[0.06em]">
                14 kunlik bepul sinov
              </p>
              <h3 id="lead-modal-title" className="text-[22px] font-bold text-[#172B3A] tracking-[-0.02em] mt-1">
                Tizimga ulanish
              </h3>
              <p className="text-[14px] text-[#64748B] mt-1">
                Ma’lumotlaringizni qoldiring, sinov akkauntini ochib beramiz.
              </p>
            </div>

            {error && (
              <div className="px-3.5 py-2.5 rounded-[10px] border border-red-200 bg-red-50 text-[13px] text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="lead-name" className="block text-[13px] font-medium text-[#172B3A] mb-1.5">
                  Ismingiz
                </label>
                <div className="relative">
                  <FiUser className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="lead-name"
                    type="text"
                    required
                    placeholder="Sardor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 pl-9 pr-3 rounded-[10px] border border-[#E5E9ED] bg-[#FFFFFF] text-[14px] text-[#172B3A] placeholder:text-[#94A3B8] focus:border-[#13A89E] transition-colors outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lead-phone" className="block text-[13px] font-medium text-[#172B3A] mb-1.5">
                  Telefon raqam
                </label>
                <div className="relative">
                  <FiPhone className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    placeholder="+998 90 123 45 67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 pl-9 pr-3 rounded-[10px] border border-[#E5E9ED] bg-[#FFFFFF] text-[14px] text-[#172B3A] placeholder:text-[#94A3B8] focus:border-[#13A89E] transition-colors outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="block text-[13px] font-medium text-[#172B3A] mb-1.5">
                Biznes yo‘nalishi
              </span>
              <div className="grid grid-cols-2 gap-2">
                {BUSINESS_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = businessType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBusinessType(opt.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-[10px] border text-left text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#13A89E] bg-[#EBF7F6] text-[#172B3A]"
                          : "border-[#E5E9ED] bg-white text-[#64748B] hover:border-[#CBD5E1] hover:text-[#172B3A]"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#13A89E]" : "text-[#64748B]"}`} />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[13px] font-medium text-[#172B3A] mb-1.5">
                Tarif rejasi
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPlan("basic")}
                  className={`p-3 rounded-[10px] border text-left transition-colors cursor-pointer ${
                    plan === "basic"
                      ? "border-[#13A89E] bg-[#EBF7F6]"
                      : "border-[#E5E9ED] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="text-[13px] font-semibold text-[#172B3A]">Basic</div>
                  <div className="text-[14px] font-bold text-[#172B3A] mt-0.5">
                    {basicPrice} <span className="text-[11px] font-normal text-[#64748B]">so‘m/oy</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setPlan("standard")}
                  className={`p-3 rounded-[10px] border text-left transition-colors cursor-pointer ${
                    plan === "standard"
                      ? "border-[#13A89E] bg-[#EBF7F6]"
                      : "border-[#E5E9ED] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[13px] font-semibold text-[#172B3A]">Standart</span>
                    <span className="text-[10px] font-semibold text-[#13A89E]">Tavsiya</span>
                  </div>
                  <div className="text-[14px] font-bold text-[#172B3A] mt-0.5">
                    {standardPrice} <span className="text-[11px] font-normal text-[#64748B]">so‘m/oy</span>
                  </div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="sa-btn-primary w-full h-11 text-[14px] cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Yuborilmoqda...</span>
                </>
              ) : (
                <span>Ariza yuborish</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
