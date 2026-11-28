import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  CreditCard,
  Download,
  FileText,
  Github,
  Linkedin,
} from 'lucide-react'
import { profileData } from '../data/portfolioData'
import { safeExternalUrl } from '../utils/security'
import SplitFlapDisplay from './SplitFlapDisplay'

export default function HeroSection({
  onExploreDoors,
  onNavigateContact,
  onOpenVisitingCard,
  onOpenResume,
}) {
  const portraitRef = useRef(null)
  const [isPortraitHovered, setIsPortraitHovered] = useState(false)

  const handlePortraitPointerMove = (e) => {
    const el = portraitRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    if (!isPortraitHovered) setIsPortraitHovered(true)
  }

  return (
    <section
      id="home"
      className="relative max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end min-h-[calc(100vh-148px)]">
        {/* Left Column: Intro + Split-Flap + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-7 flex flex-col items-start self-center pb-4 lg:pb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-inkMuted mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{profileData.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[66px] font-bold tracking-[-0.03em] leading-[1.06] text-ink">
            Hi, I&apos;m {profileData.name}.
          </h1>
          <p className="text-2xl sm:text-4xl xl:text-[46px] font-semibold tracking-[-0.025em] leading-[1.15] text-ink/90 mt-1 mb-4 sm:mb-6">
            Aspiring
          </p>

          {/* Signature Role Flip Display */}
          <div className="w-full">
            <SplitFlapDisplay roles={profileData.splitFlapRoles} />
          </div>

          <p className="mt-5 font-mono text-xs sm:text-[13px] font-medium text-ink bg-white/80 border border-black/10 px-3.5 py-2 rounded-xl">
            {profileData.headline}
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-inkMuted leading-relaxed">
            {profileData.bioShort}
          </p>

          {/* Action Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreDoors}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] text-[#F5F4F0] text-sm font-medium hover:bg-black/85 transition-all shadow-sm"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={profileData.resumePdfUrl || '/resume.pdf'}
              download="Avinash_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ink text-sm font-medium hover:bg-black/5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white/70 text-ink text-sm font-medium hover:bg-white transition-colors"
            >
              <span>Contact Me</span>
            </button>
          </div>

          {/* Direct Recruiter Quick Links: GitHub, LinkedIn, Preview CV */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href={safeExternalUrl(profileData.socials.github.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-black/10 text-ink hover:bg-white transition-colors font-medium"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub ({profileData.socials.github.handle})</span>
            </a>
            <a
              href={safeExternalUrl(profileData.socials.linkedin.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-black/10 text-ink hover:bg-white transition-colors font-medium"
            >
              <Linkedin className="w-3.5 h-3.5 text-blue-700" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-inkMuted hover:text-ink hover:bg-black/5 transition-colors font-medium"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Preview CV</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Transparent Cutout Portrait + Visiting Card (flush to Hero bottom strip) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end self-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[510px]">
            {profileData.portraitImage ? (
              <div
                ref={portraitRef}
                onPointerEnter={handlePortraitPointerMove}
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={() => setIsPortraitHovered(false)}
                className="relative flex justify-center items-end"
                style={{ '--mx': '-240px', '--my': '-240px' }}
              >
                {/* Base B&W Portrait */}
                <img
                  src={profileData.portraitImage}
                  alt={profileData.name}
                  className="block w-full h-auto max-h-[540px] sm:max-h-[610px] object-contain object-bottom select-none grayscale contrast-[1.06]"
                />
                {/* Natural Color Spotlight Layer revealed around cursor */}
                <img
                  src={profileData.portraitImage}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 w-full h-full object-contain object-bottom select-none transition-opacity duration-300 ease-out ${
                    isPortraitHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    maskImage:
                      'radial-gradient(155px circle at var(--mx) var(--my), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.82) 48%, rgba(0, 0, 0, 0) 100%)',
                    WebkitMaskImage:
                      'radial-gradient(155px circle at var(--mx) var(--my), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.82) 48%, rgba(0, 0, 0, 0) 100%)',
                  }}
                />
              </div>
            ) : (
              /* Editorial Monochrome Studio Portrait Frame (ready for real photo swap) */
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#ECEAE2] via-[#E5E2D8] to-[#F5F4F0] aspect-[4/4.5] border border-black/10 shadow-[0_24px_54px_rgba(0,0,0,0.07)] flex flex-col justify-between p-6">
                {/* Subtle studio grid */}
                <div
                  className="absolute inset-0 opacity-35 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(17,17,19,0.16) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                <div className="relative flex items-center justify-between text-[11px] font-mono text-inkMuted">
                  <span>BTEUP • CSE 355</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/75 border border-black/10 text-ink">
                    2025–2028
                  </span>
                </div>

                {/* Stylized Monochrome Blazer Silhouette + Monogram */}
                <div className="relative flex-1 flex flex-col items-center justify-center my-2">
                  <svg
                    viewBox="0 0 240 240"
                    className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-sm"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#262629" />
                        <stop offset="100%" stopColor="#111113" />
                      </linearGradient>
                    </defs>
                    {/* Minimalist head silhouette */}
                    <circle cx="120" cy="74" r="34" fill="#1F1F23" />
                    {/* Collar & shirt */}
                    <path d="M96 112 L120 154 L144 112 Z" fill="#F5F4F0" />
                    {/* Tie */}
                    <path d="M116 122 L124 122 L127 166 L120 176 L113 166 Z" fill="#182B49" />
                    {/* Shoulders & blazer */}
                    <path
                      d="M42 222 C44 156, 72 118, 98 112 L120 158 L142 112 C168 118, 196 156, 198 222 Z"
                      fill="url(#suitGrad)"
                    />
                    {/* Crisp monogram badge on chest */}
                    <rect
                      x="148"
                      y="156"
                      width="30"
                      height="18"
                      rx="4"
                      fill="#F5F4F0"
                      opacity="0.92"
                    />
                    <text
                      x="163"
                      y="169"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#111113"
                    >
                      AK
                    </text>
                  </svg>
                  <div className="text-center -mt-2">
                    <p className="text-sm font-bold text-ink">{profileData.name}</p>
                    <p className="text-[11px] font-mono text-inkMuted">
                      Java (Basic → Advance) • Web Dev • AI Creator
                    </p>
                  </div>
                </div>

                <div className="relative flex justify-end text-[10px] font-mono text-inkMuted/80">
                  <span>Govt. Polytechnic Mahasi, Bahraich</span>
                </div>
              </div>
            )}

            {/* Floating "My visiting card" Interactive Pill (matching reference position) */}
            <motion.button
              type="button"
              onClick={onOpenVisitingCard}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="z-20 absolute bottom-8 left-6 sm:bottom-12 sm:left-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1C1F] text-[#F5F4F0] text-xs font-medium shadow-[0_12px_24px_rgba(0,0,0,0.28)] border border-white/15 hover:bg-black transition-colors"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>My visiting card</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom 3-Column Strip inside Hero (portrait sits flush on top of this divider) */}
      <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono tracking-wider text-inkMuted">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>{profileData.heroStatus}</span>
        </div>

        <div className="hidden md:block">{profileData.locationTag}</div>

        <button
          type="button"
          onClick={onExploreDoors}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/[0.05] hover:bg-black/10 text-ink font-medium transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3 h-3" />
        </button>
      </div>
    </section>
  )
}
