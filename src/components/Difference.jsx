import React from 'react'

const Difference = () => {
  return (
   <div className='flex flex-col w-full items-center justify-center bg-gray-100 py-24 px-6'>
  {/* Header Section */}
  <div className='text-center mb-16'>
    <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
      The MathMinds Difference
    </h2>
    <div className="h-1.5 w-20 bg-primary mt-4 mx-auto rounded-full"></div>
  </div>

  {/* Cards Container */}
  <div className='flex flex-col md:flex-row gap-8 max-w-6xl w-full'>
    
    {/* Problem Card (Left) */}
    <div className='
      bg-neutral-100 
      border border-neutral-200 
      rounded-2xl 
      p-10 
      w-full 
      opacity-80 
      grayscale 
      hover:grayscale-0 
      transition-all 
      duration-500
    '>
      <div className='flex items-center gap-4 mb-6'>
        <div className='p-3 bg-neutral-200 rounded-lg text-neutral-500'>
          {/* Icon placeholder - you can add an actual icon here */}
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
          </svg>
        </div>
        <h3 className='text-xl font-bold text-neutral-600'>
          Traditional Math Struggles
        </h3>
      </div>
      
      <ul className='space-y-4 text-neutral-500'>
        <li className='flex items-center gap-3'>
          <span className='text-xl mt-1'>✗</span>
          <span>Rote memorization of tables and formulas</span>
        </li>
        <li className='flex items-center gap-3'>
          <span className='text-xl mt-1'>✗</span>
          <span>High speed-anxiety and exam pressure</span>
        </li>
        <li className='flex items-center gap-3'>
          <span className='text-xl mt-1'>✗</span>
          <span>Abstract concepts that are hard to visualize</span>
        </li>
      </ul>
    </div>

    <div className='
      bg-secondary 
      text-white 
      rounded-2xl 
      p-10 
      w-full
    '>
      <div className='flex items-center gap-4 mb-6'>
        <div className='p-3 bg-primary rounded-lg'>
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className='text-xl font-bold'>
          The MathMinds Way
        </h3>
      </div>
      
      <ul className='space-y-4'>
        <li className='flex items-center gap-3'>
          <span className='text-primary text-xl mt-1'>✓</span>
          <span>Mental visualization of beads & numbers</span>
        </li>
        <li className='flex items-center gap-3'>
          <span className='text-primary text-xl mt-1'>✓</span>
          <span>5x faster calculation speeds than calculators</span>
        </li>
        <li className='flex items-center gap-3'>
          <span className='text-primary text-xl mt-1'>✓</span>
          <span>Boosted confidence and logical reasoning</span>
        </li>
      </ul>
    </div>

  </div>
</div>
  )
}

export default Difference