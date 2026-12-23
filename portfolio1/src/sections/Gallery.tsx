import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMaximize2 } from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";
import type { GalleryItem } from "../config/portfolioData";

type CategoryFilter =
  | "All"
  | "College"
  | "Projects"
  | "Hackathons"
  | "Events"
  | "Coding"
  | "Personal";

export const Gallery: React.FC = () => {
  const { gallery } = portfolioData;
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories: CategoryFilter[] = [
    "All",
    "College",
    "Projects",
    "Hackathons",
    "Events",
    "Coding",
    "Personal",
  ];

  const filteredItems =
    selectedFilter === "All"
      ? gallery
      : gallery.filter((item) => item.category === selectedFilter);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-black">
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-100px] w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-secondary mb-2">
            Moments
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Photo Gallery
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Categories Navigation Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 relative border ${
                selectedFilter === cat
                  ? "text-white border-accent shadow-glow-accent"
                  : "text-slate-400 border-white/5 bg-white/5 hover:text-white hover:border-white/10"
              }`}
            >
              {cat}
              {selectedFilter === cat && (
                <motion.span
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-accent/10 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="interactive-card glass-card rounded-xl overflow-hidden border border-white/10 group cursor-pointer aspect-square relative hover:border-accent/40"
              >
                {/* <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                /> */}

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                />

                {/* Visual Hover details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 flex flex-col justify-end p-5 text-left transition-opacity duration-300">
                  <span className="text-[10px] font-bold font-mono text-accent uppercase tracking-widest mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-slate-300 font-semibold flex items-center gap-1">
                    <FiMaximize2 size={10} /> Expand image
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal Window */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setActiveItem(null)}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 p-3 bg-white/5 rounded-full border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Close Lightbox"
            >
              <FiX size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[80vh] overflow-hidden rounded-xl border border-white/10 relative text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-auto object-contain max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider mb-1 block">
                  {activeItem.category}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {activeItem.title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
