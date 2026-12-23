import { useTranslation } from "react-i18next";
import { LuFileText, LuExternalLink, LuDownload, LuFileCheck, LuScale } from "react-icons/lu";
import { Button, IconTile, Reveal, Section } from "../components/ui";
import { PageHero } from "../components/sections";

const DOCS = [
  { key: "d1", file: "/files/MCGuvoxnoma.pdf", icon: LuFileCheck, tone: "green" },
  { key: "d2", file: "/files/MCLicense.pdf", icon: LuFileCheck, tone: "brand" },
  { key: "d3", file: "/files/MCOferta.pdf", icon: LuScale, tone: "violet" },
  { key: "d4", file: "/files/MCVideoUsloviya.pdf", icon: LuFileText, tone: "sky" },
  { key: "d5", file: "/files/MCVideoDogOferta.pdf", icon: LuScale, tone: "accent" },
  { key: "d6", file: "/files/MCVideoDogConfInfo.pdf", icon: LuFileText, tone: "rose" },
];

export default function Documents() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero eyebrow={t("lp.docs.eyebrow")} icon={LuFileText} title={t("lp.docs.title")} subtitle={t("lp.docs.subtitle")} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DOCS.map((d, i) => (
            <Reveal key={d.key} delay={(i % 3) * 70} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-pop">
              <div className="flex items-start justify-between">
                <IconTile icon={d.icon} tone={d.tone} size="lg" />
                <span className="rounded-md bg-red-500/10 px-2 py-1 text-[11px] font-bold text-red-600 dark:text-red-400">PDF</span>
              </div>
              <h3 className="mt-5 text-base font-semibold">{t(`lp.docs.${d.key}`)}</h3>
              <p className="mt-1.5 flex-1 text-sm">{t(`lp.docs.${d.key}_d`)}</p>
              <div className="mt-6 flex gap-2">
                <Button href={d.file} target="_blank" variant="secondary" size="sm" icon={LuExternalLink} className="flex-1">
                  {t("lp.docs.view")}
                </Button>
                <Button href={d.file} download variant="ghost" size="sm" icon={LuDownload} aria-label={t("lp.docs.download")}>
                  <span className="sr-only sm:not-sr-only">{t("lp.docs.download")}</span>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
