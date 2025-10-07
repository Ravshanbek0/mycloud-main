import React, { useEffect } from "react";
import "./Home.scss";
import HomeSwiper from "../../components/home-component/Swiper/home-swiper";
import { IoSettingsOutline } from "react-icons/io5";
import { VscLockSmall } from "react-icons/vsc";
import { BsLayers } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import AOS from "aos";
import "aos/dist/aos.css";
import { MdSpeed } from "react-icons/md";
import { AiOutlineMail, AiOutlineSecurityScan } from "react-icons/ai";
import { RiFolderTransferLine } from "react-icons/ri";
import Concatols from "../../components/home-component/home-about-component/concatols";
import Concattool from "../../components/home-component/concat-tool/Concattool";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

const Home = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="home">
   

      <HomeSwiper />

      <div className="table-title">
        <h1>{t("select_service_title")}</h1>
        <p>{t("list_services_subtitle")}</p>
      </div>

      <div className="boxses">
        <div className="box">
          <img src="Home-imags/server-14.png" alt="" />
          <h4>{t("web_hosting_title")}</h4>
          <p>{t("web_hosting_desc")}</p>
          <a href="">{t("view_all_plans")}</a>
        </div>
        <div className="box">
          <img src="Home-imags/server-09.svg" alt="" />
          <h4>{t("vps_servers_title")}</h4>
          <p>{t("vps_servers_desc")}</p>
          <a href="#">{t("view_all_plans")}</a>
        </div>
        <div className="box">
          <img src="Home-imags/cctv-1-color.png" alt="" />
          <h4>{t("online_dvr_title")}</h4>
          <p>{t("online_dvr_desc")}</p>
          <a href="#">{t("view_all_plans")}</a>
        </div>
      </div>

      <div className="container-list">
        <h2>{t("why_mycloud_title")}</h2>
        <p>{t("why_mycloud_subtitle")}</p>

        <div className="features">
          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <IoSettingsOutline />
            </div>
            <h5>{t("control_panel_title")}</h5>
            <p>{t("control_panel_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <VscLockSmall />
            </div>
            <h5>{t("free_ssl_title")}</h5>
            <p>{t("free_ssl_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <BsLayers />
            </div>
            <h5>{t("one_click_installer_title")}</h5>
            <p>{t("one_click_installer_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <BiSupport />
            </div>
            <h5>{t("support_24_7_title")}</h5>
            <p>{t("support_24_7_desc")}</p>
          </div>
        </div>

        
      </div>

      <section>
        <div className="container">
          <h2>{t("domain_tips_title")}</h2>
          <div className="tabs-row">
            <div className="tab">
              <h3>{t("short_domain_title")}</h3>
              <p>{t("short_domain_desc")}</p>
            </div>

            <div className="tab">
              <h3>{t("business_domain_title")}</h3>
              <p>{t("business_domain_desc")}</p>
            </div>

            <div className="tab">
              <h3>{t("avoid_trends_title")}</h3>
              <p>{t("avoid_trends_desc")}</p>
            </div>
            <div className="tab">
              <h3>{t("company_category_title")}</h3>
              <p>{t("company_category_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-main">
        <div className="container">
          <h2>{t("mycloud_best_choice_title")}</h2>
          <p>{t("mycloud_best_choice_subtitle")}</p>

          <div className="features">
            <div className="features-child">
              <div className="icon">
                <BiSupport />
              </div>
              <h5>{t("support_24_7_title")}</h5>
              <p>{t("support_24_7_extended_desc")}</p>
            </div>
            <div className="features-child">
              <div className="icon">
                <MdSpeed />
              </div>
              <h5>{t("optimized_servers_title")}</h5>
              <p>{t("optimized_servers_desc")}</p>
            </div>
            <div className="features-child">
              <div className="icon">
                <BsLayers />
              </div>
              <h5>{t("app_installation_title")}</h5>
              <p>{t("app_installation_desc")}</p>
            </div>
            <div className="features-child">
              <div className="icon">
                <AiOutlineSecurityScan />
              </div>
              <h5>{t("load_speed_title")}</h5>
              <p>{t("load_speed_desc")}</p>
            </div>
            <div className="features-child">
              <div className="icon">
                <RiFolderTransferLine />
              </div>
              <h5>{t("free_migration_title")}</h5>
              <p>{t("free_migration_desc")}</p>
            </div>
            <div className="features-child">
              <div className="icon">
                <AiOutlineMail />
              </div>
              <h5>{t("email_accounts_title")}</h5>
              <p>{t("email_accounts_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      <Concatols />
      <Concattool />
      <div className="list-end">
        <h1>{t("business_questions_title")}</h1>
        <Link to={"/contact-us"}>
          <Button variant="contained">{t("contact_us_button")}</Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;