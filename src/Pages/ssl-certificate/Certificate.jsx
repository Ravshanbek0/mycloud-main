import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import axiosInstance from "../../services/axiosInstance"; // Sizning axiosInstance faylingiz
import "./Certificate.scss";
import Button from "@mui/material/Button";
import { Link, useNavigate } from "react-router-dom";
import { BsBank } from "react-icons/bs";
import { LiaLockSolid } from "react-icons/lia";
import { RiSeoLine } from "react-icons/ri";
import Concatols from "../../components/home-component/home-about-component/concatols";
import Concattool from "../../components/home-component/concat-tool/Concattool";
import TariffCard from "./components/TariffCard/TariffCard";

const Certificate = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await axiosInstance.get("/services/all-tariffs/");
        console.log("API'dan kelgan maʼlumot:", response.data);

        const currentLanguage = i18n.language || "uz";

        const getLocalizedField = (service, field) => {
          const fieldMap = {
            uz: service[`${field}_uz`] || service[field] || t("Неизвестно"),
            ru: service[`${field}_ru`] || service[field] || t("Неизвестно"),
            en: service[`${field}_en`] || service[field] || t("Неизвестно"),
          };
          return fieldMap[currentLanguage] || t("Неизвестно");
        };

        const formatPrice = (price) => {
          if (price === 0) return t("Бесплатно");
          return `${price.toLocaleString()} ${t("сум/мес")}`;
        };

        const parseFeatures = (text) => {
          if (!text) return [t("Информация об услуге отсутствует")];
          return text
            .split("\r\n")
            .filter((item) => item.trim() !== "")
            .map((item) => item.trim());
        };

        const services = response.data.results || [];
        setCertificates(
          services.map((service) => ({
            name: service.name || t("Неизвестно"),
            title: getLocalizedField(service, "title") || service.name || t("Неизвестно"),
            price: formatPrice(service.monthly_payment || 0),
            features: parseFeatures(getLocalizedField(service, "properties")),
            link: service.link || "https://my.mycloud.uz",
          }))
        );
        setLoading(false);
      } catch (error) {
        console.error("Xatolik yuz berdi:", error);
        setError(t("Ошибка при получении данных"));
        setCertificates([]);
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [t, i18n.language]);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">{t("Загрузка...")}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <Button variant="contained" onClick={() => window.location.reload()}>
          {t("Перезагрузить")}
        </Button>
      </div>
    );
  }

  if (certificates.length === 0) {
    return (
      <div className="container">
        <div className="no-data">{t("Услуги не найдены")}</div>
      </div>
    );
  }

  return (
    <div className="Certificate">
      <header>
        <div className="container">
          <div className="header-text">
            <h5>{t("SSL-сертификат")}</h5>
            <h1>{t("Покажите своим посетителям, что вы заслуживаете доверия")}</h1>
            <p>
              {t(
                "Каждая организация должна купить SSL-сертификат, чтобы создать безопасную среду и доказать надежность своего бизнеса. Получите беспроблемные решения безопасности с нашими недорогими SSL-сертификатами."
              )}
            </p>
            <div className="btn-parent">
              <Button variant="contained" onClick={() => navigate("#traffic-table")}>
                {t("Все тарифы")}
              </Button>
              <a href="https://my.mycloud.uz/login">
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#6C757D",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "#676F77",
                    },
                    fontWeight: "500",
                    padding: "10px 20px",
                  }}
                >
                  {t("Свяжитесь с нами")}
                </Button>
              </a>
            </div>
          </div>
          <div className="header-img">
            <img src="ss-certificate/private-07.svg" alt="SSL Certificate" />
          </div>
        </div>
      </header>

      <section className="main-section">
        <h1 className="h1">{t("Выберите свой SSL-сертификат")}</h1>
        <p className="mt-3">
          {t("Покажите посетителям, что вы заслуживаете доверия и являетесь подлинной компанией.")}
        </p>

        <div className="container">
          <div
            className="traficc-parent"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {certificates.map((cert, index) => (
              <TariffCard
                key={index}
                name={cert.name}
                title={cert.title}
                description={cert.name}
                price={cert.price}
                duration={t("в год")}
                link={cert.link}
                buttonTitle={t("Выбрать")}
                features={cert.features}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="container-parents">
        <div className="title-text">
          <h1>{t("Возможности SSL-сертификата")}</h1>
          <p>{t("Все, что вам нужно для простого и безопасного веб-хостинга электронной почты")}</p>
        </div>

        <div className="boxses">
          <div className="box">
            <div className="icon">
              <BsBank />
            </div>
            <div className="text">
              <h3>{t("Повышение узнаваемости бренда")}</h3>
              <p>
                {t(
                  "Наши премиальные SSL-сертификаты помогают повысить доверие пользователей, показывая, что вы защитили свою настоящую личность в сети после проверки признанным в отрасли центром сертификации."
                )}
              </p>
            </div>
          </div>

          <div className="box">
            <div className="icon">
              <LiaLockSolid />
            </div>
            <div className="text">
              <h3>{t("Клиенты будут вам доверять")}</h3>
              <p>
                {t(
                  "И это важно, потому что доверие является основой протокола SSL, что свидетельствует о строгих правилах проверки. Наши сертификаты SSL защищают конфиденциальные данные клиентов на вашем веб-сайте."
                )}
              </p>
            </div>
          </div>

          <div className="box">
            <div className="icon">
              <RiSeoLine />
            </div>
            <div className="text">
              <h3>{t("Повышение рейтинга SEO")}</h3>
              <p>
                {t(
                  "Поисковые системы отдают предпочтение сайтам, зашифрованным с помощью сертификата безопасности (HTTPS), и помещают их в верхнюю часть результатов поиска, что еще больше повышает вероятность того, что клиенты найдут вас."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Concatols />
      <Concattool />
      <div className="list-end">
        <h1>{t("У вас есть вопросы о сервисах для вашего бизнеса?")}</h1>
        <Link to="/contact-us">
          <Button variant="contained">{t("Свяжитесь с нами")}</Button>
        </Link>
      </div>
    </div>
  );
};

export default Certificate;