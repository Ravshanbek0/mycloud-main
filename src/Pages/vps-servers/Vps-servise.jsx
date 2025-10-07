import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import VPSPricingTable from "../../components/home-component/vps-pricing-table/vpsPrisingTable";
import VpsFeatures from "../../components/vps-features";
import OperatingSystemsSection from "../../components/home-component/vps-operating-system";
import VpsServiceComponent from "../../components/vps-services-comp";
import Concatols from "../../components/home-component/home-about-component/concatols";
import Concattool from "../../components/home-component/concat-tool/Concattool";
import "./Vps-servise.scss";
import "../../Pages/home/Home.scss";
import { Button } from "@mui/material";
import CalculatorProcessorSection from "../../components/constructor/Constructor";

const Vpsservise = () => {
  const { t, i18n } = useTranslation();
  const [serviceData, setServiceData] = useState({
    name: "",
    title: "",
    description: "",
    icon_url: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const response = await fetch(`https://api-test.mycloud.uz/services/service-with-tariffs/VPS%20Serverlar/?lang=${i18n.language}`);
        if (!response.ok) {
          throw new Error("Failed to fetch service data");
        }
        const data = await response.json();
        setServiceData({
          name: data.name,
          title: data.title,
          description: data.description,
          icon_url: data.icon_url,
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchServiceData();
  }, [i18n.language]); // Re-fetch when language changes

  if (loading) {
    return (
      <div className="vps-loader">
        <div className="spinner"></div>
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <section id="services">
        <div className="container-vps">
          <div className="list-text">
            <h3>{serviceData.name}</h3>
            <h1>{serviceData.title}</h1>
            <p>{serviceData.description}</p>
            <div className="vps-btns">
              <Link to="#">{t("vpsServiceButton1")}</Link>
              <Link to={"/contact-us"}>{t("vpsServiceButton2")}</Link>
            </div>
          </div>
          <div className="list-img">
            <img src={serviceData.icon_url} alt="service illustration" />
          </div>
        </div>
      </section>

      <VPSPricingTable />

      <CalculatorProcessorSection />

      <VpsFeatures />
      <OperatingSystemsSection />
      <VpsServiceComponent />
      <section className="contact-us">
        <div className="container">
          <div className="hero-content">
            <h1>{t("contact_us_title")}</h1>
            <a href="/contact-us" className="contact-button">
              {t("contact_us_button")}
            </a>
          </div>
        </div>
      </section>

      <Concatols />
      <Concattool />
      <div className="list-end container">
        <h1>{t("list_end_title")}</h1>
        <Link to={"/contact-us"}>
          <Button variant="contained">{t("list_end_button")}</Button>
        </Link>
      </div>
    </>
  );
};

export default Vpsservise;