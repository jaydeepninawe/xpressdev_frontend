import React from 'react'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import MissionVision from '../components/MissionVision'
import WhyUs from '../components/WhyUs'
import Services from '../components/Services'
import Process from '../components/Process'
import Values from '../components/Values'
import FounderNote from '../components/FounderNote'
import Promises from '../components/Promises'
import FAQ from '../components/FAQ'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <MissionVision />
      <WhyUs />
      <Services />
      <Process />
      <Values />
      <FounderNote />
      <Promises />
      <FAQ />
      <ContactForm />
      <Footer />
    </>
  )
}
