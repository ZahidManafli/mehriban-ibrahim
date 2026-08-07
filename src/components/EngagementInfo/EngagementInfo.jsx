import { useTranslation } from 'react-i18next'
import { eventConfig } from '../../config/event.js'
import './EngagementInfo.css'

export default function EngagementInfo() {
  const { t } = useTranslation()

  return (
    <section className="section engagement">
      <h2 className="section-title">{t('engagement.title')}</h2>

      <div className="engagement__couple">
        <div className="engagement__person">
          <p className="engagement__name">{eventConfig.brideName}</p>
          <span className="eyebrow">{t('engagement.bride')}</span>
        </div>
        <span className="engagement__amp">&amp;</span>
        <div className="engagement__person">
          <p className="engagement__name">{eventConfig.groomName}</p>
          <span className="eyebrow">{t('engagement.groom')}</span>
        </div>
      </div>
    </section>
  )
}
