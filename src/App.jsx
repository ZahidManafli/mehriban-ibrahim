import { useState } from 'react'
import Cover from './components/Cover/Cover.jsx'
import LanguageSwitcher from './components/LanguageSwitcher/LanguageSwitcher.jsx'
import Hero from './components/Hero/Hero.jsx'
import EngagementInfo from './components/EngagementInfo/EngagementInfo.jsx'
import PartyInfo from './components/PartyInfo/PartyInfo.jsx'
import VenueMap from './components/VenueMap/VenueMap.jsx'
import Guestbook from './components/Guestbook/Guestbook.jsx'
import MusicPlayer from './components/MusicPlayer/MusicPlayer.jsx'
import Footer from './components/Footer/Footer.jsx'
import FloralBottom from './components/FloralBottom.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)

  if (!opened) {
    return <Cover onOpen={() => setOpened(true)} />
  }

  return (
    <div className="page-background">
      {/* <LanguageSwitcher /> */}
      <Hero />
      {/* <EngagementInfo /> */}
      <PartyInfo />
      <VenueMap />
      <Guestbook />
      <FloralBottom />
      <Footer />
      <MusicPlayer autoPlay />
    </div>
  )
}
