import React from "react";
import type { Metadata } from "next";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";

export const metadata: Metadata = {
  title: "Terms of Service | ShopAdmin POS",
  description:
    "Terms of Service (Public Offer) for ShopAdmin POS & ERP web, desktop, and mobile application.",
  alternates: {
    canonical: "https://shop-admin.uz/terms",
  },
};

export default function TermsPage() {
  return <PrivacyPolicyView defaultLang="en" activeDoc="terms" />;
}
