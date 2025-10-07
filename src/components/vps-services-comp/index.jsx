import React from "react";
import "./style.scss";
import { FaTools } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaNetworkWired } from "react-icons/fa";
import { FaDesktop } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const VpsServiceComponent = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <FaTools />,
      title: t("feature_1_title"),
      desc: t("feature_1_desc"),
    },
    {
      icon: <FaShieldAlt />,
      title: t("feature_2_title"),
      desc: t("feature_2_desc"),
    },
    {
      icon: <FaNetworkWired />,
      title: t("feature_3_title"),
      desc: t("feature_3_desc"),
    },
    {
      icon: <FaDesktop />,
      title: t("feature_4_title"),
      desc: t("feature_4_desc"),
    },
  ];

  return (
    <div className="vps-container">
      <h2>{t("vps_service_title")}</h2>
      <p>{t("vps_service_subtitle")}</p>
      <div className="vps-features">
        {features.map((item, index) => (
          <div className="vps-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="line"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VpsServiceComponent;