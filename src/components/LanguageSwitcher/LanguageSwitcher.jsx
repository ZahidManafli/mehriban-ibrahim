import { useTranslation } from 'react-i18next'
import './LanguageSwitcher.css'

const LANGUAGES = ['az', 'en', 'ru', 'tr']

export default function LanguageSwitcher({ variant = 'light' }) {
  const { i18n, t } = useTranslation()

  return (
    <div className={`lang-switcher lang-switcher--${variant}`}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-switcher__btn ${i18n.resolvedLanguage === code ? 'is-active' : ''}`}
          onClick={() => i18n.changeLanguage(code)}
          aria-label={t('languageName', { lng: code })}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
