import { useEffect } from "react";

import AOS from "aos";

import { Box, Stack, Typography } from "@mui/material";
import { FaServer, FaGlobe, FaUsers, FaCloud } from "react-icons/fa";

import { useTranslation } from "react-i18next";

import { ImageSlider, Questions } from "../payment/components";
import LegalDocumnets from "../documents/components/LegalDocumnets";

import "aos/dist/aos.css";

import "./About-us.scss";
import { t } from "i18next";
import Concattool from "../../components/home-component/concat-tool/Concattool";

const Aboutus = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const { t } = useTranslation();
  return (
    <>
      <div className="ourStory">
        <div className="container">
          <Stack
            direction={{ sm: "column", md: "row" }}
            alignItems="center"
            justifyContent={{ sm: "center", md: "space-between" }}
            gap={3}
          >
            <Box flex={2} className="informations" mr={{ md: 0, lg: 9 }}>
              <Typography variant="h5" fontWeight={600} mb={1}>
                {t("О MyCloud")}
              </Typography>
              <Typography variant="body1">
                {t("Основанная_2024_году")}
              </Typography>
            </Box>
            <Box flex={1}>
              <img src="/About-us/hosting-02.svg" alt="hosting" />
            </Box>
          </Stack>
        </div>
      </div>
      <div className="container">
        <Stack
          direction={{ md: "column", lg: "row" }}
          alignItems="center"
          justifyContent="space-between"
          my={8}
          gap={10}
        >
          <div className="supportImg">
            <img src="About-us/support-04.svg" />
          </div>
          <Box flex={2} className="supportInfo">
            <Typography variant="h5" fontWeight={600} mb={1} color="black">
              {t("О Нас")}
            </Typography>
            <Typography>
              {t("рады_приветствовать")} <br /> <br /> {t("Наша_компания_была")}{" "}
              <br />
              <br />
              {t("Вот_несколько_причин")}
            </Typography>
            <ul>
              <li>{t("Высокая_надежность")}</li>
              <li>{t("Быстрая_скорость_работы")}</li>
              <li>{t("Профессиональная_поддержка")}</li>
              <li>{t("Гибкие_планы_и_цены")}</li>
              <li>{t("Защита_данных")}</li>
            </ul>
            <Typography>{t("Мы_стремимся_стать")}</Typography>
          </Box>
        </Stack>
      </div>
      <div className="achievementSection">
        <div className="container">
          <LegalDocumnets
            title={t("Давайте расти вместе")}
            subtitle={t("MyCloud_мы_растем")}
          >
            <div className="achievements">
              <div className="achievementsWrapper">
                <div data-aos="flip-up" className="achivmentCard">
                  <FaCloud className="icon" />
                  <Typography className="title">
                    {" "}
                    {t("Более_50")} <br /> {t("Хостинг")}{" "}
                  </Typography>
                </div>
                <div data-aos="flip-up" className="achivmentCard">
                  <FaGlobe className="icon" />
                  <Typography className="title">
                    {" "}
                    {t("Более_30")} <br /> {t("Домены")}{" "}
                  </Typography>
                </div>
                <div data-aos="flip-up" className="achivmentCard">
                  <FaServer className="icon" />
                  <Typography className="title">
                    {" "}
                    {t("Более_35")} <br /> {t("Серверы")}{" "}
                  </Typography>
                </div>
                <div data-aos="flip-up" className="achivmentCard">
                  <FaUsers className="icon" />
                  <Typography className="title">
                    {" "}
                    {t("Более_100")} <br /> {t("Клиенты")}{" "}
                  </Typography>
                </div>
              </div>
            </div>
          </LegalDocumnets>
        </div>
      </div>

      <Concattool />

      <Questions />
    </>
  );
};

export default Aboutus;
