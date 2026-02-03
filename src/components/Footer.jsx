import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-neutral-100 border-t border-neutral-200'>
      
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-6 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
          
          {/* Column 1: Brand & Social */}
          <div className='lg:col-span-1'>
            <div className='flex items-center gap-2 mb-6'>
              <div className='text-secondary'>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  width="32" 
                  height="32" 
                  fill="currentColor"
                >
                  <path d="M5.5 8H6v.5a1 1 0 0 0 2 0V8h.5a1 1 0 0 0 0-2H8v-.5a1 1 0 0 0-2 0V6h-.5a1 1 0 0 0 0 2m-.62 11.12a1 1 0 0 0 1.41 0l.71-.71l.71.71a1 1 0 0 0 1.41 0a1 1 0 0 0 0-1.41L8.41 17l.71-.71a1 1 0 0 0-1.41-1.41l-.71.71l-.71-.71a1 1 0 0 0-1.41 1.41l.71.71l-.71.71a1 1 0 0 0 0 1.41M20 1H4a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3m-9 20H4a1 1 0 0 1-1-1v-7h8Zm0-10H3V4a1 1 0 0 1 1-1h7Zm10 9a1 1 0 0 1-1 1h-7v-8h8Zm0-9h-8V3h7a1 1 0 0 1 1 1Zm-5.5 5.5h3a1 1 0 0 0 0-2h-3a1 1 0 0 0 0 2m3-10.5h-3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2m-3 13.5h3a1 1 0 0 0 0-2h-3a1 1 0 0 0 0 2"/>
                </svg>
              </div>
              <h2 className='text-xl font-extrabold text-secondary'>
                MathMinds
              </h2>
            </div>
            
            <p className='text-sm text-neutral-600 leading-relaxed mb-6'>
              Revolutionizing math education through ancient wisdom and modern technology.
            </p>

            {/* Social Links */}
            <div className='flex gap-4'>
              <a 
                href='#' 
                className='w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-primary hover:text-white transition-all duration-300'
                aria-label='Facebook'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/>
                </svg>
              </a>
              
              <a 
                href='#' 
                className='w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-primary hover:text-white transition-all duration-300'
                aria-label='Twitter'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'/>
                </svg>
              </a>
              
              <a 
                href='#' 
                className='w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-primary hover:text-white transition-all duration-300'
                aria-label='Instagram'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/>
                </svg>
              </a>

              <a 
                href='#' 
                className='w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-primary hover:text-white transition-all duration-300'
                aria-label='YouTube'
              >
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className='font-bold text-secondary mb-6 text-lg'>Quick Links</h4>
            <ul className='space-y-4'>
              <li>
                <a href='#about' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  About Us
                </a>
              </li>
              <li>
                <a href='#courses' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Our Programs
                </a>
              </li>
              <li>
                <a href='#testimonials' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Parent Testimonials
                </a>
              </li>
              <li>
                <a href='#training' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Teacher Training
                </a>
              </li>
              <li>
                <a href='#blog' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Blog & Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className='font-bold text-secondary mb-6 text-lg'>Support</h4>
            <ul className='space-y-4'>
              <li>
                <a href='#contact' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Contact Us
                </a>
              </li>
              <li>
                <a href='#faq' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  FAQs
                </a>
              </li>
              <li>
                <a href='#privacy' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href='#terms' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Terms of Service
                </a>
              </li>
              <li>
                <a href='#refund' className='text-sm text-neutral-600 hover:text-primary transition-colors duration-200'>
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className='font-bold text-secondary mb-6 text-lg'>Stay Updated</h4>
            <p className='text-sm text-neutral-600 mb-4'>
              Get math tips and program updates delivered to your inbox.
            </p>
            
            <div className='flex gap-2'>
              <input 
                type='email' 
                placeholder='Email address' 
                className='
                  flex-1 
                  bg-white 
                  border border-neutral-300 
                  rounded-lg 
                  px-4 py-2 
                  text-sm 
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-primary 
                  focus:border-transparent
                  transition-all
                '
              />
              <button className='
                bg-primary 
                text-white 
                p-2 
                rounded-lg 
                hover:brightness-110 
                transition-all
                flex items-center justify-center
                w-10 h-10
              '>
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M14 5l7 7m0 0l-7 7m7-7H3' />
                </svg>
              </button>
            </div>

            {/* Contact Info */}
            <div className='mt-6 space-y-3'>
              <div className='flex items-center gap-2 text-sm text-neutral-600'>
                <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                  <path d='M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z'/>
                  <path d='M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z'/>
                </svg>
                <span>info@mathminds.com</span>
              </div>
              
              <div className='flex items-center gap-2 text-sm text-neutral-600'>
                <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                  <path d='M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z'/>
                </svg>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-neutral-200 bg-neutral-50'>
        <div className='max-w-7xl mx-auto px-6 py-6'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            
            {/* Copyright */}
            <p className='text-xs text-neutral-500 font-semibold uppercase tracking-wider'>
              © 2024 MathMinds Academy. All rights reserved.
            </p>

            {/* Country Links */}
            <div className='flex gap-8 text-xs text-neutral-500 font-semibold uppercase tracking-wider'>
              <a href='#us' className='hover:text-primary transition-colors'>
                United States
              </a>
              <a href='#uk' className='hover:text-primary transition-colors'>
                United Kingdom
              </a>
              <a href='#sg' className='hover:text-primary transition-colors'>
                Singapore
              </a>
            </div>

          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer