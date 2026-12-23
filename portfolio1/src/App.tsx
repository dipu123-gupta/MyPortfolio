import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Lenis from "lenis";

// Layout & Core components
import { Loader } from "./components/Loader";
import { CustomCursor } from "./components/CustomCursor";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Sections
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Journey } from "./sections/Journey";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Achievements } from "./sections/Achievements";
import { Certificates } from "./sections/Certificates";
import { Gallery } from "./sections/Gallery";
import { GitHub } from "./sections/GitHub";
import { SocialMediaHub } from "./sections/SocialMediaHub";
import { Services } from "./sections/Services";
import { Testimonials } from "./sections/Testimonials";

import { Contact } from "./sections/Contact";

// Pages
import { NotFound } from "./pages/NotFound";

// Inner container mapping all sections in scroll order
const PortfolioShell: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis scroll
  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential curve
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    let frameId: number;

    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isLoading]);

  // ScrollSpy trigger
  useEffect(() => {
    if (isLoading) return;

    const handleScrollSpy = () => {
      const sections = [
        "home",
        "about",
        "journey",
        "education",
        "skills",
        "projects",
        "achievements",
        "certificates",
        "gallery",
        "github",
        "social-hub",
        "services",
        "testimonials",
        "contact",
      ];

      const scrollPosition = window.scrollY + 180; // offset for triggers

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [isLoading]);

  // const handleNavClick = (sectionId: string) => {
  //   const el = document.getElementById(sectionId);
  //   if (el && lenisRef.current) {
  //     lenisRef.current.scrollTo(el, { offset: -70 });
  //   }
  // };

  // return (
  //   <>
  //     {isLoading ? (
  //       <Loader onLoadingComplete={() => setIsLoading(false)} />
  //     ) : (
  //       <div className="cosmic-shell relative min-h-screen bg-black text-slate-100 flex flex-col antialiased selection:bg-accent/30 selection:text-white">

  //         {/* Top Scrolling glowing progress indicator */}
  //         <ScrollProgress />

  //         {/* Canvas particle background effects */}
  //         <BackgroundEffects />

  //         {/* Mouse follow animated helper dots */}
  //         <CustomCursor />

  //         {/* Global Navbar */}
  //         <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

  //         {/* Sections stack */}
  //         <main className="flex-grow">
  //           <Hero onNavClick={handleNavClick} />
  //           <About />
  //           <Journey />
  //           <Education />
  //           <Skills />
  //           <Projects />
  //           <Achievements />
  //           <Certificates />
  //           <Gallery />
  //           <GitHub />
  //           <SocialMediaHub />
  //           <Services />
  //           <Testimonials />

  //           <Contact />
  //         </main>

  //         {/* Global Footer */}
  //         <Footer onNavClick={handleNavClick} />

  //       </div>
  //     )}
  //   </>
  // );

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);

    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: -70,
      });
    } else {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <>
      {isLoading && <Loader onLoadingComplete={() => setIsLoading(false)} />}

      <div className="cosmic-shell relative min-h-screen bg-black text-slate-100 flex flex-col antialiased selection:bg-accent/30 selection:text-white">
        <ScrollProgress />
        <BackgroundEffects />
        <CustomCursor />

        <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

        <main className="flex-grow">
          <Hero onNavClick={handleNavClick} />
          <About />
          <Journey />
          <Education />
          <Skills />
          <Projects />
          <Achievements />
          <Certificates />
          <Gallery />
          <GitHub />
          <SocialMediaHub />
          <Services />
          <Testimonials />
          <Contact />
        </main>

        <Footer onNavClick={handleNavClick} />
      </div>
    </>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioShell />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
