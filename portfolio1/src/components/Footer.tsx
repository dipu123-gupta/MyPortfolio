import React from "react";
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
} from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    onNavClick("home");
  };

  const githubUrl =
    portfolioData.socialHub.find((s) => s.platform === "GitHub")?.url || "#";
  const linkedinUrl =
    portfolioData.socialHub.find((s) => s.platform === "LinkedIn")?.url || "#";
  const instagramUrl =
    portfolioData.socialHub.find((s) => s.platform === "Instagram")?.url || "#";

  return (
    <footer className="relative w-full bg-black/90 border-t border-white/5 pt-16 pb-8 overflow-hidden z-10">
      {/* Wave SVG Animation Layer */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-[200%] h-[40px] text-white/5"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,10 500,70 C650,120 820,40 900,90 C1020,130 1150,30 1200,90 L1200,120 L0,120 Z"
            fill="currentColor"
            className="animate-pulse-glow"
            style={{ animationDuration: "10s" }}
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div className="text-left">
            <div className="flex items-center gap-2 mb-4 font-sans text-xl font-bold tracking-wider text-white">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-sm font-bold shadow-glow-primary">
                D
              </span>
              <span>Dipu Kumar Gupta</span>
            </div>
            <p className="text-sm text-slate-400 font-sans leading-relaxed">
              Full Stack Developer and Software Engineer building secure,
              scalable, and user-focused web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col md:items-center text-left">
            <div>
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4">
                Quick Links
              </h4>
              {/* <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavClick('about')} className="text-sm text-slate-400 hover:text-accent transition-colors">
                    About Me
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavClick('projects')} className="text-sm text-slate-400 hover:text-accent transition-colors">
                    Projects Workspace
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavClick('journey')} className="text-sm text-slate-400 hover:text-accent transition-colors">
                    Career Journey
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavClick('contact')} className="text-sm text-slate-400 hover:text-accent transition-colors">
                    Contact Channel
                  </button>
                </li>
              </ul> */}

              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-sm text-slate-400 hover:text-accent"
                  >
                    About Dipu Kumar Gupta
                  </a>
                </li>

                <li>
                  <a
                    href="#projects"
                    className="text-sm text-slate-400 hover:text-accent"
                  >
                    MERN Stack Projects
                  </a>
                </li>

                <li>
                  <a
                    href="#skills"
                    className="text-sm text-slate-400 hover:text-accent"
                  >
                    Technical Skills
                  </a>
                </li>

                <li>
                  <a
                    href="#education"
                    className="text-sm text-slate-400 hover:text-accent"
                  >
                    Education
                  </a>
                </li>

                <li>
                  <a
                    href="#contact"
                    className="text-sm text-slate-400 hover:text-accent"
                  >
                    Contact Me
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Socials Connection */}
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4">
              Let's Connect
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-accent hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <FiGithub size={18} />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-accent hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-accent hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <FiInstagram size={18} />
              </a>
              <a
                href={`mailto:${portfolioData.personalInfo.email}`}
                className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-accent hover:bg-white/10 transition-all hover:-translate-y-1"
              >
                <FiMail size={18} />
              </a>
            </div>
            <p className="text-xs text-slate-500 font-mono">
              Direct Contact: {portfolioData.personalInfo.email}
            </p>
          </div>
        </div>

        {/* Separator */}
        <div className="h-[1px] bg-white/5 mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono">
            &copy; {currentYear} Dipu Kumar Gupta. All Rights Reserved. Built
            with React, Vite & Tailwind.
          </p>

          {/* Back to top button */}
          <button
            onClick={handleBackToTop}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-accent transition-colors focus:outline-none"
          >
            Back To Top <FiArrowUp className="animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
};
