import React from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Calculator,
  CheckCircle2,
  Flame,
  Heart,
  Play,
  Terminal,
  Wallet,
} from 'lucide-react'

function PcScreenContent({ data, accentColor }) {
  const variant = data.variant

  if (variant === 'portfolio-live') {
    return (
      <div className="h-full bg-[#F5F4F0] text-[#111113] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono text-inkMuted">
          <span>{data.url}</span>
          <span className="px-2 py-0.5 rounded-full bg-black text-white">LIVE</span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
          <div className="col-span-7 space-y-2">
            <p className="text-sm sm:text-base font-bold leading-tight">
              {data.heading}
            </p>
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block rounded-lg bg-[#111113] p-1 shadow"
            >
              <span className="block rounded-md bg-white px-2.5 py-1 text-[10px] font-bold text-[#111113]">
                Java Developer • Freelancer
              </span>
            </motion.div>
            <p className="text-[9px] text-inkMuted">
              Java • React • 3D Doors • ATS Resume
            </p>
          </div>
          <div className="col-span-5 grid grid-cols-4 gap-1">
            {['#182B49', '#45243A', '#70826C', '#B55427'].map((c, idx) => (
              <motion.div
                key={c}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 2.2,
                  delay: idx * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-14 rounded-t-full border border-black/10"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {data.cards.map((c) => (
            <div
              key={c}
              className="px-2 py-1 rounded-lg bg-white border border-black/5 text-[9px] font-medium truncate"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'campus-portal') {
    return (
      <div className="h-full bg-[#FAF9F6] text-[#111113] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#45243A]" />
            <span className="text-[10px] font-bold">GP Mahasi Portal</span>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#45243A]/10 text-[#45243A]">
            {data.metric}
          </span>
        </div>

        <div className="my-2">
          <p className="text-xs sm:text-sm font-bold">{data.heading}</p>
          <p className="text-[9px] text-inkMuted">
            Academic notices, lab schedules &amp; circular board
          </p>
        </div>

        <div className="space-y-1.5 overflow-hidden">
          {data.cards.map((item, idx) => (
            <motion.div
              key={item}
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 2.8,
                delay: idx * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.07] text-[10px]"
            >
              <span className="font-medium">{item}</span>
              <span className="font-mono text-[8px] text-emerald-700 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                ACTIVE
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'dark-saas') {
    return (
      <div className="h-full bg-[#111113] text-[#F5F4F0] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {data.metric}
          </span>
          <span>DARK EDITORIAL</span>
        </div>

        <div className="my-auto py-2">
          <h4 className="text-base sm:text-xl font-bold tracking-tight">
            {data.heading}
          </h4>
          <div className="mt-3 flex items-end gap-1.5 h-12">
            {[42, 68, 54, 88, 72, 95, 64].map((hVal, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${hVal * 0.65}%`, `${hVal}%`, `${hVal * 0.7}%`] }}
                transition={{
                  duration: 2.2,
                  delay: i * 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-emerald-400"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {data.cards.map((c) => (
            <div
              key={c}
              className="px-2 py-1 rounded-lg bg-white/[0.07] border border-white/10 text-[9px] text-white/85 truncate"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'java-cli' || variant === 'api-dashboard') {
    return (
      <div className="h-full bg-[#141824] text-white p-4 sm:p-5 flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between text-[9px] text-sky-300">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3" />
            {data.metric}
          </span>
          <span className="text-emerald-400">JVM READY</span>
        </div>

        <div className="space-y-1.5 my-2">
          <p className="text-xs sm:text-sm font-bold font-sans">{data.heading}</p>
          {[
            { num: '01', cmd: 'Add Student / Expense Entry', tag: 'ArrayList' },
            { num: '02', cmd: 'Display Sorted Records', tag: 'OOPs' },
            { num: '03', cmd: 'Validate Input Safely', tag: 'Try-Catch' },
          ].map((row, idx) => (
            <motion.div
              key={row.num}
              animate={{ opacity: [0.68, 1, 0.68] }}
              transition={{ duration: 2.4, delay: idx * 0.45, repeat: Infinity }}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-[9px]"
            >
              <span>
                <span className="text-emerald-400 mr-2">{row.num}.</span>
                {row.cmd}
              </span>
              <span className="text-white/55">{row.tag}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5 font-sans">
          {data.cards.map((c) => (
            <div
              key={c}
              className="px-2 py-1 rounded-md bg-white/10 text-[9px] text-white/85 truncate"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    )
  }

  /* Generic clean browser fallback */
  return (
    <div className="h-full p-5 bg-gradient-to-b from-[#FAF9F6] to-[#F3F1EA] flex flex-col justify-between">
      <span
        className="inline-block w-fit px-2.5 py-1 rounded-full text-[10px] font-mono text-white"
        style={{ backgroundColor: accentColor || '#182B49' }}
      >
        {data.metric}
      </span>
      <h4 className="text-base sm:text-lg font-bold text-ink">{data.heading}</h4>
      <div className="grid grid-cols-3 gap-2">
        {(data.cards || []).map((c) => (
          <div
            key={c}
            className="p-2 rounded-xl bg-white border border-black/5 text-[10px] font-medium text-ink shadow-sm"
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  )
}

function PhoneScreenContent({ data, accentColor }) {
  const variant = data.variant

  if (variant === 'expense-app') {
    return (
      <div className="bg-[#111216] text-white px-4 pb-5 pt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[11px] font-bold leading-none">{data.appTitle}</p>
              <p className="text-[9px] text-white/50 mt-0.5">Monthly Books</p>
            </div>
          </div>
          <span className="text-[9px] font-mono text-emerald-400">LIVE</span>
        </div>

        <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 mb-3">
          <p className="text-[9px] text-white/50">Total Balance</p>
          <p className="text-base font-bold tracking-tight">{data.subtitle}</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              animate={{ width: ['48%', '72%', '56%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          {data.rows.map((row, i) => (
            <motion.div
              key={row.title}
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 2.6, delay: i * 0.35, repeat: Infinity }}
              className="p-2 rounded-xl bg-white/[0.05] flex items-center justify-between"
            >
              <span className="text-[10px] text-white/85">{row.title}</span>
              <span className="text-[10px] font-mono text-emerald-300">
                {row.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'calc-app') {
    const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+']
    return (
      <div className="bg-[#FAF9F6] text-[#111113] px-4 pb-5 pt-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold flex items-center gap-1">
            <Calculator className="w-3 h-3" />
            {data.appTitle}
          </span>
          <span className="text-[9px] font-mono text-inkMuted">CALC</span>
        </div>

        <div className="rounded-2xl bg-[#141416] text-white p-3 mb-3 text-right">
          <p className="text-[10px] font-mono text-white/50">128 × 16</p>
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xl font-mono font-bold mt-0.5"
          >
            2,048
          </motion.p>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {keys.map((k, idx) => {
            const isOp = ['÷', '×', '−', '+', '='].includes(k)
            return (
              <motion.div
                key={k}
                animate={
                  k === '='
                    ? { scale: [1, 0.92, 1] }
                    : idx === 5
                      ? { backgroundColor: ['#ECEAE3', '#D4D0C5', '#ECEAE3'] }
                      : {}
                }
                transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.08 }}
                className={`h-8 rounded-xl flex items-center justify-center text-xs font-mono font-semibold ${
                  k === '='
                    ? 'bg-[#111113] text-white'
                    : isOp
                      ? 'bg-[#E2DFD5] text-ink'
                      : 'bg-[#ECEAE3] text-ink'
                }`}
              >
                {k}
              </motion.div>
            )
          })}
        </div>
      </div>
    )
  }

  if (variant === 'streak-app') {
    return (
      <div className="bg-[#FAF9F6] text-[#111113] overflow-hidden">
        <div className="bg-[#70826C] text-white px-4 pt-2 pb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase">JAVA STREAK</span>
            <Flame className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <p className="text-lg font-bold leading-tight">18 Days</p>
          <p className="text-[10px] text-white/75">{data.subtitle}</p>
        </div>

        <div className="px-4 py-3.5 space-y-2.5">
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 14 }, (_, idx) => (
              <motion.div
                key={idx}
                animate={{ opacity: idx > 9 ? [0.45, 1, 0.45] : 1 }}
                transition={{ duration: 1.8, delay: idx * 0.1, repeat: Infinity }}
                className={`h-4 rounded-[4px] ${
                  idx < 12 ? 'bg-[#70826C]' : 'bg-black/10'
                }`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            {data.rows.map((row) => (
              <div
                key={row.title}
                className="p-2 rounded-xl bg-[#F0EEE8] flex items-center justify-between text-[10px]"
              >
                <span className="font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#70826C]" />
                  {row.title}
                </span>
                <span className="font-mono text-inkMuted">{row.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'reels-app') {
    return (
      <div className="bg-gradient-to-b from-[#1F1524] via-[#151518] to-[#111113] text-white px-4 pb-5 pt-2">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold">{data.appTitle}</span>
          <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[9px] font-mono">
            REELS
          </span>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#B55427]/35 to-purple-500/20 border border-white/10 p-4 mb-3 flex flex-col items-center text-center">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center mb-2"
          >
            <Play className="w-4 h-4 fill-white text-white ml-0.5" />
          </motion.div>
          <p className="text-[11px] font-semibold">AI Tools &amp; Tech Tips</p>
          <div className="mt-2 flex items-center gap-1 text-[9px] text-white/65">
            <Heart className="w-3 h-3 text-pink-400 fill-pink-400" />
            <span>{data.subtitle}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          {data.rows.map((row) => (
            <div
              key={row.title}
              className="p-2 rounded-xl bg-white/[0.06] flex items-center justify-between text-[10px]"
            >
              <span className="truncate">{row.title}</span>
              <span className="font-mono text-[9px] text-pink-300">{row.tag}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  /* Default Phone Screen */
  return (
    <div className="px-4 pb-5 pt-2 bg-[#FAF9F6]">
      <div
        className="w-9 h-9 rounded-xl mb-3 flex items-center justify-center text-white font-mono text-xs font-bold"
        style={{ backgroundColor: accentColor || '#182B49' }}
      >
        AK
      </div>
      <h4 className="text-sm font-bold text-ink">{data.appTitle}</h4>
      <p className="text-[11px] text-inkMuted mb-4">{data.subtitle}</p>
      <div className="space-y-2">
        {(data.rows || []).map((row) => (
          <div
            key={row.title}
            className="p-2.5 rounded-xl bg-[#F0EEE8] flex items-center justify-between gap-2"
          >
            <span className="text-[11px] font-medium text-ink truncate">
              {row.title}
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white text-inkMuted shrink-0">
              {row.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DeviceMockup({ type, data, accentColor }) {
  if (type === 'terminal') {
    return (
      <div className="w-full max-w-[460px] mx-auto rounded-2xl bg-[#141416] text-[#F5F4F0] shadow-xl border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#1D1D21] border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-white/60 flex items-center gap-1.5">
            <Terminal className="w-3 h-3" />
            {data.filename}
          </span>
        </div>
        <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto">
          {data.lines.map((line, idx) => (
            <motion.div
              key={idx}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 3, delay: idx * 0.15, repeat: Infinity }}
              className="flex gap-3"
            >
              <span className="text-white/25 select-none w-4 text-right">
                {idx + 1}
              </span>
              <span className="text-emerald-200/90 whitespace-pre">{line}</span>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'youtube') {
    return (
      <div className="w-full max-w-[460px] mx-auto rounded-2xl bg-[#141416] text-white shadow-xl border border-black/15 overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-[#232328] via-[#17171A] to-[#0E0E10] p-5 flex flex-col justify-between relative">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-mono uppercase tracking-wider">
              {data.badge}
            </span>
            <span className="text-[11px] font-mono text-white/50 flex items-center gap-1">
              <Activity className="w-3 h-3 text-red-400" />
              AI &amp; TECH
            </span>
          </div>
          <div className="flex items-center justify-center my-3">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-full bg-red-600/95 flex items-center justify-center shadow-lg"
            >
              <Play className="w-6 h-6 fill-white text-white ml-0.5" />
            </motion.div>
          </div>
          <div>
            <p className="text-sm font-semibold">{data.channelName}</p>
            <p className="text-[11px] text-white/60">Tutorials • Tools • Workflows</p>
          </div>
        </div>
        <div className="p-3.5 bg-[#1B1B1E] space-y-2">
          {data.videos.map((vid) => (
            <div
              key={vid}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.05] text-xs text-white/85"
            >
              <Play className="w-3 h-3 text-red-400 shrink-0" />
              <span className="truncate">{vid}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'phone' || type === 'app-phone') {
    const isDarkApp = ['expense-app', 'reels-app'].includes(data.variant)
    const topBarBg =
      data.variant === 'expense-app'
        ? 'bg-[#111216]'
        : data.variant === 'reels-app'
          ? 'bg-[#1F1524]'
          : data.variant === 'streak-app'
            ? 'bg-[#70826C]'
            : 'bg-[#FAF9F6]'
    const bottomBarBg = isDarkApp ? 'bg-[#111216]' : 'bg-[#FAF9F6]'

    return (
      <div className="w-[235px] sm:w-[255px] mx-auto">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-[38px] bg-[#161619] p-2.5 shadow-[0_24px_48px_rgba(0,0,0,0.22)] ring-1 ring-white/15"
        >
          <div className={`rounded-[29px] overflow-hidden ${bottomBarBg}`}>
            {/* Dynamic Island Notch */}
            <div className={`pt-2.5 pb-2 flex justify-center ${topBarBg}`}>
              <div className="w-16 h-4 rounded-full bg-[#09090B]" />
            </div>

            <PhoneScreenContent data={data} accentColor={accentColor} />

            {/* Home Indicator */}
            <div className={`py-2 flex justify-center ${bottomBarBg}`}>
              <div
                className={`w-20 h-1 rounded-full ${
                  isDarkApp ? 'bg-white/30' : 'bg-black/25'
                }`}
              />
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  /* Realistic iMac / Desktop PC Monitor for Web Development & Dashboards */
  return (
    <div className="w-full max-w-[490px] mx-auto">
      <div className="rounded-t-2xl rounded-b-lg bg-[#141416] p-2 sm:p-2.5 shadow-[0_22px_45px_rgba(0,0,0,0.16)] border border-black/20">
        {/* Top Browser Address Bar */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-t-lg bg-[#222226] border-b border-white/10">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400/75" />
            <span className="w-2 h-2 rounded-full bg-amber-400/75" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
          </div>
          <div className="flex-1 text-center">
            <span className="inline-block px-2.5 py-0.5 rounded bg-black/40 text-[9px] font-mono text-white/65">
              {data.url}
            </span>
          </div>
        </div>

        {/* Distinct Animated PC Screen Content */}
        <div className="aspect-[16/10] rounded-b-lg overflow-hidden bg-white">
          <PcScreenContent data={data} accentColor={accentColor} />
        </div>
      </div>

      {/* Brushed Aluminum Monitor Chin & Stand */}
      <div className="mx-auto w-full h-3.5 rounded-b-xl bg-gradient-to-b from-[#E5E4DF] to-[#CBC9C2] border-x border-b border-black/10 flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-black/20" />
      </div>
      <div className="mx-auto w-14 h-5 bg-gradient-to-b from-[#BDBBB4] to-[#D6D4CD] shadow-inner" />
      <div className="mx-auto w-28 h-1.5 rounded-full bg-[#B4B2AA] shadow-sm" />
    </div>
  )
}
