import { Nav } from '@/components/Nav'
import { NAV_SECTION_IDS } from '@/data/nav'
import { Hero } from '@/components/Hero'
import { FactBar } from '@/components/FactBar'
import { Intro } from '@/components/Intro'
import { Footer } from '@/components/Footer'
import { FoodSection } from '@/components/sections/FoodSection'
import { NatureSection } from '@/components/sections/NatureSection'
import { ActivitiesSection } from '@/components/sections/ActivitiesSection'
import { HotelSection } from '@/components/sections/HotelSection'
import { SeasonalSection } from '@/components/sections/SeasonalSection'
import { PhraseSection } from '@/components/sections/PhraseSection'
import { useActiveSection } from '@/hooks/useActiveSection'

export default function App() {
  const activeSection = useActiveSection(NAV_SECTION_IDS)

  return (
    <div style={{ minHeight: '100vh' }}>
      <Nav activeSection={activeSection} />
      <Hero />
      <FactBar />
      <Intro />
      <FoodSection />
      <NatureSection />
      <ActivitiesSection />
      <HotelSection />
      <SeasonalSection />
      <PhraseSection />
      <Footer />
    </div>
  )
}
