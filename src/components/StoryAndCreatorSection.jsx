import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Instagram, Linkedin, Youtube } from 'lucide-react'
import { profileData } from '../data/portfolioData'
import { safeExternalUrl } from '../utils/security'

const socialCards = [
  { key: 'youtube', icon: Youtube, badgeBg: 'bg-red-500/10 text-red-600' },
  { key: 'github', icon: Github, badgeBg: 'bg-black/[0.06] text-ink' },
  { key: 'linkedin', icon: Linkedin, badgeBg: 'bg-blue-600/10 text-blue-700' },
  { key: 'instagram', icon: Instagram, badgeBg: 'bg-pink-500/10 text-pink-600' },
]

export default function StoryAndCreatorSection() {
  const timeline = profileData.storyTimeline || []
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef([])

  useEffect(() => {
    if (!timeline.length) return

    const updateActiveMilestone = () => {
      const targetY = window.innerHeight * 0.42
      let closestIdx = 0
      let minDist = Infinity

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height * 0.35
        const dist = Math.abs(center - targetY)
        if (dist < minDist) {
          minDist = dist
          closestIdx = idx
        }
      })

      setActiveIndex(closestIdx)
    }

    updateActiveMilestone()
    window.addEventListener('scroll', updateActiveMilestone, { passive: true })
    window.addEventListener('resize', updateActiveMilestone, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActiveMilestone)
      window.removeEventListener('resize', updateActiveMilestone)
    }
  }, [timeline.length])

  const activeItem = timeline[activeIndex] || timeline[0]
  const progressPct = timeline.length
    ? ((activeIndex + 1) / timeline.length) * 100
    : 100

  const scrollToMilestone = (idx) => {
    setActiveIndex(idx)
    const el = itemRefs.current[idx]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="story"
      className="relative border-t border-black/10 py-16 sm:py-24 overflow-x-clip"
    >
      {/* Smooth shifting radial ambient glow matching "Let's go back in time." */}
      {activeItem && (
        <div
          className="pointer-events-none absolute -top-10 left-0 right-0 h-[520px] transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 18% 28%, ${activeItem.glowColor} 0%, rgba(245, 244, 240, 0) 62%)`,
          }}
        />
      )}

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Part 1: Scroll-Driven "Let's go back in time." Interactive Timeline */}
        {timeline.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Sticky Left Panel: Giant Rolling Year + Date Range + Step Counter */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-inkMuted mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-ink/60" />
                <span>My story</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink">
                Let&apos;s go back in time.
              </h2>

              {/* Rolling Year Display */}
              <div className="mt-6 sm:mt-8 h-[86px] sm:h-[118px] lg:h-[132px] overflow-hidden flex items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem.year}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -28, opacity: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[76px] sm:text-[106px] lg:text-[124px] font-bold tracking-[-0.04em] leading-none text-ink tabular-nums select-none"
                  >
                    {activeItem.year}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Period & Progress Bar */}
              <div className="mt-4 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkMuted">
                  {activeItem.period}
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-28 sm:w-32 h-[3px] rounded-full bg-black/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-[#111113] rounded-full"
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-ink">
                    {String(activeIndex + 1).padStart(2, '0')}
                    <span className="text-inkMuted">
                      {' '}
                      / {String(timeline.length).padStart(2, '0')}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Vertical Timeline Rail & Milestones */}
            <div className="lg:col-span-7 relative pl-6 sm:pl-10 border-l border-black/15 space-y-12 sm:space-y-20 py-2">
              {timeline.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <motion.article
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el
                    }}
                    onClick={() => scrollToMilestone(idx)}
                    animate={{ opacity: isActive ? 1 : 0.52 }}
                    transition={{ duration: 0.3 }}
                    className="relative cursor-pointer group"
                  >
                    {/* Timeline Node Dot on Vertical Rail */}
                    <span
                      className={`absolute -left-[31px] sm:-left-[47px] top-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-3.5 h-3.5 bg-[#111113] ring-4 ring-black/10'
                          : 'w-2.5 h-2.5 translate-x-[2px] bg-black/25 group-hover:bg-black/50'
                      }`}
                    />

                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkMuted">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-inkMuted">
                      {item.org}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ink/50 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </div>
        )}

        {/* Part 2: Highlights & YouTube / GitHub / LinkedIn / Instagram Creator Hub */}
        <div className="mt-20 pt-14 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              About Me &amp; Career Focus
            </span>
            <h3 className="mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
              Java Journey &amp; Learning in Public
            </h3>
            <div className="mt-3 space-y-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              {profileData.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              {profileData.storyHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white border border-black/[0.08] p-4 flex items-center justify-between gap-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-inkMuted">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-ink text-right">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Code, Tutorials &amp; Social Presence
            </span>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socialCards.map(({ key, icon: Icon, badgeBg }) => {
                const item = profileData.socials[key]
                return (
                  <a
                    key={key}
                    href={safeExternalUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-3xl bg-white border border-black/[0.08] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all flex flex-col justify-between min-h-[168px]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${badgeBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-inkMuted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>

                    <div className="mt-5">
                      <h4 className="text-lg font-bold text-ink">{item.label}</h4>
                      <p className="text-xs font-mono text-inkMuted mt-0.5">
                        {item.handle}
                      </p>
                      <p className="text-xs text-ink/75 mt-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
