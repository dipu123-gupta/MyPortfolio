import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export const Journey: React.FC = () => {
  const { journey } = portfolioData;

  // Dynamically map technology tags to give journey nodes a premium resume appearance
  const getTechTags = (year: string) => {
    switch (year) {
      case '2022':
        return ['Java Development', 'OOPS Concepts', 'Algorithmic Logic', 'Data Structures'];
      case '2023':
        return ['HTML5 & CSS3', 'JavaScript ES6', 'SQL Databases', 'Responsive Web Design'];
      case '2024':
        return ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Asynchronous JS'];
      case '2025':
        return ['REST API Architecture', 'Role-Based Authentication', 'LMS Platforms', 'Geolocation APIs'];
      case '2026':
        return ['B.Tech CSE Graduation', 'Enterprise Coding Patterns', 'Software Quality Assurance', 'Deployment & CI/CD'];
      default:
        return ['Software Engineering', 'Full Stack Development'];
    }
  };

  // Get index specific icons for visual diversity
  const getStepIcon = (index: number) => {
    if (index === 0) return <FiPlay size={14} className="text-accent" />;
    if (index === journey.length - 1) return <FiBriefcase size={14} className="text-secondary" />;
    return <FiBookOpen size={14} className="text-primary-light" />;
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-black/50">
      {/* Background radial soft spots */}
      <div className="absolute top-[20%] left-[-120px] w-96 h-96 rounded-full bg-primary/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-120px] w-96 h-96 rounded-full bg-accent/5 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-20 text-center">
          <h2 className="section-kicker mb-3">
            Timeline
          </h2>
          <h3 className="section-heading mb-4">
            My Engineering Journey
          </h3>
          <div className="section-divider w-40" />
          <p className="text-slate-500 text-sm mt-4 max-w-lg leading-relaxed">
            Academic milestones, technical specialization phases, and end-to-end full stack application development checkpoints.
          </p>
        </div>

        {/* Milestone Steps Timeline Grid */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Track Line */}
          <div className="absolute left-[15px] sm:left-[23px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent opacity-30" />
          
          <div className="space-y-12">
            {journey.map((node, index) => {
              const tags = getTechTags(node.year);
              const sequenceNum = String(index + 1).padStart(2, '0');

              return (
                <motion.div
                  key={node.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                  className="relative group pl-8 sm:pl-12"
                >
                  {/* Timeline Node Dot Circle */}
                  <div className="absolute left-[4px] sm:left-[12px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center z-20 group-hover:border-accent group-hover:shadow-[0_0_8px_rgba(6,182,212,0.6)] transition-all duration-300">
                    {getStepIcon(index)}
                  </div>

                  {/* Main Event Card Structure */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left: Large Milestone Badge (3 cols) */}
                    <div className="lg:col-span-3 flex lg:flex-col items-baseline lg:items-start gap-3">
                      <span className="text-4xl font-extrabold font-mono text-gradient-primary tracking-tight">
                        {sequenceNum}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold font-mono text-accent">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        {node.year}
                      </div>
                    </div>

                    {/* Right: Glassmorphic Details Card (9 cols) */}
                    <div className="lg:col-span-9 feature-card p-6 group-hover:border-accent/20 group-hover:shadow-glow-primary transition-all duration-500 relative overflow-hidden">
                      {/* Top diagonal shimmer on hover */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                      <div className="mb-4">
                        <h4 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">
                          {node.title}
                        </h4>
                        <p className="text-xs text-secondary-light font-semibold uppercase tracking-wider font-mono">
                          {node.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-slate-400 font-sans leading-relaxed mb-6">
                        {node.description}
                      </p>

                      {/* Associated Skill Badges Grid */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="tech-pill group-hover:border-accent/20 group-hover:text-white transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
