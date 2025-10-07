import './style.scss';

const BenefitCard = ({ Icon, title, description, style }) => {
  return (
    <div className={`mc-benefit-card ${style}`}>
      <Icon className="mc-icon" />
      <h3 className="mc-title">{title}</h3>
      <p className="mc-description">{description}</p>
    </div>
  );
};

export default BenefitCard;