import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function SplitFlapDisplay({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [roles.length])

  const currentRole = roles[roleIndex] || ''

  return (
    <motion.div
      layout
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="role-flip-stage inline-block max-w-full rounded-[18px] sm:rounded-[22px] bg-[#111113] p-[5px] pb-[8px] pr-[8px] sm:p-[6px] sm:pb-[10px] sm:pr-[10px] shadow-[0_18px_36px_rgba(17,17,19,0.16)]"
      aria-label={`Role: ${currentRole}`}
    >
      <div className="relative overflow-hidden rounded-[13px] sm:rounded-[16px] bg-white px-5 py-2.5 sm:px-8 sm:py-3.5 min-w-[210px] sm:min-w-[300px] flex items-center justify-start">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentRole}
            initial={{ rotateX: -75, y: 10, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={{ rotateX: 75, y: -10, opacity: 0 }}
            transition={{
              duration: 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block font-sans font-bold tracking-[-0.025em] leading-tight text-2xl sm:text-4xl md:text-[40px] text-[#111113] whitespace-nowrap"
          >
            {currentRole}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
