import React from 'react';
import { MapPin } from 'lucide-react';

const experiences = [
  {
    period: ["Apr 2026", "now"],
    role: "Undergraduate Research Assistant",
    org: "Biointelligence Lab, UC Irvine",
    location: "Irvine, CA",
    isNew: true,
    description:
      "Building an end-to-end ML pipeline in Python using transformer-based feature extractors including PepBERT and ESM2. Automated data preprocessing and evaluation workflows; benchmarked models via 5-fold cross-validation, achieving 93.5% accuracy.",
    tags: [
      { label: "PyTorch", accent: true },
      { label: "HuggingFace Transformers", accent: true },
      { label: "PepBERT / ESM2" },
      { label: "ML pipelines" },
      { label: "Cross-validation" },
    ],
  },
  {
    period: ["Jun 2025", "now"],
    role: "Undergraduate Research Assistant",
    org: "BiasLab, UC Irvine",
    location: "Irvine, CA",
    description:
      "Contributed to a full-stack research system processing multimodal video and sensor data end-to-end. Wrote Python data pipelines to generate and analyze structured dataset attributes at scale; produced visualizations and figures for a paper submitted to the Design Automation Conference.",
    tags: [
      { label: "Graph Neural Networks", accent: true },
      { label: "Hyperdimensional Computing", accent: true },
      { label: "Data pipelines" },
      { label: "Vision Transformers" },
    ],
  },
  {
    period: ["Sep 2023", "Apr 2025"],
    role: "Learning Assistant — Python",
    org: "Donald Bren School of ICS, UC Irvine",
    location: "Irvine, CA",
    description:
      "Mentored 100+ students in Python across multiple quarters, guiding improvements in debugging, OOP, and modular design. Reviewed code and delivered structured written feedback on correctness, style, and edge-case handling.",
    tags: [
      { label: "Python" },
      { label: "Teaching" },
      { label: "Code review" },
      { label: "Curriculum" },
    ],
  },
  {
    period: ["Jun 2024", "Aug 2024"],
    role: "Undergraduate Research Assistant",
    org: "Universidad Carlos III de Madrid (UC3M)",
    location: "Madrid, Spain",
    description:
      "Built Python systems to evaluate neural network performance for low-radiation imaging; automated end-to-end functional tests. Identified and resolved bugs throughout the validation workflow and documented procedures and results for an international research team.",
    tags: [
      { label: "PyTorch", accent: true },
      { label: "TensorFlow", accent: true },
      { label: "Neural networks" },
      { label: "X-ray imaging" },
      { label: "Evolutionary computation" },
    ],
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen px-6 py-20 bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
            Work &amp; research
          </p>
          <h2 className="dm-serif" style={{ fontSize: '42px', marginBottom: '0.5rem' }}>
            Experience <em className="dm-serif-italic">(so far...)</em>
          </h2>
        </div>

        {/* Timeline */}
        <div className="divide-y divide-gray-100">
          {experiences.map((exp) => (
            <div
              key={exp.role + exp.org}
              className="grid gap-x-6 py-8"
              style={{ gridTemplateColumns: '90px 1fr' }}
            >
              {/* Year column */}
              <div className="text-xs text-gray-400 leading-relaxed pt-1">
                {exp.period[0]}
                <br />— {exp.period[1]}
              </div>

              {/* Content column */}
              <div className="flex flex-col gap-2">
                {/* Top row */}
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <div className="dm-serif" style={{ fontSize: '18px', color: '#111' }}>
                      {exp.role}
                      {exp.isNew && (
                        <span
                          className="inline-block text-xs font-medium tracking-wider uppercase ml-2 px-2 py-0.5 rounded-full align-middle"
                          style={{
                            fontSize: '10px',
                            background: '#dcfce7',
                            color: '#15803d',
                          }}
                        >
                          new
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mt-0.5">{exp.org}</div>
                  </div>
                  <div className="flex items-center text-xs text-gray-400 whitespace-nowrap pt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {exp.location}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed font-light max-w-xl">
                  {exp.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {exp.tags.map((tag) => (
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
