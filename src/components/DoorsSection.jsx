import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { profileData } from '../data/portfolioData'

export default function DoorsSection({ onEnterDoor }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [openingId, setOpeningId] = useState(null)
  const [lampOn, setLampOn] = useState(false)

  const handleDoorClick = (doorId) => {
    if (openingId) return
    setOpeningId(doorId)
    setTimeout(() => {
      onEnterDoor(doorId)
      setOpeningId(null)
      setHoveredIdx(null)
    }, 520)
  }

  const hoveredDoor = hoveredIdx !== null ? profileData.doors[hoveredIdx] : null

  return (
    <section
      id="doors"
      className="relative max-w-[1360px] mx-auto px-4 sm:px-8 py-16 sm:py-24 overflow-hidden"
    >
      {/* Optional warm studio glow controlled by the hanging brass pull-cord */}
      <AnimatePresence>
        {lampOn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-x-0 top-12 bottom-10 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 55% 35%, rgba(232, 195, 120, 0.24) 0%, rgba(245, 244, 240, 0) 68%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Section Title */}
      <div className="relative text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink">
          Magic happens behind the doors
        </h2>
        <p className="mt-3 text-xs sm:text-sm font-mono text-inkMuted">
          HOVER A DOOR TO PREVIEW • CLICK TO ENTER
        </p>
      </div>

      {/* Hanging Brass Pull-Cord (matching reference right-side pendant) */}
      <div className="hidden xl:flex flex-col items-center absolute right-6 top-8 z-20">
        <motion.button
          type="button"
          onClick={() => setLampOn((prev) => !prev)}
          whileHover={{ rotate: [0, 4, -4, 2, 0] }}
          whileTap={{ y: 14 }}
          transition={{ duration: 0.6 }}
          className="group flex flex-col items-center focus:outline-none"
          title="Pull cord to toggle warm studio spotlight"
          aria-label="Toggle studio spotlight"
        >
          <div className="w-[2px] h-40 bg-gradient-to-b from-[#9E7836] via-[#C9A45C] to-[#8C6828]" />
          <div
            className={`w-5 h-7 rounded-full transition-all duration-300 ${
              lampOn
                ? 'bg-[#F6D37A] shadow-[0_0_24px_rgba(246,211,122,0.95)]'
                : 'brass-hardware'
            }`}
          />
          <span className="mt-2 text-[10px] font-mono text-inkMuted opacity-0 group-hover:opacity-100 transition-opacity">
            {lampOn ? 'Lamp On' : 'Pull'}
          </span>
        </motion.button>
      </div>

      {/* Doors Stage + Hover Preview Overlay */}
      <div
        className="relative"
        onMouseLeave={() => {
          if (!openingId) setHoveredIdx(null)
        }}
      >
        {/* 4 Arched Doors Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-9 max-w-[1140px] mx-auto">
          {profileData.doors.map((door, idx) => {
            const isHovered = hoveredIdx === idx
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx
            const isOpening = openingId === door.id

            return (
              <motion.div
                key={door.id}
                onMouseEnter={() => {
                  if (!openingId) setHoveredIdx(idx)
                }}
                animate={{
                  opacity: openingId
                    ? isOpening
                      ? 1
                      : 0.08
                    : isDimmed
                      ? 0.08
                      : 1,
                  scale: isOpening ? 1.06 : isHovered ? 1.02 : 1,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center"
              >
                {/* Arched Alcove Frame */}
                <button
                  type="button"
                  onClick={() => handleDoorClick(door.id)}
                  className="group relative w-full max-w-[235px] aspect-[1/1.88] rounded-t-full p-2.5 sm:p-3 bg-[#E9E6DD] door-alcove border border-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  style={{ perspective: 1200 }}
                  aria-label={`Enter ${door.title}`}
                >
                  {/* Glowing Interior Space revealed as door swings open */}
                  <div
                    className="absolute inset-2.5 sm:inset-3 rounded-t-full bg-gradient-to-b from-white via-[#FAF8F2] to-[#EFECE3] pointer-events-none"
                    style={{
                      boxShadow: 'inset 0 8px 24px rgba(0,0,0,0.12)',
                    }}
                  />

                  {/* Hinged 3D Door Leaf */}
                  <motion.div
                    animate={
                      isOpening
                        ? { rotateY: -82 }
                        : isHovered
                          ? { rotateY: -8 }
                          : { rotateY: 0 }
                    }
                    transition={{
                      duration: isOpening ? 0.5 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformOrigin: 'left center',
                      backgroundColor: door.color,
                    }}
                    className="relative w-full h-full rounded-t-full door-leaf flex flex-col items-center justify-between py-10 sm:py-12 px-4 overflow-hidden"
                  >
                    {/* Subtle arched trim molding */}
                    <div className="absolute inset-3 rounded-t-full border border-white/10 pointer-events-none" />

                    {/* Brass Nameplate Plaque */}
                    <div className="relative mt-6 sm:mt-8 w-[84%] py-2 sm:py-2.5 px-2 rounded-[3px] brass-plaque text-center">
                      <span className="block font-mono font-semibold text-[9px] sm:text-[11px] tracking-[0.14em] text-[#2A1E08] leading-tight uppercase">
                        {door.plaque}
                      </span>
                    </div>

                    {/* Center "Click to enter" Pill on Hover */}
                    <AnimatePresence>
                      {(isHovered || isOpening) && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.18 }}
                          className="relative z-10 px-3.5 py-1.5 rounded-full bg-[#111113]/90 text-[#F5F4F0] text-[11px] font-medium shadow-lg border border-white/15"
                        >
                          {isOpening ? 'Opening...' : 'Click to enter'}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Brass Lever Handle & Keyhole on Right Edge */}
                    <div className="relative w-full flex justify-end pr-1.5 sm:pr-2.5 mb-8 sm:mb-10">
                      <div className="relative flex flex-col items-end">
                        {/* Backplate */}
                        <div className="w-2.5 sm:w-3 h-9 sm:h-11 rounded-full brass-hardware" />
                        {/* Lever Handle */}
                        <div className="absolute top-2.5 right-1 w-7 sm:w-9 h-2 sm:h-2.5 rounded-full brass-hardware" />
                      </div>
                    </div>
                  </motion.div>
                </button>

                {/* Mobile Title Label under each door */}
                <span className="mt-3 lg:hidden text-xs sm:text-sm font-semibold text-ink">
                  {door.title}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* Desktop Hover Preview Panel (pointer-events-none so mouse moves cleanly between doors!) */}
        <AnimatePresence mode="wait">
          {hoveredDoor && !openingId && (
            <motion.div
              key={hoveredDoor.id}
              initial={{ opacity: 0, x: hoveredIdx <= 1 ? 18 : -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: hoveredIdx <= 1 ? 10 : -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`hidden lg:flex pointer-events-none absolute top-1/2 -translate-y-1/2 z-10 max-w-md ${
                hoveredIdx === 0
                  ? 'left-[28%] right-8'
                  : hoveredIdx === 1
                    ? 'left-[53%] right-4'
                    : hoveredIdx === 2
                      ? 'left-4 right-[53%]'
                      : 'left-8 right-[28%]'
              }`}
            >
              <div className="w-full rounded-3xl bg-[#F5F4F0]/90 backdrop-blur-sm p-6">
                <h3 className="text-3xl font-bold tracking-tight text-ink">
                  {hoveredDoor.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-inkMuted">
                  {hoveredDoor.eyebrow}
                </p>

                <ul className="mt-5 space-y-3">
                  {hoveredDoor.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm text-ink/85"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-white border border-black/15 flex items-center justify-center shrink-0">
                        <ArrowRight className="w-3 h-3 text-ink" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
