import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import {
  LuCopy,
  LuCheck,
  LuLogIn,
  LuUserPlus,
  LuInfo,
  LuLayoutDashboard,
  LuShoppingCart,
  LuCreditCard,
  LuReceipt,
  LuLifeBuoy,
  LuLanguages,
  LuGlobe,
  LuMonitor,
  LuServerCog,
  LuBookOpen,
  LuFlaskConical,
  LuX,
  LuArrowRight,
} from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Section } from "./ui";
import { cn } from "../lib/cn";
import { DEMO, DEMO_ENABLED, cabinet } from "../lib/config";

/* ---------------------------------------------------------------- nusxalash */
const CopyField = ({ label, value, mono = true, dark }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      /* clipboard mavjud emas (http yoki ruxsat yo'q) — qiymat baribir ko'rinib turibdi */
    }
  };
  return (
    <div>
      <p className={cn("mb-1.5 text-xs font-medium", dark ? "text-slate-400" : "text-slate-500 dark:text-slate-400")}>{label}</p>
      <div
        className={cn(
          "flex items-center gap-2 rounded-xl border py-1.5 pl-3.5 pr-1.5",
          dark ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.04]"
        )}
      >
        <span className={cn("min-w-0 flex-1 select-all truncate text-sm font-semibold", mono && "font-mono", dark ? "text-white" : "text-slate-900 dark:text-white")}>
          {value}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={`${copied ? t("lp.common.copied") : t("lp.common.copy")}: ${label}`}
          className={cn(
            "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition",
            copied
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : dark
                ? "bg-white/10 text-slate-200 hover:bg-white/15"
                : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-white/10 dark:text-slate-200 dark:ring-0 dark:hover:bg-white/15"
          )}
        >
          {copied ? <LuCheck className="h-3.5 w-3.5" /> : <LuCopy className="h-3.5 w-3.5" />}
          {copied ? t("lp.common.copied") : t("lp.common.copy")}
        </button>
      </div>
    </div>
  );
};

/** Login + parol + "Demo kabinetga kirish". */
export const DemoCredentials = ({ dark, compact }) => {
  const { t } = useTranslation();
  return (
    <div className="space-y-3">
      <CopyField label={t("lp.demo.email")} value={DEMO.email} dark={dark} />
      <CopyField label={t("lp.demo.password")} value={DEMO.password} dark={dark} />
      <div className={cn("pt-2", !compact && "pt-3")}>
        <Button href={DEMO.loginUrl} size={compact ? "md" : "lg"} block icon={LuLogIn}>
          {t("lp.demo.login")}
        </Button>
        <p className={cn("mt-2 text-center text-xs", dark ? "text-slate-400" : "text-slate-500 dark:text-slate-400")}>{t("lp.demo.login_hint")}</p>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- Home bo'limi */
const TRY = [
  [LuLayoutDashboard, "try1", "brand"],
  [LuShoppingCart, "try2", "violet"],
  [LuCreditCard, "try3", "green"],
  [LuReceipt, "try4", "accent"],
  [LuLifeBuoy, "try5", "sky"],
  [LuLanguages, "try6", "rose"],
];

const ARCH = [
  { icon: LuGlobe, key: "a_landing", stack: ["React 18", "Vite", "Tailwind CSS", "i18next"] },
  { icon: LuMonitor, key: "a_cabinet", stack: ["React 19", "Tailwind CSS", "React Router", "i18next"] },
  { icon: LuServerCog, key: "a_api", stack: ["Django 5", "DRF", "JWT", "PostgreSQL", "OpenAPI"] },
];

export const DemoSection = () => {
  const { t } = useTranslation();
  if (!DEMO_ENABLED) return null;
  return (
    <Section id="demo" className="scroll-mt-20">
      {/* Mobilda tartib: sarlavha → kirish kartasi → tafsilotlar; desktopda karta o'ng ustunda */}
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-12 lg:gap-y-0">
        <div className="order-1 lg:order-none lg:col-start-1">
          <Reveal>
            <Badge tone="accent" icon={LuFlaskConical}>
              {t("lp.demo.eyebrow")}
            </Badge>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">{t("lp.demo.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">{t("lp.demo.subtitle")}</p>
          </Reveal>
        </div>

        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 lg:mt-10">{t("lp.demo.try_title")}</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TRY.map(([Icon, k, tone], i) => (
              <Reveal key={k} delay={(i % 2) * 60} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                <IconTile icon={Icon} tone={tone} size="sm" />
                <p className="pt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{t(`lp.demo.${k}`)}</p>
              </Reveal>
            ))}
          </div>

          <h3 className="mt-10 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t("lp.demo.arch_title")}</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {ARCH.map((a, i) => (
              <Reveal key={a.key} delay={i * 70} className="card flex flex-col p-5">
                <a.icon className="h-5 w-5 text-brand-500" />
                <p className="mt-3 font-semibold text-slate-900 dark:text-white">{t(`lp.demo.${a.key}`)}</p>
                <p className="mt-1 flex-1 text-sm">{t(`lp.demo.${a.key}_d`)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {a.stack.map((s) => (
                    <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Kirish kartasi — katta ekranda yopishqoq */}
        <Reveal delay={80} className="order-2 lg:order-none lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-slate-300 shadow-pop ring-1 ring-white/10 sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-accent-500/15 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-logo text-white shadow-glow">
                  <LuLogIn className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-semibold text-white">{t("lp.demo.cred_title")}</p>
                  <p className="text-sm text-slate-400">{t("lp.demo.cred_d")}</p>
                </div>
              </div>
              <div className="mt-6">
                <DemoCredentials dark />
              </div>
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-3.5 text-xs leading-relaxed text-amber-100/90">
                <LuInfo className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                {t("lp.demo.note")}
              </div>
              <div className="mt-6 grid gap-2 border-t border-white/10 pt-6">
                <Button href={cabinet.signUp} variant="glass" size="sm" icon={LuUserPlus}>
                  {t("lp.demo.own")}
                </Button>
                <Button href={DEMO.apiDocs} target="_blank" variant="glass" size="sm" icon={LuBookOpen}>
                  {t("lp.demo.api_docs")}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

/** Hero ichidagi bosiladigan nishon: demo bo'limiga olib tushadi. */
export const DemoPill = () => {
  const { t } = useTranslation();
  if (!DEMO_ENABLED) return null;
  return (
    <a
      href="#demo"
      className="group inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/10 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-accent-200 transition hover:border-accent-400/60 hover:bg-accent-500/15 sm:text-sm"
    >
      <span className="inline-flex items-center gap-1 rounded-full bg-accent-500 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
        <LuFlaskConical className="h-3 w-3" /> Demo
      </span>
      {t("lp.demo.pill")}
      <LuArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
    </a>
  );
};

/* ---------------------------------------------------------------- suzuvchi tugma (barcha sahifalar) */
export const DemoDock = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
  const panelRef = useRef(null);
  const { pathname } = useLocation();

  // Bosh sahifadagi demo bo'limi ko'rinib turganda suzuvchi tugma takror bo'lmasin
  useEffect(() => {
    setSectionVisible(false);
    const el = document.getElementById("demo");
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setSectionVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => panelRef.current && !panelRef.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (!DEMO_ENABLED || (sectionVisible && !open)) return null;
  return (
    <div ref={panelRef} className="fixed bottom-4 right-4 z-40 flex flex-col items-end sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={t("lp.demo.cred_title")}
          className="mb-3 w-[min(22rem,calc(100vw-2rem))] animate-scale-in rounded-2xl border border-slate-200 bg-white p-5 shadow-pop dark:border-white/10 dark:bg-slate-900"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{t("lp.demo.cred_title")}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t("lp.demo.cred_d")}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("lp.demo.dock_close")}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <LuX className="h-4 w-4" />
            </button>
          </div>
          <DemoCredentials compact />
          <Link to="/#demo" className="link mt-3 block text-center text-xs" onClick={() => setOpen(false)}>
            {t("lp.demo.try_title")} →
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group inline-flex items-center gap-2 rounded-full bg-accent-500 py-2.5 pl-3 pr-4 text-sm font-semibold text-white shadow-lg shadow-accent-500/30 ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-accent-600"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        {t("lp.demo.dock")}
      </button>
    </div>
  );
};
