import { useEffect } from "react";

import AOS from "aos";

import { Button, Stack } from "@mui/material";
import {
  Settings,
  Https,
  Layers,
  PhonelinkLock,
  PhoneAndroid,
  Lock,
  Phone,
  Smartphone,
} from "@mui/icons-material";

import { BenefitCard, LegalDocumnets, ServiceCard } from "./components";
import { ImageSlider, MovingBoxes, Questions } from "../payment/components";

import { useTranslation } from "react-i18next";

import "aos/dist/aos.css";

import "./Documents.scss";
import Concattool from "../../components/home-component/concat-tool/Concattool";

const Documents = () => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const { t } = useTranslation();

  return (
    <div>
      <div className="container">
        <LegalDocumnets
          title={t("Разрешительные_документы")}
          subtitle={t("договора_оферты")}
        >
          <Stack direction="column" gap={2}>
            <Stack
              direction="row"
              gap={2}
              flexWrap="wrap"
              justifyContent="center"
            >
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("ГУВОХНОМА")}
                description={t("СВИДЕТЕЛЬСТВО_ГОСУДАРСТВЕННОЙ")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCGuvoxnoma.pdf"
              />
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("ЛИЦЕНЗИЯ")}
                description={t("ЛИЦЕНЗИЯ_ПРЕДОСТАВЛЕНИЕ_УСЛУГ")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCLicense.pdf"
              />
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("ДОГОВОР_ОФЕРТА_ОКАЗАНИЕ")}
                description={t("УСЛОВИЯ_ПРЕДОСТАВЛЕНИЯ")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCOferta.pdf"
              />
            </Stack>
            <Stack
              direction="row"
              gap={2}
              flexWrap="wrap"
              justifyContent="center"
            >
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("УСЛОВИЯ ОБСЛУЖИВАНИЯ")}
                description={t("СОГЛАШЕНИЕ_ИСПОЛЬЗОВАНИИ")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCVideoUsloviya.pdf"
              />
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("ДОГОВОР ОФЕРТА ВИДЕОСЕРВИС")}
                description={t("ПУБЛИЧНАЯ_ОФЕРТА")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCVideoDogOferta.pdf"
              />
              <ServiceCard
                img="Documents-images/document-approve-icon.svg"
                title={t("ДОГОВОР-ПОРУЧЕНИЕ")}
                description={t("ОБРАБОТКУ_ПЕРСОНАЛЬНЫХ")}
                buttonTitle={t("Посмотреть")}
                link="/files/MCVideoDogConfInfo.pdf"
              />
            </Stack>
          </Stack>
        </LegalDocumnets>
        <br />
        <br />
        <LegalDocumnets
          title={t("Выберите_подходящую_услугу")}
          subtitle={t("Ниже_перечислим_услуги")}
        >
          <div className="services" data-aos="fade-right">
            <ServiceCard
              img="Documents-images/server-14.png"
              title={t("Веб хостинг")}
              description={t("Неактивный_веб-сайт")}
              buttonTitle={t("Посмотреть все планы")}
              link="/hosting"
            />
          </div>
          <div className="services" data-aos="fade-up">
            <ServiceCard
              img="Documents-images/server-09.svg"
              title={t("VPS Серверы")}
              description={t("VPS_серверы_разработаны")}
              buttonTitle={t("Посмотреть все планы")}
              link="/vps-servers"
            />
          </div>
          <div className="services" data-aos="fade-left">
            <ServiceCard
              img="Documents-images/cctv-1-color.png"
              title={t("Онлайн Видеорегистратор")}
              description={t("Онлайн_видеорегистратор")}
              buttonTitle={t("Посмотреть все планы")}
              link="/onlinenvr"
            />
          </div>
        </LegalDocumnets>
      </div>

      <div className="advantageSection">
        <div className="container">
          <LegalDocumnets
            title={t("выбрать_MyCloud")}
            subtitle={t("Ниже_перечислим_некоторые")}
          >
            <div className="benefitCardWrapper-ends" data-aos="flip-up">
              <BenefitCard
                Icon={Settings}
                title={t("Панель управления")}
                description={t("нашей_панели_управления")}
                style="benefitCardStyle"
              />
              <BenefitCard
                Icon={Https}
                title={t("Бесплатный_SSL-сертификат")}
                description={t("Получите_SSL-сертификат")}
                style="benefitCardStyle"
              />
              <BenefitCard
                Icon={Layers}
                title={t("Установщик в 1 клик")}
                description={t("Выбирайте_из_множества")}
                style="benefitCardStyle"
              />
              <BenefitCard
                Icon={PhonelinkLock}
                title={t("Поддержка 24/7/365")}
                description={t("разместить_свой_сайт")}
                style="benefitCardStyle"
              />
            </div>
          </LegalDocumnets>
        </div>
      </div>

      <div className="companyInfo">
        <div className="container">
          <LegalDocumnets
            title={t("Узнайте_почему_MyCloud")}
            subtitle={t("Услуги_компании_проектов")}
          >
            <>
              <MovingBoxes title="">
                <BenefitCard
                  Icon={PhoneAndroid}
                  title={t("Поддержка 24/7/365")}
                  description={t("специалисты_прошли")}
                />
                <BenefitCard
                  Icon={Lock}
                  title={t("Оптимизированные серверы")}
                  description={t("Мы_разрабатываем_все")}
                />
                <BenefitCard
                  Icon={Settings}
                  title={t("Установка приложения")}
                  description={t("панели_управления_легко")}
                />
              </MovingBoxes>
              <MovingBoxes title="">
                <BenefitCard
                  Icon={PhoneAndroid}
                  title={t("Скорость загрузки")}
                  description={t("Веб-сайты_наших_клиентов")}
                />
                <BenefitCard
                  Icon={Phone}
                  title={t("Бесплатная миграция")}
                  description={t("Мы_бесплатно_перенесем")}
                />
                <BenefitCard
                  Icon={Smartphone}
                  title={t("Учетные записи электронной почты")}
                  description={t("неограниченное_количество")}
                />
              </MovingBoxes>
            </>
          </LegalDocumnets>
        </div>
      </div>

      <div className="connect">
        <div className="container">
          <div className="connectCard">
            <div className="connectCard-image" data-aos="fade-right">
              <img src="Documents-images/company.jpg" />
            </div>
            <div className="connectCard-info" data-aos="fade-left">
              <p className="connect-title">{t("О Нас")}</p>
              <p className="connect-subtitle">
                {t("компания_онлайн-хостинга")} <br /> <br />
                {t("стремимся_предоставлять")}
              </p>
              <div className="connectCard-btnGroup">
                <a href="/about-us">
                  <Button variant="contained" color="info">
                    {t("Узнайте_больше")}
                  </Button>
                </a>
                <a href="/contact-us">
                  <Button variant="contained" className="btnColor">
                    {t("Связаться с нами")}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Concattool />

      <Questions />
    </div>
  );
};

export default Documents;
