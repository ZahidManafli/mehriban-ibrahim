import { eventConfig } from '../../config/event.js'
import FloralCorner from '../FloralCorner.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__arch glass-card">
        <FloralCorner className="floral-corner--tl" />
        <FloralCorner className="floral-corner--tr" />
        <h1 className="hero__names">
          {eventConfig.brideName}
          <span className="hero__amp">&amp;</span>
          {eventConfig.groomName}
        </h1>
      </div>
    </section>
  )
}
