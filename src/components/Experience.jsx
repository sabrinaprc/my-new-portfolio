import React from 'react';
import { MapPin } from 'lucide-react';

const experiences = [
  {
    period: ["Apr 2026", "now"],
    role: "Research Assistant",
    org: "Biointelligence Lab, UC Irvine",
    location: "Irvine, CA",
    isNew: true,
    description:
      "Building AMP, CPP, and pore-forming peptide classifiers with ESM2 and PepBERT embeddings, graph neural networks, and hyperdimensional computing. Recently classified a 318-peptide blood-brain-barrier cohort using paired GNN and SVM models, and retrained a published descriptor SVM to find which sequence properties actually drive antimicrobial activity.",
    tags: [
      { label: "ESM2", accent: true },
      { label: "PepBERT", accent: true },
      { label: "GNN" },
      { label: "SVM" },
      { label: "HDC" },
      { label: "Feature selection" },
    ],
  },
  {
    period: ["Jun 2025", "Dec 2025"],
    role: "Undergraduate Research Assistant",
    org: "BiasLab, UC Irvine",
    location: "Irvine, CA",
    description:
      "Helped build a video model that flags unusual events. Wrote data pipelines, compared results with other models, and made figures for a DAC paper.",
    tags: [
      { label: "Video", accent: true },
      { label: "Data pipelines" },
      { label: "DAC" },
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
      "Summer internship supporting a team testing models for lower-radiation X-ray imaging.",
    tags: [
      { label: "Internship" },
      { label: "Testing" },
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
          <h2 className="heading" style={{ fontSize: '42px', marginBottom: '0.5rem' }}>
            Experience <em className="heading-accent"></em>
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
                    <div className="heading" style={{ fontSize: '18px', color: '#111' }}>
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
