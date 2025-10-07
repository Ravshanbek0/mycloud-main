import React from "react";
import "./tariff-card.scss";

const TariffCard = ({
  title,
  description,
  price,
  duration,
  link,
  features,
  buttonTitle = "Выбрать",
}) => {
  return (
    <div className="tariff-card">
      <div className="tariff-card__header">
        <h3 className="tariff-card-title">{title}</h3>
        <p className="tariff-card__description">{description}</p>
        <div className="tariff-card__price">
          <span className="price">{price}</span>
          <small className="duration">/ {duration}</small>
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="tariff-card__button"
        >
          {buttonTitle}
        </a>
      </div>

      <div className="tariff-card__body">
        <ul className="tariff-card__features">
          {features.map((feature, idx) => (
            <li key={idx} className="feature-item">
              <i className="icon-check"></i> {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TariffCard;
