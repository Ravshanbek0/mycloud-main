import { useTranslation } from "react-i18next";
import { LuShieldCheck, LuArrowRight, LuLock, LuAward, LuUsers, LuTrendingUp, LuCircleCheck } from "react-icons/lu";
import { Button, Reveal, Section, SectionHeading } from "../components/ui";
import { FeatureGrid, Faq, HelpBand, PageHero, PlanCard } from "../components/sections";

const BrowserMock = () => {
  const { t } = useTranslation();
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-600/25 to-accent-500/15 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-xs">
            <LuLock className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-300">https://</span>
            <span className="text-slate-200">shop.uz</span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
            <LuShieldCheck className="h-8 w-8 text-emerald-400" />
            <div>
              <p className="text-sm font-semibold text-white">{t("lp.ssl.secure")}</p>
              <p className="text-xs text-slate-400">TLS 1.3 · RSA 2048 · SHA-256</p>
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {["Issued to: shop.uz", "Issuer: Let’s Encrypt R11", "Valid: 90 days · auto-renew"].map((l) => (
              <p key={l} className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <LuCircleCheck className="h-3.5 w-3.5 text-emerald-400" /> {l}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Ssl() {
  const { t } = useTranslation();
  const plans = [
    { name: t("lp.ssl.p_free"), d: t("lp.ssl.p_free_d"), price: 0, f: ["f_encrypt", "f_auto", "f_www", "f_fast"] },
    { name: t("lp.ssl.p_dv"), d: t("lp.ssl.p_dv_d"), f: ["f_encrypt", "f_one_domain", "f_www", "f_warranty"] },
    { name: t("lp.ssl.p_wild"), d: t("lp.ssl.p_wild_d"), f: ["f_encrypt", "f_subdomains", "f_warranty", "f_fast"], featured: true },
    { name: t("lp.ssl.p_ov"), d: t("lp.ssl.p_ov_d"), f: ["f_encrypt", "f_company", "f_trust", "f_warranty"] },
  ];
  const benefits = [
    { icon: LuAward, title: t("lp.ssl.b_brand"), text: t("lp.ssl.b_brand_d"), tone: "accent" },
    { icon: LuUsers, title: t("lp.ssl.b_trust"), text: t("lp.ssl.b_trust_d"), tone: "green" },
    { icon: LuTrendingUp, title: t("lp.ssl.b_seo"), text: t("lp.ssl.b_seo_d"), tone: "brand" },
  ];
  return (
    <>
      <PageHero
        eyebrow={t("lp.ssl.eyebrow")}
        icon={LuShieldCheck}
        title={t("lp.ssl.title")}
        subtitle={t("lp.ssl.subtitle")}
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
        visual={<BrowserMock />}
      />

      <Section id="plans">
        <SectionHeading eyebrow={t("lp.nav.pricing")} title={t("lp.ssl.plans_title")} subtitle={t("lp.ssl.plans_subtitle")} />
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <PlanCard
              key={p.name}
              delay={i * 70}
              name={p.name}
              description={p.d}
              price={
                p.price === 0 ? (
                  <p className="text-4xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">{t("lp.common.free")}</p>
                ) : (
                  <p className={p.featured ? "text-2xl font-bold text-white" : "text-2xl font-bold text-slate-900 dark:text-white"}>
                    {t("lp.common.on_request")}
                  </p>
                )
              }
              features={p.f.map((k) => t(`lp.ssl.${k}`))}
              featured={p.featured}
              cta={
                <Button to={p.price === 0 ? "/hosting" : "/contact-us"} variant={p.featured ? "white" : "secondary"} block iconRight={LuArrowRight}>
                  {p.price === 0 ? t("lp.common.view_plans") : t("lp.common.contact_us")}
                </Button>
              }
            />
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHeading title={t("lp.ssl.benefits_title")} />
        <FeatureGrid items={benefits} />
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title={t("lp.home.faq_title")} subtitle={t("lp.home.faq_subtitle")} />
          <Reveal>
            <Faq />
          </Reveal>
          <HelpBand />
        </div>
      </Section>
    </>
  );
}
