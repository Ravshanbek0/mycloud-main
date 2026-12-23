import { useTranslation } from "react-i18next";
import { LuArrowLeft, LuMessageCircle } from "react-icons/lu";
import { Button } from "../components/ui";
import { HeroBackdrop } from "../components/sections";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function NotFound() {
  const { t } = useTranslation();
  useDocumentTitle(t("lp.nf.title"));
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink pb-20 pt-32">
      <HeroBackdrop />
      <div className="container text-center">
        <p className="text-gradient text-[7rem] font-extrabold leading-none sm:text-[10rem]">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{t("lp.nf.title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-400">{t("lp.nf.text")}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" size="lg" icon={LuArrowLeft}>
            {t("lp.nf.home")}
          </Button>
          <Button to="/contact-us" variant="glass" size="lg" icon={LuMessageCircle}>
            {t("lp.common.contact_us")}
          </Button>
        </div>
      </div>
    </section>
  );
}
