import React from 'react'

export default function SectionHeader({ tag, title, subtitle, center = true }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {tag && (
        <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold tracking-wider uppercase mb-3">
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl text-slate-800 mb-3 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
