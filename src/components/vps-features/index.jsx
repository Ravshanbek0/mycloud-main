import React from "react";
import "./style.scss";
import { useTranslation } from "react-i18next";

const VpsFeatures = () => {
  const { t } = useTranslation();

  return (
    <div className="vps-wrapper">
      <h2 className="vps-title">{t("vps_title")}</h2>
      <p className="vps-subtitle">{t("vps_subtitle")}</p>

      <div className="vps-cards">
        <div className="vps-card card-left">
          <div className="title-div">
            <img src="vps-serves/serverr.svg" alt="server" width={30} />
            <h3>{t("standard_features_title")}</h3>
          </div>
          <ul>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_1")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_2")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_3")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_4")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_5")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("standard_feature_6")}
            </li>
          </ul>
        </div>

        <div className="vps-card card-right">
          <div className="title-div">
            <img src="vps-serves/server-2.jpg" alt="server" width={30} />
            <h3>{t("additional_features_title")}</h3>
          </div>
          <ul>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_1")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_2")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_3")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_4")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_5")}
            </li>
            <li>
              <img src="/vps-serves/checkbox.jpg" width={30} alt="checkbox" />
              {t("additional_feature_6")}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VpsFeatures;