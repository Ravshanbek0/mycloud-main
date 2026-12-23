import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuMail, LuPhone, LuMapPin, LuSend, LuArrowRight } from "react-icons/lu";
import Logo from "./Logo";
import { Button } from "./ui";
import { SERVICES, COMPANY, LEGAL } from "../lib/nav";
import { CONTACTS, cabinet } from "../lib/config";

const Col = ({ title, children }) => (
  <div>
    <p className="text-sm font-semibold text-white">{title}</p>
    <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
  </div>
);

const FLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-slate-400 transition hover:text-white">
      {children}
    </Link>
  </li>
);

/** Har doim qorong'i footer — yuqorisida katta CTA bloki. */
const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-slate-400">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />

      <div className="container relative">
        {/* CTA */}
        <div className="relative -mb-px overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600 via-brand-700 to-logo px-6 py-12 text-center sm:px-12 lg:flex lg:items-center lg:justify-between lg:text-left"
          style={{ marginTop: "5rem" }}
        >
          <div className="bg-grid absolute inset-0 opacity-20 mask-fade-b" />
          <div className="relative max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("lp.footer.cta_title")}</h2>
            <p className="mt-3 text-brand-100">{t("lp.footer.cta_text")}</p>
          </div>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:mt-0">
            <Button href={cabinet.signUp} variant="white" size="lg" iconRight={LuArrowRight}>
              {t("lp.home.cta_primary")}
            </Button>
            <Button to="/contact-us" variant="glass" size="lg">
              {t("lp.common.contact_us")}
            </Button>
          </div>
        </div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{t("lp.footer.about")}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t("lp.footer.status")}
            </div>
          </div>
          <Col title={t("lp.footer.services")}>
            {SERVICES.map((s) => (
              <FLink key={s.key} to={s.to}>
                {t(`lp.svc.${s.key}.title`)}
              </FLink>
            ))}
          </Col>
          <Col title={t("lp.footer.company")}>
            {[...COMPANY, ...LEGAL].map((c) => (
              <FLink key={c.key} to={c.to}>
                {t(`lp.co.${c.key}`)}
              </FLink>
            ))}
          </Col>
          <Col title={t("lp.footer.contacts")}>
            <li>
              <a href={`mailto:${CONTACTS.email}`} className="inline-flex items-center gap-2.5 transition hover:text-white">
                <LuMail className="h-4 w-4 text-brand-400" />
                {CONTACTS.email}
              </a>
            </li>
            <li>
              <a href={CONTACTS.phoneHref} className="inline-flex items-center gap-2.5 tabular transition hover:text-white">
                <LuPhone className="h-4 w-4 text-brand-400" />
                {CONTACTS.phone}
              </a>
            </li>
            <li>
              <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition hover:text-white">
                <LuSend className="h-4 w-4 text-brand-400" />
                Telegram
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5">
              <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              {t("lp.footer.address")}
            </li>
          </Col>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>
            © {year} {t("lp.footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            {LEGAL.map((l) => (
              <Link key={l.key} to={l.to} className="transition hover:text-white">
                {t(`lp.co.${l.key}`)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
