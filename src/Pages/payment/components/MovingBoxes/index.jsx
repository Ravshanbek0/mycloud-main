import { useEffect } from "react";

import AOS from "aos";

import "aos/dist/aos.css";

import "./style.scss";

const MovingBoxes = ({ title, children }) => {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const aosAnimations = ["fade-right", "fade-up", "fade-left"];

  const renderChildren = () => {
    const childArray = Array.isArray(children) ? children : [children];
    return childArray.map((child, index) => {
      let aosType = "fade-up";
      if (childArray.length === 2)
        aosType = index === 0 ? "fade-right" : "fade-left";
      if (childArray.length === 3) aosType = aosAnimations[index] || "fade-up";

      return (
        <div className="paymentBox" data-aos={aosType} key={index}>
          {child}
        </div>
      );
    });
  };

  return (
    <div className="paymentSection">
      {title != "" ? <p className="sectionTitle">{title}</p> : <></>}
      <div className="paymentCards">{renderChildren()}</div>
    </div>
  );
};

export default MovingBoxes;
