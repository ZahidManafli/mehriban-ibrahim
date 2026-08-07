import { useTranslation } from 'react-i18next'
import { eventConfig } from '../../config/event.js'
import './VenueMap.css'

export default function VenueMap() {
  const { t } = useTranslation()

  return (
    <section className="section venue-map">
      <h2 className="section-title">{t('venue.title')}</h2>
      <p className="venue-map__name">{eventConfig.venueName}</p>

      <div className="venue-map__frame glass-card">
        <iframe
          title="venue-map"
          src={eventConfig.venueMapEmbedUrl}
          width="100%"
          height="280"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a
        className="venue-map__link"
        href={eventConfig.venueMapLinkUrl}
        target="_blank"
        rel="noreferrer"
      >
        {t('venue.getDirections')}
      </a>
    </section>
  )
}
