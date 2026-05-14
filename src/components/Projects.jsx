import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Play } from 'lucide-react';

const projects = [
  {
    title: "Freshventory",
    tagline: "AI-powered fridge inventory & recipe suggester",
    gif: null,
    placeholder: "./images/Freshventory.jpg",
    description:
      "A smart fridge inventory app that uses AI-powered image recognition to detect ingredients from a fridge photo and suggest recipes. Built with React Native, Firebase, and Roboflow, it helps users reduce food waste and simplify meal planning—perfect for busy students and households.",
    tech: ["React Native", "Firebase", "Roboflow", "Spoonacular API"],
    category: "AI · Full Stack · Mobile",
    links: {
      githubFrontend: "https://github.com/dvo27/freshventory",
      githubBackend: "https://github.com/Katie-Nam/freshventory",
      demo: "https://devpost.com/software/freshventory",
      demoLabel: "Devpost",
    },
    accent: "#4ade80",
    bg: "from-emerald-950 to-slate-950",
  },
  {
    title: "NBA Text-to-SQL",
    tagline: "Fine-tuned LLM that turns plain English into NBA stats queries",
    gif: "./images/nbademo.gif",
    placeholder: "./images/nba-sql.png",
    description:
      "Fine-tuned Llama 3.1 8B with LoRA to translate natural language questions into SQL queries over a custom NBA stats database. Compared against a T5-small baseline using an LLM-as-a-judge evaluation pipeline. Built a PostgreSQL database from scratch using the NBA API.",
    tech: ["Python", "PyTorch", "Llama 3.1 8B", "LoRA / PEFT", "PostgreSQL", "HuggingFace"],
    category: "ML Research · NLP",
    links: {
      github: "https://github.com/EthanCortez/nba-text-to-sql",
      demo: null,
    },
    accent: "#fb923c",
    bg: "from-orange-950 to-slate-950",
  },
  {
    title: "Sleep Optimizer",
    tagline: "Personalized sleep coaching from your Apple Health data",
    gif: "./images/sleep-demo1.gif", // drop demo1.gif and demo2.gif into public/images/
    gif2: "./images/sleep-demo2.gif",
    placeholder: "./images/sleep-optimizer.png",
    description:
      "A personalized sleep coaching app that analyzes Apple Health export data to recommend optimal bedtimes, track sleep debt with recency-weighted decay, and suggest calming content to help you wind down. Features a two-stage content queue, nap logging, and circadian rhythm scoring.",
    tech: ["SwiftUI", "Python", "FastAPI", "Pandas", "iOS"],
    category: "iOS · Full Stack · Health Tech",
    links: {
      github: "https://github.com/Liizzza/125project",
      demo: "https://www.youtube.com/watch?v=PdU53r1KFWs",
      demoLabel: "Watch Demo",
    },
    accent: "#818cf8",
    bg: "from-indigo-950 to-slate-950",
  },
];

function ProjectCard({ project, onClick, index }) {
  const hasGif = project.gif;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      onClick={onClick}
      className="group cursor-pointer relative rounded-2xl overflow-hidden"
      style={{ background: "rgba(15,15,20,0.8)" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      {/* GIF / image area */}
      <div className="relative overflow-hidden w-full" style={{ height: 320 }}>
        {hasGif ? (
          <img
            src={project.gif}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ display: "block" }}
          />
        ) : project.placeholder ? (
          <img
            src={project.placeholder}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ display: "block" }}
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.bg} flex items-center justify-center`}
          >
            <span className="text-6xl opacity-20 select-none">
              {project.title[0]}
            </span>
          </div>
        )}

        {/* overlay on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-black"
            style={{ background: project.accent }}
          >
            <Play size={14} fill="black" />
            View Details
          </div>
        </div>

        {/* category badge */}
        <div className="absolute top-3 left-3">
          <span
            className="text-xs font-mono px-2.5 py-1 rounded-full"
            style={{
              background: `${project.accent}22`,
              color: project.accent,
              border: `1px solid ${project.accent}44`,
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* card footer */}
      <div className="p-5">
        <h3 className="text-white font-bold text-xl mb-1">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{project.tagline}</p>

        {/* tech pills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-400"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-400">
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Modal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* modal */}
        <motion.div
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl"
          style={{ background: "#0f0f14", border: "1px solid rgba(255,255,255,0.08)" }}
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* close btn */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X size={18} />
          </button>

          {/* gifs row */}
          {(project.gif || project.gif2) && (
            <div className="flex gap-2 p-4 pb-0">
              {project.gif && (
                <div className="flex-1 rounded-xl overflow-hidden bg-black">
                  <img src={project.gif} alt="Demo 1" className="w-full object-contain max-h-64" />
                </div>
              )}
              {project.gif2 && (
                <div className="flex-1 rounded-xl overflow-hidden bg-black">
                  <img src={project.gif2} alt="Demo 2" className="w-full object-contain max-h-64" />
                </div>
              )}
            </div>
          )}

          {/* content */}
          <div className="p-6 pt-5">
            {/* accent line */}
            <div
              className="h-0.5 w-12 rounded-full mb-4"
              style={{ background: project.accent }}
            />

            <span
              className="text-xs font-mono"
              style={{ color: project.accent }}
            >
              {project.category}
            </span>

            <h2 className="text-white text-3xl font-bold mt-1 mb-3">{project.title}</h2>

            <p className="text-slate-300 leading-relaxed mb-5">{project.description}</p>

            {/* tech stack */}
            <div className="mb-6">
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-2">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-sm px-3 py-1 rounded-lg"
                    style={{
                      background: `${project.accent}15`,
                      color: project.accent,
                      border: `1px solid ${project.accent}30`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* links */}
            <div className="flex gap-3">
              {project.links.githubFrontend && (
                <a
                  href={project.links.githubFrontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <Github size={16} />
                  Frontend
                </a>
              )}
              {project.links.githubBackend && (
                <a
                  href={project.links.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <Github size={16} />
                  Backend
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <Github size={16} />
                  GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-black transition-opacity hover:opacity-90"
                  style={{ background: project.accent }}
                >
                  <ExternalLink size={16} />
                  {project.links.demoLabel || "Demo"}
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 bg-slate-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            Selected work
          </p>
          <h2 className="dm-serif mb-4" style={{ fontSize: '48px' }}>
            Projects
          </h2>
          <p className="text-xl text-slate-500">
            A few things I've built — click any card to see more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <Modal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
