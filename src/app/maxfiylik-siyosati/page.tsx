import React from "react";
import type { Metadata } from "next";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";

export const metadata: Metadata = {
  title: "Maxfiylik siyosati | ShopAdmin",
  description:
    "ShopAdmin POS dasturi foydalanuvchilarining shaxsiy va tijoriy ma’lumotlarini himoya qilish siyosati.",
  alternates: {
    canonical: "https://shop-admin.uz/maxfiylik-siyosati",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView defaultLang="uz" />;
}
