import React from 'react'

const Benefits = () => {
  return (
    <section className='bg-cream py-24 px-6' id='benefits'>
      <div className='max-w-6xl mx-auto'>
        
        {/* Header */}
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-extrabold text-secondary mb-4'>
            Why Students Love MathMinds
          </h2>
          <div className='h-1.5 w-20 bg-primary mx-auto mt-4 rounded-full'></div>
          <p className='text-neutral-600 text-lg mt-6 max-w-2xl mx-auto'>
            Proven cognitive benefits backed by research and thousands of success stories
          </p>
        </div>

        {/* Benefits Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          
          {/* Benefit 1 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>⚡</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              5x Faster Calculations
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              Students perform mental math faster than calculators, saving precious exam time
            </p>
          </div>

          {/* Benefit 2 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>🧠</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Enhanced Concentration
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              Abacus training improves focus, attention span, and memory retention by 40%
            </p>
          </div>

          {/* Benefit 3 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>💪</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Boosted Confidence
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              Master complex problems easily, transforming math anxiety into math mastery
            </p>
          </div>

          {/* Benefit 4 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>🎯</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Better Problem Solving
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              Develop logical thinking and analytical skills applicable beyond mathematics
            </p>
          </div>

          {/* Benefit 5 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>📈</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Higher Grades
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              95% of students see grade improvement within 3 months of training
            </p>
          </div>

          {/* Benefit 6 */}
          <div className='
            bg-white 
            rounded-2xl 
            p-8 
            text-center
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
            border border-neutral-100
          '>
            <div className='
              w-16 h-16 
              bg-primary/10 
              rounded-full 
              flex items-center justify-center 
              mx-auto mb-6
            '>
              <span className='text-4xl'>🌟</span>
            </div>
            <h3 className='text-xl font-bold text-secondary mb-3'>
              Lifelong Skills
            </h3>
            <p className='text-neutral-600 leading-relaxed'>
              Mental math abilities stay sharp for life, benefiting career and daily decisions
            </p>
          </div>

        </div>

        {/* Stats Section (Optional) */}
        <div className='mt-20 grid grid-cols-2 md:grid-cols-4 gap-8'>
          <div className='text-center'>
            <div className='text-4xl md:text-5xl font-black text-primary mb-2'>
              10,000+
            </div>
            <p className='text-neutral-600 font-semibold'>
              Students Trained
            </p>
          </div>

          <div className='text-center'>
            <div className='text-4xl md:text-5xl font-black text-primary mb-2'>
              95%
            </div>
            <p className='text-neutral-600 font-semibold'>
              Success Rate
            </p>
          </div>

          <div className='text-center'>
            <div className='text-4xl md:text-5xl font-black text-primary mb-2'>
              50+
            </div>
            <p className='text-neutral-600 font-semibold'>
              Countries
            </p>
          </div>

          <div className='text-center'>
            <div className='text-4xl md:text-5xl font-black text-primary mb-2'>
              15
            </div>
            <p className='text-neutral-600 font-semibold'>
              Years Experience
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Benefits