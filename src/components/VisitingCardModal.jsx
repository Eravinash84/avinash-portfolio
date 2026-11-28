import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Instagram,
  Linkedin,
  MapPin,
  RotateCw,
  X,
  Youtube,
} from 'lucide-react'
import { profileData } from '../data/portfolioData'
import { safeExternalUrl } from '../utils/security'

export default function VisitingCardModal({ isOpen, onClose, onOpenResume }) {
  const [flipped, setFlipped] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setFlipped(false)
      return
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Digital Visiting Card"
            className="relative w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                Digital Visiting Card • {flipped ? 'Back' : 'Front'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#111113] text-xs font-semibold hover:bg-white/90 transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Flip Card</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                  aria-label="Close visiting card"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3D Card Container */}
            <div className="relative w-full min-h-[310px]" style={{ perspective: 1200 }}>
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full min-h-[310px] preserve-3d"
              >
                {/* FRONT FACE */}
                <div
                  onClick={() => setFlipped(true)}
                  className="absolute inset-0 backface-hidden cursor-pointer rounded-3xl bg-[#141416] text-[#F5F4F0] p-6 sm:p-8 flex flex-col justify-between shadow-2xl border border-white/10 overflow-hidden"
                >
                  <div
                    className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-20 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(212,180,117,0.65) 0%, transparent 70%)',
                    }}
                  />

                  <div className="flex items-start justify-between gap-4 relative">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-mono text-[#D4B475] mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>BTEUP CSE • 2ND YEAR</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {profileData.name}
                      </h3>
                      <p className="text-sm text-white/70 mt-1">
                        {profileData.professionalTitle} • CSE Diploma Student
                      </p>
                    </div>
                    {profileData.portraitImage ? (
                      <img
                        src={profileData.portraitImage}
                        alt={profileData.name}
                        className="w-14 h-14 rounded-2xl object-cover object-top border border-white/20 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-mono font-bold text-lg text-[#D4B475] shrink-0">
                        {profileData.initials}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 relative">
                    <div className="text-xs text-white/75 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4B475] shrink-0" />
                      <span>
                        Govt. Polytechnic, Mahasi, Bahraich • Uttar Pradesh
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Core Java', 'OOPs', 'MySQL', 'JDBC', 'Spring Boot'].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/10 text-[11px] font-mono text-white/85"
                          >
                            {tag}
                          </span>
                        ),
                      )}
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                      <span>TAP CARD TO FLIP FOR LINKS</span>
                      <span>↻ 180°</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#FFFFFF] text-[#111113] p-6 sm:p-8 flex flex-col justify-between shadow-2xl border border-black/10">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-inkMuted">
                          Connect &amp; Verify
                        </p>
                        <h4 className="text-lg font-bold text-ink">
                          {profileData.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onOpenResume()
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111113] text-white text-xs font-medium hover:bg-black/85 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View CV</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={safeExternalUrl(profileData.socials.github.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-[#ECEAE3] transition-colors text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <Github className="w-4 h-4" />
                          <span>GitHub ({profileData.socials.github.handle})</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-inkMuted" />
                      </a>

                      <a
                        href={safeExternalUrl(profileData.socials.linkedin.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-[#ECEAE3] transition-colors text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <Linkedin className="w-4 h-4" />
                          <span>LinkedIn</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-inkMuted" />
                      </a>

                      <a
                        href={safeExternalUrl(profileData.socials.youtube.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-[#ECEAE3] transition-colors text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <Youtube className="w-4 h-4 text-red-600" />
                          <span>YouTube AI Channel</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-inkMuted" />
                      </a>

                      <a
                        href={safeExternalUrl(profileData.socials.instagram.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-[#ECEAE3] transition-colors text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <Instagram className="w-4 h-4 text-pink-600" />
                          <span>{profileData.socials.instagram.handle}</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-inkMuted" />
                      </a>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-mono text-inkMuted truncate max-w-[230px]">
                      {profileData.email}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 text-xs font-medium hover:bg-black/5 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
