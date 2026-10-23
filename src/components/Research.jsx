import React from 'react';

const research = [
  {
    lab: "Biointelligence Lab, UC Irvine",
    period: "Apr 2026 — now",
    title: "AMP/CPP classification",
    description:
      "Using data analysis and graph neural networks to extend AMP/CPP classification to new peptides, like stapled peptides.",
    tags: [
      { label: "AMP / CPP", accent: true },
      { label: "ESM2", accent: true },
      { label: "HDC" },
      { label: "GNN" },
    ],
  },
  {
    lab: "BiasLab, UC Irvine",
    period: "Jun 2025 — Dec 2025",
    title: "HDEvent-Net",
    description:
      "Anomaly detection in surveillance video, submitted to DAC. I built the semantic attributes, analyzed the knowledge graph, and made the paper's figures.",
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

              <p className="text-sm text-gray-500 leading-relaxed font-light">
                {item.description}
              </p>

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
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
