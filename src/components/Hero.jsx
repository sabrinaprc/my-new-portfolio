import React from 'react';
import { motion } from 'framer-motion';
import ScrollIndicators from './ui/scroll';

const navLinks = [
  { label: "Home",       id: "hero" },
  { label: "About",      id: "about" },
  { label: "Projects",   id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact",    id: "contact" },
];

const photos = [
  { src: '/images/image1.JPG', alt: 'Sabrina in Vancouver' },
  { src: '/images/image2.JPG', alt: 'Sabrina at the fair' },
  { src: '/images/image3.JPG', alt: 'Sabrina at a hackathon' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0 },
};

export default function Hero({ onScrollToNext, onSectionChange, currentSection }) {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="h-screen px-6 py-10 bg-white flex flex-col">
      <style>{`
        .hero-name {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(72px, 10vw, 130px);
          font-weight: 400;
          line-height: 1;
          color: #111;
          margin: 0 0 20px;
        }
        .hero-name em { font-style: italic; color: #888; }
        .hero-nav-link {
          font-size: 13px;
          color: #aaa;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.15s;
        }
        .hero-nav-link:hover { color: #111; }
        .hero-nav-link.active {
          color: #111;
          border-bottom: 1px solid #111;
          padding-bottom: 2px;
        }
        .hero-btn {
          display: inline-block;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          padding: 10px 24px;
          border: 0.5px solid #d1d5db;
          border-radius: 99px;
          color: #111;
          cursor: pointer;
          background: none;
          transition: border-color 0.15s, background 0.15s;
        }
        .hero-btn:hover { border-color: #111; background: #f9f9f9; }
      `}</style>

      {/* Nav */}
      <nav className="flex gap-8 mb-8">
        {navLinks.map(({ label, id }) => (
          <button
            key={id}
            onClick={() => onSectionChange(id)}
            className={`hero-nav-link${currentSection === id ? ' active' : ''}`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Body — fills remaining height */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-16 w-full min-h-0">

        {/* Left — vertically centered */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
          className="flex flex-col justify-center"
        >
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-widest text-gray-400 mb-5">
            Portfolio
          </motion.p>
          <motion.h1 variants={fadeUp} className="hero-name">
            Sabrina<br /><em>Park.</em>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-base text-gray-400 font-light leading-relaxed mb-10 max-w-sm">
            Recent graduate from UC Irvine · AI researcher · full-stack builder. Take a look around.
          </motion.p>
          <motion.div variants={fadeUp}>
            <button className="hero-btn" onClick={onScrollToNext}>
              Explore my work ↗
            </button>
          </motion.div>
        </motion.div>

        {/* Right — photo collage fills full column height */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid gap-2 min-h-0"
          style={{ gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr' }}
        >
          <div className="rounded-xl overflow-hidden bg-gray-100" style={{ gridRow: 'span 2' }}>
            <img src={photos[0].src} alt={photos[0].alt} className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden bg-gray-100">
            <img src={photos[1].src} alt={photos[1].alt} className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden bg-gray-100">
            <img src={photos[2].src} alt={photos[2].alt} className="w-full h-full object-cover" />
          </div>
        </motion.div>

      </div>

      {/* Footer row */}
      <div className="flex justify-between items-center mt-6 text-xs text-gray-300">
        <span>Irvine, CA</span>
        <span>© 2026 Sabrina Park</span>
      </div>

      <ScrollIndicators onClick={onScrollToNext} />
    </div>
  );
}
