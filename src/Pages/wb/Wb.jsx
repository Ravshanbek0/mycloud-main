import { Button, Divider, Stack } from "@mui/material";
import React, { useEffect } from "react";
import "./Wb.scss";
import { useTranslation } from "react-i18next";
import { FaVideo } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import CloudSyncIcon from "@mui/icons-material/CloudSync";

import AOS from "aos";

import "aos/dist/aos.css";
import Concattool from "../../components/home-component/concat-tool/Concattool";
import { Questions } from "../payment/components";

const Wb = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <>
      <div className="container">
        <div className="main-header">
          <div className="text-wb">
            <h5>{t("Wildberries")}</h5>

            <h2>{t("MCVideo: Видеонаблюдения для ПВЗ")}</h2>

            <p>
              {t(
                "Услуги видеонаблюдения для пунктов выдачи заказов (ПВЗ) Wildberries ориентирован на владельцев и операторов ПВЗ, подчеркивая выгоды системы видеонаблюдения."
              )}
            </p>

            <div className="btn-parent-wb">
              <Button
                variant="contained"
                sx={{
                  textTransform: "capitalize",
                  fontSize: "14px",
                  fontFamily: "Arial",
                }}
              >
                {t("Все тарифы")}
              </Button>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#626A71",
                  color: "#ffffff",
                  textTransform: "capitalize",
                  fontSize: "14px",
                  fontFamily: "Arial",
                }}
              >
                {t("Свяжитесь с нами")}
              </Button>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#626A71",
                  color: "#ffffff",
                  textTransform: "capitalize",
                  fontSize: "14px",
                  fontFamily: "Arial",
                }}
              >
                {t("Поддержка")}
              </Button>
            </div>
          </div>

          <div className="imges-wb">
            <img src="/wb/WB.svg" alt="" />
          </div>
        </div>

        <div className="table-responsive">
          <table border="1" cellSpacing="0" cellPadding="8">
            <thead>
              <tr>
                <th>{t("Тариф")}</th>
                <th>{t("Разрешение")}</th>
                <th>{t("Ширина канала")}</th>
                <th>{t("Хранение видеоархива")}</th>
                <th>{t("Хранение записей с камер")}</th>
                <th>{t("Объем дискового пространство")}</th>
                <th>{t("Комплект для ПВЗ")}</th>
                <th>{t("Цена")}</th>
                <th>{t("Цена при оплате за год")}</th>
                <th>{t("Выбрать")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>WB-F-720-90-05</td>
                <td>720P</td>
                <td>500 Кб/с</td>
                <td>{t("Полная")}</td>
                <td>90 {t("дней")}</td>
                <td>{t("500ГБ на одну камеру")}</td>
                <td>{t("2 камеры и 1 запись с экрана монитора компьютера")}</td>
                <td>{t("300 000 сум в месяц")}</td>
                <td>{t("255 000 сум в месяц")}</td>
                <td>
                  <a href="https://t.me/mcvideosupport/20">{t("Заказать")}</a>
                </td>
              </tr>
              <tr>
                <td>WB-F-720-90-10</td>
                <td>720P</td>
                <td>1 Мб/с</td>
                <td>{t("Полная")}</td>
                <td>90 {t("дней")}</td>
                <td>{t("1ТБ на одну камеру")}</td>
                <td>{t("2 камеры и 1 запись с экрана монитора компьютера")}</td>
                <td>{t("450 000 сум в месяц")}</td>
                <td>{t("382 500 сум в месяц")}</td>
                <td>
                  <a href="https://t.me/mcvideosupport/20">{t("Заказать")}</a>
                </td>
              </tr>
              <tr>
                <td>WB-Router</td>
                <td colSpan="6">
                  {t(
                    "Роутер Grandstream GWN7002 POE - 1 шт. (включая установки и настройку). Гарантия на оборудования и тех. поддержка 1 год включено."
                  )}
                </td>
                <td>{t("950 000 сум")}</td>
                <td>-</td>
                <td>
                  <a href="https://t.me/mcvideosupport/20">{t("Заказать")}</a>
                </td>
              </tr>
              <tr>
                <td>WB-Router-Wi-Fi</td>
                <td colSpan="6">
                  {t(
                    "Роутер Grandstream GWN7052 - 1 шт. (включая установки и настройку). Гарантия на оборудования и тех. поддержка 1 год включено."
                  )}
                </td>
                <td>{t("650 000 сум")}</td>
                <td>-</td>
                <td>
                  <a href="https://t.me/mcvideosupport/20">{t("Заказать")}</a>
                </td>
              </tr>
              <tr>
                <td>WB-CCTV</td>
                <td colSpan="6">
                  {t(
                    "Комплект оборудования для видеонаблюдения ПВЗ включая установки и настройку (IP Камера - 2 шт., Программа для записи экрана - 1 шт., Маршрутизатор Grandstream GWN7002 - 1 шт.). Гарантия на оборудования и тех. поддержка 1 год включено."
                  )}
                </td>
                <td>{t("3 750 000 сум")}</td>
                <td>-</td>
                <td>
                  <a href="https://t.me/mcvideosupport/20">{t("Заказать")}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table-instruction">
          <button className="table-btn">
            {t("Инструкция для пользователей")}
          </button>
          <p className="business-text">
            {t("Вам нужно индивидуальное решение для вашего бизнеса?")}{" "}
            <a href="#" className="contact-link">
              {t("Свяжитесь с нами")}
            </a>
            , {t("обсудить ваши требования!")}
          </p>
        </div>
      </div>

      <section className="video-service">
        <div className="container">
          <h2>{t("Узнайте больше об услуге онлайн видеорегистратор")}</h2>
          <p className="video-service_subtitle">
            {t(
              "Онлайн видеорегистратор — это сервис, который позволяет записывать, хранить и управлять видеоматериалами с камер наблюдения через интернет. Такие сервисы обеспечивают удаленный доступ к видео с камер в реальном времени или из архива через веб-интерфейс или мобильные приложения."
            )}
          </p>
          <div className="feature-grid">
            <div className="feature-box" data-aos="fade-right">
              <h3>
                <CloudSyncIcon className="icon" />{" "}
                {t("Ключевые особенности онлайн видеорегистраторов:")}
              </h3>
              <Divider variant="fullWidth" />
              <ul>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t(
                    "Удаленный доступ — просмотр и управление видеонаблюдением через интернет."
                  )}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t(
                    "Облачное хранилище — запись и хранение видеофайлов в облаке, что исключает необходимость в физическом устройстве для хранения."
                  )}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t(
                    "Уведомления — получение уведомлений о событиях, например, движении или вторжении."
                  )}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t(
                    "Защищенность — шифрование данных и безопасность доступа."
                  )}
                </li>
              </ul>
            </div>
            <div className="feature-box" data-aos="fade-left">
              <h3>
                <CloudSyncIcon className="icon" />{" "}
                {t("Онлайн видеорегистратор:")}
              </h3>
              <Divider variant="fullWidth" />
              <ul>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t("Надежная защита дома и офиса 24/7")}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t("Быстрое подключение")}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t(
                    "Возможность просмотра в онлайн режиме со смартфона, планшета и ПК"
                  )}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t("Хранение видеофайлов до 90 дней")}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t("Строгое соблюдение конфиденциальности")}
                </li>
                <li>
                  <IoMdCheckboxOutline className="check-icon" />{" "}
                  {t("Сервис в TAS-IX")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wildberries-section">
        <div className="container">
          <h2>{t("Требование от Wildberries")}</h2>
          <div className="requirement-box" data-aos="fade-right">
            <ul>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t(
                  "Просмотр трансляции и архива через любой браузер или приложение."
                )}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t("90 дней хранения в облаке.")}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t(
                  "Инструмент для записи экрана монитора сотрудника в облако."
                )}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t(
                  "Возможность делиться камерой — ссылка на трансляцию и архив."
                )}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t("Скачивание видео на телефон или компьютер.")}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t("Telegram и E-Mail уведомления.")}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t(
                  "Поддержка карты памяти, с ней видео не потеряется при нестабильном интернет-соединении."
                )}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t(
                  "Камера подключается к любому интернет роутеру сетевым кабелем."
                )}
              </li>
              <li>
                <IoMdCheckboxOutline className="check-icon" />{" "}
                {t("Статический IP-адрес не требуется.")}
              </li>
            </ul>
          </div>

          <div className="videoService">
            <div className="container">
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems="center"
              >
                <div data-aos="fade-right" className="videoService_title">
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
        </div>
      </section>

      <Concattool />
      <Questions />
    </>
  );
};

export default Wb;
