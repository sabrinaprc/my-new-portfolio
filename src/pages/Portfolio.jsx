import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail, Github, Linkedin, ExternalLink, Code, Briefcase, User, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

import Hero from '../components/Hero';
import About from '../components/About';
import Research from '../components/Research';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Navigation from '../components/Navigation';

export default function Portfolio() {
const [showNamePopup, setShowNamePopup] = useState(true);
const [startBounce, setStartBounce] = useState(false);
const [currentSection, setCurrentSection] = useState('hero');

useEffect(() => {
  const widenDuration = 600;
  const bounceDuration = 1000;
  const totalDuration = widenDuration + bounceDuration + 900;

  const bounceTimer = setTimeout(() => {
    setStartBounce(true);
  }, bounceDuration);

  const exitTimer = setTimeout(() => {
    setShowNamePopup(false);
  }, totalDuration);

  return () => {
    clearTimeout(bounceTimer);
    clearTimeout(exitTimer);
  };
}, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setCurrentSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Name Popup */}
      <AnimatePresence>
        {showNamePopup && (
          <motion.div
            key="popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
          >
            <h1 style={{ fontSize: 'clamp(56px, 10vw, 130px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, color: '#111' }}>
              Sabrina<br /><em style={{ fontStyle: 'normal', color: '#888' }}>Park.</em>
            </h1>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Main Content */}
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: showNamePopup ? 0 : 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
          {/* <Navigation currentSection={currentSection} onSectionChange={scrollToSection} /> */}
        <section id="hero" className="min-h-screen">
          <Hero
            onScrollToNext={() => scrollToSection('about')}
            currentSection={currentSection}
            onSectionChange={scrollToSection}
          />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="projects" className="min-h-screen">
          <Projects />
        </section>

        <section id="experience" className="min-h-screen">
          <Experience />
        </section>

        <section id="research">
          <Research />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </motion.div>
      <div className="bg-slate-900 px-6 py-8 border-t border-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <p className="text-slate-600 text-sm text-center">
          © 2026 Sabrina Park
        </p>
      </div>
    </div>
  );
}