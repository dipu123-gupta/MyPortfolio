import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiArrowRight } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export const Blogs: React.FC = () => {
  const { blogs } = portfolioData;

  return (
    <section id="blogs" className="py-24 relative overflow-hidden bg-black/40">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="section-kicker mb-3">
            Publications
          </h2>
          <h3 className="section-heading mb-4">
            Recent Blog Posts
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((post, idx) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="feature-card p-6 text-left flex flex-col hover:border-accent/40 transition-all group"
            >
              {/* Image category cover preview */}
              <div className="w-full h-[150px] rounded-xl overflow-hidden mb-6 relative border border-white/5 bg-slate-900 flex items-center justify-center text-slate-700">
                <FiBookOpen size={40} className="group-hover:text-accent transition-colors group-hover:scale-110 duration-300" />
                
                {/* Category Pill */}
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-accent/15 border border-accent/20 text-[10px] font-mono text-accent font-bold">
                  {post.category}
                </span>
              </div>

              {/* Meta details (Date + Read Time) */}
              <div className="flex items-center gap-4 text-[10px] font-mono font-bold text-slate-500 mb-3">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              {/* Title & summary */}
              <h4 className="text-base font-bold text-white mb-2 line-clamp-2 group-hover:text-accent transition-colors duration-200">
                {post.title}
              </h4>
              <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3 mb-6">
                {post.summary}
              </p>

              {/* Read button */}
              <a
                href={post.link}
                className="mt-auto text-[10px] font-bold font-sans uppercase tracking-widest text-slate-300 group-hover:text-accent transition-colors flex items-center gap-1 hover:underline"
              >
                Read Article <FiArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
