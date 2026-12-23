import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { LuScale, LuShieldCheck, LuArrowRight } from "react-icons/lu";
import { Button, Section } from "../components/ui";
import { cn } from "../lib/cn";
import { PageHero } from "../components/sections";
import { TERMS, PRIVACY } from "../content/legal";

/**
 * Huquqiy hujjatlar: matn eski localization kalitlaridan olinadi (tarjimalar saqlangan),
 * ko'rinish — o'qish uchun qulay "prose" + yopishqoq mundarija.
 */
export default function Legal({ doc }) {
  const { t } = useTranslation();
  const isTerms = doc === "terms";
  const items = isTerms ? TERMS : PRIVACY;

  const sections = useMemo(
    () => items.map((it, i) => ({ ...it, id: `s-${i}` })).filter((it) => it.type === "h" && it.key.startsWith("section")),
    [items]
  );
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero
        compact
        eyebrow={isTerms ? t("lp.co.terms") : t("lp.co.privacy")}
        icon={isTerms ? LuScale : LuShieldCheck}
        title={isTerms ? t("title") : t("lp.co.privacy")}
        subtitle={isTerms ? t("subtitle_center") : t("Узнайте_больше_конфиденциальности")}
      />
      <Section>
        <div className={cn("mx-auto grid gap-12", sections.length ? "max-w-6xl lg:grid-cols-[240px_1fr]" : "max-w-3xl")}>
          {sections.length > 0 && (
            <aside className="hidden lg:block">
              <nav className="sticky top-28">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t("lp.legal.contents")}</p>
                <ul className="space-y-1 border-l border-slate-200 dark:border-white/10">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={cn(
                          "-ml-px block border-l-2 py-1.5 pl-4 text-[13px] leading-snug transition",
                          active === s.id
                            ? "border-brand-500 font-semibold text-brand-600 dark:text-brand-400"
                            : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        )}
                      >
                        {t(s.key)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
          <article className="prose-legal min-w-0">
            {items.map((it, i) => {
              const id = `s-${i}`;
              if (it.type === "h") {
                const isTitle = !it.key.startsWith("section");
                return isTitle ? (
                  <h2 key={id} id={id} className="!mt-0 text-2xl font-bold">
                    {t(it.key)}
                  </h2>
                ) : (
                  <h2 key={id} id={id}>
                    {t(it.key)}
                  </h2>
                );
              }
              if (it.type === "strong") {
                return (
                  <p key={id} className="!font-semibold !text-slate-900 dark:!text-white">
                    {t(it.key)}
                  </p>
                );
              }
              return <p key={id}>{t(it.key)}</p>;
            })}
            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{t("lp.legal.questions")}</p>
                <p className="mt-1 text-sm">{t("lp.legal.questions_d")}</p>
              </div>
              <Button to="/contact-us" variant="secondary" iconRight={LuArrowRight}>
                {t("lp.common.contact_us")}
              </Button>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}
