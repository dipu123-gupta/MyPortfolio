import React, { useRef, useState } from 'react';
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiCode, FiAward, FiMail, FiPhoneCall, FiExternalLink, FiFacebook, FiYoutube, FiTerminal } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';
import type { SocialCard } from '../config/portfolioData';

// Custom 3D Tilt Wrapper for Social Cards
const SocialTiltCard: React.FC<{ card: SocialCard }> = ({ card }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    setRotate({
      x: -mouseY * 15,
      y: mouseX * 15,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'FiGithub': return <FiGithub size={22} />;
      case 'FiLinkedin': return <FiLinkedin size={22} />;
      case 'FiInstagram': return <FiInstagram size={22} />;
      case 'FiTwitter': return <FiTwitter size={22} />;
      case 'FiCode': return <FiCode size={22} />;
      case 'FiMail': return <FiMail size={22} />;
      case 'FiPhoneCall': return <FiPhoneCall size={22} />;
      case 'FiFacebook': return <FiFacebook size={22} />;
      case 'FiYoutube': return <FiYoutube size={22} />;
      case 'FiTerminal': return <FiTerminal size={22} />;
      default: return <FiAward size={22} />;
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s',
      }}
      className={`glass-card rounded-2xl p-6 border border-white/10 text-left flex flex-col items-start h-[210px] relative overflow-hidden group hover:bg-white/[0.02] ${card.color}`}
    >
      {/* Platform Icon Badge */}
      <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-accent transition-colors duration-300 mb-5">
        {renderIcon(card.iconName)}
      </div>

      {/* Title & Handle */}
      <h4 className="text-base font-bold text-white mb-0.5 group-hover:text-accent transition-colors">
        {card.platform}
      </h4>
      <span className="font-mono text-xs text-slate-500 font-bold mb-3">
        {card.username}
      </span>

      {/* Description */}
      <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-2 mb-4">
        {card.description}
      </p>

      {/* Action Button */}
      <a
        href={card.url}
        target="_blank"
        rel="noreferrer"
        className="mt-auto text-[10px] font-bold font-sans uppercase tracking-widest text-slate-300 group-hover:text-accent transition-colors flex items-center gap-1 hover:underline"
      >
        Visit Channel <FiExternalLink size={10} />
      </a>
    </div>
  );
};

export const SocialMediaHub: React.FC = () => {
  const { socialHub } = portfolioData;

  return (
    <section id="social-hub" className="py-24 relative overflow-hidden bg-black">
      
      {/* Background spotlights */}
      <div className="absolute bottom-[10%] left-[-100px] w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-secondary mb-2">
            Social Hub
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Interactive Network
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {socialHub.map((card) => (
            <SocialTiltCard key={card.platform} card={card} />
          ))}
        </div>

      </div>
    </section>
  );
};
