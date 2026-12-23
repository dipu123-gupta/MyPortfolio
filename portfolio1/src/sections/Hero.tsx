import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiMessageSquare,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";
import { ThreeHeroScene } from "../components/ThreeHeroScene";

interface HeroProps {
  onNavClick: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavClick }) => {
  // const { name, titles, resumeUrl, profileImage } = portfolioData.personalInfo;
  const { titles, resumeUrl, profileImage } = portfolioData.personalInfo;

  // Custom typewriter state
  const [titleIdx, setTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeWord = titles[titleIdx];
    let timer: number;

    const handleType = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText((prev) => activeWord.substring(0, prev.length + 1));

        // Pause at completion
        if (currentText === activeWord) {
          timer = setTimeout(() => setIsDeleting(true), 1600);
          return;
        }

        timer = setTimeout(handleType, 75);
      } else {
        // Deleting characters
        setCurrentText((prev) => activeWord.substring(0, prev.length - 1));

        // Go to next word
        if (currentText === "") {
          setIsDeleting(false);
          setTitleIdx((prev) => (prev + 1) % titles.length);
          timer = setTimeout(handleType, 200);
          return;
        }

        timer = setTimeout(handleType, 40);
      }
    };

    timer = setTimeout(handleType, 60);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIdx, titles]);

  return (
    <section
      id="home"
      className="reference-hero relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* ThreeJS WebGL Interactive Canvas */}
      <ThreeHeroScene />

      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      {/* Hero Content Shell */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
        {/* Texts Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col text-left"
        >
          {/* Welcome Tag with neon dot */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-primary/20 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300 mb-6 self-start shadow-[0_0_20px_rgba(124,58,237,0.12)] backdrop-blur-sm">
            <span className="neon-dot" />
            Welcome to my universe
          </div>

          {/* Name Display */}
          {/* <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] mb-4 font-sans leading-[0.92]">
            <span className="block text-slate-100">{name.split(' ')[0]}</span>
            <span className="block bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.15)]">
              {name.split(' ').slice(1).join(' ')}
            </span>
          </h1> */}

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 font-sans">
            <span className="block text-slate-100">Dipu</span>

            <span className="block bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-transparent">
              Kumar Gupta
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-3">
            Full Stack Developer & MERN Stack Developer
          </h2>

          {/* Typewriter Title */}
          <div className="h-10 sm:h-12 flex items-center mb-6 font-mono text-xl sm:text-2xl font-medium text-slate-300">
            <span className="mr-2 text-slate-400">&gt;</span>
            <span className="text-gradient-primary font-semibold relative">
              {currentText}
              <span className="typewriter-caret" />
            </span>
          </div>

          {/* Short Bio */}
          {/* <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed max-w-lg mb-8">
            Building digital experiences that make a difference through scalable
            products, clean architecture, and meaningful user-first design.
          </p> */}

          <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed max-w-lg mb-8">
            I am Dipu Kumar Gupta, a Full Stack MERN Developer from Motihari,
            Bihar, India, and a B.Tech Computer Science Engineering graduate. I
            specialize in React.js, Node.js, Express.js, MongoDB, Java,
            JavaScript, REST APIs and responsive web application development.
          </p>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => onNavClick("projects")}
              className="group relative px-6 py-3 rounded-full text-white text-sm font-bold shadow-[0_0_24px_rgba(124,58,237,0.35)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-2 overflow-hidden border border-white/10"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.95), rgba(59,130,246,0.92), rgba(34,211,238,0.9))",
                backgroundSize: "200% 200%",
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects Workspace
                <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
              </span>
              <span className="absolute inset-0 shimmer" />
            </button>

            <a
              href={resumeUrl}
              className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white hover:text-cyan-200 text-sm font-semibold transition-all duration-300 flex items-center gap-2"
            >
              <FiDownload /> Resume
            </a>

            <button
              onClick={() => onNavClick("contact")}
              className="px-5 py-3 rounded-full border border-white/5 bg-transparent text-slate-300 hover:text-white text-sm font-semibold transition-colors flex items-center gap-1.5"
            >
              <FiMessageSquare /> Get in Touch
            </button>
          </div>

          {/* Direct Social Links */}
          <div className="flex gap-5 mt-10 text-slate-400">
            <a
              href="https://github.com/dipu123-gupta"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-200 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <FiGithub size={16} /> GitHub
            </a>
            <span className="text-white/10">|</span>
            <a
              href="https://linkedin.com/in/dipu-kumar-gupta-38327b295"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-200 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <FiLinkedin size={16} /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Profile Card Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center lg:justify-end"
        >
          {/* Glassmorphic visual card with animated border */}
          <div className="animated-border feature-card rounded-[28px] p-[2px] w-[290px] sm:w-[340px] relative group shadow-[0_0_40px_rgba(124,58,237,0.15)]">
            <div className="rounded-[26px] p-6 w-full relative overflow-hidden border border-white/10 bg-slate-950/55 group-hover:border-accent/20 hover:shadow-[0_0_28px_rgba(34,211,238,0.12)] transition-all duration-500">
              {/* Soft decorative background circles */}
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-accent/20 blur-xl group-hover:scale-125 transition-all duration-500" />
              <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-secondary/20 blur-xl group-hover:scale-125 transition-all duration-500" />

              <div className="w-full h-[260px] sm:h-[300px] rounded-2xl overflow-hidden mb-6 relative">
                <img
                  src={profileImage}
                  alt="Dipu Kumar Gupta - Full Stack MERN Developer"
                  width={340}
                  height={300}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                />
                {/* Overlay styling */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                {/* Neon bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-accent to-secondary" />
              </div>

              <div className="text-left">
                <h3 className="font-sans font-bold text-lg text-white mb-1 tracking-tight">
                  Dipu Kumar Gupta
                </h3>
                <p className="text-xs text-gradient-primary font-mono mb-3 uppercase tracking-[0.14em]">
                  B.Tech Computer Science Engineering
                </p>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Specialized in React, Node, Express, MongoDB, and highly
                  scalable web systems.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => onNavClick("about")}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="hero-scroll-cue"
        aria-label="Scroll to About section"
      >
        <span>Scroll to explore</span>
        <span className="hero-scroll-line" />
      </motion.button>
    </section>
  );
};
