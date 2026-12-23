import { useTranslation } from "react-i18next";
import {
  LuServer,
  LuArrowRight,
  LuKeyRound,
  LuShieldCheck,
  LuNetwork,
  LuLayoutDashboard,
  LuHardDrive,
  LuBadgePercent,
  LuCode,
  LuDatabase,
  LuGamepad2,
  LuLockKeyhole,
  LuCpu,
  LuMemoryStick,
  LuActivity,
} from "react-icons/lu";
import { Button, IconTile, Reveal, Section, SectionHeading, Skeleton } from "../components/ui";
import { cn } from "../lib/cn";
import { FeatureGrid, Faq, HelpBand, PageHero, TariffPricing } from "../components/sections";
import { usePublicList } from "../lib/catalog";
import { formatNumber } from "../lib/format";

const OS_LOGOS = {
  ubuntu: "/vps-serves/ubuntu1.svg",
  debian: "/vps-serves/debian1.svg",
  centos: "/vps-serves/centos1.svg",
  fedora: "/vps-serves/fedora1.svg",
  windows: "/vps-serves/windows1.svg",
};
const logoFor = (name) => {
  const key = Object.keys(OS_LOGOS).find((k) => name.toLowerCase().includes(k));
  return key ? OS_LOGOS[key] : null;
};

const ServerMock = () => {
  const bars = [38, 52, 44, 61, 48, 70, 57, 66, 49, 73, 62, 55, 68, 59, 64, 71];
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 to-brand-500/20 blur-2xl" />
      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <LuServer className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">vps-1000.mycloud.uz</p>
              <p className="text-xs text-slate-400">Ubuntu 24.04 · Tashkent</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> running
          </span>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            [LuCpu, "4 vCPU"],
            [LuMemoryStick, "8 GB"],
            [LuHardDrive, "100 GB"],
          ].map(([Icon, v]) => (
            <div key={v} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <Icon className="h-4 w-4 text-slate-400" />
              <p className="mt-2 text-sm font-semibold text-white">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <LuActivity className="h-3.5 w-3.5" /> Network
            </span>
            <span className="tabular text-slate-200">412 Mbit/s</span>
          </div>
          <div className="flex h-16 items-end gap-1">
            {bars.map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-violet-600/60 to-brand-400" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -right-4 -top-5 hidden animate-float items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white shadow-xl backdrop-blur sm:flex">
        <LuShieldCheck className="h-4 w-4 text-emerald-400" /> DDoS protected
      </div>
    </div>
  );
};

const OsGrid = () => {
  const { t } = useTranslation();
  const { items, loading } = usePublicList("/user-side-services/operating-systems/");
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
    );
  }
  if (!items.length) return null;
  return (
    <div className={cn("grid grid-cols-2 gap-4", items.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3")}>
      {items.map((os, i) => {
        const logo = logoFor(os.name);
        const price = Number(os.monthly_price);
        return (
          <Reveal key={os.id} delay={i * 60} className="card flex flex-col items-center p-6 text-center transition hover:-translate-y-1 hover:shadow-pop">
            {logo ? (
              <img src={logo} alt="" className="h-12 w-12 object-contain" loading="lazy" />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-xl font-bold text-white">
                {os.name[0]}
              </span>
            )}
            <p className="mt-4 font-semibold text-slate-900 dark:text-white">{os.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{os.version}</p>
            <p className={cn("mt-3 text-xs font-semibold", price > 0 ? "text-slate-700 dark:text-slate-300" : "text-emerald-600 dark:text-emerald-400")}>
              {price > 0 ? `+${formatNumber(price)} ${t("lp.common.currency")} ${t("lp.common.per_month")}` : t("lp.common.free")}
            </p>
          </Reveal>
        );
      })}
    </div>
  );
};

export default function Vps() {
  const { t } = useTranslation();
  const features = [
    { icon: LuKeyRound, title: t("lp.vps.f_root"), text: t("lp.vps.f_root_d"), tone: "violet" },
    { icon: LuShieldCheck, title: t("lp.vps.f_ddos"), text: t("lp.vps.f_ddos_d"), tone: "green" },
    { icon: LuNetwork, title: t("lp.vps.f_network"), text: t("lp.vps.f_network_d"), tone: "sky" },
    { icon: LuLayoutDashboard, title: t("lp.vps.f_control"), text: t("lp.vps.f_control_d"), tone: "brand" },
    { icon: LuHardDrive, title: t("lp.vps.f_nvme"), text: t("lp.vps.f_nvme_d"), tone: "accent" },
    { icon: LuBadgePercent, title: t("lp.vps.f_cost"), text: t("lp.vps.f_cost_d"), tone: "rose" },
  ];
  const uses = [
    [LuCode, "use_web", "brand"],
    [LuDatabase, "use_db", "violet"],
    [LuGamepad2, "use_game", "rose"],
    [LuLockKeyhole, "use_vpn", "green"],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("lp.vps.eyebrow")}
        icon={LuServer}
        title={t("lp.vps.title")}
        subtitle={t("lp.vps.subtitle")}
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
        visual={<ServerMock />}
      />

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.home.pricing_title")} subtitle={t("lp.home.pricing_subtitle")} />
        <TariffPricing kind="vps" />
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.vps.os_title")} subtitle={t("lp.vps.os_subtitle")} />
        <OsGrid />
      </Section>

      <Section>
        <SectionHeading title={t("lp.vps.features_title")} />
        <FeatureGrid items={features} />
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.vps.use_title")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map(([Icon, k, tone], i) => (
            <Reveal key={k} delay={i * 70} className="card flex items-center gap-4 p-5">
              <IconTile icon={Icon} tone={tone} />
              <span className="font-semibold text-slate-900 dark:text-white">{t(`lp.vps.${k}`)}</span>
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
