import { Button, Stack, Typography, Box, Divider } from "@mui/material";
import { AccountBalance, InfoOutline, SupportAgent } from "@mui/icons-material";

import { MovingBoxes, Questions } from "./components";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./Payment.scss";
import Concattool from "../../components/home-component/concat-tool/Concattool";

import { useTranslation } from "react-i18next";

const Payment = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="container">
        <div className="paymentStack">
          <Box className="paymentInfo">
            <p className="title">{t("Оплата")}</p>
            <p className="subtitle">{t("Способы_оплаты")}</p>
            <p className="text">{t("безопасностью_приватностью")}</p>
            <p className="text">{t("вопросы_проблемы")}</p>
            <p className="text">{t("доверие_готовы")}</p>
            <a href="/contact-us" className="link">
              <Button variant="contained">{t("Свяжитесь_с_нами")}</Button>
            </a>
          </Box>

          <Box className="paymentImageWrapper">
            <img
              src="Payment-images/cloud-02.svg"
              alt="Cloud image"
              className="paymentInfoImg"
            />
          </Box>
        </div>
      </div>

      <div className="paymentWrapper">
        <div className="container">
          <MovingBoxes title={t("оплаты наших услуг")}>
            <div>
              <Stack direction="row" alignItems="center" p={2} gap={1}>
                <SupportAgent className="icon" />
                <Typography variant="h6" fontWeight={500}>
                  {t("Для_физических_лиц")}
                </Typography>
              </Stack>

              <Divider variant="fullWidth" />
              <div className="informations">
                <p>{t("Платежные_системы")}</p>
                <b>{t("Платежная_система_PAYME")}</b>
                <br />
                <p>{t("Возможность_оплаты")}</p>
                <b>{t("Платежная_система_CLICK")}</b>
                <br />
                <p>{t("платежных_карт_UZCARD")}</p>
              </div>

              <div className="paymentNote">
                <InfoOutline fontSize="small" color="success" />
                <p>{t("После_оформления_получения")}</p>
              </div>
            </div>

            <div>
              <Stack direction="row" alignItems="center" p={2} gap={1}>
                <AccountBalance className="icon" />
                <Typography variant="h6" fontWeight={500}>
                  {t("Для_юридических_лиц")}
                </Typography>
              </Stack>

              <Divider variant="fullWidth" />
              <div className="informations">
                <b>{t("Банковское_переводы")}</b>
                <br />
                <p>{t("через_банк-клиент_кассе банка")}</p>
                <b>{t("Наши_реквизиты")}</b>
                <br />
                <p>
                  {t("ООО «MYCLOUD»")}
                  <br />
                  {t("Ташкент_Богишамол")} <br />
                  {t("Ташкент_Головной")} <br />
                  {t("Р/С")}
                  <br />
                  {t("МФО")} <br />
                  {t("ИНН")} <br />
                  {t("Тел")}
                </p>
              </div>
              <div className="paymentNote">
                <InfoOutline fontSize="small" color="success" />
                <p>{t("указать_номер")}</p>
              </div>
            </div>
          </MovingBoxes>
        </div>
      </div>

      <Concattool />

      <Questions />
    </>
  );
};

export default Payment;
