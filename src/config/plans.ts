export type BusinessDirection = "retail" | "cafe" | "auto" | "sweets";

export interface PricingPlan {
  id: "basic" | "standard";
  name: string;
  badge: string;
  posLimit: string;
  price: number;
  priceFormatted: string;
  period: string;
  description: string;
  directionTitle: string;
  directionNotice: string;
  features: string[];
  recommended?: boolean;
}

export interface DirectionPlanSet {
  directionId: BusinessDirection;
  title: string;
  subtitle: string;
  tagline: string;
  iconName: string;
  badgeColor: string;
  basic: PricingPlan;
  standard: PricingPlan;
}

export const DIRECTION_PLANS: Record<BusinessDirection, DirectionPlanSet> = {
  retail: {
    directionId: "retail",
    title: "Do‘kon & Supermarket",
    subtitle: "Chakana savdo, oziq-ovqat, maishiy va kiyim do‘konlari uchun",
    tagline: "Shtrix-kod, ombor, nasiya daftari va tezkor savdo",
    iconName: "FiShoppingBag",
    badgeColor: "emerald",
    basic: {
      id: "basic",
      name: "Do‘kon Basic",
      badge: "Boshlang‘ich",
      posLimit: "1 ta kassa",
      price: 100000,
      priceFormatted: "100 000",
      period: "so‘m / oyiga",
      directionTitle: "Do‘kon yo‘nalishi uchun",
      directionNotice: "Faqat do‘kon savdosi uchun amal qiladi. Boshqa yo‘nalishlar alohida tariflanadi.",
      description: "1 ta kassa bilan ishlaydigan kichik do‘kon yoki chakana savdo nuqtalari uchun.",
      features: [
        "1 ta savdo nuqtasi (Do‘kon POS Kassasi)",
        "Cheksiz tovarlar va shtrix-kodlar kiritish",
        "Shtrix-kod skaner (USB / Bluetooth) qo‘llab-quvvatlash",
        "100% Oflayn ishlash va 58/80mm chek chiqarish",
        "Ombor qoldiqlari va tannarx hisobi",
        "Kassa smenasini ochish va yopish (Z-hisobot)",
        "Kassir PIN kodi (Tovarni o‘chirish himoyasi)",
        "Kunlik va oylik asosiy savdo hisobotlari",
      ],
    },
    standard: {
      id: "standard",
      name: "Do‘kon Standart",
      badge: "Eng ommabop",
      posLimit: "3 tagacha kassa",
      price: 150000,
      priceFormatted: "150 000",
      period: "so‘m / oyiga",
      recommended: true,
      directionTitle: "Do‘kon yo‘nalishi uchun",
      directionNotice: "Faqat do‘kon savdosi uchun amal qiladi (150 000 so‘m/oy). Kafe yoki shirinlik alohida to‘lanadi.",
      description: "Supermarket, minimarket va rivojlanayotgan do‘konlar uchun to‘liq kassa va omborxona ERP tizimi.",
      features: [
        "3 tagacha kassa va bir nechta omborlar hisobi",
        "Nasiya (qarz) daftari + mijozlar limiti nazorati va avtomatik SMS",
        "Shtrih-Print va CAS elektron tarozilari integratsiyasi (PLU va jonli vazn)",
        "Tasnif (MXIK) kodlari va fiskal chek chop etish",
        "Kamomad va inventarizatsiya taqqoslash jurnali",
        "Ta’minotchilar hisobi, xaridlar kirimi va kerakli tovarlar ro‘yxati",
        "Kassa smenasi, g‘azna balansi va to‘liq Z-hisobotlar",
        "Xodimlar rollari va huquqlar nazorati (Kassir, Omborchi, Boshqaruvchi)",
        "Telegram bot: kunlik savdo tushumi va xavfsizlik xabarlari",
        "VIP ko‘mak va bepul masofaviy/joyida sozlash",
      ],
    },
  },

  cafe: {
    directionId: "cafe",
    title: "Kafe & Restoran",
    subtitle: "Kafe, qahvaxona, fastfud, restoran va pizzeriyalar uchun",
    tagline: "Stollar xaritasi, oshxona KDS cheki va taom modifikatorlari",
    iconName: "FiCoffee",
    badgeColor: "amber",
    basic: {
      id: "basic",
      name: "Kafe Basic",
      badge: "Boshlang‘ich",
      posLimit: "1 ta terminal",
      price: 100000,
      priceFormatted: "100 000",
      period: "so‘m / oyiga",
      directionTitle: "Kafe & Restoran uchun",
      directionNotice: "Faqat kafe/restoran tizimi uchun amal qiladi. Boshqa yo‘nalishlar alohida tariflanadi.",
      description: "Kichik qahvaxona, kofe-to-go va bitta kassali tezkor ovqatlanish nuqtalari uchun.",
      features: [
        "1 ta kassa terminali (Tezkor kassa rejimi)",
        "Taomlar menyusi va toifalari (issiq taom, ichimlik)",
        "Chek printeri (58/80mm) va to‘lov turlari",
        "100% oflayn rejimda buyurtma olish",
        "Kunlik va smena tushumi hisoboti",
        "Kassir va barmen PIN kodi himoyasi",
        "Xizmat haqi (% servis) belgilangan hisobi",
      ],
    },
    standard: {
      id: "standard",
      name: "Kafe Standart",
      badge: "Eng ommabop",
      posLimit: "3 tagacha kassa / planshet",
      price: 150000,
      priceFormatted: "150 000",
      period: "so‘m / oyiga",
      recommended: true,
      directionTitle: "Kafe & Restoran uchun",
      directionNotice: "Faqat kafe/restoran tizimi uchun amal qiladi (150 000 so‘m/oy). Do‘kon yoki shirinlik alohida to‘lanadi.",
      description: "Stollar, ofitsiantlar va oshxona printerlari bilan ishlovchi to‘liq restoran avtomatlashtirish tizimi.",
      features: [
        "3 tagacha terminal / planshet (Kassa va ofitsiantlar)",
        "Interaktiv stollar xaritasi (Zallar, VIP, Terassa, stol bron qilish)",
        "Oshxona KDS ekrani, stop-list va oshxona printeriga avtomatik chek",
        "QR menyu boshqaruvi va mehmonlar uchun elektron menyu",
        "Bar va oshxona printerlarini tarmoq (LAN/Wi-Fi) bo‘yicha ajratish",
        "Taom modifikatorlari (muzli, shakarsiz, qo‘shimcha sous)",
        "Hisobni bo‘lish (Split check) va stollarni ko‘chirish/birlashtirish",
        "Taom retseptlari (Kalkulyatsiya, tex-karta va masalliqlar sarfi)",
        "Ofitsiantlar va kadrlar smena hisoboti",
        "Telegram bot: kunlik restoran aylanmasi va xavfsizlik xabarlari",
      ],
    },
  },

  sweets: {
    directionId: "sweets",
    title: "Shirinliklar & Qandolat",
    subtitle: "Qandolat do‘koni, buyurtma tort ustaxonalari va desert sexlari uchun",
    tagline: "Vaznli savdo, tort buyurtmalari, avans va sexga uzatish",
    iconName: "GiCakeSlice",
    badgeColor: "pink",
    basic: {
      id: "basic",
      name: "Qandolat Basic",
      badge: "Boshlang‘ich",
      posLimit: "1 ta kassa",
      price: 100000,
      priceFormatted: "100 000",
      period: "so‘m / oyiga",
      directionTitle: "Shirinliklar yo‘nalishi uchun",
      directionNotice: "Faqat shirinliklar tizimi uchun amal qiladi. Boshqa yo‘nalishlar alohida tariflanadi.",
      description: "Bitta kassa orqali tayyor pishiriq va shirinliklar sotadigan kichik do‘konlar uchun.",
      features: [
        "1 ta kassa nuqtasi (Shirinliklar uchun moslashgan kassa)",
        "Pishiriqlar, tortlar va konfetlar katalogi",
        "100% Oflayn rejim va chek chop etish",
        "Smena va kunlik shirinliklar savdosi hisoboti",
        "Kassir ruxsatlari va PIN kod nazorati",
        "Quti va qadoqlar hisobi (asosiy)",
      ],
    },
    standard: {
      id: "standard",
      name: "Qandolat Standart",
      badge: "Eng ommabop",
      posLimit: "3 tagacha kassa",
      price: 150000,
      priceFormatted: "150 000",
      period: "so‘m / oyiga",
      recommended: true,
      directionTitle: "Shirinliklar yo‘nalishi uchun",
      directionNotice: "Faqat shirinliklar tizimi uchun amal qiladi (150 000 so‘m/oy). Do‘kon yoki kafe alohida to‘lanadi.",
      description: "Buyurtma tortlar, tarozi, avans va qandolatchi sexi bilan ishlaydigan qandolatchilik korxonalari uchun.",
      features: [
        "3 tagacha kassa va tarmoq shoxobchalari hisobi",
        "Stollarsiz, vizual rasmli Shirinliklar POS kassa oynasi",
        "Elektron tarozi integratsiyasi (gramm aniqligida tortish)",
        "Maxsus tort buyurtmalari va yetkazish vaqti kalendari",
        "Tabrik yozuvlari, bezak va dizayn talablarini qayd etish",
        "Oldindan to‘lov (avans) qabul qilish va yakuniy qoldiqni to‘lash cheki",
        "Qandolat sexiga buyurtma uzatish (KDS) va holatlar nazorati",
        "Sex partiyalari va mahsulotlar yaroqlilik muddati (srok) nazorati",
        "Quti, dona va gramm birliklarida sotish hamda tex-karta xarajatlari",
        "Telegram bot: kunlik buyurtmalar va tushum xabarlari",
      ],
    },
  },
  auto: {
    directionId: "auto",
    title: "Avto Ehtiyot Qismlari",
    subtitle: "Zapchast do‘konlari, avtobozorlar va STO hamkorlari uchun",
    tagline: "VIN/OEM qidiruv, Chakana/Usta/Optom narxlar va polka hisobi",
    iconName: "FiTool",
    badgeColor: "amber",
    basic: {
      id: "basic",
      name: "Avto Start",
      badge: "Boshlang‘ich",
      posLimit: "1 ta kassa",
      price: 100000,
      priceFormatted: "100 000",
      period: "so‘m / oyiga",
      directionTitle: "Avto ehtiyot qismlari yo‘nalishi uchun",
      directionNotice: "Faqat avto ehtiyot qismlari tizimi uchun amal qiladi. Boshqa yo‘nalishlar alohida tariflanadi.",
      description: "Bitta kassa bilan ishlaydigan kichik zapchast do‘koni va avtobozor rastalari uchun.",
      features: [
        "1 ta kassa nuqtasi (Zapchast POS terminali)",
        "Artikul, OEM kod va shtrix-kod orqali tezkor qidiruv",
        "Ombor va stellaj/polka manzili hisobi",
        "100% Oflayn rejim va chek chop etish",
        "Smena, kunlik savdo va qoldiq hisobotlari",
        "Mijozlar va ustalar nasiya daftari",
      ],
    },
    standard: {
      id: "standard",
      name: "Avto Standart",
      badge: "Eng ommabop",
      posLimit: "3 tagacha kassa",
      price: 150000,
      priceFormatted: "150 000",
      period: "so‘m / oyiga",
      recommended: true,
      directionTitle: "Avto ehtiyot qismlari yo‘nalishi uchun",
      directionNotice: "Faqat avto ehtiyot qismlari tizimi uchun amal qiladi (150 000 so‘m/oy). Do‘kon yoki kafe alohida to‘lanadi.",
      description: "Katta zapchast do‘konlari, STO hamkorlari va ulgurji-chakana savdo tarmoqlari uchun.",
      features: [
        "3 tagacha kassa va filiallararo qoldiq ko‘rish",
        "VIN-kod va avtomobil modeli bo‘yicha moslik qidiruvi",
        "3 xil narx darajasi: Chakana, Usta (STO) va Optom",
        "Ustalar (STO) bonusi va hamkorlik hisob-kitobi",
        "Analog va original ehtiyot qismlarni bog‘lash",
        "Polka, qator va stellaj bo‘yicha tezkor inventarizatsiya",
        "Qaytarishlar, kafolat va almashtirish nazorati",
        "Telegram bot: kunlik tushum, nasiya va kam qoldiq xabarlari",
      ],
    },
  },
};

// Orqaga moslik (Backward compatibility) uchun standart Do‘kon tariflari
export const PRICING_PLANS = {
  basic: DIRECTION_PLANS.retail.basic,
  standard: DIRECTION_PLANS.retail.standard,
};
