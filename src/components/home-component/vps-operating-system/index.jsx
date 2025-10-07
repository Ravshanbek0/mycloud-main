import React from "react";
import "./style.scss";
import { useTranslation } from "react-i18next";

const systems = [
  { name: "Windows", img: "/vps-serves/windows1.svg" },
  { name: "Linux", img: "/vps-serves/linux1.svg" },
  { name: "Centos", img: "/vps-serves/centos1.svg" },
  { name: "Ubuntu", img: "/vps-serves/ubuntu1.svg" },
  { name: "Fedora", img: "/vps-serves/fedora1.svg" },
  { name: "Debian", img: "/vps-serves/debian1.svg" },
];

const OperatingSystemsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="os-section">
      <div className="container">
        <h2 className="title">{t("operating_systems_section_title")}</h2>
        <p className="subtitle">{t("operating_systems_section_subtitle")}</p>
        <div className="os-cards">
          {systems.map((system, i) => (
            <div className="os-card" key={i}>
              <img src={system.img} alt={system.name} />
              <p>{system.name}</p>
              <span className="hover-bg"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OperatingSystemsSection;