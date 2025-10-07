import {
	Email,
	Https,
	Layers,
	PhonelinkLock,
	Settings,
	Speed,
	SupportAgent,
} from '@mui/icons-material'
import { Divider, Stack, Typography } from '@mui/material'
import AOS from 'aos'
import 'aos/dist/aos.css'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BiSolidCustomize } from 'react-icons/bi'
import { IoMdCheckboxOutline } from 'react-icons/io'
import { MdDns, MdOutlineStarBorderPurple500, MdStorage } from 'react-icons/md'
import Concattool from '../../components/home-component/concat-tool/Concattool'
import { BenefitCard, LegalDocumnets } from '../documents/components'
import { Questions } from '../payment/components'
import MovingBoxes from '../payment/components/MovingBoxes'
import { TrafficCard } from './components'
import './Hosting.scss'

const Hosting = () => {
	const { t, i18n } = useTranslation()
	const [dataStatus, setDataStatus] = useState([])
	const [serviceData, setServiceData] = useState({})
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState(null)

	const scrollToSection = id => {
		const section = document.getElementById(id)
		if (section) {
			section.scrollIntoView({ behavior: 'smooth' })
		}
	}

	const getStatus = async () => {
		setIsLoading(true)
		setError(null)
		try {
			const currentLang = i18n.language || 'uz'

			let serviceName = 'Hosting'
			if (currentLang === 'en') serviceName = 'hosting'
			else if (currentLang === 'ru') serviceName = 'Хостинг'

			const langPrefix = currentLang === 'uz' ? '' : `/${currentLang}`
			const url = `https://api-test.mycloud.uz${langPrefix}/services/service-with-tariffs/${serviceName}/`

			const response = await axios.get(url, {
				headers: {
					accept: 'application/json',
					'X-CSRFTOKEN':
						'sxWZsK8i7SEma99aMrfOVqGj2RUTjDHyHwHLiz2x9umtIg1uxUMbyBksNCj5fxm7',
				},
			})

			setServiceData(response.data || {})
			setDataStatus(response.data?.tariffs || [])
		} catch (error) {
			console.error("API'dan ma'lumot olishda xato:", error)
			setError(t("Ma'lumotlar yuklanmadi. Iltimos, qayta urinib ko'ring."))
			setServiceData({})
			setDataStatus([])
		} finally {
			setIsLoading(false)
		}
	}

	console.log(serviceData)
	useEffect(() => {
		AOS.init({ duration: 700 })
	}, [])

	useEffect(() => {
		getStatus()
	}, [i18n.language])

	// Get the first tariff for the recommended section
	const recommendedTariff = dataStatus[0] || {}

	return (
		<>
			<div className='hosting'>
				<div className='container'>
					<Stack
						direction={{ sm: 'column', md: 'row' }}
						justifyContent='space-between'
						gap={5}
						alignItems='center'
					>
						<div className='textContent'>
							<Typography className='title'>{t('Хостинг')}</Typography>
							<Typography className='subtitle'>
								{t('Высокопроизводительный хостинг')}
							</Typography>
							<Typography className='text'>
								{t('Наш хостинг лучший')}
							</Typography>
							<div className='buttons'>
								<button
									onClick={() => scrollToSection('tariff-section')}
									className='btn-primary'
								>
									{t('Все тарифы')}
								</button>
								<a href='/contact-us'>
									<button className='btn-secondary'>
										{t('Свяжитесь с нами')}
									</button>
								</a>
							</div>
						</div>
						<div className='imageContent'>
							<img
								src={serviceData.icon_url || 'Hosting-images/server-02.svg'}
								alt='Hosting service'
							/>
						</div>
					</Stack>
				</div>
			</div>

			<div className='container'>
				<div className='hosting-grid'>
					<div data-aos='fade-right'>
						{recommendedTariff.name ? (
							<TrafficCard
								title={recommendedTariff.name}
								subtitle={
									recommendedTariff.title || t('Tarif tavsifi mavjud emas')
								}
								price={
									recommendedTariff.monthly_payment === 0
										? t('Free')
										: recommendedTariff.monthly_payment
								}
								sum={recommendedTariff.monthly_payment === 0 ? '' : t('сум')}
								duration={
									recommendedTariff.monthly_payment === 0
										? t('/всегда')
										: t('/в месяц')
								}
								iconUrl={
									recommendedTariff.icon_url ||
									'https://mycloud.uz/assets/img/design/cctv-1-color.png'
								}
							>
								{recommendedTariff.info ? (
									recommendedTariff.info
										.split('\r\n')
										.map((line, index) => <li key={index}>{line}</li>)
								) : (
									<p style={{ color: 'gray', fontStyle: 'italic' }}>
										{t("Ma'lumot mavjud emas")}
									</p>
								)}
							</TrafficCard>
						) : (
							<p style={{ color: 'gray', fontStyle: 'italic' }}>
								{t("Ma'lumot mavjud emas")}
							</p>
						)}
					</div>

					<div className='hosting-info' data-aos='fade-left'>
						<h2 className='title'>{t('Простой хостинг')}</h2>
						<h3 className='subtitle'>{t('Веб-хостинг начального уровня')}</h3>
						<p className='text'>{t('Хостинг Hestia')}</p>
						<p className='text'>{t('Его легко можно')}</p>
						<div className='cms-list'>
							<img src='/Hosting-images/wordpress.png' alt='WordPress' />
							<img src='/Hosting-images/joomla.png' alt='Joomla' />
						</div>
						<span className='text'>✔ {t('В стоимость включена')}</span>
						<br />
						<h3>{t('Хостинг, совместимый с CMS')}</h3>
						<p>{t('Этот пакет хостинга')}</p>
						<p>{t('Если вы новичок в веб-хостинге')}</p>
						<div className='buttons'>
							<button
								onClick={() => scrollToSection('tariff-section')}
								className='blue'
							>
								{t('vpsServiceButton1')}
							</button>
							<a href='/contact-us'>
								<button className='btn-secondary'>
									{t('Свяжитесь с нами')}
								</button>
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className='advantageSection'>
				<div className='container'>
					<LegalDocumnets
						title={t('Функции включены')}
						subtitle={t('Наши тарифы хостинга')}
					>
						<div className='benefitCardRow'>
							<div className='benefitCardWrapper' data-aos='flip-up'>
								<BenefitCard
									Icon={Settings}
									title={t('Панель управления')}
									description={t('нашей_панели_управления')}
									style='benefitCardStyle'
								/>
							</div>
							<div className='benefitCardWrapper' data-aos='flip-up'>
								<BenefitCard
									Icon={Https}
									title={t('Бесплатный_SSL-сертификат')}
									description={t('Получите_SSL-сертификат')}
									style='benefitCardStyle'
								/>
							</div>
							<div className='benefitCardWrapper' data-aos='flip-up'>
								<BenefitCard
									Icon={Layers}
									title={t('Установщик в 1 клик')}
									description={t('Выбирайте_из_множества')}
									style='benefitCardStyle'
								/>
							</div>
							<div className='benefitCardWrapper' data-aos='flip-up'>
								<BenefitCard
									Icon={PhonelinkLock}
									title={t('Поддержка 24/7/365')}
									description={t('разместить_свой_сайт')}
									style='benefitCardStyle'
								/>
							</div>
						</div>
					</LegalDocumnets>
				</div>
			</div>

			<div className='container'>
				<LegalDocumnets
					title={t('Другие планы хостинга')}
					subtitle={t('Выберите идеальный план')}
				>
					<div id='tariff-section' className='traffic-cards'>
						{isLoading ? (
							<p>{t("Ma'lumotlar yuklanmoqda...")}</p>
						) : error ? (
							<p style={{ color: 'red' }}>{error}</p>
						) : dataStatus.length === 0 ? (
							<p style={{ color: 'gray', fontStyle: 'italic' }}>
								{t("Ma'lumot mavjud emas")}
							</p>
						) : (
							dataStatus.map(result => {
								const lines = result?.info?.split('\r\n') || []

								return (
									<TrafficCard
										key={result.name}
										title={result.name || 'N/A'}
										subtitle={result.title || t('Tarif tavsifi mavjud emas')}
										price={
											result.monthly_payment === 0
												? t('Free')
												: result.monthly_payment
										}
										sum={result.monthly_payment === 0 ? '' : t('сум')}
										duration={
											result.monthly_payment === 0
												? t('/всегда')
												: t('/в месяц')
										}
										iconUrl={
											result.icon_url ||
											'https://mycloud.uz/assets/img/design/cctv-1-color.png'
										}
									>
										{lines.length > 0 ? (
											lines.map((line, index) => <li key={index}>{line}</li>)
										) : (
											<p style={{ color: 'gray', fontStyle: 'italic' }}>
												{t("Ma'lumot mavjud emas")}
											</p>
										)}
									</TrafficCard>
								)
							})
						)}
					</div>
				</LegalDocumnets>
				<div className='cabinet'>
					<p className='cabinet-title'>
						{t('Ещё больше тарифов в кабинете пользователя')}
					</p>
					<button className='cabinet-btn'>{t('Перейти в кабинет')}</button>
				</div>
			</div>

			<div className='installPopularApps'>
				<div className='container'>
					<p className='title'>
						{t('Более 100 скриптов доступны для установки в один клик')}
					</p>
					<p className='subtitle'>{t('Начните работу над')}</p>
					<div className='apps'>
						<div className='app-card' data-aos='fade-right'>
							<img src='/Hosting-images/script_01.png' alt='Wordpress' />
							<p className='subtitle'>{t('Wordpress')}</p>
						</div>
						<div className='app-card' data-aos='fade-up'>
							<img src='/Hosting-images/script_02.png' alt='Shopify' />
							<p className='subtitle'>{t('Shopify')}</p>
						</div>
						<div className='app-card' data-aos='fade-left'>
							<img src='/Hosting-images/script_03.png' alt='SitePad' />
							<p className='subtitle'>{t('SitePad')}</p>
						</div>
					</div>
					<div className='apps'>
						<div className='app-card' data-aos='fade-right'>
							<img src='/Hosting-images/script_04.png' alt='Wordpress' />
							<p className='subtitle'>{t('EyeOs')}</p>
						</div>
						<div className='app-card' data-aos='fade-up'>
							<img src='/Hosting-images/script_05.png' alt='Shopify' />
							<p className='subtitle'>{t('phpBB')}</p>
						</div>
						<div className='app-card' data-aos='fade-left'>
							<img src='/Hosting-images/script_06.png' alt='SitePad' />
							<p className='subtitle'>{t('Bulleting')}</p>
						</div>
					</div>
					<div className='apps'>
						<div className='app-card' data-aos='fade-right'>
							<img src='/Hosting-images/script_07.png' alt='Wordpress' />
							<p className='subtitle'>{t('osTicket')}</p>
						</div>
						<div className='app-card' data-aos='fade-up'>
							<img src='/Hosting-images/script_08.png' alt='Shopify' />
							<p className='subtitle'>{t('Magento')}</p>
						</div>
						<div className='app-card' data-aos='fade-left'>
							<img src='/Hosting-images/script_09.png' alt='SitePad' />
							<p className='subtitle'>{t('Press')}</p>
						</div>
					</div>
				</div>
			</div>

			<div className='container'>
				<p className='technical-title'>{t('Узнайте больше')}</p>
				<p className='technical-subtitle'>{t('Наши пакеты хостинга')}</p>
				<MovingBoxes>
					<div className='technical-card'>
						<Stack
							direction='row'
							alignItems='center'
							p={2}
							fontSize='22px'
							gap={1}
							pl={3.5}
						>
							<MdDns />
							{t('Характеристики хоста')}
						</Stack>
						<Divider fullWidth />
						<div className='technical-list'>
							<div className='list-item'>
								<IoMdCheckboxOutline className='check-icon' />
								{t('Гарантия бесперебойной работы 99,9%')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline className='check-icon' />
								{t('Гибкая и простая')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline className='check-icon' />
								{t('30-дневная гарантия возврата денег')}
							</div>
						</div>
					</div>
					<div className='technical-card'>
						<Stack
							direction='row'
							alignItems='center'
							p={2}
							fontSize='22px'
							gap={1}
							pl={3.5}
						>
							<MdOutlineStarBorderPurple500 />
							{t('Бесплатный для всех тарифов')}
						</Stack>
						<Divider fullWidth />
						<div className='technical-list'>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Бесплатный конструктор')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Бесплатный перенос')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Можно установить')}
							</div>
						</div>
					</div>
				</MovingBoxes>
				<MovingBoxes>
					<div className='technical-card'>
						<Stack
							direction='row'
							alignItems='center'
							p={2}
							fontSize='22px'
							gap={1}
							pl={3.5}
						>
							<BiSolidCustomize />
							{t('Панель управления Hestia')}
						</Stack>
						<Divider fullWidth />
						<div className='technical-list'>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Самая обновленная')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Последняя панель управления WHM')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Магазины, блоги, форумы')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('AWStats, Webalizer')}
							</div>
						</div>
					</div>
					<div className='technical-card'>
						<Stack
							direction='row'
							alignItems='center'
							p={2}
							fontSize='22px'
							gap={1}
							pl={3.5}
						>
							<MdStorage />
							{t('База данных')}
						</Stack>
						<Divider fullWidth />
						<div className='technical-list'>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Базы данных с')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Модули: Curl')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('Доступ по SSH')}
							</div>
							<div className='list-item'>
								<IoMdCheckboxOutline size={18} className='check-icon' />
								{t('CGI, Fastcgi')}
							</div>
						</div>
					</div>
				</MovingBoxes>
			</div>

			<div className='features'>
				<div className='container'>
					<p className='features-title'>{t('Почему стоит выбрать')}</p>
					<p className='features-subtitle'>{t('Только мы предлагаем')}</p>
					<div className='features-cards'>
						<div className='features-card' data-aos='fade-right'>
							<Speed sx={{ fontSize: 80 }} />
							<p className='card-title'>{t('Быстрый хостинг')}</p>
							<p className='card-subtitle'>{t('Не заставляйте своих')}</p>
						</div>
						<div className='features-card' data-aos='flip-up'>
							<Email sx={{ fontSize: 80 }} />
							<p className='card-title'>{t('Бесплатные учетные')}</p>
							<p className='card-subtitle'>{t('У вас будет неограниченное')}</p>
						</div>
						<div className='features-card' data-aos='flip-up'>
							<Layers sx={{ fontSize: 80 }} />
							<p className='card-title'>{t('Установщик в 1 клик')}</p>
							<p className='card-subtitle'>{t('Создание веб-сайта')}</p>
						</div>
						<div className='features-card' data-aos='fade-left'>
							<SupportAgent sx={{ fontSize: 80 }} />
							<p className='card-title'>{t('Поддержка 24/7/365')}</p>
							<p className='card-subtitle'>{t('План хостинга включает')}</p>
						</div>
					</div>
				</div>
			</div>

			<Concattool />
			<Questions />
		</>
	)
}

export default Hosting
