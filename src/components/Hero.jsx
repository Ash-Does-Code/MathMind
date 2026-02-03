import React from 'react'

const Hero = () => {
  return (
        <div className='w-full h-screen bg-secondary flex flex-col items-center justify-center text-center px-4'>
      <h1 className='text-white text-5xl md:text-7xl font-black leading-tight mb-6'>
        Master Mental Math
        <br />
        <span className='text-primary'>with Confidence</span>
      </h1>
      <p className='text-cream text-lg md:text-xl max-w-2xl'>
        Empowering children with the ancient art of Abacus and the speed of Vedic Mathematics for a sharper, faster brain.
      </p>
      <div className='flex flex-col sm:flex-row mt-10 gap-6'>
        <button className="h-12 bg-primary rounded-xl text-xl font-bold px-5 ">Book a Free Trial </button>
        <button className="h-12 bg-[#FFFFFF1A] rounded-xl text-xl font-bold px-5  "> Explore Courses </button>

      </div>
    </div>
  )
}

export default Hero