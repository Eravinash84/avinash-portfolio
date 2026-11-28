import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Printer, X } from 'lucide-react'
import { profileData } from '../data/portfolioData'

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Resume and CV Preview"
            className="relative w-full max-w-3xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Action Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-white/85">
                ATS-Friendly Resume / CV Preview
              </span>
              <div className="flex items-center gap-2">
                {profileData.resumePdfUrl && (
                  <a
                    href={profileData.resumePdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium hover:bg-white/25 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111113] text-xs font-semibold hover:bg-white/90 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                  aria-label="Close resume preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable A4 Sheet */}
            <div
              id="printable-resume"
              className="rounded-2xl bg-white text-[#111113] p-6 sm:p-10 shadow-2xl border border-black/10 max-h-[82vh] overflow-y-auto"
            >
              {/* Resume Header */}
              <div className="border-b border-black/15 pb-5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {profileData.name}
                </h2>
                <p className="text-sm font-medium text-inkMuted mt-1">
                  Diploma in CSE (2nd Year / 4th Semester) • Java Learner • Web Developer &amp; Freelancer
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-inkMuted font-mono">
                  <span>Uttar Pradesh, India</span>
                  <span>• {profileData.email}</span>
                  {profileData.phone && <span>• +91 {profileData.phone}</span>}
                  <span>• GitHub: github.com/Eravinash84</span>
                  <span>• LinkedIn: /in/avinash-kumar-a6159637a</span>
                </div>
              </div>

              {/* Career Objective */}
              <div className="mt-5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-ink border-b border-black/10 pb-1 mb-2">
                  Career Summary
                </h3>
                <p className="text-xs sm:text-sm text-ink/85 leading-relaxed">
                  {profileData.bioShort} Seeking Java developer internships and entry-level software trainee roles where I can contribute strong Core Java &amp; OOPs fundamentals, clean frontend skills, and disciplined learning.
                </p>
              </div>

              {/* Education */}
              <div className="mt-5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-ink border-b border-black/10 pb-1 mb-2.5">
                  Education
                </h3>
                <div className="space-y-3">
                  {profileData.education.map((edu) => (
                    <div key={edu.degree}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-sm font-bold text-ink">{edu.degree}</h4>
                        <span className="text-xs font-mono text-inkMuted">
                          {edu.duration}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-ink/80">
                        {edu.institution} — {edu.board}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="mt-5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-ink border-b border-black/10 pb-1 mb-2.5">
                  Technical Skills
                </h3>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {profileData.skills.map((cat) => (
                    <p key={cat.group} className="text-ink/85">
                      <span className="font-semibold text-ink">{cat.group}: </span>
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Learning Builds & Creator Experience */}
              <div className="mt-5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-ink border-b border-black/10 pb-1 mb-2.5">
                  Projects, Practice &amp; Content Creation
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-ink/85">
                  <li>
                    <span className="font-semibold text-ink">
                      Interactive 3D Portfolio (React, Tailwind CSS, Framer Motion):
                    </span>{' '}
                    Built a responsive SPA with an animated role switcher, 3D hinged discipline doors, scroll-driven story timeline, and printable ATS CV support.
                  </li>
                  <li>
                    <span className="font-semibold text-ink">
                      Java OOPs &amp; Abstraction Practice Vault (GitHub @Eravinash84):
                    </span>{' '}
                    Hands-on Java codebase practicing OOPs, abstraction, collections, and logic building from basic to advance.
                  </li>
                  <li>
                    <span className="font-semibold text-ink">
                      YouTube AI &amp; Tech Tutorials Creator:
                    </span>{' '}
                    Creating structured AI tool tutorials and tech explainers on YouTube and Instagram (@pvt.avinash__x), strengthening technical communication.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
