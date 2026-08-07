import { useTranslation } from 'react-i18next'
import { eventConfig, eventDate } from '../../config/event.js'
import { localeMap } from '../../utils/locale.js'
import FloralCorner from '../FloralCorner.jsx'
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher.jsx'
import './Cover.css'

export default function Cover({ onOpen }) {
  const { t, i18n } = useTranslation()

  const formattedDate = new Intl.DateTimeFormat(localeMap[i18n.resolvedLanguage] || 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(eventDate)

  return (
    <div className="cover">
      <div className="cover__bg" />
      <div className="cover__bg-tint" />
      {/* <LanguageSwitcher variant="dark" /> */}

      <div className="cover__card glass-card">
        <FloralCorner className="floral-corner--tl floral-corner--cover" />
        <FloralCorner className="floral-corner--tr floral-corner--cover" />

        <div className="cover__heart">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#fff">
            <path d="M12 21s-7.5-4.6-10-9.1C.5 8.2 2.6 5 6 5c2 0 3.4 1 6 3.5C14.6 6 16 5 18 5c3.4 0 5.5 3.2 4 6.9C19.5 16.4 12 21 12 21z" />
          </svg>
        </div>

        <h1 className="cover__names">
          {eventConfig.brideName}
          <span className="cover__amp">&amp;</span>
          {eventConfig.groomName}
        </h1>

        <div className="divider" />

        <p className="cover__date">{formattedDate}</p>
        <p className="cover__invites">{t('cover.cordiallyInvites')}</p>

        <div className="cover__button-wrap">
          <img className="cover__button-flowers" src="/images/bottom.webp" alt="" aria-hidden="true" />
          <button className="cover__open-btn" onClick={onOpen} type="button">
            {t('cover.openButton')}
          </button>
        </div>
      </div>
    </div>
  )
}
