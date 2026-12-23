import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuPlus, LuArrowRight, LuCircleAlert, LuRotateCw, LuSparkles, LuMessageCircle } from "react-icons/lu";
import { Badge, Button, IconTile, Reveal, Skeleton } from "./ui";
import { cn } from "../lib/cn";
import { useTariffs, splitProperties } from "../lib/catalog";
import { formatNumber } from "../lib/format";
import { cabinet } from "../lib/config";
import useDocumentTitle from "../lib/useDocumentTitle";

/* =================================================================== PageHero
 * Barcha sahifalar uchun qorong'i hero: chapda matn, o'ngda vizual.
 */
export const PageHero = ({ eyebrow, icon, title, subtitle, actions, visual, children, compact }) => {
  useDocumentTitle(typeof eyebrow === "string" ? eyebrow : null);
  return (
  <section className="relative isolate overflow-hidden bg-ink pb-16 pt-32 text-slate-300 sm:pb-20 lg:pt-40">
    <HeroBackdrop />
    <div className={cn("container relative", visual && "grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]")}>
      <div className={cn(!visual && "mx-auto max-w-3xl text-center", compact && "max-w-2xl")}>
        {eyebrow && (
          <div className="animate-slide-up">
            <Badge tone="glass" icon={icon}>
              {eyebrow}
            </Badge>
          </div>
        )}
        <h1 className="mt-6 animate-slide-up text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {subtitle && (
          <p
            className={cn(
              "mt-6 max-w-xl animate-slide-up text-base leading-relaxed text-slate-400 sm:text-lg",
              !visual && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        )}
        {actions && (
          <div className={cn("mt-9 flex animate-slide-up flex-col gap-3 sm:flex-row", !visual && "justify-center")}>
            {actions}
          </div>
        )}
        {children}
      </div>
      {visual && <div className="relative animate-fade-in">{visual}</div>}
    </div>
  </section>
  );
};

export const HeroBackdrop = () => (
  <>
    <div className="bg-grid mask-fade-b absolute inset-0 -z-10 opacity-[0.35]" />
    <div className="absolute -left-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand-600/30 blur-[120px]" />
    <div className="absolute -right-32 top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-accent-500/10 blur-[110px]" />
    <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  </>
);

/* =================================================================== Feature grid */
export const FeatureGrid = ({ items, cols = 3 }) => (
  <div className={cn("grid gap-5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3", cols === 4 && "lg:grid-cols-4")}>
    {items.map((f, i) => (
      <Reveal
        key={f.title}
        delay={(i % cols) * 70}
        className="card group relative overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:shadow-pop dark:hover:border-white/15"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/0 blur-2xl transition duration-500 group-hover:bg-brand-500/10" />
        <IconTile icon={f.icon} tone={f.tone || "brand"} />
        <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
        <p className="mt-2 text-sm leading-relaxed">{f.text}</p>
      </Reveal>
    ))}
  </div>
);

/* =================================================================== Check list */
export const CheckList = ({ items, className, cols = 1 }) => (
  <ul className={cn("grid gap-3", cols === 2 && "sm:grid-cols-2", className)}>
    {items.map((it) => (
      <li key={it} className="flex items-start gap-3 text-sm leading-relaxed">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <LuCheck className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="text-slate-700 dark:text-slate-300">{it}</span>
      </li>
    ))}
  </ul>
);

/* =================================================================== Price */
export const Price = ({ value, size = "lg", suffix }) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={cn("tabular font-extrabold tracking-tight text-slate-900 dark:text-white", size === "lg" ? "text-4xl" : "text-2xl")}>
        {formatNumber(value)}
      </span>
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {t("lp.common.currency")} {suffix ?? t("lp.common.per_month")}
      </span>
    </div>
  );
};

/* =================================================================== Plan card */
export const PlanCard = ({ name, description, price, priceNote, features = [], featured, cta, badge, delay = 0 }) => {
  const { t } = useTranslation();
  return (
    <Reveal
      delay={delay}
      className={cn(
        "relative flex flex-col rounded-3xl p-7 transition duration-300",
        featured
          ? "bg-gradient-to-b from-brand-600 to-brand-800 text-brand-50 shadow-glow lg:-my-3 lg:py-10"
          : "card hover:-translate-y-1 hover:shadow-pop"
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
          <LuSparkles className="h-3.5 w-3.5" />
          {badge || t("lp.common.popular")}
        </span>
      )}
      <h3 className={cn("text-lg font-bold", featured && "text-white")}>{name}</h3>
      {description && <p className={cn("mt-1 text-sm", featured ? "text-brand-100" : "")}>{description}</p>}

      <div className="mt-6">
        {typeof price === "number" || typeof price === "string" ? (
          featured ? (
            <div className="flex items-baseline gap-1.5">
              <span className="tabular text-4xl font-extrabold tracking-tight text-white">{formatNumber(price)}</span>
              <span className="text-sm font-medium text-brand-100">
                {t("lp.common.currency")} {t("lp.common.per_month")}
              </span>
            </div>
          ) : (
            <Price value={price} />
          )
        ) : (
          price
        )}
        {priceNote && <p className={cn("mt-1.5 text-xs", featured ? "text-brand-200" : "text-slate-500 dark:text-slate-400")}>{priceNote}</p>}
      </div>

      <ul className={cn("mt-7 flex-1 space-y-3 border-t pt-6 text-sm", featured ? "border-white/15" : "border-slate-100 dark:border-white/10")}>
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <LuCheck className={cn("mt-0.5 h-4 w-4 shrink-0", featured ? "text-accent-300" : "text-brand-500")} strokeWidth={2.6} />
            <span className={featured ? "text-white" : "text-slate-700 dark:text-slate-300"}>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">{cta}</div>
    </Reveal>
  );
};

/* =================================================================== Pricing (backenddan) */
export const TariffPricing = ({ kind }) => {
  const { t } = useTranslation();
  const { tariffs, loading, error } = useTariffs(kind);

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card space-y-4 p-7">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-10 w-44" />
            <div className="space-y-3 pt-4">
              {[0, 1, 2, 3].map((j) => (
                <Skeleton key={j} className="h-4 w-full" />
              ))}
            </div>
            <Skeleton className="h-11 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error || tariffs.length === 0) {
    return (
      <div className="card mx-auto flex max-w-lg flex-col items-center p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
          <LuCircleAlert className="h-6 w-6" />
        </span>
        <p className="mt-4 font-medium text-slate-800 dark:text-slate-200">
          {error ? t("lp.common.load_error") : t("lp.common.empty")}
        </p>
        <div className="mt-6 flex gap-3">
          {error && (
            <Button variant="secondary" icon={LuRotateCw} onClick={() => window.location.reload()}>
              {t("lp.common.retry")}
            </Button>
          )}
          <Button to="/contact-us" icon={LuMessageCircle}>
            {t("lp.common.contact_us")}
          </Button>
        </div>
      </div>
    );
  }

  const featuredIdx = tariffs.length >= 3 ? Math.floor(tariffs.length / 2) : -1;
  return (
    <>
      <div
        className={cn(
          "grid items-stretch gap-6",
          tariffs.length === 2 ? "mx-auto max-w-3xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {tariffs.map((tf, i) => (
          <PlanCard
            key={tf.id}
            delay={i * 80}
            name={tf.name}
            // Seed ma'lumotlardagi "VPS-500 tarifi" kabi takroriy tavsifni ko'rsatmaymiz
            description={tf.description && !tf.description.startsWith(tf.name) ? tf.description : null}
            price={tf.starting_price}
            priceNote={t("lp.common.billed_yearly")}
            features={splitProperties(tf.properties)}
            featured={i === featuredIdx}
            cta={
              <Button
                href={cabinet.order(tf.name)}
                variant={i === featuredIdx ? "white" : "secondary"}
                block
                iconRight={LuArrowRight}
              >
                {t("lp.common.order")}
              </Button>
            }
          />
        ))}
      </div>
      <p className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-slate-500 dark:text-slate-400">
        <Badge tone="green">{t("lp.common.save_up_to")}</Badge>
        {t("lp.common.cabinet_note")}
      </p>
    </>
  );
};

/* =================================================================== Data table */
export const DataTable = ({ columns, rows, className }) => (
  <Reveal className={cn("card overflow-hidden", className)}>
    <div className="overflow-x-auto">
      <table className={cn("w-full text-left text-sm", columns.length > 2 && "min-w-[560px]")}>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
            {columns.map((c, i) => (
              <th key={i} className={cn("px-5 py-3.5 font-semibold", c.align === "right" && "text-right")}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
          {rows.map((r, ri) => (
            <tr key={ri} className="transition hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
              {columns.map((c, ci) => (
                <td
                  key={ci}
                  className={cn(
                    "px-5 py-4",
                    ci === 0 ? "font-medium text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400",
                    c.align === "right" && "tabular text-right"
                  )}
                >
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Reveal>
);

/* =================================================================== FAQ */
const FAQ_KEYS = ["hosting", "domain", "vps", "dedicated_server", "order_preparation"];

export const Faq = ({ items }) => {
  const { t } = useTranslation();
  const list = items || FAQ_KEYS.map((k) => ({ q: t(`faq_${k}_title`), a: t(`faq_${k}_desc`) }));
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.02]">
      {list.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-slate-50 dark:hover:bg-white/[0.03]"
            >
              <span className="text-[15px] font-semibold text-slate-900 dark:text-white">{it.q}</span>
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition",
                  isOpen
                    ? "rotate-45 border-brand-500 bg-brand-500 text-white"
                    : "border-slate-200 text-slate-500 dark:border-white/15 dark:text-slate-400"
                )}
              >
                <LuPlus className="h-4 w-4" />
              </span>
            </button>
            <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-sm leading-relaxed">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* =================================================================== Help band */
export const HelpBand = ({ title, text }) => {
  const { t } = useTranslation();
  return (
    <Reveal className="card relative mt-12 flex flex-col items-start gap-6 overflow-hidden p-7 sm:flex-row sm:items-center sm:justify-between">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/10 blur-2xl" />
      <div className="flex items-start gap-4">
        <IconTile icon={LuMessageCircle} tone="brand" />
        <div>
          <p className="text-base font-semibold text-slate-900 dark:text-white">{title || t("lp.common.need_help")}</p>
          <p className="mt-1 max-w-xl text-sm">{text || t("lp.common.need_help_text")}</p>
        </div>
      </div>
      <Button to="/contact-us" variant="secondary" iconRight={LuArrowRight} className="relative">
        {t("lp.common.contact_us")}
      </Button>
    </Reveal>
  );
};

/* =================================================================== Stats */
export const Stats = ({ items }) => (
  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 lg:grid-cols-4">
    {items.map((s, i) => (
      <Reveal key={s.label} delay={i * 70} className="bg-white p-7 text-center dark:bg-ink">
        <p className="tabular text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {s.value}
        </p>
        <p className="mt-2 text-sm">{s.label}</p>
      </Reveal>
    ))}
  </div>
);
