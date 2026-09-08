import React from 'react';
import { motion } from 'framer-motion';
import { FiFolderPlus, FiAward, FiZap, FiGitBranch, FiLayout, FiLock } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export const Achievements: React.FC = () => {
  const { achievements } = portfolioData;

  // Dynamically resolve icon names to react-icons components
  const renderIcon = (name: string) => {
    switch (name) {
      case 'FiFolderPlus': return <FiFolderPlus size={22} className="text-primary-light" />;
      case 'FiAward': return <FiAward size={22} className="text-accent-light" />;
      case 'FiZap': return <FiZap size={22} className="text-secondary-light" />;
      case 'FiGitBranch': return <FiGitBranch size={22} className="text-primary-light" />;
      case 'FiLayout': return <FiLayout size={22} className="text-accent-light" />;
      default: return <FiLock size={22} className="text-secondary-light" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-black">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="section-kicker mb-3">
            Recognitions
          </h2>
          <h3 className="section-heading mb-4">
            Key Achievements
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="interactive-card feature-card p-6 text-left relative overflow-hidden group hover:border-primary/40 hover:-translate-y-1 hover:shadow-glow-primary"
            >
              {/* Highlight spotlight */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary/10 blur-xl group-hover:scale-125 transition-transform duration-500" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                {renderIcon(item.iconName)}
              </div>

              {/* Title & Desc */}
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors duration-200">
                {item.title}
              </h4>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
