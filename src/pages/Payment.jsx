import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCreditCard, LuWallet, LuLandmark, LuCopy, LuCheck, LuUser, LuBuilding2, LuMessageCircle } from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Section } from "../components/ui";
import { cn } from "../lib/cn";
import { PageHero } from "../components/sections";

const Brand = ({ name, className }) => (
  <span className={cn("inline-flex h-11 items-center justify-center rounded-xl px-4 text-lg font-extrabold tracking-tight text-white", className)}>
    {name}
  </span>
);

const REQUISITES = (t) => [
  ["r_company", "MChJ «MYCLOUD»"],
  ["r_address", t("lp.footer.address")],
  ["r_bank", t("lp.pay.bank_name")],
  ["r_account", "2020 8000 9057 4274 8001"],
  ["r_mfo", "00401"],
  ["r_inn", "311045816"],
  ["r_phone", "+998 71 205-52-92"],
];

const CopyRow = ({ label, value }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      /* clipboard mavjud emas */
    }
  };
  return (
    <div className="group flex items-center justify-between gap-4 py-3.5">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className="flex items-center gap-2 text-right">
        <span className="tabular text-sm font-semibold text-slate-900 dark:text-white">{value}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? t("lp.common.copied") : t("lp.common.copy")}
          title={copied ? t("lp.common.copied") : t("lp.common.copy")}
          className="rounded-md p-1.5 text-slate-400 opacity-60 transition hover:bg-slate-100 hover:text-slate-700 group-hover:opacity-100 dark:hover:bg-white/10 dark:hover:text-white"
        >
          {copied ? <LuCheck className="h-4 w-4 text-emerald-500" /> : <LuCopy className="h-4 w-4" />}
        </button>
      </span>
    </div>
  );
};

export default function Payment() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero eyebrow={t("lp.pay.eyebrow")} icon={LuCreditCard} title={t("lp.pay.title")} subtitle={t("lp.pay.subtitle")}>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Brand name="Payme" className="bg-[#00c4cc]" />
          <Brand name="Click" className="bg-[#0d6efd]" />
          <Brand name="UZCARD" className="bg-white/10 ring-1 ring-white/15" />
          <Brand name="HUMO" className="bg-white/10 ring-1 ring-white/15" />
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="card flex flex-col p-8">
            <div className="flex items-center gap-3">
              <IconTile icon={LuUser} tone="brand" />
              <div>
                <h2 className="text-xl font-semibold">{t("lp.pay.individuals")}</h2>
                <p className="text-sm">{t("lp.pay.individuals_d")}</p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {[
                ["Payme", "bg-[#00c4cc]", t("lp.pay.payme_d")],
                ["Click", "bg-[#0d6efd]", t("lp.pay.click_d")],
              ].map(([name, bg, d]) => (
                <div key={name} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <Brand name={name} className={cn(bg, "w-24 text-base")} />
                  <p className="text-sm">{d}</p>
                </div>
              ))}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                <span className="flex h-11 w-24 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <LuWallet className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t("lp.pay.balance")}</p>
                  <p className="text-sm">{t("lp.pay.balance_d")}</p>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t border-slate-100 pt-6 dark:border-white/10">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{t("lp.pay.steps_title")}</p>
              <ol className="mt-4 space-y-3">
                {["s1", "s2", "s3"].map((k, i) => (
                  <li key={k} className="flex gap-3 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-xs font-bold text-brand-600 dark:text-brand-300">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{t(`lp.pay.${k}`)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={80} className="card flex flex-col p-8">
            <div className="flex items-center gap-3">
              <IconTile icon={LuBuilding2} tone="accent" />
              <div>
                <h2 className="text-xl font-semibold">{t("lp.pay.legal")}</h2>
                <Badge tone="slate" icon={LuLandmark} className="mt-1">
                  {t("lp.pay.requisites")}
                </Badge>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed">{t("lp.pay.legal_d")}</p>
            <div className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50/60 px-5 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.02]">
              {REQUISITES(t).map(([k, v]) => (
                <CopyRow key={k} label={t(`lp.pay.${k}`)} value={v} />
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-slate-50 p-6 text-center dark:bg-white/[0.03] sm:flex-row sm:text-left">
          <LuMessageCircle className="h-6 w-6 shrink-0 text-brand-500" />
          <p className="flex-1 text-sm">{t("lp.pay.help")}</p>
          <Button to="/contact-us" variant="secondary" size="sm">
            {t("lp.common.contact_us")}
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
