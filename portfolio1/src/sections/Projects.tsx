import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';
import type { ProjectNode } from '../config/portfolioData';
import { ScrollReveal } from '../components/ScrollReveal';

// Custom 3D Tilt Card Component
const TiltCard: React.FC<{ project: ProjectNode; onSelect: () => void }> = ({ project, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position of mouse inside the card from center (normalized to -0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    // Set rotation angles
    setRotate({
      x: -mouseY * 20, // max tilt angle 20deg
      y: mouseX * 20,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: 'transform 0.1s ease-out, box-shadow 0.3s ease',
      }}
      className="interactive-card feature-card overflow-hidden group cursor-pointer hover:border-accent/40 hover:shadow-[0_0_32px_rgba(34,211,238,0.12)]"
    >
      {/* Project Image Panel */}
      <div className="relative w-full h-[220px] overflow-hidden rounded-t-[1.5rem]">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.85] group-hover:brightness-100"
        />
        {/* Technology badges overlay */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
          {project.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-xs text-[10px] font-mono text-slate-300 font-semibold border border-white/5">
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-xs text-[10px] font-mono text-accent font-semibold border border-white/5">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Project Card Info */}
      <div className="p-6 text-left">
        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors duration-200">
          {project.title}
        </h4>
        <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3 mb-6">
          {project.overview}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
          <button
            type="button"
            onClick={onSelect}
            className="text-xs text-accent font-mono font-bold flex items-center gap-1 hover:underline"
          >
            View Case Study <FiExternalLink size={13} />
          </button>

          <div className="flex items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
            {project.demo !== '#' && (
              <a
                href={project.demo}
                target="_self"
                onClick={(event) => event.stopPropagation()}
                aria-label={`Open ${project.title} live project`}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent px-3.5 py-2 text-[11px] font-bold text-white shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)]"
              >
                Open Project <FiExternalLink size={13} />
              </a>
            )}
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub Repository"
            >
              <FiGithub size={15} />
            </a>
            <a 
              href={project.demo} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors"
              aria-label="Live Demo Link"
            >
              <FiExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectNode | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-black/40">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-100px] w-80 h-80 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="section-kicker mb-3">
              Selected Works
            </h2>
            <h3 className="section-heading mb-4">
              Projects Workspace
            </h3>
            <div className="section-divider w-40" />
          </div>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.id} direction="up" delay={idx * 0.08} duration={0.65}>
              <TiltCard 
                project={project} 
                onSelect={() => setSelectedProject(project)}
              />
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Case Study Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/80 backdrop-blur-md p-2 sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 36, rotateX: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ type: 'spring', damping: 24, stiffness: 280, mass: 0.8 }}
              style={{ transformPerspective: 1200 }}
              className="feature-card scrollbar-thin my-2 sm:my-6 mx-auto w-full max-w-4xl h-[calc(100vh-1rem)] max-h-[calc(100vh-1rem)] sm:h-[calc(100vh-3rem)] sm:max-h-[calc(100vh-3rem)] overflow-y-auto overflow-x-hidden overscroll-contain rounded-2xl p-4 pb-8 sm:p-5 sm:pb-10 md:p-6 md:pb-12 text-left bg-slate-950 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors"
                aria-label="Close Modal"
              >
                <FiX size={18} />
              </button>

              {/* Case Study Headers */}
              <span className="inline-block px-3 py-1 rounded bg-accent/10 border border-accent/20 text-[11px] font-semibold text-accent font-mono mb-3">
                CASE STUDY &mdash; FEATURED
              </span>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pr-10">
                <motion.h3
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12, duration: 0.45, ease: 'easeOut' }}
                  className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-tight text-white"
                >
                  {selectedProject.title}
                </motion.h3>
                {selectedProject.demo !== '#' && (
                  <motion.a
                    href={selectedProject.demo}
                    target="_self"
                    onClick={(event) => event.stopPropagation()}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.35 }}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-3.5 py-2 text-[11px] font-bold text-white shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-transform hover:-translate-y-0.5"
                  >
                    Open Live Project <FiExternalLink size={14} />
                  </motion.a>
                )}
              </div>

              {/* Case Image Slider/Placeholder Banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.18, duration: 0.6, ease: 'easeOut' }}
                className="w-full h-[140px] sm:h-[175px] md:h-[220px] rounded-xl overflow-hidden mb-5 border border-white/5 relative"
              >
                <motion.img
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  onError={(event) => {
                    event.currentTarget.src = '/localservicehub-hero.png';
                  }}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, duration: 1.1, ease: 'easeOut' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-6">
                
                {/* Left side details */}
                <div className="md:col-span-3 space-y-4">
                  
                  {/* Overview */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-1.5">Overview</h4>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">{selectedProject.overview}</p>
                  </div>

                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-1.5">The Problem</h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed">{selectedProject.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-1.5">The Solution</h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed">{selectedProject.solution}</p>
                    </div>
                  </div>

                </div>

                {/* Right side specifications */}
                <div className="md:col-span-2 space-y-4">
                  
                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">Tech Specifications</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[11px] text-slate-300 font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="space-y-2 pt-1">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] font-bold font-mono transition-all flex items-center justify-center gap-2"
                    >
                      <FiGithub size={14} /> Repository Code
                    </a>
                    <a
                      href={selectedProject.demo}
                      target="_self"
                      onClick={(event) => {
                        event.preventDefault();
                        window.location.assign(selectedProject.demo);
                      }}
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-white text-[11px] font-bold font-mono transition-all flex items-center justify-center gap-2 shadow-glow-primary"
                    >
                      <FiExternalLink size={14} /> Launch Live Demo
                    </a>
                  </div>

                </div>

              </div>

              {/* Core Features list */}
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs uppercase tracking-wider font-bold text-slate-300 mb-3">Core Features Implemented</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <div key={feat} className="flex gap-3 items-start">
                      <FiCheckCircle size={14} className="text-accent shrink-0 mt-0.5" />
                      <span className="text-[11px] text-slate-400 font-sans leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
