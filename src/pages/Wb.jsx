import { useTranslation } from "react-i18next";
import { LuStore, LuArrowRight, LuRouter, LuWifi, LuPackage, LuSend, LuBadgeCheck } from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Section, SectionHeading } from "../components/ui";
import { CheckList, HelpBand, PageHero, PlanCard } from "../components/sections";
import { CameraMock } from "./Nvr";
import { CONTACTS } from "../lib/config";
import { formatNumber } from "../lib/format";

const ORDER_URL = `${CONTACTS.telegramVideo}/20`;

const PLANS = [
  { code: "WB-F-720-90-05", price: 300000, yearly: 255000, bitrate: "500 Kbit/s", storage: "500 GB" },
  { code: "WB-F-720-90-10", price: 450000, yearly: 382500, bitrate: "1 Mbit/s", storage: "1 TB" },
];

const EQUIPMENT = [
  { code: "WB-Router", key: "eq_router", price: 950000, icon: LuRouter, tone: "brand" },
  { code: "WB-Router-Wi-Fi", key: "eq_wifi", price: 650000, icon: LuWifi, tone: "sky" },
  { code: "WB-CCTV", key: "eq_kit", price: 3750000, icon: LuPackage, tone: "accent" },
];

export default function Wb() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero
        eyebrow={t("lp.wb.eyebrow")}
        icon={LuStore}
        title={t("lp.wb.title")}
        subtitle={t("lp.wb.subtitle")}
        actions={
          <>
            <Button href="#plans" size="lg" iconRight={LuArrowRight}>
              {t("lp.common.view_plans")}
            </Button>
            <Button href={ORDER_URL} target="_blank" variant="glass" size="lg" icon={LuSend}>
              {t("lp.wb.order_tg")}
            </Button>
          </>
        }
        visual={<CameraMock labels={["CAM-01 · PVZ", "CAM-02 · Desk", "SCREEN · PC-1", "CAM-03 · Storage"]} />}
      />

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.wb.plans_title")} subtitle={t("lp.wb.plans_subtitle")} />
        <div className="mx-auto grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {PLANS.map((p, i) => (
            <PlanCard
              key={p.code}
              delay={i * 80}
              name={p.code}
              description={t("lp.wb.kit")}
              price={p.price}
              priceNote={`${t("lp.common.yearly_price")}: ${formatNumber(p.yearly)} ${t("lp.common.currency")} ${t("lp.common.per_month")}`}
              features={[t("lp.wb.full"), "720p", p.bitrate, t("lp.wb.storage", { v: p.storage })]}
              featured={i === 1}
              cta={
                <Button href={ORDER_URL} target="_blank" variant={i === 1 ? "white" : "secondary"} block iconRight={LuArrowRight}>
                  {t("lp.common.order")}
                </Button>
              }
            />
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.wb.equipment_title")} subtitle={t("lp.wb.equipment_subtitle")} />
        <div className="grid gap-5 md:grid-cols-3">
          {EQUIPMENT.map((e, i) => (
            <Reveal key={e.code} delay={i * 80} className="card flex flex-col p-6">
              <div className="flex items-start justify-between">
                <IconTile icon={e.icon} tone={e.tone} size="lg" />
                <Badge tone="slate">{t("lp.common.one_time")}</Badge>
              </div>
              <p className="mt-5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">{e.code}</p>
              <h3 className="mt-1 flex-1 text-base font-semibold">{t(`lp.wb.${e.key}`)}</h3>
              <p className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                <span className="tabular">{formatNumber(e.price)}</span>{" "}
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{t("lp.common.currency")}</span>
              </p>
              <Button href={ORDER_URL} target="_blank" variant="secondary" className="mt-5" block>
                {t("lp.common.order")}
              </Button>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-700 text-white shadow-lg">
              <LuBadgeCheck className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-3xl font-bold sm:text-4xl">{t("lp.wb.req_title")}</h2>
            <p className="mt-4 text-lg">{t("lp.wb.subtitle")}</p>
          </Reveal>
          <Reveal delay={80} className="card p-8">
            <CheckList cols={2} items={["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"].map((k) => t(`lp.wb.${k}`))} />
          </Reveal>
        </div>
        <HelpBand />
      </Section>
    </>
  );
}
