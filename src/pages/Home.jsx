import React from 'react'
import Hero from "../components/Hero"
import Partner from "../components/Partner"
import Work from "../components/Work"
import Team from "../components/Team"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <div className='overflow-x-hidden'>
      <Hero />
      <Partner />
      <Work />
      <Team />
      <Footer />
    </div>
  )
}
