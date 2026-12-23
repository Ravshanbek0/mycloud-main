import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuCircleCheck,
  LuHeadphones,
  LuShieldCheck,
  LuNetwork,
  LuGauge,
  LuLock,
  LuFolderSync,
  LuLayoutDashboard,
  LuUserPlus,
  LuSlidersHorizontal,
  LuCreditCard,
  LuSparkles,
  LuTerminal,
  LuCpu,
  LuMemoryStick,
} from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Section, SectionHeading } from "../components/ui";
import { DemoPill, DemoSection } from "../components/Demo";
import { DEMO_ENABLED } from "../lib/config";
import { cn } from "../lib/cn";
import { FeatureGrid, Faq, HeroBackdrop, Stats, TariffPricing } from "../components/sections";
import { SERVICES } from "../lib/nav";
import { useStartingPrices } from "../lib/catalog";
import { formatNumber } from "../lib/format";
import { cabinet } from "../lib/config";

/* --------------------------------------------------------------- Hero vizual */
const DeployMock = () => {
  const { t } = useTranslation();
  const lines = [
    ["$", "mycloud deploy --plan VPS-500 --os ubuntu-24.04"],
    ["›", "NVMe volume attached · 50 GB"],
    ["›", "Network: TAS-IX + international uplink"],
    ["›", "DDoS protection enabled"],
  ];
  return (
    <div className="relative mx-auto max-w-lg lg:ml-auto">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-600/30 via-transparent to-accent-500/20 blur-2xl" />
      {/* terminal */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
            <LuTerminal className="h-3.5 w-3.5" /> {t("lp.home.mock_title")}
          </span>
        </div>
        <div className="space-y-2 p-5 pb-20 font-mono text-[13px] leading-relaxed">
          {lines.map(([p, l], i) => (
            <p key={i} className={i === 0 ? "text-slate-100" : "text-slate-400"}>
              <span className={i === 0 ? "text-emerald-400" : "text-brand-400"}>{p}</span> {l}
            </p>
          ))}
          <p className="flex items-center gap-2 pt-1 text-emerald-400">
            <LuCircleCheck className="h-4 w-4" /> {t("lp.home.mock_ready")}
          </p>
        </div>
      </div>
      {/* metrikalar kartasi */}
      <div className="absolute -bottom-16 -right-2 w-60 animate-float sm:-right-8 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl backdrop-blur">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">VPS-500</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online
          </span>
        </div>
        {[
          [LuCpu, "CPU", 34, "from-brand-500 to-sky-400"],
          [LuMemoryStick, "RAM", 58, "from-accent-500 to-amber-300"],
        ].map(([Icon, label, v, grad]) => (
          <div key={label} className="mt-3">
            <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Icon className="h-3.5 w-3.5" /> {label}
              </span>
              <span className="tabular text-slate-200">{v}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10">
              <div className={cn("h-full rounded-full bg-gradient-to-r", grad)} style={{ width: `${v}%` }} />
            </div>
          </div>
        ))}
      </div>
      {/* uptime chip */}
      <div className="absolute -left-6 -top-6 hidden rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:block">
        <p className="text-[11px] text-slate-400">Uptime</p>
        <p className="tabular text-lg font-bold text-white">99.98%</p>
      </div>
    </div>
  );
};

const Hero = () => {
  const { t } = useTranslation();
  const trust = [
    [LuShieldCheck, t("lp.home.trust_uptime")],
    [LuHeadphones, t("lp.home.trust_support")],
    [LuLock, t("lp.home.trust_ssl")],
    [LuNetwork, t("lp.home.trust_tasix")],
  ];
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-24 pt-32 lg:pb-32 lg:pt-40">
      <HeroBackdrop />
      <div className="container grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="animate-slide-up">
            {DEMO_ENABLED ? (
              <DemoPill />
            ) : (
              <Badge tone="glass" icon={LuSparkles}>
                {t("lp.home.badge")}
              </Badge>
            )}
          </div>
          <h1 className="mt-6 animate-slide-up text-[2.6rem] font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-[4.1rem]">
            {t("lp.home.title_1")} <span className="text-gradient">{t("lp.home.title_2")}</span>
          </h1>
          <p className="mt-6 max-w-xl animate-slide-up text-lg leading-relaxed text-slate-400">{t("lp.home.subtitle")}</p>
          <div className="mt-9 flex animate-slide-up flex-col gap-3 sm:flex-row">
            <Button href={cabinet.signUp} size="lg" iconRight={LuArrowRight}>
              {t("lp.home.cta_primary")}
            </Button>
            <Button href="#pricing" variant="glass" size="lg">
              {t("lp.home.cta_secondary")}
            </Button>
          </div>
          <ul className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:max-w-none sm:flex-wrap">
            {trust.map(([Icon, label]) => (
              <li key={label} className="inline-flex items-center gap-2 text-sm text-slate-300">
                <Icon className="h-4 w-4 text-brand-400" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-fade-in pb-10 lg:pb-0">
          <DeployMock />
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------------------- Texnologiyalar lentasi */
const STACK = ["WordPress", "Joomla", "Laravel", "Django", "Node.js", "Docker", "PostgreSQL", "MySQL", "Nginx", "Ubuntu", "Debian", "AlmaLinux", "OpenCart", "Redis"];

const StackMarquee = () => {
  const { t } = useTranslation();
  return (
    <div className="border-b border-slate-200/70 bg-white py-10 dark:border-white/[0.06] dark:bg-ink">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{t("lp.home.stack_title")}</p>
      <div className="mask-fade-x mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...STACK, ...STACK].map((s, i) => (
            <span
              key={i}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------- Xizmatlar (bento) */
const STATIC_PRICES = { nvr: 60000, wb: 255000, ssl: 0 };

const ServicesBento = () => {
  const { t } = useTranslation();
  const { prices } = useStartingPrices();
  const priceOf = (key) => (key in STATIC_PRICES ? STATIC_PRICES[key] : prices[key]);
  return (
    <Section id="services">
      <SectionHeading eyebrow={t("lp.home.services_eyebrow")} title={t("lp.home.services_title")} subtitle={t("lp.home.services_subtitle")} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const p = priceOf(s.key);
          return (
            <Reveal key={s.key} delay={(i % 3) * 80} className={cn(i < 2 && "lg:col-span-1")}>
              <Link
                to={s.to}
                className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-pop dark:hover:border-brand-500/40"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-brand-500/0 to-brand-500/0 blur-2xl transition duration-500 group-hover:from-brand-500/15 group-hover:to-accent-500/10" />
                <div className="flex items-start justify-between">
                  <IconTile icon={s.icon} tone={s.tone} size="lg" />
                  <LuArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500 dark:text-slate-600" />
                </div>
                <h3 className="mt-6 text-xl font-bold">{t(`lp.svc.${s.key}.title`)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed">{t(`lp.home.svc_${s.key}_long`)}</p>
                <p className="mt-6 text-sm font-semibold text-slate-900 dark:text-white">
                  {p === undefined ? (
                    <span className="inline-block h-4 w-28 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  ) : p === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400">{t("lp.common.free")}</span>
                  ) : (
                    <>
                      {t("lp.common.from_price", { price: formatNumber(p) })}
                      <span className="font-normal text-slate-500 dark:text-slate-400"> {t("lp.common.per_month")}</span>
                    </>
                  )}
                </p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

/* --------------------------------------------------------------- Narxlar */
const PRICING_TABS = [
  { kind: "hosting", label: "lp.svc.hosting.title" },
  { kind: "vps", label: "lp.svc.vps.title" },
  { kind: "colocation", label: "lp.svc.colocation.title" },
];

const Pricing = () => {
  const { t } = useTranslation();
  const [kind, setKind] = useState("vps");
  return (
    <Section id="pricing" muted>
      <SectionHeading eyebrow={t("lp.home.pricing_eyebrow")} title={t("lp.home.pricing_title")} subtitle={t("lp.home.pricing_subtitle")} />
      <div className="mb-12 flex justify-center">
        <div role="tablist" className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card dark:border-white/10 dark:bg-white/[0.04]">
          {PRICING_TABS.map((tab) => (
            <button
              key={tab.kind}
              role="tab"
              type="button"
              aria-selected={kind === tab.kind}
              onClick={() => setKind(tab.kind)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition sm:px-6",
                kind === tab.kind
                  ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>
      </div>
      <TariffPricing key={kind} kind={kind} />
    </Section>
  );
};

/* --------------------------------------------------------------- Qadamlar */
const Steps = () => {
  const { t } = useTranslation();
  const steps = [
    [LuUserPlus, "step1"],
    [LuSlidersHorizontal, "step2"],
    [LuCreditCard, "step3"],
  ];
  return (
    <Section>
      <SectionHeading eyebrow={t("lp.home.steps_eyebrow")} title={t("lp.home.steps_title")} />
      <div className="relative grid gap-6 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-white/15 md:block" />
        {steps.map(([Icon, k], i) => (
          <Reveal key={k} delay={i * 120} className="relative text-center">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-logo text-white shadow-glow">
              <Icon className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white ring-4 ring-white dark:ring-ink">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-semibold">{t(`lp.home.${k}`)}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed">{t(`lp.home.${k}_d`)}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default function Home() {
  const { t } = useTranslation();
  const features = [
    { icon: LuHeadphones, title: t("lp.home.f_support"), text: t("lp.home.f_support_d"), tone: "brand" },
    { icon: LuGauge, title: t("lp.home.f_speed"), text: t("lp.home.f_speed_d"), tone: "violet" },
    { icon: LuShieldCheck, title: t("lp.home.f_ddos"), text: t("lp.home.f_ddos_d"), tone: "green" },
    { icon: LuLock, title: t("lp.home.f_ssl"), text: t("lp.home.f_ssl_d"), tone: "accent" },
    { icon: LuFolderSync, title: t("lp.home.f_migration"), text: t("lp.home.f_migration_d"), tone: "sky" },
    { icon: LuLayoutDashboard, title: t("lp.home.f_panel"), text: t("lp.home.f_panel_d"), tone: "rose" },
  ];
  return (
    <>
      <Hero />
      <StackMarquee />
      <DemoSection />
      <ServicesBento />
      <Pricing />
      <Section>
        <SectionHeading eyebrow={t("lp.home.why_eyebrow")} title={t("lp.home.why_title")} subtitle={t("lp.home.why_subtitle")} />
        <FeatureGrid items={features} />
        <div className="mt-16">
          <Stats
            items={[
              { value: "99,9%", label: t("lp.home.stat_uptime") },
              { value: "24/7", label: t("lp.home.stat_support") },
              { value: "100+", label: t("lp.home.stat_clients") },
              { value: t("lp.home.stat_reply_v"), label: t("lp.home.stat_reply") },
            ]}
          />
        </div>
      </Section>
      <Steps />
      <Section muted>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            stack
            className="lg:sticky lg:top-28 lg:self-start"
            eyebrow={t("lp.home.faq_eyebrow")}
            title={t("lp.home.faq_title")}
            subtitle={t("lp.home.faq_subtitle")}
            action={
              <Button to="/contact-us" variant="secondary" iconRight={LuArrowRight} className="mt-2 self-start">
                {t("lp.common.contact_us")}
              </Button>
            }
          />
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
