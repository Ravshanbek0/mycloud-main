import { useTranslation } from "react-i18next";
import { LuBuilding2, LuShieldCheck, LuGauge, LuHeadphones, LuSlidersHorizontal, LuLock, LuArrowRight, LuMapPin, LuCalendar, LuUsers } from "react-icons/lu";
import { Button, Reveal, Section, SectionHeading } from "../components/ui";
import { FeatureGrid, PageHero, Stats } from "../components/sections";

export default function About() {
  const { t } = useTranslation();
  const values = [
    { icon: LuShieldCheck, title: t("lp.about.v_reliability"), text: t("lp.about.v_reliability_d"), tone: "green" },
    { icon: LuGauge, title: t("lp.about.v_speed"), text: t("lp.about.v_speed_d"), tone: "violet" },
    { icon: LuHeadphones, title: t("lp.about.v_support"), text: t("lp.about.v_support_d"), tone: "brand" },
    { icon: LuSlidersHorizontal, title: t("lp.about.v_pricing"), text: t("lp.about.v_pricing_d"), tone: "accent" },
    { icon: LuLock, title: t("lp.about.v_security"), text: t("lp.about.v_security_d"), tone: "rose" },
  ];
  const facts = [
    [LuCalendar, t("lp.about.founded"), "2024"],
    [LuMapPin, t("lp.contact.c_address"), t("lp.footer.address")],
    [LuUsers, t("lp.about.team"), "24/7"],
  ];
  return (
    <>
      <PageHero eyebrow={t("lp.about.eyebrow")} icon={LuBuilding2} title={t("lp.about.title")} subtitle={t("lp.about.subtitle")} />

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">{t("lp.about.story_title")}</h2>
            <p className="mt-6 text-lg leading-relaxed">{t("lp.about.story_1")}</p>
            <p className="mt-4 text-lg leading-relaxed">{t("lp.about.story_2")}</p>
            <Button to="/contact-us" className="mt-8" iconRight={LuArrowRight}>
              {t("lp.common.contact_us")}
            </Button>
          </Reveal>
          <Reveal delay={100} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-logo p-8 text-white shadow-glow">
            <div className="bg-grid absolute inset-0 opacity-20" />
            <div className="relative space-y-6">
              {facts.map(([Icon, label, value]) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-brand-100">{label}</p>
                    <p className="mt-0.5 text-lg font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <Stats
            items={[
              { value: "50+", label: t("lp.about.stat_hosting") },
              { value: "30+", label: t("lp.about.stat_domains") },
              { value: "35+", label: t("lp.about.stat_servers") },
              { value: "100+", label: t("lp.about.stat_clients") },
            ]}
          />
        </div>
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.about.values_title")} />
        <FeatureGrid items={values} />
      </Section>
    </>
  );
}
