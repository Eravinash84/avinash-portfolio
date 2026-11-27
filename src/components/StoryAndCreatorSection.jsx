import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Instagram, Linkedin, Youtube } from 'lucide-react'
import { profileData } from '../data/portfolioData'

const socialCards = [
  { key: 'youtube', icon: Youtube, badgeBg: 'bg-red-500/10 text-red-600' },
  { key: 'github', icon: Github, badgeBg: 'bg-black/[0.06] text-ink' },
  { key: 'linkedin', icon: Linkedin, badgeBg: 'bg-blue-600/10 text-blue-700' },
  { key: 'instagram', icon: Instagram, badgeBg: 'bg-pink-500/10 text-pink-600' },
]

export default function StoryAndCreatorSection() {
  return (
    <section
      id="story"
      className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16 sm:py-24 border-t border-black/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Authentic Story */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            My Story
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink">
            From UP Board to CSE &amp; Tech Creation
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-ink/80 leading-relaxed">
            {profileData.storyParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {profileData.storyHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white border border-black/[0.08] p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-inkMuted">
                  {item.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-ink">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: YouTube, GitHub, LinkedIn & Instagram Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-6"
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
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl bg-white border border-black/[0.08] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all flex flex-col justify-between min-h-[172px]"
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
                    <h3 className="text-lg font-bold text-ink">{item.label}</h3>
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
    </section>
  )
}
