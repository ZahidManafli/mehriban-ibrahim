import { useTranslation } from 'react-i18next'
import { eventConfig, eventDate } from '../../config/event.js'
import { localeMap } from '../../utils/locale.js'
import Countdown from './Countdown.jsx'
import CalendarMonth from './CalendarMonth.jsx'
import AddToCalendar from './AddToCalendar.jsx'
import './PartyInfo.css'

export default function PartyInfo() {
  const { t, i18n } = useTranslation()
  const locale = localeMap[i18n.resolvedLanguage] || 'en-US'

  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(eventDate)
  const day = eventDate.getDate()
  const month = new Intl.DateTimeFormat(locale, { month: 'long' }).format(eventDate)
  const year = eventDate.getFullYear()

  return (
    <section className="section party-info">
      <h2 className="section-title">{t('party.title')}</h2>
      <p className="party-info__text">{t('party.willTakePlaceAt')}</p>
      <p className="party-info__time">{eventConfig.eventTime}</p>

      <div className="party-info__date-row">
        <span className="party-info__weekday">{weekday}</span>
        <span className="party-info__divider">|</span>
        <span className="party-info__day">{day}</span>
        <span className="party-info__divider">|</span>
        <span className="party-info__weekday">{month}</span>
      </div>
      <p className="party-info__year">{year}</p>

      <Countdown />
      <CalendarMonth />
      <AddToCalendar />
    </section>
  )
}
