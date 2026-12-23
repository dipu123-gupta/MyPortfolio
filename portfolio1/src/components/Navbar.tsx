import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiGithub,
  FiLinkedin,
  FiDownload,
} from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Core navigation items displayed on desktop
  const primaryLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Journey", id: "journey" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  // Full list of sections for hamburger menu
  const allLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Journey", id: "journey" },
    { label: "Education", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Achievements", id: "achievements" },
    { label: "Certificates", id: "certificates" },
    { label: "Gallery", id: "gallery" },
    { label: "Services", id: "services" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Social Hub", id: "social-hub" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initialize Theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const handleLinkClick = (id: string) => {
    setIsMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        className={`fixed top-1 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-glass"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="navbar-shell max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick("home")}
            className="flex min-w-0 items-center gap-2 group font-sans text-xl font-extrabold tracking-tight text-white"
          >
            <img
              src={portfolioData.personalInfo.profileImage}
              alt="Dipu Kumar Gupta"
              className="h-9 w-9 shrink-0 rounded-xl border border-accent/40 object-cover shadow-glow-primary transition-transform duration-300 group-hover:scale-110"
            />
            <span className="hidden sm:block truncate bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent group-hover:to-accent transition-colors duration-300">
              Dipu Kumar Gupta
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
            {primaryLinks.map((link) => (
              // <button
              //   key={link.id}
              //   onClick={() => handleLinkClick(link.id)}
              //   className={`relative rounded-full px-3.5 py-2 font-sans text-xs font-semibold tracking-wide transition-all duration-300 ${
              //     activeSection === link.id
              //       ? 'bg-white/10 text-white shadow-[0_0_18px_rgba(34,211,238,0.1)]'
              //       : 'text-slate-400 hover:bg-white/5 hover:text-white'
              //   }`}
              // >
              //   {link.label}
              //   {activeSection === link.id && (
              //     <motion.span
              //       layoutId="activeTab"
              //       className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_#06B6D4]"
              //       transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              //     />
              //   )}
              // </button>
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState(null, "", `#${link.id}`);
                  handleLinkClick(link.id);
                }}
                aria-current={
                  activeSection === link.id ? "location" : undefined
                }
                className={`relative rounded-full px-3.5 py-2 font-sans text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeSection === link.id
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}

                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-accent"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Actions (Socials + Theme Toggle + Hamburguer) */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Github Link */}
            <a
              href="https://github.com/dipu123-gupta"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <FiGithub size={18} />
            </a>

            {/* LinkedIn Link */}
            <a
              href="https://linkedin.com/in/dipu-kumar-gupta-38327b295"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={18} />
            </a>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors duration-200"
              aria-label="Toggle Theme Mode"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* Resume Button */}
            <a
              href={portfolioData.personalInfo.resumeUrl}
              className="hidden md:flex items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.04] px-4 py-2 text-xs font-semibold text-accent hover:bg-accent/10 hover:border-accent hover:shadow-glow-accent transition-all duration-300"
            >
              <FiDownload size={13} />
              Resume
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden rounded-full p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors duration-200"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl flex flex-col justify-center items-center overflow-y-auto pt-24 pb-8"
          >
            <nav className="flex flex-col items-center gap-6">
              {allLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState(null, "", `#${link.id}`);
                    handleLinkClick(link.id);
                  }}
                  className={`font-sans text-xl font-bold tracking-widest uppercase cursor-pointer transition-colors duration-200 ${
                    activeSection === link.id
                      ? "text-accent drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Mobile social links */}
            <div className="flex gap-6 mt-12">
              <a
                href="https://github.com/dipu123-gupta"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                <FiGithub size={20} />
              </a>
              <a
                href="https://linkedin.com/in/dipu-kumar-gupta-38327b295"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                <FiLinkedin size={20} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
