import React from 'react'
import AboutUs from '../AboutUs/AboutUs'
import LandingPage from '../LandingPage/LandingPage'
import Roadmap from '../Roadmap/Roadmap'
import Tokenomics from '../Tokenomics/Tokenomics'
import HowToBuy from '../HowToBuy/HowToBuy'
import FAQ from '../FAQ/FAQ'
import HowToBuyMobile from '../HowToBuyMobile/HowToBuyMobile'

export default function HomePage() {
  return (
    <div>
      <LandingPage />
      <AboutUs/>
      <Roadmap/>
      <Tokenomics/>
      <HowToBuy/>
      <HowToBuyMobile/>
      <FAQ/>
    </div>
  )
}
