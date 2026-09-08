import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiActivity, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export const Education: React.FC = () => {
  const { education } = portfolioData;

  // Map indices to different icons for variance
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <FiBookOpen size={20} />;
      case 1: return <FiActivity size={20} />;
      default: return <FiMapPin size={20} />;
    }
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-black/40">
      
      {/* Background radial glow */}
      <div className="absolute top-[30%] left-[5%] w-80 h-80 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="section-kicker mb-3">
            Qualifications
          </h2>
          <h3 className="section-heading mb-4">
            Education Milestones
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="feature-card interactive-card p-6 flex flex-col items-start text-left relative overflow-hidden group hover:border-accent/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]"
            >
              {/* Decorative accent spotlight */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-accent/15 blur-xl group-hover:scale-125 transition-transform duration-500" />

              {/* Icon Capsule */}
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
                {getIcon(idx)}
              </div>

              {/* Period Tag */}
              <span className="font-mono text-xs text-slate-500 font-bold mb-2">
                {item.period}
              </span>

              {/* Title & Organization */}
              <h4 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">
                {item.degree}
              </h4>
              
              {item.branch && (
                <p className="text-xs text-slate-400 font-medium mb-3">
                  {item.branch}
                </p>
              )}

              <p className="text-sm font-semibold text-slate-300 mb-6">
                {item.institution}
              </p>

              {/* Score pill */}
              <div className="mt-auto px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-white font-semibold">
                {item.score}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
