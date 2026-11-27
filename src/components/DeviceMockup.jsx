import React from 'react'
import { Play, Terminal } from 'lucide-react'

export default function DeviceMockup({ type, data, accentColor }) {
  if (type === 'terminal') {
    return (
      <div className="w-full max-w-[440px] mx-auto rounded-2xl bg-[#141416] text-[#F5F4F0] shadow-xl border border-white/10 overflow-hidden">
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
            <div key={idx} className="flex gap-3">
              <span className="text-white/25 select-none w-4 text-right">
                {idx + 1}
              </span>
              <span className="text-emerald-200/90 whitespace-pre">{line}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'youtube') {
    return (
      <div className="w-full max-w-[440px] mx-auto rounded-2xl bg-[#141416] text-white shadow-xl border border-black/15 overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-[#232328] via-[#17171A] to-[#0E0E10] p-5 flex flex-col justify-between relative">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-mono uppercase tracking-wider">
              {data.badge}
            </span>
            <span className="text-[11px] font-mono text-white/50">AI &amp; TECH</span>
          </div>
          <div className="flex items-center justify-center my-3">
            <div className="w-14 h-14 rounded-full bg-red-600/95 flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 fill-white text-white ml-0.5" />
            </div>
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

  if (type === 'phone') {
    return (
      <div className="w-[230px] sm:w-[250px] mx-auto rounded-[34px] bg-[#141416] p-2.5 shadow-2xl border border-black/20">
        <div className="rounded-[26px] bg-[#FAF9F6] text-[#111113] overflow-hidden">
          {/* Dynamic Island Notch */}
          <div className="pt-2.5 pb-2 flex justify-center">
            <div className="w-16 h-4 rounded-full bg-[#141416]" />
          </div>
          <div className="px-4 pb-5 pt-2">
            <div
              className="w-9 h-9 rounded-xl mb-3 flex items-center justify-center text-white font-mono text-xs font-bold"
              style={{ backgroundColor: accentColor || '#182B49' }}
            >
              AK
            </div>
            <h4 className="text-sm font-bold text-ink">{data.appTitle}</h4>
            <p className="text-[11px] text-inkMuted mb-4">{data.subtitle}</p>
            <div className="space-y-2">
              {data.rows.map((row) => (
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
        </div>
      </div>
    )
  }

  /* Default: Laptop / Browser Window */
  return (
    <div className="w-full max-w-[440px] mx-auto rounded-2xl bg-[#FFFFFF] border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.08)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#ECEAE3] border-b border-black/5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
        </div>
        <div className="flex-1 text-center">
          <span className="inline-block px-3 py-0.5 rounded-md bg-white/80 text-[10px] font-mono text-inkMuted">
            {data.url}
          </span>
        </div>
      </div>
      <div className="p-5 sm:p-6 bg-gradient-to-b from-[#FAF9F6] to-[#F3F1EA]">
        <span
          className="inline-block px-2.5 py-1 rounded-full text-[10px] font-mono text-white mb-3"
          style={{ backgroundColor: accentColor || '#182B49' }}
        >
          {data.metric}
        </span>
        <h4 className="text-lg font-bold text-ink mb-4">{data.heading}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {data.cards.map((c) => (
            <div
              key={c}
              className="p-2.5 rounded-xl bg-white border border-black/5 text-[11px] font-medium text-ink shadow-sm"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
