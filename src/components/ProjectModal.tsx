import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141414]/75 backdrop-blur-sm print:hidden"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#E4E3E0] text-[#141414] border border-[#141414] p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 p-2 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="pr-10 mb-6 pb-5 border-b border-[#141414]/20">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#141414]/65 mb-2 tabular-nums">
                <span>{project.date}</span>
                {project.subtitle && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#c75b0e] font-semibold">{project.subtitle}</span>
                  </>
                )}
              </div>
              <h3 id="project-modal-title" className="text-3xl sm:text-4xl font-bold tracking-tight">
                {project.title}
              </h3>
              {project.impact && (
                <p className="mt-2 font-mono text-xs text-[#141414]/75">
                  Outcome: {project.impact}
                </p>
              )}
            </div>

            <p className="text-base leading-relaxed text-[#141414]/90 mb-6">
              {project.description}
            </p>

            {project.bulletPoints && project.bulletPoints.length > 0 && (
              <div className="mb-6">
                <h4 className="font-mono text-xs font-semibold text-[#141414]/60 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#141414]/85 list-disc list-inside">
                  {project.bulletPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-8 pt-4 border-t border-[#141414]/15">
              <h4 className="font-mono text-xs font-semibold text-[#141414]/60 mb-2">
                Technologies
              </h4>
              <p className="font-mono text-xs text-[#141414]/80 leading-relaxed">
                {project.tags.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#141414] text-[#E4E3E0] px-6 py-3 font-mono text-xs font-medium hover:bg-[#F27D26] hover:text-[#141414] transition-colors whitespace-nowrap shrink-0"
              >
                View on GitHub <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 border border-[#141414] font-mono text-xs hover:bg-[#141414]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
