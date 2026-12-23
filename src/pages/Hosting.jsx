import { useTranslation } from "react-i18next";
import {
  LuGlobe,
  LuArrowRight,
  LuLayoutDashboard,
  LuLock,
  LuMousePointerClick,
  LuHardDriveDownload,
  LuMail,
  LuBadgePercent,
  LuCode,
  LuDatabase,
  LuTerminal,
  LuBlocks,
  LuChartLine,
  LuServer,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";
import { Button, Reveal, Section, SectionHeading } from "../components/ui";
import { cn } from "../lib/cn";
import { FeatureGrid, Faq, HelpBand, PageHero, TariffPricing } from "../components/sections";

const SpeedMock = () => {
  const { t } = useTranslation();
  const metrics = [
    ["FCP", "0.6s"],
    ["LCP", "1.1s"],
    ["TTFB", "120ms"],
  ];
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-600/30 to-emerald-500/10 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-300">
            <LuLock className="h-3.5 w-3.5 text-emerald-400" /> https://mysite.uz
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr] items-center gap-6 p-6">
          <div className="relative h-28 w-28">
            <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeDasharray="97.4" strokeDashoffset="2" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-3xl font-extrabold text-emerald-400">98</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{t("lp.hosting.mock_score")}</p>
            <div className="mt-3 space-y-2">
              {metrics.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{k}</span>
                  <span className="tabular font-semibold text-emerald-300">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-white/10 text-center text-[11px] text-slate-400">
          {["WordPress", "PHP 8.3", "HTTP/2"].map((x) => (
            <span key={x} className="border-r border-white/10 py-2.5 last:border-0">
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 hidden animate-float items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white shadow-xl backdrop-blur sm:flex">
        <LuShieldCheck className="h-4 w-4 text-emerald-400" /> SSL · Let’s Encrypt
      </div>
    </div>
  );
};

const APPS = [
  ["WordPress", "#21759b"],
  ["Joomla", "#f44321"],
  ["Drupal", "#0678be"],
  ["OpenCart", "#23a1d1"],
  ["PrestaShop", "#df0067"],
  ["Magento", "#ee672f"],
  ["phpBB", "#009bdf"],
  ["MediaWiki", "#3366cc"],
  ["osTicket", "#2f9e44"],
  ["Moodle", "#f98012"],
  ["Laravel", "#ff2d20"],
  ["Nextcloud", "#0082c9"],
];

export default function Hosting() {
  const { t } = useTranslation();
  const included = [
    { icon: LuLayoutDashboard, title: t("lp.hosting.i_panel"), text: t("lp.hosting.i_panel_d"), tone: "brand" },
    { icon: LuLock, title: t("lp.hosting.i_ssl"), text: t("lp.hosting.i_ssl_d"), tone: "green" },
    { icon: LuMousePointerClick, title: t("lp.hosting.i_installer"), text: t("lp.hosting.i_installer_d"), tone: "violet" },
    { icon: LuHardDriveDownload, title: t("lp.hosting.i_backup"), text: t("lp.hosting.i_backup_d"), tone: "sky" },
    { icon: LuMail, title: t("lp.hosting.i_email"), text: t("lp.hosting.i_email_d"), tone: "accent" },
    { icon: LuBadgePercent, title: t("lp.hosting.i_refund"), text: t("lp.hosting.i_refund_d"), tone: "rose" },
  ];
  const specs = [
    [LuCode, "s_lang"],
    [LuDatabase, "s_db"],
    [LuTerminal, "s_ssh"],
    [LuBlocks, "s_modules"],
    [LuChartLine, "s_stats"],
    [LuServer, "s_web"],
    [LuShieldCheck, "s_uptime"],
    [LuSparkles, "s_builder"],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("lp.hosting.eyebrow")}
        icon={LuGlobe}
        title={t("lp.hosting.title")}
        subtitle={t("lp.hosting.subtitle")}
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
        visual={<SpeedMock />}
      />

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.home.pricing_title")} subtitle={t("lp.home.pricing_subtitle")} />
        <TariffPricing kind="hosting" />
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.hosting.included_title")} subtitle={t("lp.hosting.included_subtitle")} />
        <FeatureGrid items={included} />
      </Section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading align="left" stack className="mb-0 sm:mb-0" title={t("lp.hosting.apps_title")} subtitle={t("lp.hosting.apps_subtitle")} />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {APPS.map(([name, color], i) => (
              <Reveal
                key={name}
                delay={(i % 4) * 50}
                className="card flex flex-col items-center gap-2.5 p-4 text-center transition hover:-translate-y-0.5 hover:shadow-pop"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold text-white shadow-sm"
                  style={{ background: color }}
                >
                  {name[0]}
                </span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.hosting.specs_title")} subtitle={t("lp.hosting.specs_subtitle")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map(([Icon, k], i) => (
            <Reveal key={k} delay={(i % 4) * 60} className={cn("card flex items-start gap-3 p-5")}>
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{t(`lp.hosting.${k}`)}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title={t("lp.home.faq_title")} subtitle={t("lp.home.faq_subtitle")} />
          <Faq />
          <HelpBand />
        </div>
      </Section>
    </>
  );
}
