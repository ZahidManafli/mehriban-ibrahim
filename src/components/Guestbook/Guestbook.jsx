import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Guestbook.css'

const STORAGE_KEY = 'wedding-guestbook'

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
  } catch {
    // localStorage unavailable (e.g. private mode) - fail silently
  }
}

export default function Guestbook() {
  const { t, i18n } = useTranslation()
  const [wishes, setWishes] = useState([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [attending, setAttending] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    setWishes(loadWishes())
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedMessage) {
      setError(true)
      return
    }

    const newWish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: trimmedName,
      message: trimmedMessage,
      attending,
      createdAt: new Date().toISOString(),
    }

    const updated = [newWish, ...wishes]
    setWishes(updated)
    saveWishes(updated)

    setName('')
    setMessage('')
    setAttending(false)
    setError(false)
  }

  return (
    <section className="section guestbook">
      <h2 className="section-title">{t('guestbook.title')}</h2>

      <form className="guestbook__form glass-card" onSubmit={handleSubmit}>
        <input
          type="text"
          className="guestbook__input"
          placeholder={t('guestbook.namePlaceholder')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="guestbook__textarea"
          placeholder={t('guestbook.wishesPlaceholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
        <div className="guestbook__form-footer">
          {/* <label className="guestbook__checkbox">
            <input
              type="checkbox"
              checked={attending}
              onChange={(e) => setAttending(e.target.checked)}
            />
            <span>{t('guestbook.attending')}</span>
          </label> */}
          <button type="submit" className="guestbook__submit">
            {t('guestbook.sendWishes')}
          </button>
        </div>
        {error && <p className="guestbook__error">{t('guestbook.requiredError')}</p>}
      </form>

      {/* <div className="guestbook__list">
        {wishes.length === 0 ? (
          <p className="guestbook__empty">{t('guestbook.noWishesYet')}</p>
        ) : (
          wishes.map((wish) => (
            <div className="guestbook__wish glass-card" key={wish.id}>
              <p className="guestbook__wish-name">{wish.name}</p>
              <p className="guestbook__wish-message">{wish.message}</p>
              <p className="guestbook__wish-date">
                {new Intl.DateTimeFormat(i18n.resolvedLanguage, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }).format(new Date(wish.createdAt))}
              </p>
            </div>
          ))
        )}
      </div> */}
    </section>
  )
}
