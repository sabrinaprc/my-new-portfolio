import React from 'react';

const facts = [
  { label: "Based in",  value: "Irvine, CA" },
  { label: "School",    value: "UC Irvine — B.S. CS, Intelligent Systems" },
  { label: "Research",  value: "Biointelligence Lab & BiasLab, UCI" },
  { label: "Focus",     value: "ML pipelines, full-stack, ethical AI" },
  { label: "Languages", value: "English, French" },
  { label: "GPA",       value: "3.6 — Dean's Honor List ×6" },
  { label: "Grad",      value: "2026" },
];

const tags = [
  "Full-stack", "AI research", "UI/UX", "PyTorch", "React", "PostgreSQL",
];

export default function About() {
  return (
    <div className="px-6 py-20 bg-blue-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
          About
        </p>
        <h2 className="dm-serif mb-12" style={{ fontSize: '48px' }}>
          Hello, I'm <em className="dm-serif-italic">Sabrina.</em>
        </h2>

        {/* Body: two-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left — bio */}
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-gray-800 font-normal">
              I'm a Computer Science student at UC Irvine (Intelligent Systems),
              currently doing AI research at the Biointelligence Lab and BiasLab.
              I love working full stack, and I'm drawn to the creative side of
              building things — especially when design and engineering overlap.
            </p>
            <p className="text-sm leading-relaxed text-gray-500 font-light">
              My main focus is using AI to solve real-world problems, with a strong
              interest in data analysis and ethical innovation. I'm also open to the
              diverse directions tech can take you.
            </p>
            <p className="text-sm leading-relaxed text-gray-500 font-light">
              Outside of that — soccer, hiking, skiing, and trying restaurants
              wherever I go. Bilingual in French and English.{' '}
              <span className="text-gray-400">@sabrinasfoodtour on ig ;)</span>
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