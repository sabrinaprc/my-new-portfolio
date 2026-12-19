import React from 'react';
import { Github } from 'lucide-react';

const research = [
  {
    lab: "Biointelligence Lab, UC Irvine",
    period: "Sep 2026 — now",
    title: "Descriptor selection for antimicrobial activity",
    points: [
      "Retraining a published descriptor SVM on antimicrobial peptides.",
      "Finding which sequence properties actually drive activity, so results point to features a chemist can design around.",
    ],
    tags: [
      { label: "Feature selection", accent: true },
      { label: "SVM" },
      { label: "Descriptors" },
      { label: "Interpretability" },
    ],
  },
  {
    lab: "Biointelligence Lab, UC Irvine",
    period: "Apr 2026 — now",
    title: "Peptide function classification",
    points: [
      "Classifying peptides as antimicrobial, cell-penetrating, or pore-forming, including stapled peptides.",
      "Two independent models per axis, so agreement between them is the evidence.",
      "Ran a 318-peptide blood-brain-barrier cohort through the classifiers.",
    ],
    github: "https://github.com/sabrinaprc/amp-cpp-classifier",
    tags: [
      { label: "ESM2", accent: true },
      { label: "PepBERT", accent: true },
      { label: "GNN" },
      { label: "SVM" },
      { label: "HDC" },
      { label: "BBBP" },
    ],
  },
  {
    lab: "BiasLab, UC Irvine",
    period: "Jun 2025 — Dec 2025",
    title: "HDEvent-Net",
    points: [
      "Anomaly detection in surveillance video, submitted to DAC.",
      "Built the semantic attributes and analyzed the knowledge graph.",
      "Made the paper's figures.",
    ],
    tags: [
      { label: "HDC", accent: true },
      { label: "Knowledge graphs" },
      { label: "DAC" },
    ],
  },
];

export default function Research() {
  return (
    <div className="px-6 py-20 bg-blue-50/40" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <h2 className="heading" style={{ fontSize: '42px' }}>
            Research
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {research.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-gray-100 rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
                <div className="text-xs uppercase tracking-widest text-gray-400">
                  {item.lab}
                </div>
                <div className="text-xs text-gray-400">{item.period}</div>
              </div>

              <h3 className="heading" style={{ fontSize: '20px', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>

              <ul className="text-sm text-gray-500 leading-relaxed font-light list-disc pl-5 space-y-1">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={
                      tag.accent
                        ? { background: '#dbeafe', color: '#1d4ed8' }
                        : {
                            border: '0.5px solid #e5e7eb',
                            color: '#6b7280',
                          }
                    }
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              {item.github && (
                <div className="flex gap-3 mt-4">
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-900 transition-colors"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
