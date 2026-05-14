"use client"

import {
  Header,
  HeroContent,
  PulsingCircle,
  ShaderBackground,
} from "@/components/ui/shaders-hero-section"
import PricingCards from "@/components/ui/gradient-card-showcase"
import Image from "next/image"
import { useState } from "react"

// ─── Brand helpers ────────────────────────────────────────────────────────────
const GRAD = "linear-gradient(135deg, #7B00FF, #9D00FF)"
const GRAD2 = "linear-gradient(135deg, #9D00FF, #00D4FF)"
const TEXT_GRAD: React.CSSProperties = {
  background: "linear-gradient(135deg, #9D00FF, #00D4FF, #FF00AA)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
}

// ─── The 5 STEMS in the pack ─────────────────────────────────────────────────
const STEMS = [
  {
    id: 1,
    name: "Lead Synth",
    desc: "The main psychedelic lead — twisted, dark, hypnotic. The voice of the track.",
    color: "#9D00FF",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
  },
  {
    id: 2,
    name: "Psy Bass",
    desc: "Rolling, punchy, sub-heavy bass line that locks in with the kick and drives the floor.",
    color: "#00D4FF",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 3,
    name: "Full Drums",
    desc: "Kick, hi-hat, clap, and percussion — the complete drum layer, ready to drop in.",
    color: "#FF00AA",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    id: 4,
    name: "Atmosphere",
    desc: "Dark pads, drones, and ambient textures that create the psychedelic space.",
    color: "#00FF88",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    id: 5,
    name: "FX & Risers",
    desc: "Sweeps, impacts, psychedelic FX and build-ups. The glue that holds the energy.",
    color: "#FFB800",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
  },
]

const FAQS = [
  {
    q: "Can I use these stems in my own tracks and release them commercially?",
    a: "Yes — fully royalty-free for use in your own original productions. You can release commercially. You may not resell or redistribute the raw stem files themselves.",
  },
  {
    q: "What format are the stems in?",
    a: "All stems are 24-bit / 44.1kHz WAV files — the industry standard, compatible with every major DAW.",
  },
  {
    q: "Do I need specific plugins or a particular DAW?",
    a: "No. Stems are rendered audio, so zero plugins required. Works in Ableton, FL Studio, Logic, Cubase, Reaper, Pro Tools — anything.",
  },
  {
    q: "How do I receive my download after purchase?",
    a: "You'll get an instant download link by email right after checkout. Any issues — contact Yoni directly.",
  },
  {
    q: "Can I request a custom pack or a specific track?",
    a: "Yes — reach out directly via email to discuss custom requests or back-catalog tracks.",
  },
]

// ─── Reusable divider ─────────────────────────────────────────────────────────
function Divider() {
  return (
    <div
      className="w-full h-px my-0"
      style={{ background: "linear-gradient(90deg, transparent, rgba(155,0,255,.4), rgba(0,212,255,.4), transparent)" }}
    />
  )
}

// ─── Section label ─────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[.35em] text-purple-400 uppercase mb-3">
      ◈ {children}
    </p>
  )
}

// ─── Waveform bars (decorative) ───────────────────────────────────────────────
function WaveBars({ n = 18, color = "#7B00FF" }: { n?: number; color?: string }) {
  return (
    <div className="flex items-end gap-[2px] h-10" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => {
        const heights = [30, 65, 45, 90, 55, 100, 70, 40, 80, 55, 65, 35, 100, 50, 85, 40, 100, 30]
        return (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${heights[i % heights.length]}%`,
              background: `linear-gradient(to top, ${color}aa, ${color})`,
              animation: `wavePulse 1.3s ease-in-out infinite`,
              animationDelay: `${(i * 0.06).toFixed(2)}s`,
            }}
          />
        )
      })}
    </div>
  )
}

// ─── FAQ item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: open ? "rgba(155,0,255,.45)" : "rgba(255,255,255,.07)",
        boxShadow: open ? "0 0 24px rgba(123,0,255,.12)" : "none",
      }}
    >
      <button
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-medium text-white text-sm pr-4 leading-snug">{q}</span>
        <svg
          className="w-4 h-4 text-purple-400 flex-shrink-0 transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? "200px" : "0px" }}
      >
        <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <div className="bg-black text-white min-h-screen">
      <style>{`
        @keyframes wavePulse {
          0%, 100% { transform: scaleY(.35); }
          50%       { transform: scaleY(1); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
        .float { animation: floatY 6s ease-in-out infinite; }
        .grad-text {
          background: linear-gradient(135deg, #9D00FF, #00D4FF, #FF00AA);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* ── HERO ──────────────────────────────────────────────── */}
      <ShaderBackground>
        <Header />
        <HeroContent />
        <PulsingCircle />
      </ShaderBackground>

      {/* ── THE PACK ──────────────────────────────────────────── */}
      <section id="pack" className="relative py-28 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #000 0%, #0A0018 50%, #000 100%)" }}>

        {/* Orb glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(123,0,255,.15) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-4">
            <SectionLabel>The Release</SectionLabel>
            <h2 className="font-orbitron font-black text-4xl md:text-6xl text-white mb-4">
              One Track.<br />
              <span className="grad-text">Three Ways In.</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
              Every tier pulls from the same real DEPRESSLOGIA production —
              The Dark Session. Choose how deep you want to go.
            </p>
          </div>

          {/* Pricing cards */}
          <PricingCards />

          {/* Trust bar */}
          <div className="flex items-center justify-center gap-6 mt-2 text-gray-600 font-mono text-xs" id="stems">
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure checkout
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Instant download
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Royalty-free
            </span>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── HOW IT WORKS ──────────────────────────────────────── */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <SectionLabel>Process</SectionLabel>
            <h2 className="font-orbitron font-black text-3xl md:text-4xl text-white">
              How It <span className="grad-text">Works</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { n: "01", title: "Choose",    desc: "Pick the pack and click Buy Now.",             color: "#7B00FF" },
              { n: "02", title: "Pay",       desc: "Secure checkout. Instant link in your email.", color: "#00D4FF" },
              { n: "03", title: "Download",  desc: "Download your 5 stems as labeled WAV files.",  color: "#FF00AA" },
              { n: "04", title: "Create",    desc: "Drag into your DAW and build something dark.", color: "#00FF88" },
            ].map(({ n, title, desc, color }) => (
              <div key={n} className="text-center">
                <div className="w-14 h-14 mx-auto rounded-xl mb-4 flex items-center justify-center font-orbitron font-black text-xl text-white"
                  style={{ background: `${color}20`, border: `1px solid ${color}50` }}>
                  {n}
                </div>
                <h3 className="font-orbitron text-sm text-white font-bold mb-2">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── ABOUT ─────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-6"
        style={{ background: "linear-gradient(180deg, #000 0%, #080012 100%)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionLabel>The Artist</SectionLabel>
              <h2 className="font-orbitron font-black text-3xl md:text-4xl text-white mb-2">
                Yoni Ohayon
              </h2>
              <div className="mb-6">
                <Image
                  src="/logo-white.png"
                  alt="DEPRESSLOGIA"
                  width={280}
                  height={56}
                  className="h-9 w-auto opacity-90"
                />
              </div>
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                DEPRESSLOGIA is the dark psychedelic project of Israeli producer Yoni Ohayon —
                a deep dive into hypnotic, oppressive, and psychedelic sonic worlds rooted in
                the dark forest and night-time psytrance underground.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                The name says it all: a depressive, introspective logic — sounds that crawl
                under your skin and refuse to leave. Every stem pack is a piece of that system.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                These stems aren&apos;t manufactured for marketplaces. They&apos;re the bones of real tracks,
                made available to producers who want to go deeper.
              </p>
            </div>

            {/* Artist stats card */}
            <div className="float">
              <div className="rounded-2xl p-8 text-center"
                style={{ background: "rgba(10,0,24,.9)", border: "1px solid rgba(123,0,255,.4)", boxShadow: "0 0 50px rgba(123,0,255,.18)" }}>
                <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6"
                  style={{ background: "linear-gradient(135deg, #1A003A, #7B00FF)", boxShadow: "0 0 40px rgba(123,0,255,.5)" }}>
                  <Image src="/logo-white.png" alt="D" width={60} height={60} className="w-12 h-auto object-contain" />
                </div>
                <p className="font-orbitron font-black text-white text-lg mb-0.5">DEPRESSLOGIA</p>
                <p className="font-mono text-purple-400 text-xs mb-6 tracking-widest">Yoni Ohayon</p>
                <div className="h-px mb-6" style={{ background: "linear-gradient(90deg, transparent, rgba(155,0,255,.4), transparent)" }} />
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { val: "145+", label: "BPM",      color: "#9D00FF" },
                    { val: "100%", label: "Original",  color: "#00D4FF" },
                    { val: "24bit", label: "Quality",  color: "#00FF88" },
                  ].map(({ val, label, color }) => (
                    <div key={label}>
                      <p className="font-orbitron font-black text-xl" style={{ color, textShadow: `0 0 12px ${color}88` }}>{val}</p>
                      <p className="font-mono text-gray-500 text-xs mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section id="faq" className="py-24 px-6 bg-black">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Questions</SectionLabel>
            <h2 className="font-orbitron font-black text-3xl md:text-4xl text-white">FAQ</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #000 0%, #0A0018 50%, #000 100%)" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(123,0,255,.12) 0%, transparent 65%)" }} />
        <div className="max-w-xl mx-auto text-center relative z-10">
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white mb-4 leading-tight">
            Ready to Build?
          </h2>
          <p className="text-gray-400 mb-10 leading-relaxed text-sm">
            For custom requests, collaboration, or any questions — reach out directly to Yoni.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-4 rounded-xl text-white font-black font-orbitron text-sm tracking-widest uppercase cursor-pointer transition-all duration-300 hover:opacity-90"
              style={{ background: GRAD, boxShadow: "0 0 25px rgba(123,0,255,.45)" }}
            >
              Buy The Pack — $19
            </button>
            <a
              href="mailto:oyoni654@gmail.com"
              className="px-8 py-4 rounded-xl font-semibold text-sm tracking-widest uppercase inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:bg-white/5"
              style={{ border: "1px solid rgba(0,212,255,.4)", color: "#00D4FF" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Yoni
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="py-10 px-6 bg-black" style={{ borderTop: "1px solid rgba(123,0,255,.18)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Image
              src="/logo-white.png"
              alt="DEPRESSLOGIA"
              width={160}
              height={32}
              className="h-6 w-auto mb-1 opacity-80"
            />
            <p className="font-mono text-xs text-gray-600">Dark Psytrance Stems by Yoni Ohayon</p>
          </div>
          <nav className="flex flex-wrap gap-5 justify-center" aria-label="Footer navigation">
            {[
              { label: "The Pack", href: "#pack" },
              { label: "Stems",    href: "#stems" },
              { label: "About",    href: "#about" },
              { label: "FAQ",      href: "#faq" },
              { label: "Contact",  href: "mailto:oyoni654@gmail.com" },
            ].map(({ label, href }) => (
              <a key={label} href={href}
                className="font-mono text-xs text-gray-500 hover:text-purple-400 transition-colors duration-200 uppercase tracking-wide">
                {label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-xs text-gray-700">© 2026 DEPRESSLOGIA</p>
        </div>
      </footer>
    </div>
  )
}
