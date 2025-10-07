import React, { useState, useEffect } from "react";
import "./Header.scss";
import {
  AiOutlineMail,
  LiaLockSolid,
  LiaVolumeDownSolid,
  PiTelegramLogoLight,
  FiChevronRight,
  FiChevronDown,
  IoHomeOutline,
  GrMoreVertical,
  HiBars3BottomRight,
  TfiLayers,
  TfiViewListAlt,
  BsBank,
} from "../../export"; // Ikonalar eksport fayli deb hisoblayman
import {
  Drawer,
  List,
  ListItem,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Button,
} from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import { FaHeadset } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [open, setOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language || "ru");
  const [anchorEl, setAnchorEl] = useState(null); // Til almashtirish uchun
  const [servicesAnchorEl, setServicesAnchorEl] = useState(null); // Xizmatlar menyusi uchun
  const [infoAnchorEl, setInfoAnchorEl] = useState(null); // Ma'lumot menyusi uchun
  const [companyAnchorEl, setCompanyAnchorEl] = useState(null); // Kompaniya menyusi uchun

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng).then(() => {
      localStorage.setItem("i18nextLng", lng);
      setLanguage(lng);
      setAnchorEl(null);
    });
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("i18nextLng");
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleMenu = (menuName, anchor) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
    if (menuName === "services") {
      setServicesAnchorEl(anchor);
      setInfoAnchorEl(null);
      setCompanyAnchorEl(null);
    } else if (menuName === "info") {
      setInfoAnchorEl(anchor);
      setServicesAnchorEl(null);
      setCompanyAnchorEl(null);
    } else if (menuName === "company") {
      setCompanyAnchorEl(anchor);
      setServicesAnchorEl(null);
      setInfoAnchorEl(null);
    } else {
      setServicesAnchorEl(null);
      setInfoAnchorEl(null);
      setCompanyAnchorEl(null);
    }
  };

  const toggleDrawer = (isOpen) => () => {
    setOpen(isOpen);
    if (!isOpen) {
      setOpenMenu(null);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="header">
      <nav>
        <div className="container">
          <div className="last-nav">
            <p>
              <AiOutlineMail className="icon" />
              info@mycloud.uz
            </p>
            <ul>
              <NavLink to="/telegram">
                <PiTelegramLogoLight className="icon" /> Telegram
              </NavLink>
              <NavLink to="/announcements">
                <LiaVolumeDownSolid className="icon" /> {t("Объявления")}
              </NavLink>
            </ul>
          </div>
          <div className="language-selector">
            <Button
              onClick={handleMenuOpen}
              sx={{
                color: "rgb(57, 57, 57)",
                textTransform: "none",
                fontSize: "15px",
                fontFamily: "Arial, Helvetica, sans-serif",
                minWidth: "auto",
                padding: "6px 12px",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.04)",
                },
              }}
            >
              {language.toUpperCase()}
              <FiChevronDown style={{ marginLeft: "4px", color: "gray", fontSize: "18px" }} />
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  backgroundColor: "white",
                  color: "rgb(57, 57, 57)",
                  minWidth: "60px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  border: "1px solid rgb(210, 206, 206)",
                },
              }}
            >
              <MenuItem
                onClick={() => changeLanguage("ru")}
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: "15px",
                  "&:hover": { color: "#007bff" },
                }}
              >
                RU
              </MenuItem>
              <MenuItem
                onClick={() => changeLanguage("uz")}
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: "15px",
                  "&:hover": { color: "#007bff" },
                }}
              >
                UZ
              </MenuItem>
              <MenuItem
                onClick={() => changeLanguage("en")}
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: "15px",
                  "&:hover": { color: "#007bff" },
                }}
              >
                EN
              </MenuItem>
            </Menu>
          </div>
          <NavLink className="login-nav" to="/login">
            <LiaLockSolid className="icon" /> {t("Вход")}
          </NavLink>
          <GrMoreVertical className="nav-more" onClick={toggleDrawer(true)} />
        </div>
      </nav>

      <div className="container-list">
        <div className="logo">
          <NavLink to="/">
            <img src="Home-imags/MCLogo.svg" alt="Logo" />
          </NavLink>
        </div>

        <div className="list-ul">
          <ul>
            <NavLink to="/">
              <IoHomeOutline className="icon" /> {t("Главная")}
            </NavLink>

            {/* Xizmatlar */}
            <li
              className="dropdown-item"
              onClick={(e) => toggleMenu("services", e.currentTarget)}
            >
              <span>
                <TfiLayers />
              </span>
              {t("Услуги")}
              <span className="dropdown-icon">
                {openMenu === "services" ? <FiChevronDown /> : <FiChevronRight />}
              </span>
            </li>
            <Menu
              anchorEl={servicesAnchorEl}
              open={Boolean(servicesAnchorEl)}
              onClose={() => toggleMenu(null)}
              PaperProps={{
                sx: {
                  width: "270px",
                  background: "white",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  border: "1px solid rgb(210, 206, 206)",
                  padding: "25px",
                  textAlign: "start",
                },
              }}
            >
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Услуги_Веб хостинг_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/hosting"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_SSD Хостинг")}
                </NavLink>
              </MenuItem>
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Услуги_Серверы_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/vps-servers"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_VPS Серверы")}
                </NavLink>
              </MenuItem>
              {/* <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/cloud-computing"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_Облачные вычисления")}
                </NavLink>
              </MenuItem> */}
              {/* <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/vds"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_Выделенный сервер")}
                </NavLink>
              </MenuItem> */}
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Услуги_Размещение_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/colocation"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_Колокейшн")}
                </NavLink>
              </MenuItem>
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Услуги_Видеорегистратор_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/onlinenvr"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_Видеорегистратор")}
                </NavLink>
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/wb"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_ПВЗ Wildberries")}
                </NavLink>
              </MenuItem>
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Услуги_Дополнительно_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/ssl-certificate"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Услуги_SSL Сертификаты")}
                </NavLink>
              </MenuItem>
            </Menu>

            {/* Ma'lumot */}
            <li
              className="dropdown-item"
              onClick={(e) => toggleMenu("info", e.currentTarget)}
            >
              <span>
                <TfiViewListAlt />
              </span>
              {t("Информация")}
              <span className="dropdown-icon">
                {openMenu === "info" ? <FiChevronDown /> : <FiChevronRight />}
              </span>
            </li>
            <Menu
              anchorEl={infoAnchorEl}
              open={Boolean(infoAnchorEl)}
              onClose={() => toggleMenu(null)}
              PaperProps={{
                sx: {
                  width: "270px",
                  background: "white",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  border: "1px solid rgb(210, 206, 206)",
                  padding: "25px",
                  textAlign: "start",
                },
              }}
            >
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Информация_Оплата_заголовок")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/payment"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Информация_Способы оплаты")}
                </NavLink>
              </MenuItem>
              <MenuItem
                sx={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 700,
                  color: "black",
                  pointerEvents: "none",
                }}
              >
                {t("Информация_Документы")}
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/documents"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Информация_Документы")}
                </NavLink>
              </MenuItem>
            </Menu>

            {/* Kompaniya */}
            <li
              className="dropdown-item"
              onClick={(e) => toggleMenu("company", e.currentTarget)}
            >
              <span>
                <BsBank />
              </span>
              {t("Компания")}
              <span className="dropdown-icon">
                {openMenu === "company" ? <FiChevronDown /> : <FiChevronRight />}
              </span>
            </li>
            <Menu
              anchorEl={companyAnchorEl}
              open={Boolean(companyAnchorEl)}
              onClose={() => toggleMenu(null)}
              PaperProps={{
                sx: {
                  width: "270px",
                  background: "white",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  border: "1px solid rgb(210, 206, 206)",
                  padding: "25px",
                  textAlign: "start",
                },
              }}
            >
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/about-us"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Компания_О Нас")}
                </NavLink>
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/terms-of-service"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Компания_Условия обслуживания")}
                </NavLink>
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/privacy-policy"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Компания_Политика конфиденциальности")}
                </NavLink>
              </MenuItem>
              <MenuItem
                onClick={() => toggleMenu(null)}
                sx={{
                  "&:hover": { color: "#007bff" },
                  color: "#333",
                  paddingLeft: "16px",
                }}
              >
                <NavLink
                  to="/contact-us"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {t("Компания_Контакты")}
                </NavLink>
              </MenuItem>
            </Menu>

            <NavLink to="/contact-us">
              <FaHeadset className="icon" /> {t("Связаться с нами")}
            </NavLink>
          </ul>

          <Link to="https://mycloud-user-azure.vercel.app/auth/sign-in">
            <Button variant="contained">
              <LiaLockSolid className="icon" /> {t("Войти Регистрация")}
            </Button>
          </Link>
        </div>

        <HiBars3BottomRight className="barst" onClick={toggleDrawer(true)} />
      </div>

      {/* Drawer */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <div
          style={{
            width: 300,
            backgroundColor: "#212575",
            minHeight: "100%",
            overflowX: "scroll",
            overflowY: "scroll",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              padding: "10px",
            }}
          >
            <IconButton onClick={toggleDrawer(false)} sx={{ color: "white" }}>
              <CloseIcon />
            </IconButton>
          </div>

          <List sx={{ padding: "0 16px" }}>
            {/* Logo */}
            <ListItem sx={{ justifyContent: "start", padding: "8px 0" }}>
              <NavLink to="/" onClick={toggleDrawer(false)}>
                <img
                  src="Home-imags/MCLogo.svg"
                  alt="Logo"
                  style={{ width: "130px" }}
                />
              </NavLink>
            </ListItem>

            {/* Asosiy */}
            <ListItem sx={{ padding: "8px 0" }}>
              <NavLink
                to="/"
                style={{
                  textDecoration: "none",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                }}
                onClick={toggleDrawer(false)}
              >
                <IoHomeOutline style={{ marginRight: "8px", color: "white" }} />
                <Typography sx={{ color: "white" }}>{t("Главная")}</Typography>
              </NavLink>
            </ListItem>

            {/* Xizmatlar */}
            <ListItem
              sx={{
                padding: "8px 0",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  cursor: "pointer",
                  color: "white",
                }}
                onClick={() => toggleMenu("services")}
              >
                <Typography sx={{ color: "white" }}>Услуги</Typography>
                <span style={{ marginLeft: "8px", color: "white" }}>
                  {openMenu === "services" ? <FiChevronDown /> : <FiChevronRight />}
                </span>
              </div>
              {openMenu === "services" && (
                <ul
                  style={{
                    listStyle: "none",
                    padding: "8px 0 0 16px",
                    margin: 0,
                    width: "100%",
                  }}
                >
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Услуги_Веб хостинг_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/hosting"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_SSD Хостинг")}
                    </NavLink>
                  </li>
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Услуги_Серверы_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/vps-servers"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_VPS Серверы")}
                    </NavLink>
                  </li>

                  {/* <li>
                    <NavLink
                      to="/cloud-computing"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_Облачные вычисления")}
                    </NavLink>
                  </li> */}
                  {/* <li>
                    <NavLink
                      to="/vds"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_Выделенный сервер")}
                    </NavLink>
                  </li> */}
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Услуги_Размещение_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/colocation"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_Колокейшн")}
                    </NavLink>
                  </li>
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Услуги_Видеорегистратор_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/onlinenvr"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_Видеорегистратор")}
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/wb"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_ПВЗ Wildberries")}
                    </NavLink>
                  </li>
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Услуги_Дополнительно_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/ssl-certificate"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Услуги_SSL Сертификаты")}
                    </NavLink>
                  </li>
                </ul>
              )}
            </ListItem>

            {/* Ma'lumot */}
            <ListItem
              sx={{
                padding: "8px 0",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  cursor: "pointer",
                  color: "white",
                }}
                onClick={() => toggleMenu("info")}
              >
                <Typography sx={{ color: "white" }}>{t("Информация")}</Typography>
                <span style={{ marginLeft: "8px", color: "white" }}>
                  {openMenu === "info" ? <FiChevronDown /> : <FiChevronRight />}
                </span>
              </div>
              {openMenu === "info" && (
                <ul
                  style={{
                    listStyle: "none",
                    padding: "8px 0 0 16px",
                    margin: 0,
                    width: "100%",
                  }}
                >
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Информация_Оплата_заголовок")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/payment"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Информация_Способы оплаты")}
                    </NavLink>
                  </li>
                  <li>
                    <Typography sx={{ fontWeight: "bold", padding: "4px 0", color: "white" }}>
                      {t("Информация_Документы")}
                    </Typography>
                  </li>
                  <li>
                    <NavLink
                      to="/documents"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Информация_Документы")}
                    </NavLink>
                  </li>
                </ul>
              )}
            </ListItem>

            {/* Kompaniya */}
            <ListItem
              sx={{
                padding: "8px 0",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  cursor: "pointer",
                  color: "white",
                }}
                onClick={() => toggleMenu("company")}
              >
                <Typography sx={{ color: "white" }}>Компания</Typography>
                <span style={{ marginLeft: "8px", color: "white" }}>
                  {openMenu === "company" ? <FiChevronDown /> : <FiChevronRight />}
                </span>
              </div>
              {openMenu === "company" && (
                <ul
                  style={{
                    listStyle: "none",
                    padding: "8px 0 0 16px",
                    margin: 0,
                    width: "100%",
                  }}
                >
                  <li>
                    <NavLink
                      to="/about-us"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Компания_О Нас")}
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/terms-of-service"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Компания_Условия обслуживания")}
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/privacy-policy"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Компания_Политика конфиденциальности")}
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/contact-us"
                      style={{
                        textDecoration: "none",
                        color: "white",
                        display: "block",
                        padding: "4px 0 4px 16px",
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      {t("Компания_Контакты")}
                    </NavLink>
                  </li>
                </ul>
              )}
            </ListItem>

            {/* Qo‘shimcha linklar */}
            <ListItem sx={{ padding: "8px 0" }}>
              <NavLink
                to="/contact-us"
                style={{
                  textDecoration: "none",
                  color: "white",
                  display: "block",
                  width: "100%",
                }}
                onClick={toggleDrawer(false)}
              >
                <Typography sx={{ color: "white" }}>{t("Связаться с нами")}</Typography>
              </NavLink>
            </ListItem>
            <ListItem sx={{ padding: "8px 0" }}>
              <NavLink
                to="https://my.mycloud.uz/"
                style={{
                  textDecoration: "none",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  width: "80%",
                  border: "1px solid #fff",
                  padding: "8px",
                  borderRadius: "4px",
                }}
                onClick={toggleDrawer(false)}
              >
                <LiaLockSolid style={{ marginRight: "8px", color: "white" }} />
                <Typography sx={{ color: "white" }}>{t("Войти Регистрация")}</Typography>
              </NavLink>
            </ListItem>
          </List>
        </div>
      </Drawer>
    </div>
  );
};

export default Header;