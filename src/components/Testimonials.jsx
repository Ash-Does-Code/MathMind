import React from 'react'

const Testimonials = () => {
  return (
    <section className='bg-white py-24 px-6' id='testimonials'>
      <div className='max-w-7xl mx-auto'>
        
        {/* Header */}
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-extrabold text-secondary mb-4'>
            Trusted by Parents Worldwide
          </h2>
          <div className='h-1.5 w-20 bg-primary mx-auto mt-4 rounded-full'></div>
          <p className='text-neutral-600 text-lg mt-6 max-w-2xl mx-auto'>
            Real stories from families who've transformed their children's relationship with math
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          
          {/* Testimonial 1 */}
          <div className='
            bg-cream 
            rounded-3xl 
            p-10 
            border border-neutral-200
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-neutral-700 mb-8 leading-relaxed'>
              "The transformation in my daughter's confidence is incredible. She used to fear math, but now she treats calculations like a fun puzzle. The mental abacus technique is like magic!"
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg'>
                SK
              </div>
              <div>
                <h5 className='font-bold text-secondary'>Sarah Jenkins</h5>
                <span className='text-sm text-neutral-500'>Parent of 7-year old</span>
              </div>
            </div>
          </div>

          {/* Testimonial 2 - Highlighted */}
          <div className='
            bg-secondary 
            text-white
            rounded-3xl 
            p-10 
            hover:shadow-2xl 
            hover:scale-105
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-cream mb-8 leading-relaxed'>
              "Vedic Math has given my son a massive edge in competitive exams. He finishes his math papers 20 minutes before everyone else. Highly recommend MathMinds Academy!"
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg'>
                MR
              </div>
              <div>
                <h5 className='font-bold'>Mark Rodriguez</h5>
                <span className='text-sm text-cream/80'>Parent of 11-year old</span>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className='
            bg-cream 
            rounded-3xl 
            p-10 
            border border-neutral-200
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-neutral-700 mb-8 leading-relaxed'>
              "I was skeptical about online learning for abacus, but the platform and teachers are world-class. My son is currently in Level 4 and his focus levels have peaked."
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg'>
                AP
              </div>
              <div>
                <h5 className='font-bold text-secondary'>Ananya Patel</h5>
                <span className='text-sm text-neutral-500'>Parent of 9-year old</span>
              </div>
            </div>
          </div>

          {/* Testimonial 4 */}
          <div className='
            bg-cream 
            rounded-3xl 
            p-10 
            border border-neutral-200
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-neutral-700 mb-8 leading-relaxed'>
              "My daughter went from struggling with multiplication to calculating 3-digit numbers in her head. The improvement in just 6 months is remarkable!"
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg'>
                JL
              </div>
              <div>
                <h5 className='font-bold text-secondary'>James Liu</h5>
                <span className='text-sm text-neutral-500'>Parent of 8-year old</span>
              </div>
            </div>
          </div>

          {/* Testimonial 5 */}
          <div className='
            bg-cream 
            rounded-3xl 
            p-10 
            border border-neutral-200
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-neutral-700 mb-8 leading-relaxed'>
              "Best investment we've made in our child's education. The teachers are patient, the curriculum is structured, and the results speak for themselves."
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg'>
                RM
              </div>
              <div>
                <h5 className='font-bold text-secondary'>Rachel Martinez</h5>
                <span className='text-sm text-neutral-500'>Parent of 10-year old</span>
              </div>
            </div>
          </div>

          {/* Testimonial 6 */}
          <div className='
            bg-cream 
            rounded-3xl 
            p-10 
            border border-neutral-200
            hover:shadow-2xl 
            hover:-translate-y-2
            transition-all duration-300
          '>
            {/* Star Rating */}
            <div className='flex gap-1 text-primary mb-6'>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
              <span className='text-2xl'>★</span>
            </div>

            {/* Quote */}
            <p className='text-lg italic text-neutral-700 mb-8 leading-relaxed'>
              "The online classes are interactive and engaging. My shy son now actively participates and even helps his classmates with math problems!"
            </p>

            {/* Author */}
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg'>
                DK
              </div>
              <div>
                <h5 className='font-bold text-secondary'>David Kim</h5>
                <span className='text-sm text-neutral-500'>Parent of 9-year old</span>
              </div>
            </div>
          </div>

        </div>

        {/* CTA Section */}
        <div className='mt-16 text-center'>
          <p className='text-neutral-600 text-lg mb-6'>
            Join thousands of satisfied parents
          </p>
          <button className='
            bg-primary text-white 
            px-8 py-4 
            rounded-xl 
            font-bold text-lg 
            hover:scale-105 
            hover:brightness-110
            active:scale-95
            transition-all duration-300 
            shadow-xl shadow-primary/20
          '>
            Start Your Free Trial
          </button>
        </div>

      </div>
    </section>
  )
}

export default Testimonials