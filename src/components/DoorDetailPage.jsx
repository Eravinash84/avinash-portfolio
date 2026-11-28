import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react'
import { profileData } from '../data/portfolioData'
import { safeExternalUrl } from '../utils/security'
import DeviceMockup from './DeviceMockup'

export default function DoorDetailPage({
  doorId,
  onBackToDoors,
  onSelectDoor,
}) {
  const door =
    profileData.doors.find((d) => d.id === doorId) || profileData.doors[0]

  return (
    <motion.div
      key={door.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-[1360px] mx-auto px-4 sm:px-8 pt-10 pb-20"
    >
      {/* Floating "Back to the doors" Pill matching Reference Video */}
      <button
        type="button"
        onClick={onBackToDoors}
        className="fixed bottom-6 left-4 sm:left-8 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1C1C1F] text-[#F5F4F0] text-xs font-medium shadow-[0_12px_28px_rgba(0,0,0,0.28)] border border-white/15 hover:bg-black transition-all hover:-translate-y-0.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to the doors</span>
      </button>

      {/* Page Header */}
      <div className="max-w-3xl mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-mono uppercase tracking-wider text-inkMuted mb-4">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: door.color }}
          />
          <span>{door.eyebrow}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-ink">
          {door.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-inkMuted leading-relaxed">
          {door.intro}
        </p>

        {/* Quick Door Switcher */}
        <div className="mt-6 flex flex-wrap gap-2">
          {profileData.doors.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => onSelectDoor(other.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                other.id === door.id
                  ? 'bg-[#111113] text-white'
                  : 'bg-white/75 border border-black/10 text-inkMuted hover:text-ink hover:bg-white'
              }`}
            >
              {other.title}
            </button>
          ))}
        </div>
      </div>

      {/* Sticky Stacked Project Cards (Reference Video Layout) */}
      <div className="space-y-8 sm:space-y-10 pb-10">
        {door.projects.map((project, idx) => {
          const reverse = idx % 2 === 1
          return (
            <div
              key={project.id}
              className="lg:sticky"
              style={{ top: `${88 + idx * 18}px`, zIndex: 10 + idx }}
            >
              <article className="rounded-[28px] bg-[#FFFFFF] border border-black/[0.08] shadow-[0_22px_50px_rgba(0,0,0,0.06)] p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-mono text-xs font-bold"
                        style={{ backgroundColor: door.color }}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-inkMuted">
                        {project.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5F4F0] border border-black/10 text-[11px] font-medium text-ink">
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        {project.status}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-inkMuted">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base text-ink/80 leading-relaxed">
                      {project.description}
                    </p>

                    {project.features && project.features.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="text-xs sm:text-sm text-inkMuted flex items-start gap-2"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ink/50 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-black/10 bg-[#FAF9F6] text-xs font-medium text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-mono text-inkMuted">
                        • {project.caption}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={safeExternalUrl(project.liveUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/15 bg-white text-ink text-xs font-medium hover:bg-black/5 transition-colors"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.linkUrl.startsWith('#') ? (
                          <button
                            type="button"
                            onClick={() => {
                              const target = document.getElementById(
                                project.linkUrl.slice(1),
                              )
                              if (target) {
                                target.scrollIntoView({ behavior: 'smooth' })
                              }
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111113] text-white text-xs font-medium hover:bg-black/85 transition-colors"
                          >
                            <span>{project.linkLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <a
                            href={safeExternalUrl(project.linkUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111113] text-white text-xs font-medium hover:bg-black/85 transition-colors"
                          >
                            <span>{project.linkLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Mockup Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="rounded-2xl bg-[#F5F4F0] p-4 sm:p-7 border border-black/5">
                      <DeviceMockup
                        type={project.mockupType}
                        data={project.mockupData}
                        accentColor={door.color}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          )
        })}
      </div>

      {/* Upcoming / Planned Backend Projects (clearly labeled as planned roadmap) */}
      {door.id === 'java-backend' && profileData.upcomingBackendProjects && (
        <div className="mt-10 rounded-[28px] bg-[#ECEAE3]/70 border border-black/10 p-6 sm:p-10">
          <div className="max-w-2xl mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-inkMuted">
              Upcoming / Planned Backend Projects
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Java, JDBC &amp; Spring Boot Learning Roadmap
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-inkMuted leading-relaxed">
              These projects are currently in my planned learning roadmap and will be
              marked completed only after full implementation and GitHub push.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profileData.upcomingBackendProjects.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-black/[0.08] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5F4F0] border border-black/10 font-mono text-[10px] text-inkMuted mb-3">
                    {item.status}
                  </span>
                  <h3 className="text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs text-inkMuted leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-black/10 text-[11px] font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
