import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import "./home-swiper.scss";
import { Link } from "react-router-dom";
import axios from "axios";
import { Box, Skeleton } from "@mui/material";

const HomeSwiper = () => {
  const { t, i18n } = useTranslation();
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getServices = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const currentLang = i18n.language || "uz";
      const langPrefix = currentLang === "uz" ? "" : `/${currentLang}`;
      const url = `https://api-test.mycloud.uz${langPrefix}/services/all-services/`;
      const { data } = await axios.get(url);
      console.log("API Response:", data); // Debugging uchun
      setServices(data.results || []);
    } catch (error) {
      console.error("API'dan ma'lumot olishda xato:", error);
      setError(t("Ma'lumotlar yuklanmadi. Iltimos, qayta urinib ko'ring."));
      setServices([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getServices();
  }, [i18n.language]);

  // Xizmatlarga mos rasmlar va yo‘naltirishlar
  const serviceLinksAndImages = {
    Hosting: {
      link: "/hosting",
      image: "Home-imags/server-01 (1).svg",
      buttonText: t("Слайд1_Кнопка"),
    },
    "VPS Serverlar": {
      link: "/vps",
      image: "Home-imags/private-06 (1).svg",
      buttonText: t("Слайд2_Кнопка"),
    },
    "Video Registratorlar": {
      link: "/video-registrator",
      image: "Home-imags/server-06.svg",
      buttonText: t("Слайд1_Кнопка"),
    },
    Kolokatsiya: {
      link: "/colocation",
      image: "Home-imags/server-06.svg",
      buttonText: t("Слайд1_Кнопка"),
    },
    "SSL-sertifikatlar": {
      link: "/ssl-certificates",
      image: "Home-imags/server-06.svg",
      buttonText: t("Слайд1_Кнопка"),
    },
  };

  // Skeleton Loader komponenti
  const SkeletonSlide = () => (
    <SwiperSlide className="swiper-chiled">
      <div className="container">
        <div className="list-text">
          <Skeleton variant="text" sx={{ fontSize: "1.5rem", width: "40%" }} />
          <Skeleton variant="text" sx={{ fontSize: "2.5rem", width: "60%" }} />
          <Skeleton variant="text" sx={{ fontSize: "1rem", width: "80%" }} />
          <Skeleton variant="rectangular" width={120} height={40} />
        </div>
        <div className="list-img">
          <Skeleton variant="rectangular" width={210} height={118} />
        </div>
      </div>
    </SwiperSlide>
  );

  return (
    <>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <Swiper
        pagination={{
          el: ".custom-pagination",
          clickable: true,
          renderBullet: function (index, className) {
            return `<span class="bar ${className}"></span>`;
          },
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        modules={[Pagination, Autoplay]}
        className="home-swiper"
        simulateTouch={true}
        allowTouchMove={true}
      >
        {isLoading ? (
          // Yuklanayotganda 5 ta skeleton slide ko‘rsatiladi
          Array(5)
            .fill()
            .map((_, index) => <SkeletonSlide key={index} />)
        ) : services.length > 0 ? (
          // Ma'lumotlar yuklanganda backenddan kelgan slidlar
          services.map((service, index) => (
            <SwiperSlide key={index} className="swiper-chiled">
              <div className="container">
                <div className="list-text">
                  <h3>{service.name || t(`Слайд${index + 1}_Заголовок`)}</h3>
                  <h1>{service.title || t(`Слайд${index + 1}_Титул`)}</h1>
                  <p>{service.description || t(`Слайд${index + 1}_Описание`)}</p>
                  <Link
                    to={serviceLinksAndImages[service.name]?.link || "/"}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button>
                      {serviceLinksAndImages[service.name]?.buttonText ||
                        t(`Слайд${index + 1}_Кнопка`)}
                    </button>
                  </Link>
                </div>
                <div className="list-img">
                  <img
                    src={
                      serviceLinksAndImages[service.name]?.image ||
                      "Home-imags/server-06.svg"
                    }
                    alt={service.name}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))
        ) : (
          // Backenddan ma'lumot kelmasa zaxira slidlar
          <>
            <SwiperSlide className="swiper-chiled">
              <div className="container">
                <div className="list-text">
                  <h3>{t("Слайд1_Заголовок")}</h3>
                  <h1>{t("Слайд1_Титул")}</h1>
                  <p>{t("Слайд1_Описание")}</p>
                  <Link to="/hosting">
                    <button>{t("Слайд1_Кнопка")}</button>
                  </Link>
                </div>
                <div className="list-img">
                  <img src="Home-imags/server-01 (1).svg" alt="" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="swiper-chiled">
              <div className="container">
                <div className="list-text">
                  <h3>{t("Слайд2_Заголовок")}</h3>
                  <h1>{t("Слайд2_Титул")}</h1>
                  <p>{t("Слайд2_Описание")}</p>
                  <Link to="/vps" onClick={(e) => e.stopPropagation()}>
                    <button>{t("Слайд2_Кнопка")}</button>
                  </Link>
                </div>
                <div className="list-img">
                  <img src="Home-imags/private-06 (1).svg" alt="" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="swiper-chiled">
              <div className="container">
                <div className="list-text">
                  <h3>{t("Слайд3_Заголовок")}</h3>
                  <h1>{t("Слайд3_Титул")}</h1>
                  <p>{t("Слайд3_Описание")}</p>
                  <Link to="/dedicated" onClick={(e) => e.stopPropagation()}>
                    <button>{t("Слайд1_Кнопка")}</button>
                  </Link>
                </div>
                <div className="list-img">
                  <img src="Home-imags/server-06.svg" alt="" />
                </div>
              </div>
            </SwiperSlide>
          </>
        )}
      </Swiper>
      <div className="custom-pagination"></div>
    </>
  );
};

export default HomeSwiper;