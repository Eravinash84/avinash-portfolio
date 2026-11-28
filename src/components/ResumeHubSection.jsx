import React from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Download,
  Eye,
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
            Education, Skills &amp; Resume
          </h2>
          <p className="mt-3 text-sm sm:text-base text-inkMuted leading-relaxed">
            {profileData.careerGoal} — verified academic details, categorized technical
            skills, upcoming backend roadmap, and one-click ATS PDF resume.
          </p>
        </div>

        {/* Resume Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profileData.resumePdfUrl || '/resume.pdf'}
            download="Avinash_Kumar_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] text-[#F5F4F0] text-sm font-medium hover:bg-black/85 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume (PDF)</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ink text-sm font-medium hover:bg-black/5 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Preview CV</span>
          </button>
        </div>
      </div>

      {/* Career Objective & Learning Discipline Cards */}
      {profileData.hiringTracks && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {profileData.hiringTracks.map((track, idx) => {
            const Icon = idx === 0 ? Briefcase : Code2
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

      {/* Education + 3-Tier Technical Skills Split Grid */}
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

        {/* 3-Category Technical Skills Matrix */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="font-mono text-xs uppercase tracking-widest text-inkMuted flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Skills (3-Tier Breakdown)</span>
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {profileData.skillsThreeTier.map((category, idx) => (
              <motion.div
                key={category.tier}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl bg-white border border-black/[0.08] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h4 className="text-base sm:text-lg font-bold text-ink">
                    {category.tier}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5F4F0] border border-black/10 font-mono text-[10px] tracking-wider text-inkMuted">
                    {category.badge}
                  </span>
                </div>
                <p className="text-xs text-inkMuted mb-4">
                  {category.description}
                </p>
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming / Planned Backend Projects Roadmap */}
      {profileData.upcomingBackendProjects && (
        <div className="mt-12 rounded-[28px] bg-[#ECEAE3]/75 border border-black/10 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-inkMuted mb-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Upcoming / Planned Backend Projects</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink">
                Java, JDBC &amp; Spring Boot Project Roadmap
              </h3>
            </div>
            <span className="font-mono text-[11px] text-inkMuted">
              Planned builds — not yet completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profileData.upcomingBackendProjects.map((proj) => (
              <div
                key={proj.title}
                className="rounded-2xl bg-white border border-black/[0.08] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5F4F0] border border-black/10 font-mono text-[10px] text-inkMuted mb-3">
                    {proj.status}
                  </span>
                  <h4 className="text-base font-bold text-ink">{proj.title}</h4>
                  <p className="mt-1.5 text-xs text-inkMuted leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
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
    </section>
  )
}
