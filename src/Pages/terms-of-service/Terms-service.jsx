import { Typography } from "@mui/material";

import { useTranslation } from "react-i18next";

import { Questions } from "../payment/components";

import "./Terms-service.scss";
const Termsservice = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="termSection">
        <div className="container">
          <p className="termSection-title">{t("title")}</p>
          <p className="terms-subtitle center">{t("subtitle_center")}</p>
        </div>
      </div>
      <div className="container">
        <h1 className="terms-title">{t("header")}</h1>
        <p className="terms-subtitle">{t("effect_order_date")}</p>
        <p className="terms-subtitle">{t("company_introduction")}</p>

        <>
          <h2 className="terms-title">{t("section1_title")}</h2>
          <p className="terms-subtitle">{t("1.1")}</p>
          <p className="terms-subtitle">{t("1.2")}</p>
          <p className="terms-subtitle">{t("1.3")}</p>
          <p className="terms-subtitle">{t("1.4")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section2_title")}</h2>
          <p className="terms-subtitle">{t("2_overview")}</p>
          <p className="terms-subtitle">{t("2.1")}</p>
          <p className="terms-subtitle">{t("2.2")}</p>
          <p className="terms-subtitle">{t("2.3")}</p>
          <p className="terms-subtitle">{t("2.4")}</p>
          <p className="terms-subtitle">{t("2.5")}</p>
          <p className="terms-subtitle">{t("2.6")}</p>
          <p className="terms-subtitle">{t("2.6.1")}</p>
          <p className="terms-subtitle">{t("2.6.2")}</p>
          <p className="terms-subtitle">{t("2.6.3")}</p>
          <p className="terms-subtitle">{t("2.6.4")}</p>
          <p className="terms-subtitle">{t("2.6.5")}</p>
          <p className="terms-subtitle">{t("2.7")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section3_title")}</h2>
          <p className="terms-subtitle">{t("3.1")}</p>
          <p className="terms-subtitle">{t("3.1.2")}</p>
          <p className="terms-subtitle">{t("3.2")}</p>
          <p className="terms-subtitle">{t("3.3")}</p>
          <p className="terms-subtitle">{t("3.4")}</p>
          <p className="terms-subtitle">{t("3.5")}</p>
          <p className="terms-subtitle">{t("3.6")}</p>
          <p className="terms-subtitle">{t("3.7")}</p>
          <p className="terms-subtitle">{t("3.8")}</p>
          <p className="terms-subtitle">{t("3.9")}</p>
          <p className="terms-subtitle">{t("3.10")}</p>
          <p className="terms-subtitle">{t("3.11")}</p>
          <p className="terms-subtitle">{t("3.12")}</p>
          <p className="terms-subtitle">{t("3.12.1")}</p>
          <p className="terms-subtitle">{t("3.12.2")}</p>
          <p className="terms-subtitle">{t("3.12.3")}</p>
          <p className="terms-subtitle">{t("3.12.4")}</p>
          <p className="terms-subtitle">{t("3.12.5")}</p>
          <p className="terms-subtitle">{t("3.12.6")}</p>
          <p className="terms-subtitle">{t("3.12.7")}</p>
          <p className="terms-subtitle">{t("3.12.8")}</p>
          <p className="terms-subtitle">{t("3.13")}</p>
          <p className="terms-subtitle">{t("3.14")}</p>
          <p className="terms-subtitle">{t("3.15")}</p>
          <p className="terms-subtitle">{t("3.16")}</p>
          <p className="terms-subtitle">{t("3.17")}</p>
          <ul className="terms-subtitle">
            <li>• {t("3.17.1")}</li>
            <li>• {t("3.17.2")}</li>
            <li>• {t("3.17.3")}</li>
            <li>• {t("3.17.4")}</li>
            <li>• {t("3.17.5")}</li>
          </ul>
          <p>{t("3.17.6")}</p>
          <ul className="terms-subtitle">
            <li>• {t("3.17.7")};</li>
            <li>• {t("3.17.8")}:</li>
            <li>• {t("3.17.9")}</li>
          </ul>
          <p className="terms-subtitle">{t("3.17.10")}</p>
          <ul className="terms-subtitle">
            <li>• {t("3.17.11")}</li>
            <li>• {t("3.17.12")}</li>
            <li>• {t("3.17.13")}</li>
          </ul>
          <p className="terms-subtitle">{t("3.18")}</p>
          <p className="terms-subtitle">{t("3.19")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section4_title")}</h2>
          <p className="terms-subtitle">{t("4.1")}</p>
          <p className="terms-subtitle">{t("4.1.1")}</p>
          <p className="terms-subtitle">{t("4.1.2")}</p>
          <p className="terms-subtitle">{t("4.1.3")}</p>
          <p className="terms-subtitle">{t("4.1.4")}</p>
          <p className="terms-subtitle">{t("4.1.5")}</p>
          <p className="terms-subtitle">{t("4.1.6")}</p>
          <p className="terms-subtitle">{t("4.1.7")}</p>
          <p className="terms-subtitle">{t("4.1.8")}</p>
          <p className="terms-subtitle">{t("4.1.9")}</p>
          <p className="terms-subtitle">{t("4.1.10")}</p>
          <p className="terms-subtitle">{t("4.1.11")}</p>
          <p className="terms-subtitle">{t("4.1.12")}</p>
          <p className="terms-subtitle">{t("4.2")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section5_title")}</h2>
          <p className="terms-subtitle">{t("5.1")}</p>
          <p className="terms-subtitle">{t("5.1.1")}</p>
          <p className="terms-subtitle">{t("5.1.2")}</p>
          <p className="terms-subtitle">{t("5.1.3")}</p>
          <p className="terms-subtitle">{t("5.1.4")}</p>
          <p className="terms-subtitle">{t("5.1.4.1")}</p>
          <p className="terms-subtitle">{t("5.2")}</p>
          <p className="terms-subtitle">{t("5.2.1")}</p>
          <p className="terms-subtitle">{t("5.2.2")}</p>
          <p className="terms-subtitle">{t("5.2.2.1")}</p>
          <p className="terms-subtitle">{t("5.2.3")}</p>
          <p className="terms-subtitle">{t("5.2.4")}</p>
          <p className="terms-subtitle">{t("5.2.5")}</p>
          <p className="terms-subtitle">{t("5.2.6")}</p>
          <p className="terms-subtitle">{t("5.2.7")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section6_title")}</h2>
          <p className="terms-subtitle">{t("6.1")}</p>
          <p className="terms-subtitle">{t("6.2")}</p>
          <p className="terms-subtitle">{t("6.3")}</p>
          <p className="terms-subtitle">{t("6.3.1")}</p>
          <p className="terms-subtitle">{t("6.3.2")}</p>
          <p className="terms-subtitle">{t("6.3.3")}</p>
          <p className="terms-subtitle">{t("6.3.4")}</p>
          <p className="terms-subtitle">{t("6.4")}</p>
          <p className="terms-subtitle">{t("6.4.1")}</p>
          <p className="terms-subtitle">{t("6.4.2")}</p>
          <p className="terms-subtitle">{t("6.4.3")}</p>
          <p className="terms-subtitle">{t("6.4.4")}</p>
          <p className="terms-subtitle">{t("6.4.5")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section7_title")}</h2>
          <p className="terms-subtitle">{t("7.1")}</p>
          <p className="terms-subtitle">{t("7.2")}</p>
          <p className="terms-subtitle">{t("7.3")}</p>
          <p className="terms-subtitle">{t("7.4")}</p>
          <p className="terms-subtitle">{t("7.5")}</p>
          <p className="terms-subtitle">{t("7.6")}</p>
          <p className="terms-subtitle">{t("7.7")}</p>
          <p className="terms-subtitle">{t("7.8")}</p>
          <p className="terms-subtitle">{t("7.9")}</p>
          <p className="terms-subtitle">{t("7.10")}</p>
          <p className="terms-subtitle">{t("7.11")}</p>
          <p className="terms-subtitle">{t("7.12")}</p>
          <p className="terms-subtitle">{t("7.12.1")}</p>
          <p className="terms-subtitle">{t("7.12.2")}</p>
          <p className="terms-subtitle">{t("7.13")}</p>
          <p className="terms-subtitle">{t("7.14")}</p>
          <p className="terms-subtitle">{t("7.15")}</p>
          <p className="terms-subtitle">{t("7.16")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section8_title")}</h2>
          <p className="terms-subtitle">{t("8.1")}</p>
          <p className="terms-subtitle">{t("8.2")}</p>
          <p className="terms-subtitle">{t("8.3")}</p>
          <p className="terms-subtitle">{t("8.4")}</p>
          <p className="terms-subtitle">{t("8.5")}</p>
          <p className="terms-subtitle">{t("8.5.1")}</p>
          <p className="terms-subtitle">{t("8.5.2")}</p>
          <p className="terms-subtitle">{t("8.5.3")}</p>
          <p className="terms-subtitle">{t("8.5.4")}</p>
          <p className="terms-subtitle">{t("8.5.5")}</p>
          <p className="terms-subtitle">{t("8.6")}</p>
          <p className="terms-subtitle">{t("8.6.1")}</p>
          <p className="terms-subtitle">{t("8.6.2")}</p>
          <p className="terms-subtitle">{t("8.6.3")}</p>
          <p className="terms-subtitle">{t("8.6.4")}</p>
          <p className="terms-subtitle">{t("8.6.5")}</p>
          <p className="terms-subtitle">{t("8.6.6")}</p>
          <p className="terms-subtitle">{t("8.7")}</p>
          <p className="terms-subtitle">{t("8.8")}</p>
        </>

        <>
          <h2 className="terms-title">{t("section9_title")}</h2>
          <div className="terms-subtitle">
            <p>{t("9.1")}</p>
            <p>{t("9.1.1")}</p>
            <p>{t("9.1.2")}</p>
            <p>{t("9.2")}</p>
            <p>{t("9.2.1")}</p>
            <p>{t("9.3")}</p>
            <p>{t("9.3.1")}</p>
            <p>{t("9.3.2")}</p>
            <p>{t("9.3.3")}</p>
            <p>{t("9.4")}</p>
            <p>{t("9.5")}</p>
            <ul className="terms-subtitle">
              <li>• {t("9.5.1")}</li>
              <li>• {t("9.5.2")}</li>
              <li>• {t("9.5.3")}</li>
              <li>• {t("9.5.4")}</li>
              <li>• {t("9.5.5")}</li>
            </ul>
            <p>{t("9.5.6")}.</p>
            <p>{t("9.6")}</p>
            <p>{t("9.6.1")}</p>
          </div>
        </>

        <>
          <h2 className="terms-title">{t("section10_title")}</h2>
          <div className="terms-subtitle">
            <p>{t("10.1")}</p>
            <p>{t("10.2")}</p>
            <p>{t("10.3")}</p>
            <p>{t("10.4")}</p>
            <p>{t("10.4.1")}</p>
            <p>{t("10.5")}</p>
            <p>{t("10.5.1")}</p>
            <ul className="terms-subtitle">
              <li>• {t("10.5.2")}</li>
              <li>• {t("10.5.3")},</li>
              <li>• {t("10.5.4")}</li>
            </ul>
            <p>{t("10.6")}</p>
            <p>{t("10.7")}</p>
            <p>{t("10.8")}</p>
            <p>{t("10.9")}</p>
            <p>{t("10.10")}</p>
          </div>
        </>

        <>
          <h2 className="terms-title">{t("section11_title")}</h2>
          <Typography fontWeight={600} mb={2}>
            {t("ИСПОЛНИТЕЛЬ")}
          </Typography>
          <Typography fontWeight={600}>{t("ООО «MYCLOUD»")}</Typography>
          <p className="terms-subtitle">
            {t("Ташкент_Богишамол_57")} <br />
            {t("г. Ташкент. Головной офис АК")} <br />
            {t("Р/С")} <br />
            {t("МФО: 00401")} <br />
            {t("ИНН: 311045816")} <br />
            {t("Тел: +998 71 205-52-59, +998 99 720-24-06")}
          </p>
          <br />
          <p className="terms-subtitle">
            {t("Директор __________ Курбанов Р.К.")}
          </p>{" "}
          <br />
          <p className="terms-subtitle">{t("М.П.")}.</p>
        </>
      </div>

      <Questions />
    </>
  );
};

export default Termsservice;
