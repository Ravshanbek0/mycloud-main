import { Typography } from "@mui/material";

import { useTranslation } from "react-i18next";

import { Questions } from "../payment/components";

import "./Privacy-policy.scss";
const Privacypolicy = () => {
  const { t } = useTranslation();
  return (
    <div>
      <div className="privacyPolic">
        <div className="container">
          <p className="privacySection-title">
            {t("ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ")}
          </p>
          <p className="privacy-subtitle center">
            {t("Узнайте_больше_конфиденциальности")}
          </p>
        </div>
      </div>
      <div className="privacyInfo">
        <div className="container">
          <h2 className="privacy-title">{t("ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ")}</h2>
          <div className="privacy-subtitle">
            <Typography color="#000" fontWeight={600}>
              {t("далее_именуемый")}
            </Typography>
            <p>{t("MyCloud_уважает_частную")}</p>
            <Typography color="#000" fontWeight={600}>
              {t("MyCloud_НЕ_торгует")}
            </Typography>
            <p>{t("Настоящая Политика описывает")}</p>
            <p>{t("Для посетителей мы разработали")}</p>
            <p>{t("Для клиентов и партнеров")}</p>
            <p>{t("MyCloud использует необходимые")}</p>
            <p>{t("MyCloud не продает продукты")}</p>
            <p>{t("MyCloud оставляет за собой")}</p>
            <p>{t("Если у Вас имеются")}</p>
          </div>
        </div>
      </div>
      <Questions />
    </div>
  );
};

export default Privacypolicy;
