"use client"

import React from 'react'

const PRICING_TIERS = [
  {
    id: "starter",
    badge: null,
    subtitle: "Core Stems",
    title: "Starter",
    desc: "The essential trio — lead, bass, and drums. Everything you need to build a dark psytrance foundation.",
    originalPrice: "$15",
    price: "$9",
    savings: "Save 40%",
    gradientFrom: "#7B00FF",
    gradientTo: "#00D4FF",
    features: [
      "Lead Synth stem",
      "Psy Bass stem",
      "Full Drums stem",
      "24-bit / 44.1kHz WAV",
      "Royalty-free license",
    ],
    cta: "Buy Starter — $9",
  },
  {
    id: "full",
    badge: "MOST POPULAR",
    subtitle: "All 5 Stems",
    title: "Full Pack",
    desc: "The complete weapon. Every stem from The Dark Session — rebuild, remix, or craft something entirely new.",
    originalPrice: "$29",
    price: "$19",
    savings: "Save 35%",
    gradientFrom: "#FF00AA",
    gradientTo: "#7B00FF",
    features: [
      "All 5 stems included",
      "Lead Synth + Psy Bass",
      "Full Drums + Atmosphere",
      "FX & Risers stem",
      "24-bit / 44.1kHz WAV",
      "Royalty-free license",
      "BPM + key documentation",
    ],
    cta: "Buy Full Pack — $19",
  },
  {
    id: "producer",
    badge: null,
    subtitle: "Full Bundle",
    title: "Producer",
    desc: "Everything in Full Pack plus production notes, arrangement guide, and priority support from Yoni.",
    originalPrice: "$59",
    price: "$39",
    savings: "Save 34%",
    gradientFrom: "#00D4FF",
    gradientTo: "#FF00AA",
    features: [
      "All 5 stems included",
      "Production notes PDF",
      "Arrangement guide",
      "BPM + key + scale info",
      "24-bit / 44.1kHz WAV",
      "Royalty-free license",
      "Priority email support",
    ],
    cta: "Buy Producer — $39",
  },
]

export default function PricingCards() {
  return (
    <>
      <div className="flex justify-center items-start flex-wrap py-6">
        {PRICING_TIERS.map(({ id, badge, subtitle, title, desc, originalPrice, price, savings, gradientFrom, gradientTo, features, cta }) => (
          <div
            key={id}
            className="group relative w-[300px] mx-5 my-8 transition-all duration-500"
          >
            {/* Skewed gradient panel */}
            <span
              className="absolute top-0 bottom-0 left-[50px] w-1/2 rounded-xl transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-60px)]"
              style={{ background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})` }}
            />
            {/* Blur glow behind panel */}
            <span
              className="absolute top-0 bottom-0 left-[50px] w-1/2 rounded-xl transform skew-x-[15deg] blur-[28px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-60px)]"
              style={{ background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})` }}
            />

            {/* Animated blobs */}
            <span className="pointer-events-none absolute inset-0 z-10">
              <span className="absolute top-0 left-0 w-0 h-0 rounded-lg opacity-0 bg-white/[0.06] backdrop-blur-[10px] transition-all duration-100 animate-pricing-blob group-hover:top-[-44px] group-hover:left-[44px] group-hover:w-[88px] group-hover:h-[88px] group-hover:opacity-100" />
              <span className="absolute bottom-0 right-0 w-0 h-0 rounded-lg opacity-0 bg-white/[0.06] backdrop-blur-[10px] transition-all duration-500 animate-pricing-blob [animation-delay:-1s] group-hover:bottom-[-44px] group-hover:right-[44px] group-hover:w-[88px] group-hover:h-[88px] group-hover:opacity-100" />
            </span>

            {/* Card content */}
            <div
              className="relative z-20 left-0 px-7 py-7 rounded-xl text-white transition-all duration-500 group-hover:left-[-18px] flex flex-col gap-0"
              style={{
                background: "rgba(4, 0, 14, 0.82)",
                backdropFilter: "blur(14px)",
                border: `1px solid ${gradientFrom}30`,
                boxShadow: `0 8px 40px rgba(0,0,0,0.5)`,
              }}
            >
              {badge && (
                <div className="mb-3">
                  <span
                    className="font-mono text-[10px] tracking-[0.28em] px-3 py-1 rounded-full uppercase"
                    style={{ background: `${gradientFrom}22`, color: gradientFrom, border: `1px solid ${gradientFrom}45` }}
                  >
                    {badge}
                  </span>
                </div>
              )}

              <p className="font-mono text-[10px] tracking-[0.3em] uppercase mb-1" style={{ color: gradientFrom }}>
                {subtitle}
              </p>
              <h2 className="font-orbitron font-black text-[1.6rem] text-white mb-2 leading-tight">{title}</h2>

              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-mono text-xs text-gray-600 line-through">{originalPrice}</span>
                <span className="font-orbitron font-black text-[2rem] text-white leading-none">{price}</span>
                <span className="font-mono text-[10px] text-green-400 tracking-wide">{savings}</span>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed mb-5">{desc}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs font-mono text-gray-300">
                    <svg
                      className="w-3 h-3 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      style={{ color: gradientFrom }}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3 rounded-lg font-black font-orbitron text-[10px] tracking-[0.2em] uppercase text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[.98] cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
                  boxShadow: `0 0 22px ${gradientFrom}45`,
                }}
              >
                {cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pricing-blob {
          0%, 100% { transform: translateY(8px); }
          50%       { transform: translate(-8px); }
        }
        .animate-pricing-blob { animation: pricing-blob 2s ease-in-out infinite; }
      `}</style>
    </>
  )
}
