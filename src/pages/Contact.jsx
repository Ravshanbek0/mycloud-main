import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { LuMail, LuPhone, LuSend, LuMapPin, LuMessageSquare, LuTicket, LuArrowRight, LuClock } from "react-icons/lu";
import { Button, IconTile, Reveal, Section } from "../components/ui";
import { cn } from "../lib/cn";
import { Faq, PageHero } from "../components/sections";
import { API_URL, CONTACTS, cabinet } from "../lib/config";

const DEPARTMENTS = ["info", "support", "sales", "finance", "management", "hr", "ideas"];
const EMPTY = { name: "", last_name: "", email: "", phone: "", department: "info", subject: "", message: "" };

const validate = (f, t) => {
  const e = {};
  if (!f.name.trim()) e.name = t("lp.contact.required");
  if (!f.email.trim()) e.email = t("lp.contact.required");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = t("lp.contact.invalid_email");
  const digits = f.phone.replace(/\D/g, "");
  if (f.phone && (digits.length < 9 || digits.length > 15)) e.phone = t("lp.contact.invalid_phone");
  if (!f.message.trim()) e.message = t("lp.contact.required");
  else if (f.message.trim().length < 10) e.message = t("lp.contact.too_short");
  return e;
};

const Field = ({ id, label, error, required, className, children }) => (
  <div className={className}>
    <label htmlFor={id} className="form-label">
      {label}
      {required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="form-error">{error}</p>}
  </div>
);

export default function Contact() {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validate(form, t);
    setErrors(v);
    if (Object.keys(v).length) return;
    setSending(true);
    try {
      const prefix = i18n.resolvedLanguage === "uz" ? "" : `/${i18n.resolvedLanguage}`;
      const res = await fetch(`${API_URL}${prefix}/support/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, name: form.name.trim(), email: form.email.trim() }),
      });
      if (res.ok) {
        toast.success(t("lp.contact.sent"));
        setForm(EMPTY);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data.fields) {
        setErrors(Object.fromEntries(Object.entries(data.fields).map(([k, v]) => [k, Array.isArray(v) ? v[0] : String(v)])));
      } else {
        toast.error(data.detail || t("lp.contact.error"));
      }
    } catch (err) {
      toast.error(t("lp.contact.error"));
    } finally {
      setSending(false);
    }
  };

  const channels = [
    { icon: LuMail, label: t("lp.contact.c_email"), value: CONTACTS.email, href: `mailto:${CONTACTS.email}`, tone: "brand" },
    { icon: LuPhone, label: t("lp.contact.c_phone"), value: CONTACTS.phone, href: CONTACTS.phoneHref, tone: "green" },
    { icon: LuSend, label: t("lp.contact.c_telegram"), value: "@mycloud_uz", href: CONTACTS.telegram, tone: "sky" },
    { icon: LuMapPin, label: t("lp.contact.c_address"), value: t("lp.footer.address"), tone: "accent" },
  ];

  const input = (key) => cn("form-input", errors[key] && "form-input-error");

  return (
    <>
      <PageHero eyebrow={t("lp.contact.eyebrow")} icon={LuMessageSquare} title={t("lp.contact.title")} subtitle={t("lp.contact.subtitle")}>
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400">
          <LuClock className="h-4 w-4 text-emerald-400" /> {t("lp.contact.reply")}
        </p>
      </PageHero>

      <Section className="!pt-0">
        <div className="relative -mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal as="form" onSubmit={submit} noValidate className="card p-6 sm:p-8">
            <h2 className="text-xl font-semibold">{t("lp.contact.form_title")}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field id="c-name" label={t("lp.contact.name")} error={errors.name} required>
                <input id="c-name" className={input("name")} value={form.name} onChange={set("name")} autoComplete="given-name" maxLength={80} />
              </Field>
              <Field id="c-last" label={t("lp.contact.last_name")} error={errors.last_name}>
                <input id="c-last" className={input("last_name")} value={form.last_name} onChange={set("last_name")} autoComplete="family-name" maxLength={80} />
              </Field>
              <Field id="c-email" label={t("lp.contact.email")} error={errors.email} required>
                <input id="c-email" type="email" className={input("email")} value={form.email} onChange={set("email")} autoComplete="email" placeholder="name@example.com" />
              </Field>
              <Field id="c-phone" label={t("lp.contact.phone")} error={errors.phone}>
                <input id="c-phone" type="tel" className={input("phone")} value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+998 90 123 45 67" />
              </Field>
              <Field id="c-dep" label={t("lp.contact.department")} error={errors.department}>
                <select id="c-dep" className={input("department")} value={form.department} onChange={set("department")}>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {t(`lp.contact.dep_${d}`)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="c-subject" label={t("lp.contact.subject")} error={errors.subject}>
                <input id="c-subject" className={input("subject")} value={form.subject} onChange={set("subject")} maxLength={200} />
              </Field>
              <Field id="c-msg" label={t("lp.contact.message")} error={errors.message} required className="sm:col-span-2">
                <textarea
                  id="c-msg"
                  rows={5}
                  className={cn(input("message"), "resize-y")}
                  value={form.message}
                  onChange={set("message")}
                  placeholder={t("lp.contact.message_ph")}
                  maxLength={5000}
                />
              </Field>
            </div>
            <Button type="submit" size="lg" loading={sending} icon={sending ? undefined : LuSend} className="mt-6 w-full sm:w-auto">
              {t("lp.contact.send")}
            </Button>
          </Reveal>

          <div className="space-y-4">
            {channels.map((c, i) => {
              const Inner = (
                <>
                  <IconTile icon={c.icon} tone={c.tone} />
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">{c.label}</p>
                    <p className="mt-0.5 truncate font-semibold text-slate-900 dark:text-white">{c.value}</p>
                  </div>
                </>
              );
              return (
                <Reveal key={c.label} delay={i * 60}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-pop"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div className="card flex items-center gap-4 p-5">{Inner}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={260} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-logo p-6 text-white">
              <div className="bg-grid absolute inset-0 opacity-20" />
              <div className="relative">
                <LuTicket className="h-6 w-6 text-accent-300" />
                <p className="mt-3 font-semibold">{t("lp.contact.ticket_title")}</p>
                <p className="mt-1 text-sm text-brand-100">{t("lp.contact.ticket_text")}</p>
                <Button href={cabinet.support} variant="white" size="sm" iconRight={LuArrowRight} className="mt-5">
                  {t("lp.contact.ticket_btn")}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section muted>
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-bold">{t("lp.home.faq_title")}</h2>
          <Faq />
        </div>
      </Section>
    </>
  );
}
