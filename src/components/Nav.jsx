'use client'
import React, { useState } from 'react'

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className='w-full bg-white/80 backdrop-blur-md fixed top-0 z-50 border-b border-neutral-200 shadow-sm'>
      <div className='max-w-7xl mx-auto flex items-center justify-between py-4 px-6'>
        
        {/* Logo */}
        <div className='flex items-center gap-2'>
          <div className='text-secondary'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M5.5 8H6v.5a1 1 0 0 0 2 0V8h.5a1 1 0 0 0 0-2H8v-.5a1 1 0 0 0-2 0V6h-.5a1 1 0 0 0 0 2m-.62 11.12a1 1 0 0 0 1.41 0l.71-.71l.71.71a1 1 0 0 0 1.41 0a1 1 0 0 0 0-1.41L8.41 17l.71-.71a1 1 0 0 0-1.41-1.41l-.71.71l-.71-.71a1 1 0 0 0-1.41 1.41l.71.71l-.71.71a1 1 0 0 0 0 1.41M20 1H4a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3m-9 20H4a1 1 0 0 1-1-1v-7h8Zm0-10H3V4a1 1 0 0 1 1-1h7Zm10 9a1 1 0 0 1-1 1h-7v-8h8Zm0-9h-8V3h7a1 1 0 0 1 1 1Zm-5.5 5.5h3a1 1 0 0 0 0-2h-3a1 1 0 0 0 0 2m3-10.5h-3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2m-3 13.5h3a1 1 0 0 0 0-2h-3a1 1 0 0 0 0 2"/>
            </svg>
          </div>
          <h2 className='text-secondary text-xl font-extrabold tracking-tight'>
            MathMinds Academy
          </h2>
        </div>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center gap-10'>
          <a href='#courses' className='text-sm font-semibold text-neutral-700 hover:text-primary transition-colors'>
            Courses
          </a>
          <a href='#benefits' className='text-sm font-semibold text-neutral-700 hover:text-primary transition-colors'>
            Benefits
          </a>
          <a href='#testimonials' className='text-sm font-semibold text-neutral-700 hover:text-primary transition-colors'>
            Testimonials
          </a>
        </div>

        {/* Desktop CTA Button */}
        <button className='hidden md:block bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm hover:brightness-110 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20'>
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className='md:hidden text-secondary p-2'
          aria-label='Toggle menu'
        >
          {mobileMenuOpen ? (
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          ) : (
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='md:hidden bg-white border-t border-neutral-200 shadow-lg'>
          <div className='flex flex-col px-6 py-4 space-y-4'>
            <a 
              href='#courses' 
              className='text-base font-semibold text-neutral-700 hover:text-primary transition-colors py-2'
              onClick={() => setMobileMenuOpen(false)}
            >
              Courses
            </a>
            <a 
              href='#benefits' 
              className='text-base font-semibold text-neutral-700 hover:text-primary transition-colors py-2'
              onClick={() => setMobileMenuOpen(false)}
            >
              Benefits
            </a>
            <a 
              href='#testimonials' 
              className='text-base font-semibold text-neutral-700 hover:text-primary transition-colors py-2'
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </a>
            <button className='bg-primary text-white px-6 py-3 rounded-lg font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20 w-full'>
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Nav