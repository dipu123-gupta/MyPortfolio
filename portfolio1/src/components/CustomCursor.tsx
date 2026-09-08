import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable custom cursor on desktop devices with fine pointer resolution
    const isMobile = window.matchMedia("(max-width: 1024px)").matches;
    if (isMobile) return;

    document.body.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    let magneticTarget: HTMLElement | null = null;

    // Center positions
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };

    // GSAP quickSetters for high performance updates
    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");
    const setRingX = gsap.quickSetter(ring, "x", "px");
    const setRingY = gsap.quickSetter(ring, "y", "px");

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Instantly position the inner dot
      setDotX(mouse.x);
      setDotY(mouse.y);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Smooth follow ring using gsap ticker
    const ticker = () => {
      let targetX = mouse.x;
      let targetY = mouse.y;

      if (magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
      }

      // Interpolate ring position towards target position with a lag factor
      const dt = 1.0 - Math.pow(1.0 - 0.15, gsap.ticker.deltaRatio());
      pos.x += (targetX - pos.x) * dt;
      pos.y += (targetY - pos.y) * dt;
      
      setRingX(pos.x);
      setRingY(pos.y);
    };

    gsap.ticker.add(ticker);

    // Event delegation for interactive hover effects
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if target or parent is interactive
      const foundInteractive = target.closest('a, button, .interactive-card, .interactive') as HTMLElement | null;

      if (foundInteractive) {
        magneticTarget = foundInteractive;
        // Expand ring and change color
        gsap.to(ring, {
          width: foundInteractive.offsetWidth + 16,
          height: foundInteractive.offsetHeight + 16,
          borderRadius: window.getComputedStyle(foundInteractive).borderRadius || '8px',
          borderColor: 'rgba(6, 182, 212, 0.8)', // Cyan Accent
          backgroundColor: 'rgba(6, 182, 212, 0.05)',
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(dot, {
          scale: 1.5,
          backgroundColor: '#7C3AED', // Purple Secondary
          duration: 0.3
        });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const foundInteractive = target.closest('a, button, .interactive-card, .interactive');

      if (foundInteractive) {
        magneticTarget = null;
        // Reset cursor to original sizes
        gsap.to(ring, {
          width: 40,
          height: 40,
          borderRadius: '9999px',
          borderColor: 'rgba(124, 58, 237, 0.5)',
          backgroundColor: 'transparent',
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: '#06B6D4',
          duration: 0.3
        });
      }
    };

    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mouseout', onMouseOut);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mouseout', onMouseOut);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      <div 
        ref={dotRef} 
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-accent rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 hidden lg:block shadow-glow-accent"
      />
      <div 
        ref={ringRef} 
        className="fixed top-0 left-0 w-10 h-10 border border-secondary/50 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 hidden lg:block transition-colors duration-200"
      />
    </>
  );
};
