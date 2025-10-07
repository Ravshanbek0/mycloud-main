import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../../services/axiosInstance';
import './Constructor.scss';

const ConfigSection = ({ category, value, setValue, t }) => {
  const { name, description, unit, min_value, increase_value, max_value, unit_price, min_value_is_free } = category;

  // Har bir kategoriya uchun chegirma foizini 5% sifatida belgilaymiz
  const unit_price_discount_percentage = 5;

  const getValues = () => {
    const values = [];
    for (let i = min_value; i <= max_value; i += increase_value) {
      values.push(i.toString());
    }
    return values;
  };

  const calculateItemPrice = (val) => {
    if (min_value_is_free && val === min_value.toString()) {
      return 0;
    }
    const originalPrice = parseInt(val) * (unit_price || 0); // Agar unit_price yo'q bo'lsa, 0 deb olinadi
    const discountAmount = (originalPrice * unit_price_discount_percentage) / 100;
    return originalPrice - discountAmount;
  };

  const currentPrice = calculateItemPrice(value);
  const originalPrice = parseInt(value) * (unit_price || 0);
  const discountAmount = (originalPrice * unit_price_discount_percentage) / 100;

  const handleIncrement = () => {
    const valuesList = getValues();
    const currentIndex = valuesList.indexOf(value);
    if (currentIndex < valuesList.length - 1) {
      setValue(valuesList[currentIndex + 1]);
    }
  };

  const handleDecrement = () => {
    const valuesList = getValues();
    const currentIndex = valuesList.indexOf(value);
    if (currentIndex > 0) {
      setValue(valuesList[currentIndex - 1]);
    }
  };

  return (
    <div className="config-section">
      <h3 className="section-title">{name || t(`${category.key}`)}</h3>
      <div className="option-row">
        <span>{description || t(`${category.key}_description`)}</span>
        <div className="price">
          {unit_price_discount_percentage > 0 && unit_price && (
            <div className="discount-details">
              <span className="original-price">{originalPrice.toLocaleString()} {t('currency')}</span>
              <span className="discounted-price">{currentPrice.toLocaleString()} {t('currency')}</span>
              <span className="saved-amount">{t('sev')}: {discountAmount.toLocaleString()} {t('currency')} ({unit_price_discount_percentage}%)</span>
            </div>
          )}
          {!unit_price_discount_percentage && unit_price && (
            <span className="price-value">{currentPrice.toLocaleString()} {t('currency')}</span>
          )}
        </div>
      </div>
   
      <div className="range-input">
        <input
          type="range"
          min={0}
          max={getValues().length - 1}
          value={getValues().indexOf(value) !== -1 ? getValues().indexOf(value) : 0}
          onChange={(e) => setValue(getValues()[e.target.value])}
          step={1}
          aria-label={t(`${category.key}_aria`) || t(`${category.key}`)}
        />
        <div className="range-value">
          <button
            className="range-button"
            onClick={handleDecrement}
            disabled={getValues().indexOf(value) === 0 || getValues().length === 0}
          >
            -
          </button>
          <span className="value-display">
            {value} {unit || t(`${category.key}_unit`)}
          </span>
          <button
            className="range-button"
            onClick={handleIncrement}
            disabled={getValues().indexOf(value) === getValues().length - 1 || getValues().length === 0}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

const Constructor = () => {
  const { t, i18n } = useTranslation();
  const [config, setConfig] = useState({});
  const [configData, setConfigData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchConfigData = async () => {
      setLoading(true);
      try {
        const currentLang = i18n.language || 'uz';
        const langPrefix = currentLang === 'uz' ? '' : `/${currentLang}`;
        const apiUrl = `https://api-test.mycloud.uz${langPrefix}/services/vds-properties/`;
        const response = await axiosInstance.get(apiUrl);
        console.log('API Response:', response.data);
        const localizedData = response.data.results.map(item => ({
          ...item,
          unit_price: item.unit_price || 0, // Agar unit_price yo'q bo'lsa, 0 deb olinadi
        }));
        setConfigData(localizedData || []);
        setError(null);
      } catch (err) {
        console.error('API error:', err);
        setError(t('fetch_error'));
        setConfigData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchConfigData();
  }, [t, i18n.language]);

  // Dinamik kategoriyalar va config state yangilanishi
  const categories = useMemo(() => {
    if (!configData || !Array.isArray(configData)) return [];

    const newCategories = configData.map(item => {
      const key = item.name.includes('(vCPU)') ? 'vCPU' :
                  item.name.includes('(vRAM)') ? 'vRAM' :
                  item.name.includes('(SSD)') ? 'SSD' :
                  item.name.includes('IP адрес') ? 'IP' :
                  item.name.includes('Канал') ? 'Internet' :
                  item.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
      return { key, name: item.name };
    }).filter(category => category.key);

    // Config state'ni yangi kategoriyalar bilan sinxronlashtirish
    setConfig(prev => {
      const newConfig = { ...prev };
      newCategories.forEach(category => {
        if (!newConfig[category.key]) {
          const item = configData.find(item => item.name === category.name);
          newConfig[category.key] = item ? item.min_value.toString() : undefined;
        }
      });
      return newConfig;
    });

    return newCategories;
  }, [configData]);

  const calculatePrice = useMemo(() => {
    if (!configData || !Array.isArray(configData)) {
      return { totalPrice: 0, yearlyPrice: 0, prices: {}, managementPrice: 0 };
    }

    const prices = {};
    let totalPrice = 0;

    for (let item of configData) {
      const key = item.name.includes('(vCPU)') ? 'vCPU' :
                  item.name.includes('(vRAM)') ? 'vRAM' :
                  item.name.includes('(SSD)') ? 'SSD' :
                  item.name.includes('IP адрес') ? 'IP' :
                  item.name.includes('Канал') ? 'Internet' :
                  item.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
      if (key && config[key] !== undefined) {
        const originalPrice = parseInt(config[key] || item.min_value.toString()) * (item.unit_price || 0);
        const discountAmount = (originalPrice * 5) / 100; // 5% chegirma
        const price = originalPrice - discountAmount;
        prices[key] = price;
        totalPrice += price;
      }
    }

    const managementPrice = config.management ? 50000 : 0;
    totalPrice += managementPrice;
    const yearlyPrice = totalPrice * 12 - (totalPrice >= 1000000 ? 14900000 : 0);

    return { totalPrice, yearlyPrice, prices, managementPrice };
  }, [configData, config]);

  const handleOrder = async () => {
    setLoading(true);
    try {
      const orderData = {
        ...config,
        total_price: calculatePrice.totalPrice,
        yearly_price: calculatePrice.yearlyPrice,
        ip_count: config.IP,
      };
      await axiosInstance.post('/services/vds-properties/', orderData);
      alert(t('order_success'));
      setError(null);
    } catch (err) {
      setError(t('order_error'));
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>{t('loading')}</div>;
  if (error) return <div>{error}</div>;
  if (!configData || configData.length === 0) return <div>{t('no_data')}</div>;

  return (
    <div className="vds-constructor">
      <div className="constructor-container">
        <div className="configurator">
          {(() => {
            const sections = [];
            for (let category of categories) {
              const item = configData.find(item => item.name === category.name);
              if (item) {
                sections.push(
                  <ConfigSection
                    key={category.key}
                    category={{ ...item, key: category.key }}
                    value={config[category.key] || item.min_value.toString()}
                    setValue={(value) => setConfig(prev => ({ ...prev, [category.key]: value }))}
                    t={t}
                  />
                );
              }
            }
            return sections;
          })()}
        </div>

        <div className="result-panel">
          <div className="result-card">
            <h3>{t('vds')}</h3>
            <div className="price-display">
              <span className="amount">{calculatePrice.totalPrice.toLocaleString()} {t('currency')}</span>
              <span className="period">{t('per_month')}</span>
              <div className="discount-price">
                {t('yearly_price', { price: calculatePrice.yearlyPrice.toLocaleString() })}
                {calculatePrice.totalPrice >= 1000000 && t('yearly_discount') !== 'yearly_discount' ? ` (${t('yearly_discount')})` : null}
              </div>
            </div>
            <div className="specs-list">
              <div className="spec-item"><span>{t('cpu')}</span><span>{config.vCPU || 'N/A'} {configData.find(item => item.name.includes('(vCPU)'))?.unit || t('cores_unit')}</span></div>
              <div className="spec-item"><span>{t('ram')}</span><span>{config.vRAM || 'N/A'} {configData.find(item => item.name.includes('(vRAM)'))?.unit || t('gb_unit')}</span></div>
              <div className="spec-item"><span>{t('ssd')}</span><span>{config.SSD || 'N/A'} {configData.find(item => item.name.includes('(SSD)'))?.unit || t('gb_unit')}</span></div>
              <div className="spec-item"><span>{t('os')}</span><span>{t('os_value') || 'N/A'}</span></div>
              <div className="spec-item"><span>{t('ip_addresses')}</span><span>{config.IP || 'N/A'} {configData.find(item => item.name.includes('IP адрес'))?.unit || t('ip_unit')}</span></div>
              <div className="spec-item"><span>{t('channel')}</span><span>{config.Internet || 'N/A'} {configData.find(item => item.name.includes('Канал'))?.unit || t('mbps_unit')}</span></div>
              <div className="spec-item"><span>{t('tas_ix')}</span><span>{t('tas_ix_value') || 'N/A'}</span></div>
            </div>
            <button className="order-button" onClick={handleOrder} disabled={loading}>
              {loading ? t('ordering') : t('order_button')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Constructor;