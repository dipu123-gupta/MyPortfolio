import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export const Testimonials: React.FC = () => {
  const { testimonials } = portfolioData;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Autoplay ticker
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-black">
      
      {/* Background spotlights */}
      <div className="absolute top-[30%] left-[-100px] w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-secondary mb-2">
            Endorsements
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Client Testimonials
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[220px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            {testimonials.map((test, idx) => {
              if (idx !== currentIndex) return null;

              return (
                <motion.div
                  key={test.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-2xl p-8 md:p-10 border border-white/10 text-center flex flex-col items-center bg-slate-950 relative w-full"
                >
                  {/* Decorative quotes */}
                  <span className="absolute top-6 left-8 font-serif text-7xl text-slate-800 pointer-events-none select-none">
                    &ldquo;
                  </span>
                  
                  {/* Avatar Photo */}
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-white/15 mb-4 shrink-0 shadow-glow-primary">
                    <img 
                      src={test.avatar} 
                      alt={test.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Message */}
                  <p className="text-sm sm:text-base text-slate-300 font-sans italic leading-relaxed mb-6 max-w-2xl relative z-10">
                    {test.message}
                  </p>

                  {/* Client Info */}
                  <h4 className="text-base font-bold text-white mb-0.5">
                    {test.name}
                  </h4>
                  <span className="text-xs font-mono text-accent font-semibold">
                    {test.role}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Left Arrow Navigation */}
          <button
            onClick={handlePrev}
            className="absolute left-2 md:left-[-60px] p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all focus:outline-none z-20"
            aria-label="Previous Testimonial"
          >
            <FiChevronLeft size={18} />
          </button>

          {/* Right Arrow Navigation */}
          <button
            onClick={handleNext}
            className="absolute right-2 md:right-[-60px] p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all focus:outline-none z-20"
            aria-label="Next Testimonial"
          >
            <FiChevronRight size={18} />
          </button>

        </div>

        {/* Carousel Indicators Dots */}
        <div className="flex gap-2 justify-center mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'bg-secondary w-5 shadow-[0_0_5px_#7C3AED]' 
                  : 'bg-slate-700'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
