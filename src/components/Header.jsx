import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuChevronDown,
  LuMenu,
  LuX,
  LuSun,
  LuMoon,
  LuLanguages,
  LuArrowRight,
  LuLogIn,
  LuCheck,
} from "react-icons/lu";
import Logo from "./Logo";
import { Button, IconTile } from "./ui";
import { cn } from "../lib/cn";
import { SERVICES, COMPANY, LEGAL } from "../lib/nav";
import { cabinet } from "../lib/config";
import useTheme from "../lib/useTheme";

const LANGS = [
  { code: "uz", label: "O‘zbekcha", short: "UZ" },
  { code: "ru", label: "Русский", short: "RU" },
  { code: "en", label: "English", short: "EN" },
];

/** Tashqariga bosilganda yoki Esc bosilganda yopiladigan ochiluvchi menyu. */
const useDismiss = (open, onClose) => {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && onClose();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return ref;
};

export const LanguageSwitcher = ({ onDark, className }) => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const current = LANGS.find((l) => l.code === i18n.resolvedLanguage) || LANGS[0];
  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("lp.nav.language")}
        aria-expanded={open}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold transition",
          onDark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
        )}
      >
        <LuLanguages className="h-4 w-4" />
        {current.short}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-44 animate-scale-in overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-pop dark:border-white/10 dark:bg-slate-900">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => {
                i18n.changeLanguage(l.code);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            >
              {l.label}
              {l.code === current.code && <LuCheck className="h-4 w-4 text-brand-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ThemeToggle = ({ onDark }) => {
  const { t } = useTranslation();
  const { isDark, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t("lp.nav.theme_light") : t("lp.nav.theme_dark")}
      title={isDark ? t("lp.nav.theme_light") : t("lp.nav.theme_dark")}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg transition",
        onDark ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
      )}
    >
      {isDark ? <LuSun className="h-[18px] w-[18px]" /> : <LuMoon className="h-[18px] w-[18px]" />}
    </button>
  );
};

const ServicesMenu = ({ onNavigate }) => {
  const { t } = useTranslation();
  const groups = ["cloud", "video", "security"];
  return (
    <div className="grid gap-1 p-3 lg:grid-cols-[1fr_1fr_240px] lg:gap-4 lg:p-4">
      <div className="lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-x-4">
        {groups.map((g) => (
          <div key={g} className={cn(g === "cloud" && "lg:row-span-2")}>
            <p className="px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 first:pt-1">
              {t(`lp.nav.group_${g}`)}
            </p>
            {SERVICES.filter((s) => s.group === g).map((s) => (
              <Link
                key={s.key}
                to={s.to}
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-white/5"
              >
                <IconTile icon={s.icon} tone={s.tone} size="sm" />
                <span>
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                    {t(`lp.svc.${s.key}.title`)}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-500 dark:text-slate-400">
                    {t(`lp.svc.${s.key}.desc`)}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="relative hidden overflow-hidden rounded-xl bg-gradient-to-br from-brand-600 to-logo p-5 text-white lg:block">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="relative">
          <p className="text-base font-semibold">{t("lp.nav.promo_title")}</p>
          <p className="mt-2 text-sm text-brand-100">{t("lp.nav.promo_text")}</p>
          <Button href={cabinet.signUp} variant="white" size="sm" iconRight={LuArrowRight} className="mt-5">
            {t("lp.nav.get_started")}
          </Button>
        </div>
      </div>
    </div>
  );
};

const CompanyMenu = ({ onNavigate }) => {
  const { t } = useTranslation();
  return (
    <div className="p-2">
      {COMPANY.map((c) => (
        <Link
          key={c.key}
          to={c.to}
          onClick={onNavigate}
          className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
        >
          {t(`lp.co.${c.key}`)}
        </Link>
      ))}
      <div className="my-1 border-t border-slate-100 dark:border-white/10" />
      {LEGAL.map((c) => (
        <Link
          key={c.key}
          to={c.to}
          onClick={onNavigate}
          className="block rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
        >
          {t(`lp.co.${c.key}`)}
        </Link>
      ))}
    </div>
  );
};

const Dropdown = ({ label, open, onToggle, onClose, onDark, active, width, children }) => {
  const ref = useDismiss(open, onClose);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          "inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm font-medium transition",
          onDark
            ? cn("hover:bg-white/10 hover:text-white", active || open ? "text-white" : "text-slate-300")
            : cn(
                "hover:bg-slate-100 dark:hover:bg-white/10",
                active || open ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"
              )
        )}
      >
        {label}
        <LuChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          className={cn(
            "absolute left-1/2 top-full z-50 mt-3 -translate-x-1/2 animate-scale-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-pop dark:border-white/10 dark:bg-slate-900",
            width
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

/**
 * Sahifa yuqorisida (qorong'i hero ustida) shaffof, aylantirilganda oq/xira fonli header.
 * `transparent` — sahifa qorong'i hero bilan boshlanadimi.
 */
const Header = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null); // services | company | null
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  // Barcha sahifalar qorong'i hero bilan boshlanadi: tepada oq matn, aylantirilganda oddiy header
  const onDark = !scrolled;
  const servicesActive = SERVICES.some((s) => pathname.startsWith(s.to));
  const companyActive = [...COMPANY, ...LEGAL].some((s) => pathname.startsWith(s.to));
  const close = () => setMenu(null);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink/80"
          : "border-b border-transparent"
      )}
    >
      <div className="container flex h-16 items-center gap-6 lg:h-[72px]">
        <Link to="/" aria-label="MyCloud" className="shrink-0">
          <Logo inverted={onDark} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium transition",
                onDark
                  ? cn("hover:bg-white/10 hover:text-white", isActive ? "text-white" : "text-slate-300")
                  : cn(
                      "hover:bg-slate-100 dark:hover:bg-white/10",
                      isActive ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"
                    )
              )
            }
          >
            {t("lp.nav.home")}
          </NavLink>
          <Dropdown
            label={t("lp.nav.services")}
            open={menu === "services"}
            onToggle={() => setMenu(menu === "services" ? null : "services")}
            onClose={close}
            onDark={onDark}
            active={servicesActive}
            width="w-[760px]"
          >
            <ServicesMenu onNavigate={close} />
          </Dropdown>
          <Dropdown
            label={t("lp.nav.company")}
            open={menu === "company"}
            onToggle={() => setMenu(menu === "company" ? null : "company")}
            onClose={close}
            onDark={onDark}
            active={companyActive}
            width="w-60"
          >
            <CompanyMenu onNavigate={close} />
          </Dropdown>
          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              cn(
                "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium transition",
                onDark
                  ? cn("hover:bg-white/10 hover:text-white", isActive ? "text-white" : "text-slate-300")
                  : cn(
                      "hover:bg-slate-100 dark:hover:bg-white/10",
                      isActive ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"
                    )
              )
            }
          >
            {t("lp.nav.contact")}
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <LanguageSwitcher onDark={onDark} className="hidden sm:block" />
          <ThemeToggle onDark={onDark} />
          <a
            href={cabinet.signIn}
            className={cn(
              "ml-1 hidden h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition md:inline-flex",
              onDark ? "text-white hover:bg-white/10" : "text-slate-700 hover:bg-slate-100 dark:text-white dark:hover:bg-white/10"
            )}
          >
            <LuLogIn className="h-4 w-4" />
            {t("lp.nav.login")}
          </a>
          <Button href={cabinet.signUp} size="sm" className="ml-1 hidden sm:inline-flex">
            {t("lp.nav.get_started")}
          </Button>
          <button
            type="button"
            onClick={() => setMobile(true)}
            aria-label={t("lp.nav.menu")}
            className={cn(
              "ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden",
              onDark ? "text-white hover:bg-white/10" : "text-slate-700 hover:bg-slate-100 dark:text-white dark:hover:bg-white/10"
            )}
          >
            <LuMenu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobil menyu */}
      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 animate-fade-in bg-slate-950/60 backdrop-blur-sm" onClick={() => setMobile(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-slide-up flex-col bg-white shadow-2xl dark:bg-slate-950">
            <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5 dark:border-white/10">
              <Logo />
              <button
                type="button"
                onClick={() => setMobile(false)}
                aria-label={t("lp.nav.close")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              >
                <LuX className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 py-3">
              <Link
                to="/"
                className="block rounded-lg px-3 py-2.5 text-[15px] font-semibold text-slate-900 hover:bg-slate-50 dark:text-white dark:hover:bg-white/5"
              >
                {t("lp.nav.home")}
              </Link>
              <ServicesMenu onNavigate={() => setMobile(false)} />
              <p className="px-5 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t("lp.nav.group_company")}
              </p>
              <CompanyMenu onNavigate={() => setMobile(false)} />
            </div>
            <div className="space-y-3 border-t border-slate-100 p-5 dark:border-white/10">
              <div className="flex items-center justify-between">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button href={cabinet.signIn} variant="secondary" icon={LuLogIn}>
                  {t("lp.nav.login")}
                </Button>
                <Button href={cabinet.signUp}>{t("lp.nav.get_started")}</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
