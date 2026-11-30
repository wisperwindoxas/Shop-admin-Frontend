import React from "react";
import type { Metadata } from "next";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";

export const metadata: Metadata = {
  title: "Privacy Policy | ShopAdmin POS",
  description:
    "Privacy Policy for ShopAdmin POS & ERP web, desktop, and mobile application: how we collect, use, and protect personal and business data.",
  alternates: {
    canonical: "https://shop-admin.uz/privacy-policy",
  },
};

export default function EnglishPrivacyPolicyPage() {
  return <PrivacyPolicyView defaultLang="en" />;
}
