import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Galaxy from './components/Gallaxy'
import Technology from './components/Technology'
import Team from './components/Team'
import Reviews from './components/Review'
import Footer from './components/Footer'
import About from './components/About'
import Services from './components/Services'

const App = () => {
  return (
  <>
    <Navbar />
    <div className='w-full border-b border-[#DAA520]'/>
    <div className="relative">
      {/* Galaxy background */}
        {/* <div className="absolute inset-0">
          <Galaxy
            mouseRepulsion={false}
            mouseInteraction={false}
            density={3}
            glowIntensity={0.2}
            saturation={0}
            hueShift={140}
            twinkleIntensity={0.3}
            rotationSpeed={0.1}
            repulsionStrength={2}
            autoCenterRepulsion={0}
            starSpeed={0.01}
            speed={0.1}
            transparent        

          />
        </div> */}
      <main className="relative z-10 max-w-7xl mx-auto min-h-screen">
        <Hero />
        <Team />
      </main>
    <About />
    <Reviews />
    </div>
    <main className='relative max-w-7xl mx-auto'>
      <Services />
    </main>
    <Footer />

  </>
  )
  
}

export default App