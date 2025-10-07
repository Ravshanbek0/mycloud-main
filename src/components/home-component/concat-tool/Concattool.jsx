import React from "react";
import "./Concattool.scss";
import FaqItem from "../../Tools/FaqItem"; // FaqItem komponenti
import { Swiper, SwiperSlide } from "swiper/react"; // Swiper import
import "swiper/css"; // Swiper CSS
import "swiper/css/navigation"; // Navigation module CSS
import "swiper/css/pagination"; // Pagination module CSS
import { Navigation, Pagination, Autoplay } from "swiper/modules"; // Swiper modules
import { ImageSlider } from "../../../Pages/payment/components";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

const Concattool = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqData = [
    {
      id: "panel1",
      title: t("faq_hosting_title"),
      description: t("faq_hosting_desc"),
    },
    {
      id: "panel2",
      title: t("faq_domain_title"),
      description: t("faq_domain_desc"),
    },
    {
      id: "panel3",
      title: t("faq_vps_title"),
      description: t("faq_vps_desc"),
    },
    {
      id: "panel4",
      title: t("faq_dedicated_server_title"),
      description: t("faq_dedicated_server_desc"),
    },
    {
      id: "panel5",
      title: t("faq_order_preparation_title"),
      description: t("faq_order_preparation_desc"),
    },
  ];

  return (
    <div className="Concattool">
      <div className="container">
        <div className="text-parent">
          <h1>{t("faq_section_title")}</h1>
          <p>{t("faq_section_desc_1")}</p>
          <p>{t("faq_section_desc_2")}</p>

          <div className="btn-parent">
            <Button variant="contained" className="primary-btn">
              {t("your_life_button")}
            </Button>
            <Button variant="contained">{t("contact_us_button")}</Button>
          </div>
        </div>

        <div className="acardion-parent">
          <h1>{t("doubts_title")}</h1>
          <p>{t("doubts_desc")}</p>

          <div className="acardion">
            {faqData.map((item) => (
              <FaqItem
                key={item.id}
                id={item.id}
                title={item.title}
                description={item.description}
                expanded={expanded}
                handleChange={handleChange}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="supportCenter">
        <div className="container">
          <ImageSlider />
        </div>
      </div>
    </div>
  );
};

export default Concattool;