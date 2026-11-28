import React from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Layers,
} from 'lucide-react'
import { profileData } from '../data/portfolioData'

export default function ResumeHubSection({ onOpenResume }) {
  return (
    <section
      id="education"
      className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16 sm:py-24 border-t border-black/10"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-inkMuted mb-3">
            <GraduationCap className="w-4 h-4 text-ink" />
            <span>Academic Background &amp; Recruiter Summary</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink">
            Education, Skills &amp; CV
          </h2>
          <p className="mt-3 text-sm sm:text-base text-inkMuted leading-relaxed">
            Everything an IT or MNC recruiter needs at a glance—academic credentials,
            Java &amp; web stack, and an instant ATS-friendly printable Resume.
          </p>
        </div>

        {/* Resume Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] text-[#F5F4F0] text-sm font-medium hover:bg-black/85 transition-colors shadow-sm"
          >
            <Eye className="w-4 h-4" />
            <span>Preview &amp; Print CV</span>
          </button>

          {profileData.resumePdfUrl ? (
            <a
              href={profileData.resumePdfUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ink text-sm font-medium hover:bg-black/5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ink text-sm font-medium hover:bg-black/5 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Save CV as PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* HR & Freelance Client Readiness Cards */}
      {profileData.hiringTracks && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {profileData.hiringTracks.map((track, idx) => {
            const Icon = idx === 0 ? Briefcase : Globe
            return (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#F5F4F0] border border-black/10 font-mono text-[10px] tracking-widest uppercase text-inkMuted">
                    {track.badge}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#111113] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-ink">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-sm text-inkMuted leading-relaxed">
                  {track.summary}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {track.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Education + Skills Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education Timeline */}
        <div className="lg:col-span-5 space-y-5">
          <h3 className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            Education
          </h3>
          {profileData.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl bg-white border border-black/[0.08] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F4F0] border border-black/10 font-mono text-[11px] text-ink">
                  {edu.duration}
                </span>
              </div>
              <h4 className="text-lg font-bold text-ink leading-snug">
                {edu.degree}
              </h4>
              <p className="text-sm font-medium text-ink/80 mt-1">
                {edu.institution}
              </p>
              <p className="text-xs font-mono text-inkMuted mt-0.5">
                {edu.board}
              </p>

              <ul className="mt-4 space-y-2">
                {edu.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-xs sm:text-sm text-inkMuted leading-relaxed flex items-start gap-2"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ink/50 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Technical Skills Matrix */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-inkMuted flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Technical Skills &amp; Learning Stack</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {profileData.skills.map((category, idx) => (
              <motion.div
                key={category.group}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl bg-white border border-black/[0.08] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)] flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-base font-bold text-ink mb-4">
                    {category.group}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-full bg-[#F5F4F0] border border-black/[0.07] text-xs font-medium text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
