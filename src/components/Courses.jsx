import React from 'react'

const Courses = () => {
  return (
    <div className='bg-white py-24 px-6 ' id='courses'>
      <div className='max-w-6xl mx-auto'>
        
        {/* Header Section */}
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16'>
          
          {/* Left: Title & Description */}
          <div className='max-w-2xl'>
            <h2 className='text-3xl md:text-4xl font-extrabold text-secondary mb-4'>
              Our Expert Courses
            </h2>
            <p className='text-neutral-600 text-lg'>
              Tailored programs designed to meet your child's developmental stage and learning goals.
            </p>
          </div>

          {/* Right: View All Button */}
          <button className='
            flex items-center gap-2 
            text-primary font-semibold 
            hover:gap-3 
            transition-all duration-300
            group
            cursor-pointer
          '>
            <span>View all programs</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24"
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
            >
              <g data-name="Circle Up Right">
                <circle cx="12" cy="12" r="5" fill="#ece4b7"/>
                <path d="M16 7h-4a1 1 0 0 0 0 2h1.586l-6.293 6.293a1 1 0 1 0 1.414 1.414L15 10.414V12a1 1 0 0 0 2 0V8a1 1 0 0 0-1-1z" fill="#ff8e31"/>
              </g>
            </svg>
          </button>

        </div>

        {/* Course Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          
          {/* Course Card 1 */}
          <div className='
            bg-cream 
            rounded-2xl 
            p-8 
            border border-neutral-200
            hover:shadow-xl 
            hover:-translate-y-2
            transition-all duration-300
            cursor-pointer
          '>
            <div className='text-4xl mb-4'>🧮</div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Abacus for Kids
            </h3>
            <p className='text-neutral-600 mb-4'>
              Ages 6-12. Master mental arithmetic through visual abacus techniques.
            </p>
            <button className='text-primary font-semibold hover:underline'>
              Learn more →
            </button>
          </div>

          {/* Course Card 2 */}
          <div className='
            bg-cream 
            rounded-2xl 
            p-8 
            border border-neutral-200
            hover:shadow-xl 
            hover:-translate-y-2
            transition-all duration-300
            cursor-pointer
          '>
            <div className='text-4xl mb-4'>⚡</div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Vedic Mathematics
            </h3>
            <p className='text-neutral-600 mb-4'>
              Ages 12+. Lightning-fast calculation methods from ancient India.
            </p>
            <button className='text-primary font-semibold hover:underline'>
              Learn more →
            </button>
          </div>

          {/* Course Card 3 */}
          <div className='
            bg-cream 
            rounded-2xl 
            p-8 
            border border-neutral-200
            hover:shadow-xl 
            hover:-translate-y-2
            transition-all duration-300
            cursor-pointer
          '>
            <div className='text-4xl mb-4'>🎓</div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Advanced Program
            </h3>
            <p className='text-neutral-600 mb-4'>
              Competitive exam prep with advanced mental math techniques.
            </p>
            <button className='text-primary font-semibold hover:underline'>
              Learn more →
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Courses