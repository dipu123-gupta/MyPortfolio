import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col justify-center items-center relative overflow-hidden select-none p-6">

      {/* Background aurora spots */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[130px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-secondary/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Main Container */}
      <div className="relative z-10 text-center flex flex-col items-center">

        {/* Animated Neon 404 Header */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-8xl md:text-9xl font-extrabold font-mono tracking-tighter bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(124,58,237,0.4)] mb-4"
        >
          404
        </motion.h1>

        {/* Subtitle */}
        <h2 className="text-xl md:text-2xl font-bold font-sans text-white uppercase tracking-wider mb-2">
          Dimension Lost
        </h2>

        {/* Message description */}
        <p className="text-sm text-slate-400 font-sans leading-relaxed max-w-md mb-8">
          The requested coordinate endpoint is not active or has been shifted outside this digital portfolio space.
        </p>

        {/* Go back CTA */}
        <a
          href="/"
          className="group px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-bold flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-95 shadow-glow-primary hover:shadow-glow-accent"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Return to Base Station
        </a>

      </div>
    </div>
  );
};
export default NotFound;
