import "./style.scss";

const ServiceCard = ({ img, link, title, description, buttonTitle }) => {
  return (
    <div className="card">
      <div>
        <img src={img} alt="image" />
      </div>
      <div className="title">{title}</div>
      <div className="description">{description}</div>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <button className="button">{buttonTitle}</button>
      </a>
    </div>
  );
};

export default ServiceCard;
