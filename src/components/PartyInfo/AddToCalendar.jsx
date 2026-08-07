import { useTranslation } from 'react-i18next'
import { eventConfig, eventDate } from '../../config/event.js'

function toICSDate(date) {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

function buildICS() {
  const start = eventDate
  const end = new Date(eventDate.getTime() + 3 * 60 * 60 * 1000)
  const title = `${eventConfig.brideName} & ${eventConfig.groomName} - Engagement Party`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wedding-invite//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${toICSDate(new Date(eventDate))}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${eventConfig.venueFullName}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n')
}

export default function AddToCalendar() {
  const { t } = useTranslation()

  const handleDownload = () => {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'engagement-party.ics'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <button type="button" className="add-to-calendar" onClick={handleDownload}>
      {t('party.addToCalendar')}
    </button>
  )
}
