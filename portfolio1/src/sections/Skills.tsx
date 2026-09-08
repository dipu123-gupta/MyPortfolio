import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../config/portfolioData';

// Circular progress component for core highlights
const CircularSkill: React.FC<{ name: string; percentage: number; delay?: number }> = ({ name, percentage, delay = 0 }) => {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* SVG Background and progress ring */}
        <svg className="w-full h-full transform -rotate-95">
          <circle
            cx="48"
            cy="48"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="6"
            fill="transparent"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            className="stroke-accent"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute font-mono text-sm font-bold text-white">
          {percentage}%
        </span>
      </div>
      <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider mt-2">{name}</span>
    </div>
  );
};

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  // Key highlights to render in circular layout
  const highlights = [
    { name: 'React.js', percentage: 90 },
    { name: 'Node.js', percentage: 88 },
    { name: 'MongoDB', percentage: 85 },
    { name: 'TypeScript', percentage: 85 },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black">
      
      {/* Background spotlights */}
      <div className="absolute top-[40%] right-[-100px] w-72 h-72 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-100px] w-72 h-72 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="section-kicker mb-3">
            My Arsenal
          </h2>
          <h3 className="section-heading mb-4">
            Technical Competencies
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Circular Skills Row */}
        <div className="animated-border-always flex flex-wrap items-center justify-center gap-12 mb-20 bg-white/[0.02] border border-white/5 p-8 rounded-[28px] shadow-[0_0_30px_rgba(124,58,237,0.1)]">
          {highlights.map((item, index) => (
            <CircularSkill 
              key={item.name} 
              name={item.name} 
              percentage={item.percentage} 
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="feature-card shimmer p-6 text-left hover:border-secondary/30 hover:shadow-[0_0_30px_rgba(124,58,237,0.12)] transition-all duration-300"
            >
              <h4 className="text-lg font-bold text-white mb-6 border-b border-white/5 pb-3 text-gradient-primary tracking-tight">
                {category.title}
              </h4>
              
              <div className="space-y-5">
                {category.skills.map((skill, si) => (
                  <div key={skill.name} className="group">
                    
                    {/* Name + Percentage labels */}
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors duration-200">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-accent font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden relative">
                      <motion.div
                        className="absolute left-0 top-0 bottom-0 rounded-full"
                        style={{
                          background: si % 3 === 0
                            ? 'linear-gradient(90deg, #2563EB, #7C3AED)'
                            : si % 3 === 1
                            ? 'linear-gradient(90deg, #7C3AED, #06B6D4)'
                            : 'linear-gradient(90deg, #06B6D4, #D946EF)',
                          boxShadow: '0 0 8px rgba(6,182,212,0.4)',
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: si * 0.05 }}
                      />
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
