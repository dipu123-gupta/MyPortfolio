import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { FiBookOpen, FiMapPin, FiCompass, FiCpu } from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";
import { ScrollReveal } from "../components/ScrollReveal";

// Custom lightweight CountUp component for React 19
const CountUp: React.FC<{
  end: number;
  duration?: number;
  suffix?: string;
}> = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        countRef.current = Math.floor(end * progress);
        setCount(countRef.current);
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, isInView]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => {
  const {
    bio,
    careerObjective,
    degree,
    branch,
    cgpa,
    location,
    languages,
    interests,
    stats,
    profileImage,
  } = portfolioData.personalInfo;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-black/40">
      {/* Decorative Blur Background Spot */}
      <div className="absolute top-[40%] left-[-100px] w-64 h-64 rounded-full bg-secondary/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center mb-16 text-center">
            {/* <h2 className="section-kicker mb-3">
              Who I Am
            </h2>
            <h3 className="section-heading mb-4">
              About Dipu Kumar Gupta
            </h3> */}

            <p className="section-kicker mb-3">Who I Am</p>

            <h2 className="section-heading mb-4">About Dipu Kumar Gupta</h2>
            <div className="section-divider w-40" />
          </div>
        </ScrollReveal>

        {/* Layout Grid */}
        <ScrollReveal direction="up" delay={0.15}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Photos/Visual Column (4 cols - hidden on mobile/tablet) */}
            <div className="hidden lg:flex lg:col-span-4 justify-center">
              <div className="relative group">
                {/* Outer glow ring */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary via-secondary to-accent rounded-2xl opacity-40 blur-lg group-hover:opacity-75 transition-opacity duration-500" />

                {/* Image Frame */}
                <div className="relative glass-card p-2 rounded-[28px] border border-white/10 w-[280px] sm:w-[320px] aspect-square overflow-hidden bg-slate-900 shadow-[0_0_30px_rgba(124,58,237,0.18)]">
                  <img
                    src={profileImage}
                    alt="Dipu Kumar Professional Photo"
                    className="w-full h-full object-cover rounded-[22px] filter grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Biography and Info Column (8 cols desktop, full width mobile) */}
            <div className="lg:col-span-8 flex flex-col text-left">
              <h4 className="text-xl font-bold text-white mb-3 tracking-tight">
                Professional Biography
              </h4>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed mb-6 section-copy">
                {bio}
              </p>

              <h4 className="text-xl font-bold text-white mb-3 tracking-tight">
                Career Journey
              </h4>
              <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed mb-8 section-copy">
                {careerObjective}
              </p>

              {/* Quick Details Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {/* Degree */}
                <div className="stat-card shimmer flex gap-4 p-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-light shrink-0">
                    <FiBookOpen size={18} />
                  </div>
                  <div>
                    <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      Education
                    </h5>
                    <p className="text-sm text-slate-200 font-semibold">
                      {degree}
                    </p>
                    <p className="text-xs text-slate-400">
                      {branch} (CGPA: {cgpa})
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="stat-card shimmer flex gap-4 p-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                    <FiMapPin size={18} />
                  </div>
                  <div>
                    <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      Location
                    </h5>
                    <p className="text-sm text-slate-200 font-semibold">
                      {location}
                    </p>
                    <p className="text-xs text-slate-400">Bihar, India</p>
                  </div>
                </div>

                {/* Languages */}
                <div className="stat-card shimmer flex gap-4 p-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary-light shrink-0">
                    <FiCompass size={18} />
                  </div>
                  <div>
                    <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      Languages
                    </h5>
                    <p className="text-sm text-slate-200 font-semibold">
                      {languages.join(", ")}
                    </p>
                  </div>
                </div>

                {/* Core Interests */}
                <div className="stat-card shimmer flex gap-4 p-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                    <FiCpu size={18} />
                  </div>
                  <div>
                    <h5 className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      Interests
                    </h5>
                    <p
                      className="text-sm text-slate-200 font-semibold truncate max-w-[200px]"
                      title={interests.join(", ")}
                    >
                      {interests.slice(0, 3).join(", ")}...
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Counter Statistics Dashboard */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5 mt-16 border-t border-white/5 pt-12">
            <div className="animated-border feature-card flex flex-col items-center p-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 shimmer">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-primary font-mono mb-2">
                <CountUp end={stats.projectsCount} />
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                Projects Built
              </span>
            </div>

            <div className="animated-border feature-card flex flex-col items-center p-4 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 shimmer">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-primary font-mono mb-2">
                <CountUp end={stats.experienceMonths} suffix="m" />
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                Experience
              </span>
            </div>

            <div className="animated-border feature-card flex flex-col items-center p-4 hover:border-secondary/30 hover:bg-secondary/5 transition-all duration-300 shimmer">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-primary font-mono mb-2">
                <CountUp end={stats.skillsCount} />
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                Tech Skills
              </span>
            </div>

            <div className="animated-border feature-card flex flex-col items-center p-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 shimmer">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-primary font-mono mb-2">
                <CountUp end={stats.certificatesCount} />
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                Certificates
              </span>
            </div>

            <div className="col-span-2 md:col-span-1 animated-border feature-card flex flex-col items-center p-4 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 shimmer">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-primary font-mono mb-2">
                <CountUp end={stats.codingHours} suffix="+" />
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                Coding Hours
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
