/** Tashqi manzillar bir joyda: .env orqali o'zgartiriladi (.env.example ga qarang). */
const trim = (url) => String(url || "").replace(/\/+$/, "");

export const API_URL = trim(import.meta.env.VITE_API_URL || "http://127.0.0.1:8001");
export const CABINET_URL = trim(import.meta.env.VITE_CABINET_URL || "http://localhost:3000");

export const cabinet = {
  signIn: `${CABINET_URL}/auth/sign-in`,
  signUp: `${CABINET_URL}/auth/sign-in?mode=register`,
  order: (tariffName) =>
    tariffName ? `${CABINET_URL}/admin/order/${encodeURIComponent(tariffName)}` : `${CABINET_URL}/admin/order`,
  support: `${CABINET_URL}/admin/support/help`,
};

export const CONTACTS = {
  email: "info@mycloud.uz",
  phone: "+998 71 205-52-92",
  phoneHref: "tel:+998712055292",
  telegram: "https://t.me/mycloud_uz",
  telegramVideo: "https://t.me/mcvideosupport",
};

/**
 * Portfolio demo akkaunti. Ataylab ochiq: ko'rib chiquvchi ro'yxatdan o'tmasdan kirishi uchun.
 * Backendda bu akkaunt uchun parolni o'zgartirish/tiklash yopiq. Qiymatlar bo'lmasa — demo bloklari ko'rinmaydi.
 */
export const DEMO = {
  email: import.meta.env.VITE_DEMO_EMAIL || "",
  password: import.meta.env.VITE_DEMO_PASSWORD || "",
  // Kabinet `?demo=1` ni ko'rib, formani o'zining demo sozlamasidan to'ldiradi (parol URL'ga qo'yilmaydi)
  loginUrl: `${CABINET_URL}/auth/sign-in?demo=1`,
  apiDocs: `${API_URL}/api/docs/`,
};
export const DEMO_ENABLED = Boolean(DEMO.email && DEMO.password);
