import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shop-admin.uz"),
  title: "ShopAdmin — Savdo, ombor va moliya boshqaruv tizimi",
  description:
    "Do‘kon, kafe, restoran, qandolat va boshqa savdo bizneslari uchun yagona POS kassa va boshqaruv tizimi. Oflayn rejim, skaner, tarozi va aniq hisobotlar.",
  keywords: [
    "pos tizimi",
    "kassa dasturi",
    "do‘kon uchun kassa dasturi",
    "kafe uchun pos tizimi",
    "shirinliklar hisob dasturi",
    "ombor hisobi dasturi",
    "savdo dasturi",
    "offline kassa dasturi",
    "shopadmin",
    "shop-admin.uz",
  ],
  alternates: {
    canonical: "https://shop-admin.uz",
  },
  openGraph: {
    title: "ShopAdmin — Biznesingizni boshqarish endi osonroq",
    description:
      "Savdo, ombor, moliya va xodimlar nazorati — barchasi yagona boshqaruv tizimida.",
    url: "https://shop-admin.uz",
    siteName: "ShopAdmin",
    images: [
      {
        url: "/screenshots/retail/dashboard.png",
        width: 1440,
        height: 900,
        alt: "ShopAdmin boshqaruv paneli",
      },
    ],
    locale: "uz_UZ",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://shop-admin.uz/#organization",
        name: "ShopAdmin",
        url: "https://shop-admin.uz",
        logo: "https://shop-admin.uz/icon.png",
        description:
          "Do‘kon, kafe, restoran, qandolat va savdo bizneslari uchun POS kassa va boshqaruv tizimi",
        address: {
          "@type": "PostalAddress",
          addressCountry: "UZ",
          addressLocality: "Toshkent",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+998-70-315-55-65",
          contactType: "customer service",
          availableLanguage: ["Uzbek", "Russian"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://shop-admin.uz/#website",
        url: "https://shop-admin.uz",
        name: "ShopAdmin",
        publisher: {
          "@id": "https://shop-admin.uz/#organization",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://shop-admin.uz/#software",
        name: "ShopAdmin POS",
        operatingSystem: "Windows, macOS, Android, iOS, Web",
        applicationCategory: "BusinessApplication",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "UZS",
          lowPrice: "100000",
          highPrice: "150000",
          offerCount: "2",
        },
      },
    ],
  };

  return (
    <html lang="uz" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-white text-[#172B3A] antialiased selection:bg-[#13A89E]/20 selection:text-[#172B3A]">
        {children}
      </body>
    </html>
  );
}
