import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type CommandKey = 'whoami' | 'stack' | 'awards' | 'links';

const COMMAND_OPTIONS: { key: CommandKey; label: string }[] = [
  { key: 'whoami', label: 'Profile' },
  { key: 'stack', label: 'Stack' },
  { key: 'awards', label: 'Honors' },
  { key: 'links', label: 'Links' },
];

export const InteractiveTerminal: React.FC = () => {
  const [active, setActive] = useState<CommandKey>('whoami');

  return (
    <div className="bg-[#141414] text-[#E4E3E0] border border-[#141414] flex flex-col justify-between h-full min-h-[340px] overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/15">
        <div className="flex items-center gap-2.5 text-xs font-mono text-white/70">
          <Terminal size={14} className="text-[#F27D26]" />
          <span>Interactive Overview</span>
        </div>
        <span className="font-mono text-[11px] text-white/45 tabular-nums">
          {active}
        </span>
      </div>

      {/* Switcher Tabs */}
      <div className="flex border-b border-white/15 overflow-x-auto" role="tablist" aria-label="Profile overview sections">
        {COMMAND_OPTIONS.map((opt) => {
          const isActive = active === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(opt.key)}
              className={`relative px-5 py-3 font-mono text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive ? 'text-[#141414] font-semibold' : 'text-white/65 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-terminal-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-[#E4E3E0]"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Output Panel */}
      <div className="p-6 flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 font-mono text-sm leading-relaxed"
          >
            {active === 'whoami' && (
              <>
                <p className="text-white/95 text-[15px] font-sans font-normal leading-relaxed">
                  Undergraduate pursuing dual degrees in{' '}
                  <strong className="font-semibold text-white">B.S. Data Science (IIT Madras)</strong> and{' '}
                  <strong className="font-semibold text-white">B.Tech CSE (SSTC)</strong> with minors in AI &amp; Machine Learning / Robotics.
                </p>
                <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs text-white/65">
                  <div><span className="text-[#F27D26]">Focus:</span> Machine Learning · Deep Learning · Generative AI</div>
                  <div><span className="text-[#F27D26]">Current:</span> Research &amp; Open-Source Engineering</div>
                </div>
              </>
            )}

            {active === 'stack' && (
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#F27D26] block mb-1">Languages</span>
                  <span className="text-white/85">Python · C++ · Java</span>
                </div>
                <div>
                  <span className="text-[#F27D26] block mb-1">AI / ML &amp; Data</span>
                  <span className="text-white/85">Scikit-learn · TensorFlow · Keras · NLP · OpenCV · Pandas · Power BI</span>
                </div>
                <div>
                  <span className="text-[#F27D26] block mb-1">Backend &amp; Cloud</span>
                  <span className="text-white/85">FastAPI · Node.js · MongoDB · Redis · Kafka · Docker · Kubernetes · GCP</span>
                </div>
              </div>
            )}

            {active === 'awards' && (
              <ul className="space-y-2.5 text-xs text-white/85">
                <li className="flex gap-2">
                  <span className="text-[#F27D26] shrink-0">01.</span>
                  <span>Top 10 Finalist out of 420+ — RaSoR, IIT Madras (TinyML)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F27D26] shrink-0">02.</span>
                  <span>Research Presentation — IASCSI Conference, IIT Ropar</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F27D26] shrink-0">03.</span>
                  <span>Tier-1 Achiever — Google Cloud GenAI Study Jams 2024</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#F27D26] shrink-0">04.</span>
                  <span>Finalist — HackBios Hackathon (GigCred)</span>
                </li>
              </ul>
            )}

            {active === 'links' && (
              <div className="space-y-2">
                {[
                  { label: 'GitHub', detail: 'github.com/Bhupendra-glitch', href: PROFILE.github },
                  { label: 'LinkedIn', detail: 'in/bhupendra-sahu-4aa30430b', href: PROFILE.linkedin },
                  { label: 'LeetCode', detail: 'leetcode.com/u/Leetbhupendracode', href: PROFILE.leetcode },
                  { label: 'Email', detail: PROFILE.email, href: `mailto:${PROFILE.email}` },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between gap-4 py-2 px-3 border border-white/15 hover:bg-[#F27D26] hover:border-[#F27D26] hover:text-[#141414] transition-colors text-xs"
                  >
                    <span className="font-semibold">{link.label}</span>
                    <span className="flex items-center gap-1.5 opacity-80 truncate">
                      {link.detail}
                      <ArrowUpRight size={13} className="shrink-0" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Caption */}
      <div className="px-6 py-3 border-t border-white/15 flex items-center justify-between text-[11px] font-mono text-white/45">
        <span>Select a tab to inspect</span>
        <span className="tabular-nums">2026</span>
      </div>
    </div>
  );
};
