import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "./Header";
import Footer from "./Footer";
import { DemoDock } from "./Demo";
import { CABINET_URL } from "../lib/config";

const Layout = () => {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();

  // Kabinetga o'tishda tanlangan til saqlansin: kabinet ?lng= ni o'qiydi (barcha havolalar uchun bir joyda)
  useEffect(() => {
    const addLang = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || !a.href.startsWith(CABINET_URL)) return;
      const url = new URL(a.href);
      url.searchParams.set("lng", i18n.resolvedLanguage || "uz");
      a.href = url.toString();
    };
    document.addEventListener("click", addLang, true);
    document.addEventListener("auxclick", addLang, true);
    return () => {
      document.removeEventListener("click", addLang, true);
      document.removeEventListener("auxclick", addLang, true);
    };
  }, [i18n]);

  // Yangi sahifaga o'tganda tepaga, #anchor bo'lsa — o'sha bo'limga
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-ink" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <DemoDock />
    </div>
  );
};

export default Layout;
