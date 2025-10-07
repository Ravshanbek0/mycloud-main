import React from "react";
import "./Footer.scss";
import { Link, NavLink } from "react-router-dom";
import {
  FaInstagram,
  ImFacebook,
  IoLogoTwitter,
  AiOutlineMail,
} from "../../export";
import { PiPhoneThin } from "react-icons/pi";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer>
      <div className="container">
        <div className="boxses">
          <div className="box-chailed">
            <div className="logo">
              <NavLink to="/">
                <img src="Home-imags/MCLogo.svg" alt="Logo" />
              </NavLink>
            </div>

            <p>
              {t(
                "MyCloud - компания, специализирующаяся на хостинге и облачных услугах, с современной инфраструктурой в крупных центрах обработки данных."
              )}
            </p>

            <div className="icons-link">
              <h3>{t("Социальная сеть")}</h3>

              <div className="icons-parent">
                <a href="#" className="icon">
                  <FaInstagram />
                </a>
                <a href="#" className="icon">
                  <IoLogoTwitter />
                </a>
                <a href="#" className="icon">
                  <ImFacebook />
                </a>
                <a href="#" className="icon">
                  <FaInstagram />
                </a>
              </div>
            </div>

            <div className="concat-box">
              <h3>{t("Информация")}</h3>

              <p>
                <span>
                  <AiOutlineMail />
                </span>
                info@mycloud.uz
              </p>
              <p>
                <span>
                  <PiPhoneThin />
                </span>{" "}
                +998 71-205-5292
              </p>
            </div>
          </div>
          <div className="box-chailed">
            {/* <div className="box">
              <h3>{t("Домены")}</h3>

              <Link to={"/"}>{t("- Регистрация домена")}</Link>
              <Link to={"/"}>{t("- Перенос домена")}</Link>
            </div> */}

            <div className="box">
              <h3>{t("Веб хостинг")}</h3>

              <Link to={"/hosting"}>{t("+ SSD Хостинг")}</Link>
            </div>

            <div className="box">
              <h3>{t("Серверы")}</h3>

              <Link to={"/vps-servers"}>{t("+ VPS Серверы")}</Link>
              {/* <Link to={"/"}>{t("- Облачные вычисления")}</Link>
              <Link to={"/"}>{t("- Выделенные серверы")}</Link> */}
            </div>
          </div>
          <div className="box-chailed">
            <div className="box">
              <h3>{t("Размещение сервера")}</h3>

              <Link to={"/colocation"}>{t("+ Колокейшн")}</Link>
            </div>

            <div className="box">
              <h3>{t("Видеорегистратор")}</h3>

              <Link to={"/onlinenvr"}>{t("+ Видеорегистратор")}</Link>
              <Link to={"/wb"}>{t("+ ПВЗ Wildberries")}</Link>
            </div>

            <div className="box">
              <h3>{t("Услуги")}</h3>

              <Link to={"/ssl-certificate"}>{t("+ SSL Сертификаты")}</Link>
            </div>
          </div>
          <div className="box-chailed">
            <div className="box">
              <h3>{t("Быстрый доступ")}</h3>

              <Link to={"/"}>{t("Войти / Регистрация")}</Link>
            </div>

            <div className="box">
              <h3>{t("Компания")}</h3>

              <Link to={"/contact-us"}>{t("Связаться с нами")}</Link>
              <Link to={"/about-us"}>{t("О Нас")}</Link>
            </div>

            <div className="box">
              <h3>{t("Юридическая информация")}</h3>

              <Link to={"/terms-of-service"}>{t("Условия обслуживания")}</Link>
              <Link to={"/privacy-policy"}>{t("Политика конфиденциальности")}</Link>
            </div>
          </div>
        </div>

        <div className="boxs-ends">
          <p>{t("©2025. ООО 'MYCLOUD'. Все права защищены.")}</p>

          <div className="link">
            <Link>{t("Условия обслуживания")}</Link>
            <Link>{t("Политика конфиденциальности")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;