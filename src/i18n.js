import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Har bir til alohida chunk bo'lib, faqat kerak bo'lganda yuklanadi (~130–220 KB har biri).
const loaders = {
  uz: () => import("./localization/uz.json"),
  ru: () => import("./localization/ru.json"),
  en: () => import("./localization/en.json"),
};
const lazyBackend = {
  type: "backend",
  init() {},
  read(lng, _ns, callback) {
    (loaders[lng] || loaders.uz)()
      .then((m) => callback(null, m.default))
      .catch((err) => callback(err, null));
  },
};

i18n
  .use(lazyBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["uz", "ru", "en"],
    nonExplicitSupportedLngs: true,
    fallbackLng: "uz",
    load: "languageOnly",
    interpolation: { escapeValue: false },
    react: { useSuspense: true },
    detection: { order: ["localStorage", "navigator"], caches: ["localStorage"] },
  });

const syncHtmlLang = (lng) => document.documentElement.setAttribute("lang", (lng || "uz").slice(0, 2));
syncHtmlLang(i18n.resolvedLanguage);
i18n.on("languageChanged", syncHtmlLang);

export default i18n;
