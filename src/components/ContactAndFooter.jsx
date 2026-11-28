import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUp, Check, Copy, FileText, Mail, Send } from 'lucide-react'
import { profileData } from '../data/portfolioData'
import { safeExternalUrl, sanitizeMailField } from '../utils/security'

export default function ContactAndFooter({
  onSelectHome,
  onSelectDoor,
  onNavigateSection,
  onOpenResume,
}) {
  const [copied, setCopied] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    message: '',
  })

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be blocked in restricted frames
    }
  }

  const handleMailtoSubmit = (e) => {
    e.preventDefault()
    const cleanName = sanitizeMailField(formState.name, 80) || 'Recruiter'
    const cleanCompany = sanitizeMailField(formState.company, 80)
    const cleanBody = formState.message.replace(/\0/g, '').trim().slice(0, 1200)
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${cleanName}${cleanCompany ? ` (${cleanCompany})` : ''}`,
    )
    const body = encodeURIComponent(cleanBody)
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`
  }

  return (
    <footer
      id="contact"
      className="mt-10 bg-[#141416] text-[#F5F4F0] rounded-t-[32px] sm:rounded-t-[48px] pt-16 sm:pt-24 pb-10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Top Availability Eyebrow */}
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white/70 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>OPEN TO JAVA FRESHER, INTERNSHIP &amp; TRAINEE ROLES</span>
        </div>

        {/* High-Contrast Statement Headline matching Reference Footer */}
        <h2 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.06] max-w-4xl">
          Looking for a motivated Java Fresher?
          <span className="block text-white/40 mt-1">
            Let&apos;s connect.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
          I&apos;m a 2nd-year (4th Semester) CSE Diploma student focused on Core Java,
          OOPs, C programming, MySQL, and learning Spring Boot. Open to Java
          Development Internships, Software Developer Trainee, and Entry-Level roles.
        </p>

        {/* Action Buttons Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F4F0] text-[#111113] text-sm font-semibold hover:bg-white transition-colors"
          >
            <span>{showForm ? 'Close Contact Form' : 'Contact Me'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <a
            href={profileData.resumePdfUrl || '/resume.pdf'}
            download="Avinash_Kumar_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-sm font-medium text-white/85 hover:bg-white/10 transition-colors"
          >
            <span>Preview CV</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied: {profileData.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          {profileData.phone && (
            <a
              href={`tel:+91${profileData.phone}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <span>Call: +91 {profileData.phone}</span>
            </a>
          )}
        </div>

        {/* Optional Quick Recruiter Message Box */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleMailtoSubmit}
              className="mt-6 max-w-2xl overflow-hidden"
            >
              <div className="rounded-3xl bg-white/[0.05] border border-white/15 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white/70 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" />
                    Direct Recruiter / Collaboration Message
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                  />
                  <input
                    type="text"
                    maxLength={80}
                    placeholder="Company / Organization (Optional)"
                    value={formState.company}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, company: e.target.value }))
                    }
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  maxLength={1200}
                  placeholder="Share role details, internship opportunity, or message..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111113] text-xs font-semibold hover:bg-white/90 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Open in Email App</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* 3-Column Footer Links matching Reference Footer */}
        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="text-lg font-bold">{profileData.name}</p>
            <p className="text-xs font-mono text-white/55 mt-1">
              Govt. Polytechnic, Mahasi, Bahraich • BTEUP CSE
            </p>
            <p className="text-xs text-white/45 mt-3 max-w-sm">
              Email: {profileData.email}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-widest text-white/45 mb-3">
              Doors
            </p>
            {profileData.doors.map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => onSelectDoor(door.id)}
                className="block text-left text-white/75 hover:text-white transition-colors"
              >
                {door.title}
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-widest text-white/45 mb-3">
              Navigate
            </p>
            <button
              type="button"
              onClick={onSelectHome}
              className="block text-left text-white/75 hover:text-white transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('education')}
              className="block text-left text-white/75 hover:text-white transition-colors"
            >
              Education &amp; CV
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('story')}
              className="block text-left text-white/75 hover:text-white transition-colors"
            >
              My story
            </button>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-widest text-white/45 mb-3">
              Connect
            </p>
            {Object.values(profileData.socials).map((social) => (
              <a
                key={social.label}
                href={safeExternalUrl(social.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/75 hover:text-white transition-colors"
              >
                {social.label} ({social.handle})
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-white/45">
          <span>© 2026 {profileData.name}. All rights reserved.</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
