import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, CreditCard, FileText } from 'lucide-react'
import { profileData } from '../data/portfolioData'
import SplitFlapDisplay from './SplitFlapDisplay'

export default function HeroSection({
  onExploreDoors,
  onNavigateContact,
  onOpenVisitingCard,
  onOpenResume,
}) {
  return (
    <section
      id="home"
      className="relative max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 sm:pt-12 pb-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[calc(100vh-148px)]">
        {/* Left Column: Intro + Split-Flap + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-inkMuted mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{profileData.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[68px] font-bold tracking-[-0.03em] leading-[1.06] text-ink">
            Hi, I&apos;m {profileData.firstName}.
          </h1>
          <p className="text-3xl sm:text-5xl xl:text-[58px] font-semibold tracking-[-0.025em] leading-[1.1] text-ink/90 mt-1 mb-5 sm:mb-7">
            I am a
          </p>

          {/* Signature Airport-Board Split-Flap Role Display */}
          <div className="w-full">
            <SplitFlapDisplay roles={profileData.splitFlapRoles} />
          </div>

          <p className="mt-6 max-w-xl text-sm sm:text-base text-inkMuted leading-relaxed">
            {profileData.bioShort}
          </p>

          {/* Action Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateContact}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] text-[#F5F4F0] text-sm font-medium hover:bg-black/85 transition-all shadow-sm"
            >
              <span>Hire / Connect</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreDoors}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white/70 text-ink text-sm font-medium hover:bg-white transition-colors"
            >
              <span>See my work</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-black/10 text-inkMuted hover:text-ink hover:bg-black/5 text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>View CV</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Monochrome Studio Portrait / Editorial Frame + Visiting Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
            {profileData.portraitImage ? (
              <div className="relative rounded-3xl overflow-hidden bg-[#E9E7E0] aspect-[4/4.6] shadow-[0_24px_50px_rgba(0,0,0,0.08)]">
                <img
                  src={profileData.portraitImage}
                  alt={profileData.name}
                  className="w-full h-full object-cover grayscale contrast-115"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5F4F0] via-[#F5F4F0]/50 to-transparent pointer-events-none" />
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
              className="absolute bottom-7 left-5 sm:left-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1C1F] text-[#F5F4F0] text-xs font-medium shadow-[0_12px_24px_rgba(0,0,0,0.28)] border border-white/15 hover:bg-black transition-colors"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>My visiting card</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom 3-Column Strip inside Hero */}
      <div className="mt-8 pt-4 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono tracking-wider text-inkMuted">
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
