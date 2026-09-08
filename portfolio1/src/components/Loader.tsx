import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Easing } from 'framer-motion';

interface LoaderProps {
  onLoadingComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Count animation
    const duration = 2.5; // seconds
    const intervalTime = 25; // ms
    const step = 100 / ((duration * 1000) / intervalTime);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsDone(true);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isDone) {
      // Small delay before transition out
      const timeout = setTimeout(() => {
        onLoadingComplete();
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [isDone, onLoadingComplete]);

  // Morphing SVG paths for luxury visual effect
  const morphTransition = { duration: 1.5, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as Easing };
  const pathVariants = {
    start: {
      d: "M 50 10 L 90 90 L 10 90 Z",
      transition: morphTransition
    },
    middle: {
      d: "M 10 10 L 90 10 L 90 90 L 10 90 Z",
      transition: morphTransition
    },
    end: {
      d: "M 50 10 Q 90 30 90 90 Q 50 70 10 90 Q 10 30 50 10 Z",
      transition: morphTransition
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black select-none overflow-hidden">
      {/* Background meteor overlay */}
      <div className="absolute inset-0 bg-luxury-dark opacity-90" />

      {/* Floating radial glow backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Morphing Logo Shield */}
        <div className="relative w-28 h-28 mb-8">
          <svg className="w-full h-full text-accent drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
            <motion.path
              variants={pathVariants}
              initial="start"
              animate={progress < 35 ? "start" : progress < 70 ? "middle" : "end"}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-sans font-bold text-xl tracking-wider text-white">
            D
          </div>
        </div>

        {/* Text Loader */}
        <h2 className="text-sm uppercase tracking-[0.3em] font-sans font-medium text-slate-400 mb-2">
          Initializing Digital Space
        </h2>

        {/* Progress bar container */}
        <div className="w-64 h-[2px] bg-slate-800 rounded-full overflow-hidden relative mb-4">
          <div 
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-primary via-secondary to-accent transition-all ease-out duration-150 shadow-[0_0_8px_#06B6D4]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="font-mono text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};
