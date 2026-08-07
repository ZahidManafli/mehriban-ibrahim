import { useState } from 'react'

function FallbackSvg() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path
        d="M10 10c20 0 45 8 55 30 8-18 30-25 45-18-10 5-22 15-26 30-14-4-30 2-38 16-6-16-20-26-36-28 4-14 2-24 0-30z"
        fill="#8fa77e"
        opacity="0.55"
      />
      <circle cx="24" cy="22" r="9" fill="#fdfdf7" opacity="0.9" />
      <circle cx="42" cy="14" r="7" fill="#fdfdf7" opacity="0.85" />
      <circle cx="14" cy="40" r="6" fill="#fdfdf7" opacity="0.8" />
      <circle cx="60" cy="30" r="5" fill="#f0c9c9" opacity="0.8" />
      <circle cx="24" cy="22" r="3" fill="#e3c15a" opacity="0.9" />
    </svg>
  )
}

export default function FloralCorner({ className = '' }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className={`floral-corner ${className}`} aria-hidden="true">
      {imageFailed ? (
        <FallbackSvg />
      ) : (
        <img
          src="/images/right-corner.webp"
          alt=""
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  )
}
