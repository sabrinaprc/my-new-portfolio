import React from 'react';
import { motion } from 'framer-motion';

const links = [
  { platform: "GitHub",   handle: "sabrinaprc",               href: "https://github.com/sabrinaprc" },
  { platform: "LinkedIn", handle: "sabrina-park12",           href: "https://www.linkedin.com/in/sabrina-park12" },
  { platform: "Email",    handle: "sabrinapark710@gmail.com", href: "mailto:sabrinapark710@gmail.com" },
];

export default function Contact() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="px-6 py-10 bg-gray-50">
      <div className="max-w-3xl mx-auto">

        <div className="flex items-center justify-between mb-6">
          <h2 className="dm-serif" style={{ fontSize: '32px' }}>
            Let's <em className="dm-serif-italic">connect.</em>
          </h2>
          <p className="text-xs text-gray-400 font-light text-right max-w-[160px] leading-relaxed">
            Open to research, internships, and good conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {links.map(({ platform, handle, href }) => (
            <motion.a
              key={platform}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              whileHover={{ backgroundColor: '#f9f9f9' }}
              className="border border-gray-100 rounded-xl p-4 flex items-center justify-between no-underline transition-colors duration-150 hover:border-gray-300"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              <div>
                <div className="text-xs uppercase tracking-widest text-gray-400 mb-0.5">{platform}</div>
                <div className="text-sm font-medium text-gray-800">{handle}</div>
              </div>
              <span className="text-gray-400 text-base">↗</span>
            </motion.a>
          ))}
        </div>

      </div>
    </div>
  );
}
