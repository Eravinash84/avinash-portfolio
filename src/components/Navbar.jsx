import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { profileData } from '../data/portfolioData'

function getFormattedTime() {
  const now = new Date()
  const timeStr = now
    .toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .replace(' ', '')
    .toLowerCase()
  const dateStr = now.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  return { time: timeStr, date: dateStr }
}

export default function Navbar({
  activeDoorId,
  onSelectHome,
  onSelectDoor,
  onNavigateSection,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [timeInfo, setTimeInfo] = useState(getFormattedTime)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const updateClock = () => setTimeInfo(getFormattedTime())
    const timer = setInterval(updateClock, 15000)
    return () => clearInterval(timer)
  }, [])

  const handleNavClick = (action) => {
    setMobileOpen(false)
    action()
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F4F0]/90 backdrop-blur-md border-b border-black/10 shadow-[0_2px_16px_rgba(0,0,0,0.03)]'
          : 'bg-[#F5F4F0]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Mobile Brand + Menu Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={onSelectHome}
            className="font-semibold text-sm tracking-tight text-ink"
          >
            {profileData.name}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium text-inkMuted">
          <button
            type="button"
            onClick={onSelectHome}
            className={`transition-colors hover:text-ink ${
              !activeDoorId ? 'text-ink font-semibold' : ''
            }`}
          >
            Home
          </button>

          {profileData.doors.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => onSelectDoor(door.id)}
              className={`transition-colors hover:text-ink ${
                activeDoorId === door.id ? 'text-ink font-semibold underline underline-offset-4' : ''
              }`}
            >
              {door.title}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onNavigateSection('education')}
            className="transition-colors hover:text-ink"
          >
            Education &amp; CV
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('story')}
            className="transition-colors hover:text-ink"
          >
            My story
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="transition-colors hover:text-ink"
          >
            Contact
          </button>
        </nav>

        {/* Right Utility: Local Time + Resume Pill */}
        <div className="flex items-center gap-3 ml-auto">
          <div className="hidden sm:flex items-center gap-2 text-xs text-inkMuted">
            <span className="px-2 py-0.5 rounded bg-black/[0.05] text-ink font-medium">
              Local time
            </span>
            <span className="font-mono text-[11px] text-ink">
              {timeInfo.time || 'ist'}
            </span>
            <span className="hidden xl:inline text-black/25">•</span>
            <span className="hidden xl:inline font-mono text-[11px]">
              {timeInfo.date}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111113] text-[#F5F4F0] text-xs font-medium hover:bg-black/80 transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume / CV</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-black/10 bg-[#F5F4F0]"
          >
            <div className="px-4 py-4 flex flex-col gap-2 text-sm font-medium">
              <button
                type="button"
                onClick={() => handleNavClick(onSelectHome)}
                className="text-left py-2 px-3 rounded-xl hover:bg-black/5 text-ink"
              >
                Home
              </button>
              <div className="px-3 pt-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-inkMuted">
                Explore Doors
              </div>
              {profileData.doors.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => handleNavClick(() => onSelectDoor(door.id))}
                  className="text-left py-2 px-3 rounded-xl hover:bg-black/5 flex items-center justify-between text-ink"
                >
                  <span>{door.title}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: door.color }}
                  />
                </button>
              ))}
              <div className="h-px bg-black/10 my-1" />
              <button
                type="button"
                onClick={() => handleNavClick(() => onNavigateSection('education'))}
                className="text-left py-2 px-3 rounded-xl hover:bg-black/5 text-ink"
              >
                Education &amp; CV
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onNavigateSection('story'))}
                className="text-left py-2 px-3 rounded-xl hover:bg-black/5 text-ink"
              >
                My story &amp; YouTube
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onNavigateSection('contact'))}
                className="text-left py-2 px-3 rounded-xl hover:bg-black/5 text-ink"
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
