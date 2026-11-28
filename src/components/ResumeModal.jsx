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
                ATS-Friendly 1-Page Fresher Resume
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={profileData.resumePdfUrl || '/resume.pdf'}
                  download="Avinash_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111113] text-xs font-semibold hover:bg-white/90 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium hover:bg-white/25 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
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
                  {profileData.headline}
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
                  Career Objective
                </h3>
                <p className="text-xs sm:text-sm text-ink/85 leading-relaxed">
                  Computer Science Diploma student passionate about Java programming and software development. Seeking a Java Developer Fresher, Software Developer Trainee, or Java Internship role to apply Core Java, OOPs, C programming, and SQL fundamentals while actively expanding skills in JDBC, MySQL, and Spring Boot.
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
                  {profileData.skillsThreeTier.map((cat) => (
                    <p key={cat.tier} className="text-ink/85">
                      <span className="font-semibold text-ink">{cat.tier}: </span>
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Projects & Practice */}
              <div className="mt-5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-ink border-b border-black/10 pb-1 mb-2.5">
                  Projects &amp; Coding Practice
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-ink/85">
                  <li>
                    <span className="font-semibold text-ink">
                      Java OOPs &amp; Abstraction Practice Vault (Java, OOPs, Git, GitHub):
                    </span>{' '}
                    Practice programs implementing abstract classes, interfaces, encapsulation, inheritance, and polymorphism. (github.com/Eravinash84)
                  </li>
                  <li>
                    <span className="font-semibold text-ink">
                      Student &amp; Expense Console Manager — Practice Build (Core Java, OOPs, ArrayList, Exception Handling):
                    </span>{' '}
                    Menu-driven Java console application using encapsulated classes and exception-safe input handling. (github.com/Eravinash84)
                  </li>
                  <li>
                    <span className="font-semibold text-ink">
                      Aspiring Java Developer Portfolio (React.js, JavaScript, Tailwind CSS, Vite):
                    </span>{' '}
                    Responsive live developer portfolio hosted on Vercel showcasing skills, projects, education, and ATS CV. (avinash-kumar.vercel.app)
                  </li>
                </ul>
                <p className="mt-2.5 text-xs text-inkMuted">
                  <span className="font-semibold text-ink">
                    Upcoming Backend Roadmap (Planned — Not Yet Built):
                  </span>{' '}
                  Student Management System (Java, JDBC, MySQL), Banking Management System (Java, JDBC, MySQL), Employee Management REST API (Spring Boot, Spring Data JPA, MySQL).
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
