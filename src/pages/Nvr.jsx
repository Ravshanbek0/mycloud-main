import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCctv, LuArrowRight, LuMonitorSmartphone, LuCloud, LuBell, LuShieldCheck, LuCalendarCheck, LuSend } from "react-icons/lu";
import { Button, IconTile, Reveal, Section, SectionHeading } from "../components/ui";
import { cn } from "../lib/cn";
import { FeatureGrid, Faq, HelpBand, PageHero, PlanCard } from "../components/sections";
import { CONTACTS } from "../lib/config";

/** Kameralar panjarasi — hero uchun vizual. */
export const CameraMock = ({ labels = ["CAM-01 · Entrance", "CAM-02 · Checkout", "CAM-03 · Storage", "CAM-04 · Yard"] }) => {
  const { t } = useTranslation();
  const scenes = [
    "from-slate-700 via-slate-800 to-slate-900",
    "from-indigo-900 via-slate-800 to-slate-900",
    "from-slate-800 via-zinc-800 to-slate-900",
    "from-emerald-900/70 via-slate-800 to-slate-900",
  ];
  return (
    <div className="relative mx-auto max-w-lg">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-600/25 to-brand-500/20 blur-2xl" />
      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl backdrop-blur">
        <div className="grid grid-cols-2 gap-2">
          {labels.map((l, i) => (
            <div key={l} className={cn("relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br", scenes[i % 4])}>
              <div className="bg-grid absolute inset-0 opacity-20" />
              <div className="absolute bottom-0 left-1/2 h-1/2 w-2/3 -translate-x-1/2 rounded-t-full bg-white/[0.04]" />
              <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-red-500/90 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> {t("lp.nvr.live")}
              </span>
              <span className="absolute bottom-2 left-2 font-mono text-[10px] text-slate-300">{l}</span>
              {i === 1 && <span className="absolute right-3 top-6 h-10 w-8 rounded border-2 border-accent-400/80" />}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-6 -right-4 flex animate-float items-center gap-3 rounded-xl border border-white/10 bg-slate-900/95 px-4 py-3 shadow-xl backdrop-blur">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/15 text-accent-300">
          <LuBell className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{t("lp.nvr.motion")}</p>
          <p className="font-mono text-[11px] text-slate-400">CAM-02 · 14:32:07</p>
        </div>
      </div>
    </div>
  );
};

const PLANS = {
  motion: [
    { code: "NVR-D-720-30", days: 30, price: 60000 },
    { code: "NVR-D-720-60", days: 60, price: 80000 },
    { code: "NVR-D-720-90", days: 90, price: 100000 },
  ],
  full: [
    { code: "NVR-F-720-30", days: 30, price: 100000 },
    { code: "NVR-F-720-60", days: 60, price: 125000 },
    { code: "NVR-F-720-90", days: 90, price: 150000 },
  ],
};

export default function Nvr() {
  const { t } = useTranslation();
  const [mode, setMode] = useState("motion");
  const features = [
    { icon: LuMonitorSmartphone, title: t("lp.nvr.f_remote"), text: t("lp.nvr.f_remote_d"), tone: "brand" },
    { icon: LuCloud, title: t("lp.nvr.f_cloud"), text: t("lp.nvr.f_cloud_d"), tone: "sky" },
    { icon: LuBell, title: t("lp.nvr.f_alerts"), text: t("lp.nvr.f_alerts_d"), tone: "accent" },
    { icon: LuShieldCheck, title: t("lp.nvr.f_secure"), text: t("lp.nvr.f_secure_d"), tone: "green" },
  ];
  return (
    <>
      <PageHero
        eyebrow={t("lp.nvr.eyebrow")}
        icon={LuCctv}
        title={t("lp.nvr.title")}
        subtitle={t("lp.nvr.subtitle")}
        actions={
          <>
            <Button href="#plans" size="lg" iconRight={LuArrowRight}>
              {t("lp.common.view_plans")}
            </Button>
            <Button to="/contact-us" variant="glass" size="lg">
              {t("lp.common.contact_us")}
            </Button>
          </>
        }
        visual={<CameraMock />}
      />

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.nvr.plans_title")} subtitle={t("lp.nvr.plans_subtitle")} />
        <div className="mb-12 flex justify-center">
          <div role="tablist" className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card dark:border-white/10 dark:bg-white/[0.04]">
            {["motion", "full"].map((m) => (
              <button
                key={m}
                role="tab"
                type="button"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-semibold transition sm:px-6",
                  mode === m
                    ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                )}
              >
                {t(`lp.nvr.tab_${m}`)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid items-stretch gap-6 md:grid-cols-3" key={mode}>
          {PLANS[mode].map((p, i) => (
            <PlanCard
              key={p.code}
              delay={i * 80}
              name={p.code}
              description={t("lp.nvr.days", { n: p.days })}
              price={p.price}
              features={[
                t("lp.nvr.res"),
                t("lp.nvr.bitrate"),
                mode === "motion" ? t("lp.nvr.rec_motion") : t("lp.nvr.rec_full"),
                t("lp.nvr.days", { n: p.days }),
              ]}
              featured={i === 1}
              cta={
                <Button href={CONTACTS.telegramVideo} target="_blank" variant={i === 1 ? "white" : "secondary"} block iconRight={LuArrowRight}>
                  {t("lp.common.order")}
                </Button>
              }
            />
          ))}
        </div>
        <HelpBand title={t("lp.nvr.custom")} text={t("lp.nvr.custom_d")} />
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.nvr.features_title")} />
        <FeatureGrid items={features} cols={4} />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal className="card p-8">
            <div className="flex items-center gap-3">
              <IconTile icon={LuCalendarCheck} tone="brand" />
              <h3 className="text-xl font-semibold">{t("lp.nvr.billing_title")}</h3>
            </div>
            <ol className="mt-6 space-y-5">
              {["b1", "b2", "b3"].map((k, i) => (
                <li key={k} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-sm font-bold text-brand-600 dark:text-brand-300">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed">{t(`lp.nvr.${k}`)}</p>
                </li>
              ))}
            </ol>
            <Button href={CONTACTS.telegramVideo} target="_blank" variant="secondary" icon={LuSend} className="mt-8">
              Telegram
            </Button>
          </Reveal>
          <Faq />
        </div>
      </Section>
    </>
  );
}
