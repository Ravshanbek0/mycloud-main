import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { IoMdCheckboxOutline } from "react-icons/io";

import AOS from "aos";
import { Questions, MovingBoxes } from "../payment/components";
import "aos/dist/aos.css";

import "./Colocation.scss";
import { Button, Divider, Stack } from "@mui/material";
import Concattool from "../../components/home-component/concat-tool/Concattool";
const Colocation = () => {
  const { t, i18n } = useTranslation();
  const [colocationData, setColocationData] = useState([]);
  const [tariffs, setTariffs] = useState([]);

  const currentLang = i18n.language.slice(0, 2);

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  useEffect(() => {
    const lang = i18n.language?.substring(0, 2) || "ru";

    let baseURL = "https://api-test.mycloud.uz";
    let slug = "";

    if (lang === "uz") {
      baseURL += "/services/service-with-tariffs";
      slug = "Kolokatsiya";
    } else if (lang === "ru") {
      baseURL += "/ru/services/service-with-tariffs";
      slug = "Колокейшн";
    } else if (lang === "en") {
      baseURL += "/en/services/service-with-tariffs";
      slug = "Colocation";
    }

    const fullURL = `${baseURL}/${slug}/`;

    fetch(fullURL)
      .then((res) => {
        if (!res.ok) throw new Error("API xatosi: " + res.status);
        return res.json();
      })
      .then((data) => {
        setColocationData(data);
        setTariffs(data.tariffs || []);
      })
      .catch((error) => {
        console.error("Ma'lumotni olishda xatolik:", error.message);
      });
  }, [i18n.language]);

  const parseTariffInfo = (info, lang) => {
    if (!info) return { included: [], internet: "", tasix: "", traffic: "" };

    let includedLabel, internetLabel, tasixLabel, trafficLabel;

    switch (lang) {
      case "ru":
        includedLabel = "Включено";
        internetLabel = "Канал интернет";
        tasixLabel = "TAS-IX";
        trafficLabel = "Объем траффика";
        break;
      case "en":
        includedLabel = "Included";
        internetLabel = "Internet channel";
        tasixLabel = "TAS-IX";
        trafficLabel = "Traffic volume";
        break;
      default:
        includedLabel = "Kiritilgan";
        internetLabel = "Internet kanali";
        tasixLabel = "TAS-IX";
        trafficLabel = "Trafik hajmi";
        break;
    }

    const includedMatch = info.match(
      new RegExp(`${includedLabel}\\s*-\\s*{([^}]*)}`)
    );
    const internetMatch = info.match(
      new RegExp(`${internetLabel}\\s*-\\s*{([^}]*)}`)
    );
    const tasixMatch = info.match(
      new RegExp(`${tasixLabel}\\s*-\\s*{([^}]*)}`)
    );
    const trafficMatch = info.match(
      new RegExp(`${trafficLabel}\\s*-\\s*{([^}]*)}`)
    );

    return {
      included: includedMatch ? includedMatch[1].split(/(?<!\)) (?=\w)/g) : [],
      internet: internetMatch ? internetMatch[1] : "",
      tasix: tasixMatch ? tasixMatch[1] : "",
      traffic: trafficMatch ? trafficMatch[1] : "",
    };
  };

  const extraServices = [
    {
      service:
        "Абонентская плата за размещение сервера Rack за 1U высоты (19”)",
      quantity: 1,
      price: "450 000 сум в месяц",
    },
    {
      service: "Дополнительный U (Rack)",
      quantity: 1,
      price: "250 000 сум в месяц",
    },
    {
      service: "Плата за подключение блок питания до 500 Вт",
      quantity: 1,
      price: "250 000 сум в месяц",
    },
    {
      service: "Доплата за блок питания от 501 до 1000 Вт",
      quantity: 1,
      price: "250 000 сум в месяц",
    },
    {
      service: "Доплата за блок питания от 1001 до 2000 Вт",
      quantity: 1,
      price: "500 000 сум в месяц",
    },
    {
      service: "Подключение к свитчу на скорости 1 Гб/с",
      quantity: 1,
      price: "Включено",
    },
    {
      service: "Дополнительное подключение к свитчу на скорости 1 Гб/с",
      quantity: 1,
      price: "100 000 сум в месяц",
    },
    {
      service: "Монтаж оборудования",
      quantity: 1,
      price: "50 000 сум в месяц",
    },
    {
      service: "IP адрес",
      quantity: 1,
      price: "Включено",
    },
    {
      service: "Дополнительный IP адрес",
      quantity: 1,
      price: "50 000 сум в месяц",
    },
    {
      service: "Заказать новые услуги",
      quantity: "По запросу",
      price: "По запросу",
    },
  ];

  const internetChannelTariffs = [
    {
      name: "UNLIM 5",
      internet: "до 5 мбит/с",
      tasix: "до 100 мбит/с",
      price: "300 000 сум в месяц",
    },
    {
      name: "UNLIM 10",
      internet: "до 10 мбит/с",
      tasix: "до 100 мбит/с",
      price: "600 000 сум в месяц",
    },
    {
      name: "UNLIM 20",
      internet: "до 20 мбит/с",
      tasix: "до 100 мбит/с",
      price: "1 200 000 сум в месяц",
    },
    {
      name: "UNLIM 50",
      internet: "до 50 мбит/с",
      tasix: "до 100 мбит/с",
      price: "3 200 000 сум в месяц",
    },
    {
      name: "UNLIM 100",
      internet: "до 100 мбит/с",
      tasix: "до 100 мбит/с",
      price: "6 500 000 сум в месяц",
    },
    {
      name: "TAS-IX 100",
      internet: "-",
      tasix: "до 100 мбит/с",
      price: "1 000 000 сум в месяц",
    },
  ];
  return (
    <>
      <div className="colocationSection">
        <div className="container">
          <Stack
            direction={{ sm: "column", md: "row" }}
            justifyContent="space-between"
            gap={5}
            alignItems="center"
          >
            <div className="textContent">
              <p className="subtitle">{t("Colocation — безопасное")}</p>
              <p className="title">{t("Что такое Colocation")}</p>
              <p className="text">{t("Colocation — это услуга размещения")}</p>
              <div className="buttons">
                <a href="#traffic-table">
                  <button className="btn-primary">{t("Все тарифы")}</button>
                </a>
                <a href="/contact-us">
                  <button className="btn-secondary">
                    {t("Свяжитесь с нами")}
                  </button>
                </a>
              </div>
            </div>
            <div className="imageContent">
              <img src="/colocation-images/MCLogo.png" alt="MCLogo" />
            </div>
          </Stack>
        </div>
      </div>

      <div className="container">
        <div className="colocation-tariff">
          <p className="title center">{t("Colocation тарифы")}</p>
          <p className="text center">{t("Снижение затрат")}</p>

          <div className="tariff-table">
            <div className="tariff-header">
              <span>{t("Тариф")}</span>
              <span>{t("Включено")}</span>
              <span>{t("Канал интернет")}</span>
              <span>{t("TAS-IX")}</span>
              <span>{t("Объем траффика")}</span>
              <span>{t("Цена")}</span>
              <span>{t("Выбрать")}</span>
            </div>

            {tariffs?.map((tariff, index) => {
              if (!tariff.info) return null;
              const parsed = parseTariffInfo(tariff.info, currentLang);

              return (
                <div className="tariff-row" key={index}>
                  <div className="tariff-name">{tariff.name}</div>

                  <ul className="tariff-included">{parsed.included}</ul>

                  <div>{parsed.internet}</div>
                  <div>{parsed.tasix}</div>
                  <div>{parsed.traffic}</div>

                  <div className="price">
                    {tariff.monthly_payment?.toLocaleString()} {t("сум")}
                  </div>
                  <div>
                    <button className="btn">{t("Заказать")}</button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="note">
            {t("Вам нужно индивидуальное")}{" "}
            <a href="#">{t("Свяжитесь с нами")}</a>,{" "}
            {t("чтобы обсудить ваши требования")}
          </p>
        </div>

        <div className="extras">
          <p className="title center">{t("Абонентские платы")}</p>
          <p className="text center">{t("Гибкость")}</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t("Услуга")}</th>
                  <th>{t("Количество")}</th>
                  <th>{t("Цена")}</th>
                </tr>
              </thead>
              <tbody>
                {extraServices.map((item, index) => (
                  <tr key={index}>
                    <td>{item.service}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="center-btn">
            <button className="btn">{t("Заказать")}</button>
          </div>

          <p className="title center">{t("Тарифы на международный")}</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t("Тариф")}</th>
                  <th>{t("Канал интернет")}</th>
                  <th>{t("Канал TAS-IX")}</th>
                  <th>{t("Абонентская плата в месяц")}</th>
                </tr>
              </thead>
              <tbody>
                {internetChannelTariffs.map((t, i) => (
                  <tr key={i}>
                    <td>{t.name}</td>
                    <td>{t.internet}</td>
                    <td>{t.tasix}</td>
                    <td>{t.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="colocationService">
        <div className="container">
          <p className="title center">{t("Узнайте об условиях")}</p>
          <MovingBoxes>
            <div className="colocation-card">
              <Stack
                direction="row"
                alignItems="center"
                p={2}
                fontSize="22px"
                gap={1}
                pl={3.5}
              >
                {t("Условия по colocation")}
              </Stack>
              <Divider fullwidth />
              <div className="colocation-list">
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Абонентская плата включает")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("себя настройка сетевого")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Скорость в сети")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Количество юнит")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Габаритные размеры")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Управление программным")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("При подключении услуги")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Услуга подключается")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("Монтаж оборудования")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline className="check-icon" />
                  {t("До монтажа сервера")}
                </div>
              </div>
            </div>
            <div className="colocation-card">
              <Stack
                direction="row"
                alignItems="center"
                p={2}
                fontSize="22px"
                gap={1}
                pl={3.5}
              >
                {t("Требования к оборудованию")}
              </Stack>
              <Divider fullwidth />
              <div className="colocation-list">
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Оборудование абонента")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Размещаемое оборудование")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("В Датацентре для")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("случае если устанавливаемому")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Оборудование должно")}
                </div>
                <div className="list-item">
                  <IoMdCheckboxOutline size={18} className="check-icon" />
                  {t("Корпус устройства")}
                </div>
              </div>
            </div>
          </MovingBoxes>
        </div>
      </div>

      <div className="service">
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

      <Concattool />

      <Questions />
    </>
  );
};

export default Colocation;
