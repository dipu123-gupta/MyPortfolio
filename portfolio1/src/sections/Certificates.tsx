import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiDownload,
  FiZoomIn,
  FiX,
  FiAward,
  FiBookOpen,
  FiActivity,
  FiMap,
} from "react-icons/fi";
import { portfolioData } from "../config/portfolioData";
import { ScrollReveal } from "../components/ScrollReveal";

export const Certificates: React.FC = () => {
  const { certificates } = portfolioData;
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<"image" | "pdf">("image");

  const openLightbox = (url: string) => {
    const isPdf = url.toLowerCase().endsWith(".pdf");
    setActiveType(isPdf ? "pdf" : "image");
    setActiveImage(url);
  };

  const getInstitutionIcon = (issuer: string) => {
    const formatted = issuer.toLowerCase();
    if (formatted.includes("cyber") || formatted.includes("security"))
      return <FiActivity size={18} className="text-neon-pink" />;
    if (formatted.includes("website") || formatted.includes("dev"))
      return <FiBookOpen size={18} className="text-accent" />;
    if (formatted.includes("internship"))
      return <FiMap size={18} className="text-secondary" />;
    return <FiAward size={18} className="text-primary-light" />;
  };

  return (
    <section
      id="certificates"
      className="py-24 relative overflow-hidden bg-black/60"
    >
      {/* Background radial soft spots */}
      <div className="absolute top-[20%] right-[-100px] w-96 h-96 rounded-full bg-accent/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-100px] w-96 h-96 rounded-full bg-secondary/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="section-kicker mb-3">Credentials</h2>
            <h3 className="section-heading mb-4">
              Certifications &amp; Training
            </h3>
            <div className="section-divider w-40" />
            <p className="text-slate-500 text-sm mt-4 max-w-lg leading-relaxed">
              Verified course accomplishments, cybersecurity training, web
              development camps, and corporate internship test credentials.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.15}>
          <div className="certificate-grid">
            {certificates.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="certificate-card group"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(cert.downloadUrl)}
                  className="certificate-preview"
                  aria-label={`View ${cert.title}`}
                >
                  {/* <iframe
                    src={`${cert.downloadUrl}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
                    title={`${cert.title} original certificate`}
                    className="certificate-pdf-preview"
                    loading="lazy"
                  /> */}

                  <img
                    src={cert.image}
                    alt={`${cert.title} - ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="certificate-hover-label">
                    <FiZoomIn size={14} /> View certificate
                  </span>
                  <span className="certificate-index">0{idx + 1}</span>
                </button>
                <div className="p-5 text-left">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="certificate-icon">
                      {getInstitutionIcon(cert.issuer)}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                      {cert.date}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-accent mb-1">
                    {cert.issuer}
                  </p>
                  <h4 className="min-h-[3.25rem] text-base font-bold leading-tight text-white group-hover:text-cyan-200 transition-colors">
                    {cert.title}
                  </h4>
                  <div className="mt-4 flex gap-2 border-t border-white/5 pt-4">
                    <button
                      type="button"
                      onClick={() => openLightbox(cert.downloadUrl)}
                      className="certificate-action"
                    >
                      <FiZoomIn size={13} /> View
                    </button>
                    <a
                      href={cert.downloadUrl}
                      download
                      className="certificate-action certificate-action-primary"
                    >
                      <FiDownload size={13} /> Download
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-5 right-5 z-60 p-3 bg-white/5 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
              aria-label="Close Lightbox"
            >
              <FiX size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-[95vw] md:w-[85vw] lg:w-[65vw] max-h-[90vh] rounded-xl border border-white/10 overflow-hidden relative bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Neon border strip */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-accent to-secondary z-10" />

              {activeType === "pdf" ? (
                <iframe
                  src={`${activeImage}#toolbar=0`}
                  className="w-full h-[85vh] border-0"
                  title="Certificate PDF Viewer"
                />
              ) : (
                <img
                  src={activeImage}
                  alt="Certificate Full View"
                  className="w-full h-auto object-contain max-h-[85vh] mx-auto"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
