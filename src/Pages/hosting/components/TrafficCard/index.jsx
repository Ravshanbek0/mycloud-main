import { useTranslation } from "react-i18next";
import "./style.scss";

const TrafficCard = ({ title, subtitle, price, sum, duration, children }) => {
  const { t } = useTranslation();
  return (
    <div className="tariff-card">
      <h3>{title}</h3>
      <p className="desc">{subtitle}</p>
      <div className="price">
        {price} <span>{sum}</span>
        <span className="month">{duration}</span>
      </div>
      <button className="choose-btn">{t("Выбрать")}</button>
      <p className="left">{t("Главные особенности")}</p>
      <ul className="features">{children}</ul>
    </div>
  );
};

export default TrafficCard;