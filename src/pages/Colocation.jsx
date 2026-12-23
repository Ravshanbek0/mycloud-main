import { useTranslation } from "react-i18next";
import {
  LuBuilding2,
  LuArrowRight,
  LuBatteryCharging,
  LuSnowflake,
  LuFingerprint,
  LuNetwork,
  LuClipboardList,
  LuHardDrive,
} from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Section, SectionHeading } from "../components/ui";
import { CheckList, DataTable, HelpBand, PageHero, TariffPricing } from "../components/sections";
import { usePublicList } from "../lib/catalog";
import { formatNumber } from "../lib/format";

const RackMock = () => {
  const units = [
    { label: "MyCloud-01", led: "bg-emerald-400", active: true },
    { label: "", led: "bg-emerald-400" },
    { label: "your-server", led: "bg-accent-400", highlight: true },
    { label: "", led: "bg-emerald-400" },
    { label: "storage-02", led: "bg-emerald-400" },
    { label: "", led: "bg-emerald-400" },
    { label: "switch 1G", led: "bg-sky-400" },
  ];
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky-600/30 to-brand-500/20 blur-2xl" />
      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl backdrop-blur">
        <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3">
          {units.map((u, i) => (
            <div
              key={i}
              className={
                "mb-1.5 flex h-9 items-center gap-3 rounded-md border px-3 last:mb-0 " +
                (u.highlight ? "border-accent-400/50 bg-accent-500/10" : "border-white/[0.06] bg-white/[0.03]")
              }
            >
              <span className={"h-1.5 w-1.5 rounded-full " + u.led + (u.highlight ? " animate-pulse" : "")} />
              <span className="flex flex-1 gap-1">
                {Array.from({ length: 10 }).map((_, j) => (
                  <span key={j} className="h-3 w-1 rounded-sm bg-white/10" />
                ))}
              </span>
              <span className={"text-[10px] font-mono " + (u.highlight ? "text-accent-300" : "text-slate-500")}>{u.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] text-slate-400">
          <span className="rounded-lg bg-white/[0.03] py-2">22°C</span>
          <span className="rounded-lg bg-white/[0.03] py-2">UPS ✓</span>
          <span className="rounded-lg bg-white/[0.03] py-2">1 Gbit/s</span>
        </div>
      </div>
    </div>
  );
};

const CHANNELS = [
  ["UNLIM 5", 5, 300000],
  ["UNLIM 10", 10, 600000],
  ["UNLIM 20", 20, 1200000],
  ["UNLIM 50", 50, 3200000],
  ["UNLIM 100", 100, 6500000],
  ["TAS-IX 100", null, 1000000],
];

export default function Colocation() {
  const { t } = useTranslation();
  const { items: addons } = usePublicList("/user-side-services/active-colocation-addons/");
  const money = (v) => `${formatNumber(v)} ${t("lp.common.currency")} ${t("lp.common.per_month")}`;

  const highlights = [
    [LuBatteryCharging, "h_power", "green"],
    [LuSnowflake, "h_cooling", "sky"],
    [LuFingerprint, "h_security", "violet"],
    [LuNetwork, "h_network", "brand"],
  ];

  const addonRows = [
    { name: t("lp.colo.a_switch"), price: <Badge tone="green">{t("lp.common.included")}</Badge> },
    { name: t("lp.colo.a_ip"), price: <Badge tone="green">{t("lp.common.included")}</Badge> },
    ...addons.map((a) => ({ name: a.name, price: money(a.monthly_price) })),
    { name: t("lp.colo.custom_title"), price: t("lp.common.on_request") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("lp.colo.eyebrow")}
        icon={LuBuilding2}
        title={t("lp.colo.title")}
        subtitle={t("lp.colo.subtitle")}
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
        visual={<RackMock />}
      >
        <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
          {highlights.map(([Icon, k]) => (
            <div key={k} className="flex items-center gap-2.5 text-sm text-slate-300">
              <Icon className="h-4 w-4 text-brand-400" />
              {t(`lp.colo.${k}`)}
            </div>
          ))}
        </div>
      </PageHero>

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.home.pricing_title")} subtitle={t("lp.home.pricing_subtitle")} />
        <TariffPricing kind="colocation" />
      </Section>

      <Section muted>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <SectionHeading align="left" stack className="mb-8 sm:mb-8" title={t("lp.colo.addons_title")} subtitle={t("lp.colo.addons_subtitle")} />
            <DataTable
              columns={[
                { key: "name", label: t("lp.colo.col_service") },
                { key: "price", label: t("lp.colo.col_price"), align: "right" },
              ]}
              rows={addonRows}
            />
          </div>
          <div className="min-w-0">
            <SectionHeading align="left" stack className="mb-8 sm:mb-8" title={t("lp.colo.channels_title")} subtitle={t("lp.colo.channels_subtitle")} />
            <DataTable
              columns={[
                { key: "plan", label: t("lp.colo.col_plan") },
                { key: "internet", label: t("lp.colo.col_internet") },
                { key: "tasix", label: t("lp.colo.col_tasix") },
                { key: "price", label: t("lp.colo.col_monthly"), align: "right" },
              ]}
              rows={CHANNELS.map(([plan, mbit, price]) => ({
                plan: <span className="whitespace-nowrap font-semibold text-slate-900 dark:text-white">{plan}</span>,
                internet: mbit ? t("lp.colo.up_to", { v: mbit }) : "—",
                tasix: t("lp.colo.up_to", { v: 100 }),
                price: <span className="whitespace-nowrap">{`${formatNumber(price)} ${t("lp.common.currency")}`}</span>,
              }))}
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title={t("lp.colo.terms_title")} />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="card p-7">
            <div className="mb-6 flex items-center gap-3">
              <IconTile icon={LuClipboardList} tone="brand" />
              <h3 className="text-lg font-semibold">{t("lp.colo.terms_conditions")}</h3>
            </div>
            <CheckList items={["c1", "c2", "c3", "c4", "c5"].map((k) => t(`lp.colo.${k}`))} />
          </Reveal>
          <Reveal delay={80} className="card p-7">
            <div className="mb-6 flex items-center gap-3">
              <IconTile icon={LuHardDrive} tone="accent" />
              <h3 className="text-lg font-semibold">{t("lp.colo.terms_equipment")}</h3>
            </div>
            <CheckList items={["e1", "e2", "e3", "e4"].map((k) => t(`lp.colo.${k}`))} />
          </Reveal>
        </div>
        <HelpBand title={t("lp.colo.custom_title")} text={t("lp.colo.custom_text")} />
      </Section>
    </>
  );
}
