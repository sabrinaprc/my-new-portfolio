import React from 'react';

const facts = [
  { label: "Based in",  value: "Irvine, CA" },
  { label: "School",    value: "UC Irvine — B.S. CS, Intelligent Systems, 2026 · Dean's Honor List ×6" },
  { label: "Labs",      value: "Biointelligence Lab & BiasLab, UCI" },
  { label: "Focus",     value: "Computational biology, peptide ML, interpretable models" },
  { label: "Languages", value: "English, French" },
];

const tags = [
  "Machine Learning", "Protein language models", "Graph neural networks",
  "Hyperdimensional computing", "PyTorch",
];

export default function About() {
  return (
    <div className="px-6 py-20 bg-blue-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
          About
        </p>
        <h2 className="heading mb-12" style={{ fontSize: '48px' }}>
          Hi I'm <em className="heading-accent">Sabrina!</em>
        </h2>

        {/* Body: two-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left — bio */}
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-gray-800 font-normal">
              I'm a Computer Science graduate from UC Irvine (Intelligent Systems)
              and currently doing research at the Biointelligence Lab at UCI.
              I build machine learning models that classify peptides by function,
              using protein language models, graph neural networks, and
              hyperdimensional computing to turn sequence data into something a
              chemist can act on.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — fact table */}
          <div className="divide-y divide-gray-100">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex items-baseline gap-3 py-4">
                <span className="text-xs uppercase tracking-widest text-gray-400 w-24 shrink-0 pt-0.5">
                  {label}
                </span>
                <span className="text-sm text-gray-800">{value}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}