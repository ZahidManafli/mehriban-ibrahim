import { useTranslation } from 'react-i18next'
import { eventDate } from '../../config/event.js'
import { localeMap } from '../../utils/locale.js'

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const mondayIndexOfFirst = (firstDay.getDay() + 6) % 7

  const cells = Array(mondayIndexOfFirst).fill(null)
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day)
  }
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  const weeks = []
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }
  return weeks
}

export default function CalendarMonth() {
  const { i18n } = useTranslation()
  const locale = localeMap[i18n.resolvedLanguage] || 'en-US'
  const year = eventDate.getFullYear()
  const month = eventDate.getMonth()
  const eventDay = eventDate.getDate()

  const weeks = buildMonthGrid(year, month)
  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
    eventDate,
  )

  const weekdayLabels = Array.from({ length: 7 }, (_, i) => {
    const reference = new Date(2024, 0, 1 + i)
    return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(reference)
  })

  return (
    <div className="calendar glass-card">
      <p className="calendar__month">{monthLabel}</p>
      <div className="calendar__grid calendar__grid--head">
        {weekdayLabels.map((label) => (
          <span key={label} className="calendar__cell calendar__cell--head">
            {label}
          </span>
        ))}
      </div>
      {weeks.map((week, weekIdx) => (
        <div className="calendar__grid" key={weekIdx}>
          {week.map((day, dayIdx) => (
            <span
              key={dayIdx}
              className={`calendar__cell ${day === eventDay ? 'calendar__cell--event' : ''}`}
            >
              {day === eventDay ? '♥' : day || ''}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
