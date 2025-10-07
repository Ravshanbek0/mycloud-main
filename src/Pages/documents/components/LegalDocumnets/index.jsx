import "./style.scss";

const LegalDocumnets = ({ title, subtitle, children }) => {
  return (
    <div className="legalDocumnets">
      <h2 className="legal-title">{title}</h2>
      <p className="legal-subtitle">{subtitle}</p>
      <div className="children">{children}</div>
    </div>
  );
};

export default LegalDocumnets;
