const LOCALES = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };

/** 153000 -> "153 000" (bo'sh joy bilan, har qanday tilda bir xil o'qiladi) */
export const formatNumber = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
};

export const formatDate = (value, lang = "uz") => {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(LOCALES[lang] || LOCALES.uz, { day: "numeric", month: "long", year: "numeric" });
};
