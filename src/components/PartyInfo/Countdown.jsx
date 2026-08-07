import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { eventDate } from '../../config/event.js'

function getTimeParts() {
  const diff = eventDate.getTime() - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

export default function Countdown() {
  const { t } = useTranslation()
  const [parts, setParts] = useState(getTimeParts)

  useEffect(() => {
    const id = setInterval(() => setParts(getTimeParts()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="countdown">
      <p className="eyebrow countdown__title">{t('party.countdownTitle')}</p>
      <p className="countdown__value">
        {parts.days} {t('party.days')} {parts.hours} {t('party.hours')} {parts.minutes}{' '}
        {t('party.minutes')} {parts.seconds} {t('party.seconds')}
      </p>
    </div>
  )
}
