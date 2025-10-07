import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import AOS from "aos";
import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { toast, ToastContainer } from "react-toastify";
import axiosInstance from "../../services/axiosInstance";

import "aos/dist/aos.css";
import "react-toastify/dist/ReactToastify.css";
import "./Contact-us.scss";
import Concattool from "../../components/home-component/concat-tool/Concattool";

const Contactus = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const { t, i18n } = useTranslation();
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const formattedData = {
        name: data.firstName,
        last_name: data.lastName || "",
        email: data.email,
        phone: data.phone,
        for_department: data.department,
        theme: data.subject || "",
        body: data.message,
      };
      console.log("Yuborilayotgan ma'lumotlar:", formattedData); // Debugging
      const response = await axiosInstance.post(
        "/common/comment_post/",
        formattedData,
        {
          headers: {
            "X-CSRFTOKEN":
              "EAS1ibphL2gNkJQUlksdGk5BzK6o8BqmTzDN80jwNEYUSQIe6NZAjvJKkvvA4v5V",
          },
        }
      );
      const successMessage =
        response.data[`message_${i18n.language}`] ||
        response.data.message_uz ||
        t("Ma'lumotlar muvaffaqiyatli yuborildi!");
      toast.success(successMessage, {
        position: "top-right",
        autoClose: 3000,
      });
      console.log("Backend javobi:", response.data);
      reset();
    } catch (error) {
      let errorMessage = t("Xato yuz berdi, iltimos qayta urinib ko'ring");
      if (error.response?.data) {
        if (typeof error.response.data === "string") {
          errorMessage = error.response.data;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        } else {
          const errors = Object.entries(error.response.data)
            .map(
              ([field, msg]) =>
                `${field}: ${Array.isArray(msg) ? msg.join(", ") : msg}`
            )
            .join("; ");
          errorMessage = errors || errorMessage;
        }
      }
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
      });
      console.error("Xato:", error.response?.data || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <>
      <ToastContainer />

      <section className="contactSupport">
        <div className="container">
          <Stack
            direction={{ sm: "column", md: "row" }}
            gap={8}
            alignItems="center"
            justifyContent="space-between"
          >
            <div className="textContent">
              <h5>{t("Мы здесь, чтобы помочь")}</h5>
              <h2>{t("Свяжитесь с нами")}</h2>
              <p>{t("Все наши специалисты")}</p>
              <div className="buttons">
                <button className="btn-primary">{t("Свяжитесь с нами")}</button>
                <button className="btn-secondary">{t("Открыть заявку")}</button>
              </div>
            </div>
            <div className="imageContent">
              <img src="/About-us/support-04.svg" alt="Связь с поддержкой" />
            </div>
          </Stack>
        </div>
      </section>

      <section className="contactFormSection">
        <div className="container">
          <h2 className="title">{t("Связаться с нами")}</h2>
          <p className="text">{t("Свяжитесь с нами, отправив форму ниже!")}</p>
          <p className="subtitle">
            {t("Свяжитесь с нами, отправив форму ниже!")}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            <div className="row">
              <div>
                <label>{t("Имя")}:</label>
                <input
                  {...register("firstName", {
                    required: t("Имя обязательно"),
                    minLength: { value: 1, message: t("Имя слишком короткое") },
                    maxLength: {
                      value: 200,
                      message: t("Имя слишком длинное (max 200)"),
                    },
                  })}
                  placeholder={t("Имя")}
                />
                {errors.firstName && (
                  <span className="error">{errors.firstName.message}</span>
                )}
              </div>
              <div>
                <label>{t("Фамилия")}:</label>
                <input
                  {...register("lastName", {
                    maxLength: {
                      value: 200,
                      message: t("Фамилия слишком длинная (max 200)"),
                    },
                  })}
                  placeholder={t("Фамилия")}
                />
                {errors.lastName && (
                  <span className="error">{errors.lastName.message}</span>
                )}
              </div>
            </div>

            <div className="row">
              <div>
                <label>{t("Адрес Email:")}</label>
                <input
                  type="email"
                  {...register("email", {
                    required: t("Email обязателен"),
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: t("Неверный формат email"),
                    },
                    maxLength: {
                      value: 254,
                      message: t("Email слишком длинный (max 254)"),
                    },
                  })}
                  placeholder={t("user@example.com")}
                />
                {errors.email && (
                  <span className="error">{errors.email.message}</span>
                )}
              </div>
              <div>
                <label>{t("Номер телефона:")}</label>
                <input
                  type="tel"
                  {...register("phone", {
                    required: t("Телефон обязателен"),
                    minLength: {
                      value: 9,
                      message: t("Телефон слишком короткий (min 9)"),
                    },
                    maxLength: {
                      value: 15,
                      message: t("Телефон слишком длинный (max 15)"),
                    },
                    pattern: {
                      value: /^\+?[1-9]\d{8,14}$/,
                      message: t(
                        "Неверный формат телефона (masalan, +998901234567 yoki 998901234567)"
                      ),
                    },
                  })}
                  placeholder={t("+998901234567")}
                />
                {errors.phone && (
                  <span className="error">{errors.phone.message}</span>
                )}
              </div>
            </div>

            <div>
              <label>{t("Отдел")}</label>
              <select
                {...register("department", {
                  required: t("Отдел обязательно tanlanishi kerak"),
                  validate: (value) =>
                    ["info@mycloud.uz", "support@mycloud.uz"].includes(value) ||
                    t("Noto'g'ri отдел tanlandi"),
                })}
              >
                <option value="">{t("Tanlang")}</option>
                <option value="info@mycloud.uz">{t("Информация")}</option>
                <option value="support@mycloud.uz">{t("Поддержка")}</option>
                <option value="info@mycloud.uz">{t("Информация")}</option>
                <option value="support@mycloud.uz">{t("Поддержка")}</option>
                <option value="sales@mycloud.uz">{t("Продажа")}</option>
                <option value="finance@mycloud.uz">{t("Финансы")}</option>
                <option value="management@mycloud.uz">
                  {t("Руководству")}
                </option>
                <option value="hr@mycloud.uz">{t("Работа")}</option>
                <option value="pricing@mycloud.uz">
                  {t("Запросить цену")}
                </option>
                <option value="ideas@mycloud.uz">
                  {t("Предложения / Идеи")}
                </option>
              </select>
              {errors.department && (
                <span className="error">{errors.department.message}</span>
              )}
            </div>

            <div>
              <label>{t("Тема")}</label>
              <input
                {...register("subject", {
                  maxLength: {
                    value: 200,
                    message: t("Тема слишком длинная (max 200)"),
                  },
                })}
                placeholder={t("Тема обращения")}
              />
              {errors.subject && (
                <span className="error">{errors.subject.message}</span>
              )}
            </div>

            <div>
              <label>{t("Сообщение")}</label>
              <textarea
                {...register("message", {
                  required: t("Сообщение обязательно"),
                  minLength: {
                    value: 1,
                    message: t("Сообщение слишком короткое"),
                  },
                  maxLength: {
                    value: 500,
                    message: t("Сообщение слишком длинное (max 500)"),
                  },
                })}
                rows={13}
                placeholder={t("Ваше сообщение")}
              />
              {errors.message && (
                <span className="error">{errors.message.message}</span>
              )}
            </div>

            <button type="submit" className="btn-submit" disabled={isLoading}>
              {isLoading ? t("Отправка...") : t("Отправить")}
            </button>
          </form>
        </div>
      </section>

      <div className="support-section">
        <div className="container">
          <Stack
            direction={{ sm: "column", md: "row" }}
            gap={5}
            alignItems="center"
            justifyContent="space-around"
          >
            <div className="support-text" data-aos="fade-right">
              {t("Если у вас уже есть")} <br />
              {t("службу поддержки")}
            </div>
            <div data-aos="fade-left">
              <button className="support-button">{t("Открыть тикет")}</button>
            </div>
          </Stack>
        </div>
      </div>

      <Concattool />
    </>
  );
};

export default Contactus;
