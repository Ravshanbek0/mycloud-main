import React from "react";
import "./concatols.scss";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

const Concatols = () => {
  const { t } = useTranslation();

  return (
    <div className="Concatols">
      <div className="container">
        <div className="imegs">
          <img src="Home-imags/company.jpg" alt="" />
        </div>

        <div className="text-parent">
          <h3>{t("about_us_title")}</h3>

          <p>{t("about_us_desc_1")}</p>

          <p>{t("about_us_desc_2")}</p>

          <div className="btn-parent">
            <Button variant="contained">{t("learn_more_button")}</Button>
            <Button variant="contained">{t("contact_us_button")}</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Concatols;