import AboutSection from '@/components/AboutSection'
import CtaSection from '@/components/CtaSection'
import HomeHero from '@/components/HomeHero'
import LatestProjectsSection from '@/components/LatestProjectsSection'
import React from 'react'

const page = () => {
  return (
    <div>
      <HomeHero />
      <AboutSection />
      <LatestProjectsSection />
      <CtaSection />
    </div>
  )
}

export default page