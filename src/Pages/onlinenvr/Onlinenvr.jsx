import { useEffect, useMemo } from "react";

import { useTranslation } from "react-i18next";

import AOS from "aos";

import { MdDns } from "react-icons/md";
import { IoMdCheckboxOutline } from "react-icons/io";
import { Button, Divider, Stack } from "@mui/material";
import { MdOutlineStarBorderPurple500 } from "react-icons/md";
import { Layers, SupportAgent, Email, Speed } from "@mui/icons-material";

import { Questions, MovingBoxes } from "../payment/components";

import "aos/dist/aos.css";

import "./Onlinenvr.scss";
const Onlinenvr = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const tariffs = useMemo(
    () => [
      {
        name: "NVR-D-720-30",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Запись по детекции"),
        storage: `30 ${t("дней")}`,
        price: `60 000 ${t("сум в месяц")}`,
      },
      {
        name: "NVR-D-720-60",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Запись по детекции"),
        storage: `60 ${t("дней")}`,
        price: `80 000 ${t("сум в месяц")}`,
      },
      {
        name: "NVR-D-720-90",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Запись по детекции"),
        storage: `90 ${t("дней")}`,
        price: `100 000 ${t("сум в месяц")}`,
      },
      {
        name: "NVR-F-720-30",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Полная"),
        storage: `30 ${t("дней")}`,
        price: `100 000 ${t("сум в месяц")}`,
      },
      {
        name: "NVR-F-720-60",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Полная"),
        storage: `60 ${t("дней")}`,
        price: `125 000 ${t("сум в месяц")}`,
      },
      {
        name: "NVR-F-720-90",
        resolution: "720P",
        bandwidth: `1 ${t("Мб / с")}`,
        archive: t("Полная"),
        storage: `60 ${t("дней")}`,
        price: `150 000 ${t("сум в месяц")}`,
      },
      {
        name: t("Свой тариф"),
        resolution: t("По запросу"),
        bandwidth: t("По запросу"),
        archive: t("По запросу"),
        storage: t("По запросу"),
        price: t("По запросу"),
      },
    ],
    [t]
  );

  return (
    <>
      <div className="videoregistrator">
        <div className="container">
          <Stack
            direction={{ sm: "column", md: "row" }}
            justifyContent="space-between"
            gap={5}
            alignItems="center"
          >
            <div className="textContent">
              <p className="subtitle">{t("Видеорегистратор")}</p>
              <p className="title">{t("Онлайн Видеорегистратор")}</p>
              <p className="text">
                {t("сервис, который позволяет записывать")}
              </p>
              <div className="buttons">
                <a href="#traffic-table">
                  <button className="btn-primary">{t("Все тарифы")}</button>
                </a>
                <a href="/contact-us">
                  <button className="btn-secondary">
                    {t("Свяжитесь с нами")}
                  </button>
                </a>
                <a href="/contact-us">
                  <button className="btn-secondary">{t("Поддержка")}</button>
                </a>
              </div>
            </div>
            <div className="imageContent">
              <img src="/onlinenvr-images/cctv-1-color.png" alt="server-02" />
            </div>
          </Stack>
        </div>
      </div>

      <div className="container">
        <div className="tariff-table" id="traffic-table">
          <h2 className="title center">
            {t("Тарифы на услуги онлайн видеорегистратор")}
          </h2>
          <p className="text center">{t("Такие сервисы удобны")}</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t("Тариф")}</th>
                  <th>{t("Разрешение")}</th>
                  <th>{t("Ширина канала")}</th>
                  <th>{t("Хранение видеоархива")}</th>
                  <th>{t("Хранение записей с камер")}</th>
                  <th>{t("Цена")}</th>
                  <th>{t("Выбрать")}</th>
                </tr>
              </thead>
              <tbody>
                {tariffs.map((tariff, index) => (
                  <tr key={index}>
                    <td className="bold">{tariff.name}</td>
                    <td>{tariff.resolution}</td>
                    <td>{tariff.bandwidth}</td>
                    <td>{tariff.archive}</td>
                    <td>{tariff.storage}</td>
                    <td>{tariff.price}</td>
                    <td>
                      <button className="order-button">{t("Заказать")}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="footer">
            {t("Вам нужно индивидуальное")}{" "}
            <a href="/contact-us">{t("Свяжитесь с нами")}</a>,{" "}
            {t("чтобы обсудить ваши требования")}
          </p>
        </div>
      </div>

      <div className="learnMore">
        <div className="container">
          <p className="title center">
            {t("Узнайте больше об услуге онлайн видеорегистратор")}
          </p>
          <p className="text center">{t("хранить и управлять")}</p>
          <MovingBoxes>
            <div className="technical-card">
              <Stack
                direction="row"
                alignItems="center"
                p={2}
                fontSize="22px"
                gap={1}
                pl={3.5}
              >
                <MdDns />
                {t("Ключевые особенности")}
              </Stack>
              <Divider fullwidth />
              <div className="technical-list">
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Удаленный доступ")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Облачное хранилище")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Уведомления")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Защищенность")}
                </div>
              </div>
            </div>
            <div className="technical-card">
              <Stack
                direction="row"
                alignItems="center"
                p={2}
                fontSize="22px"
                gap={1}
                pl={3.5}
              >
                <MdOutlineStarBorderPurple500 />
                {t("Онлайн видеорегистратор")}
              </Stack>
              <Divider fullwidth />
              <div className="technical-list">
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Надежная защита дома и офиса 24/7")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Быстрое подключение")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Возможность просмотра")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Хранение видеофайлов от 30 до 90 дней")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Строгое соблюдение конфиденциальности")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Сервис в TAS-IX")}
                </div>
              </div>
            </div>
          </MovingBoxes>
        </div>
      </div>

      <div className="importantInformation">
        <div className="container">
          <MovingBoxes title={t("Примечание")}>
            <div className="technical-card" data-aos="fade-right">
              <div className="technical-list">
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Приобрести услугу можно")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Списание абонентской")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("происходит автоматическое списание")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("происходит блокировка доступа")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Запись данных производится")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Строгое соблюдение")}
                </div>
              </div>
            </div>
          </MovingBoxes>
        </div>
      </div>

      <div className="container">
        <p className="title center">
          {t("Почему мне следует выбрать VPS-сервер в MyCloud")}
        </p>
        <p className="text center">
          {t(
            "Управляйте всеми аспектами вашего VPS-сервера с панели управления"
          )}
        </p>
        <div className="features-cards">
          <div className="features-card" data-aos="fade-right">
            <Speed sx={{ fontSize: 80 }} />
            <p className="card-title">
              {t("Низкие эксплуатационные расходыг")}
            </p>
            <p className="card-subtitle">
              {t("MyCloud управляет оборудованием")}
            </p>
          </div>
          <div className="features-card" data-aos="flip-up">
            <Email sx={{ fontSize: 80 }} />
            <p className="card-title">{t("Защита от DDoS-атак")}</p>
            <p className="card-subtitle">{t("Стандартная защита от")}</p>
          </div>
          <div className="features-card" data-aos="flip-up">
            <Layers sx={{ fontSize: 80 }} />
            <p className="card-title">{t("Премиум-сеть")}</p>
            <p className="card-subtitle">{t("VPS-серверов как от объемных")}</p>
          </div>
          <div className="features-card" data-aos="fade-left">
            <SupportAgent sx={{ fontSize: 80 }} />
            <p className="card-title">{t("Полное управление")}</p>
            <p className="card-subtitle">{t("бесплатную базовую настройку")}</p>
          </div>
        </div>
      </div>

      <div className="helpWithService">
        <div className="container">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="left"
            gap={10}
            alignItems="center"
            p={3}
          >
            <div data-aos="fade-right" className="title">
              {t("Ищете помощь в выборе")}
            </div>
            <a href="/contact-us">
              <div data-aos="fade-left">
                <Button variant="contained" color="info">
                  {t("Свяжитесь с нами")}
                </Button>
              </div>
            </a>
          </Stack>
        </div>
      </div>

      {/* <Concattool /> */}

      <Questions />
    </>
  );
};

export default Onlinenvr;
