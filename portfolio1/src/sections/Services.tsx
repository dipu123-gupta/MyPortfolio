import React from 'react';
import { motion } from 'framer-motion';
import { FiMonitor, FiServer, FiLayers, FiCode, FiStar, FiTablet, FiCpu } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';
import { QATerminal } from '../components/QATerminal';

export const Services: React.FC = () => {
  const { services } = portfolioData;

  const renderIcon = (name: string) => {
    switch (name) {
      case 'FiMonitor': return <FiMonitor size={22} className="text-accent" />;
      case 'FiServer': return <FiServer size={22} className="text-secondary" />;
      case 'FiLayers': return <FiLayers size={22} className="text-accent" />;
      case 'FiCode': return <FiCode size={22} className="text-primary" />;
      case 'FiStar': return <FiStar size={22} className="text-accent" />;
      case 'FiCpu': return <FiCpu size={22} className="text-secondary" />;
      default: return <FiTablet size={22} className="text-secondary" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-black/40">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="section-kicker mb-3">
            Services
          </h2>
          <h3 className="section-heading mb-4">
            Core Capabilities
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="feature-card p-6 text-left relative overflow-hidden group hover:border-accent/40 hover:-translate-y-1 hover:shadow-glow-accent"
            >
              {/* Decorative accent spotlight */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-accent/10 blur-xl group-hover:scale-125 transition-transform duration-500" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                {renderIcon(svc.iconName)}
              </div>

              {/* Title & Desc */}
              <h4 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors duration-200">
                {svc.title}
              </h4>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                {svc.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* QA Diagnostic Interactive Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mt-12"
        >
          <div className="text-center mb-8">
            <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
              Interactive Diagnostics
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 font-sans max-w-xl mx-auto">
              Simulate full-stack backend endpoint health diagnostics, database verification, and QA automation sweeps live on this console.
            </p>
          </div>
          <QATerminal />
        </motion.div>

      </div>
    </section>
  );
};
