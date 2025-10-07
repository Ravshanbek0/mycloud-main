import React, { useState, useEffect } from "react";
import "./table.scss";
import { useTranslation } from "react-i18next";

const VPSPricingTable = () => {
  const { t } = useTranslation();
  const [vpsData, setVpsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVPSData = async () => {
      try {
        const response = await fetch("https://api-test.mycloud.uz/services/service-with-tariffs/VPS%20Serverlar/");
        if (!response.ok) {
          throw new Error("Failed to fetch VPS data");
        }
        const data = await response.json();

        // Process only the tariffs array
        const processedData = data.tariffs.map((tariff) => {
          // Parse the 'info' string to extract cpu, ram, and ssd
          const infoParts = tariff.info.split("\r\n");
          const cpuMatch = infoParts[0].match(/\{(.+?)\}/);
          const ramMatch = infoParts[1].match(/\{(.+?)\}/);
          const ssdMatch = infoParts[2].match(/\{(.+?)\}/);

          return {
            name: tariff.name,
            cpu: cpuMatch ? cpuMatch[1] : t("based_question"),
            ram: ramMatch ? ramMatch[1] : t("based_question"),
            ssd: ssdMatch ? ssdMatch[1] : t("based_question"),
            price: tariff.monthly_payment === 0 ? t("based_question") : tariff.monthly_payment.toString(),
            os: ["linux", "windows"], // Assuming all plans support both OS
          };
        });

        console.log(data)

        setVpsData(processedData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchVPSData();
  }, [t]); // Re-fetch if translation changes

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="vps-table">
      <h2 className="vps-title">{t("vpsVirtualTableTitle")}</h2>
      <p className="vps-subtitle">{t("vpsVirtualTableSubtitle")}</p>
      <div className="vps-scroll">
        <table className="vps-pricing-table">
          <thead>
            <tr>
              <th>{t("planTitle")}</th>
              <th>{t("cpu")}</th>
              <th>{t("os")}</th>
              <th>{t("ram")}</th>
              <th>{t("ssd")}</th>
              <th>{t("price")}</th>
              <th>{t("select")}</th>
            </tr>
          </thead>
          <tbody>
            {vpsData.map((item, index) => (
              <tr key={index}>
                <td className="vps-name">{item.name}</td>
                <td>{item.cpu}</td>
                <td className="vps-os">
                  {item.os.includes("linux") && (
                    <img src="/vps-serves/linux.jpg" alt="Linux" />
                  )}
                  {item.os.includes("windows") && (
                    <img src="/vps-serves/windows.png" alt="Windows" />
                  )}
                </td>
                <td>{item.ram}</td>
                <td>{item.ssd}</td>
                <td>
                  {typeof item.price === "string" && item.price.includes("So‘rov")
                    ? item.price
                    : `${item.price} `} {t("сум в месяц")}
                </td>
                <td>
                  <button className="vps-button">{t("order")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a href="/contact-us" className="vps-contact">
        {t("vpsVirtualTableLinkTitle")}
      </a>
    </div>
  );
};

export default VPSPricingTable;