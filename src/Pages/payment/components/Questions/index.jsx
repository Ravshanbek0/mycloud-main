import { Button, Typography } from "@mui/material";

import { useTranslation } from "react-i18next";

import "./style.scss";

const Questions = () => {
  const { t } = useTranslation();
  return (
    <div className="questions">
      <div className="container">
        <Typography variant="h5" pb={3}>
          {t("вопросы_сервисах")}
        </Typography>
        <a href="/contact-us" className="link">
          <Button variant="contained" color="info">
            {t("Связаться с нами")}
          </Button>
        </a>
      </div>
    </div>
  );
};

export default Questions;
