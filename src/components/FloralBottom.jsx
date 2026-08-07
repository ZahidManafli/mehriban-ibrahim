import { useState } from 'react'

export default function FloralBottom() {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  return (
    <img
      className="floral-bottom"
      src="/images/bottom.webp"
      alt=""
      aria-hidden="true"
      onError={() => setHidden(true)}
    />
  )
}
