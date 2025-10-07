import React from 'react'
import { useTranslation } from 'react-i18next';
import "./features.scss"
import { IoSettingsOutline } from 'react-icons/io5';
import { VscLockSmall } from 'react-icons/vsc';
import { BsLayers } from 'react-icons/bs';
import { BiSupport } from 'react-icons/bi';

const Features = () => {
    const { t } = useTranslation();
  return (
    <>
        <div className="container-list">
        <h2>{t("why_mycloud_title")}</h2>
        <p>{t("why_mycloud_subtitle")}</p>

        <div className="features">
          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <IoSettingsOutline />
            </div>
            <h5>{t("control_panel_title")}</h5>
            <p>{t("control_panel_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <VscLockSmall />
            </div>
            <h5>{t("free_ssl_title")}</h5>
            <p>{t("free_ssl_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <BsLayers />
            </div>
            <h5>{t("one_click_installer_title")}</h5>
            <p>{t("one_click_installer_desc")}</p>
          </div>

          <div className="features-child" data-aos="flip-down">
            <div className="icon">
              <BiSupport />
            </div>
            <h5>{t("support_24_7_title")}</h5>
            <p>{t("support_24_7_desc")}</p>
          </div>
        </div>

        
      </div>
    </>
  )
}

export default Features