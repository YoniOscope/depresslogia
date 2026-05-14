"use client"

import { PulsingBorder, MeshGradient } from "@paper-design/shaders-react"
import { motion } from "framer-motion"
import Image from "next/image"
import type React from "react"
import { useEffect, useRef, useState } from "react"

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas")
    return !!(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

function GradientFallback() {
  return (
    <>
      <div className="absolute inset-0 w-full h-full"
        style={{ background: "radial-gradient(ellipse 80% 60% at 30% 60%, #7B00FF 0%, #1A003A 45%, #000000 100%)" }} />
      <div className="absolute inset-0 w-full h-full opacity-40"
        style={{ background: "radial-gradient(ellipse 60% 80% at 70% 40%, #00D4FF 0%, #9D00FF 40%, transparent 75%)" }} />
      <div className="absolute inset-0 w-full h-full opacity-20"
        style={{ background: "radial-gradient(ellipse 40% 40% at 80% 80%, #FF00AA 0%, transparent 60%)" }} />
    </>
  )
}

interface ShaderBackgroundProps {
  children: React.ReactNode
}

export function ShaderBackground({ children }: ShaderBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [, setIsActive] = useState(false)
  const [useShader, setUseShader] = useState(false)

  useEffect(() => {
    if (checkWebGL()) setUseShader(true)

    // Catch async Paper Shaders rejections — prevents the Next.js dev overlay
    const handler = (e: PromiseRejectionEvent) => {
      const msg = e.reason?.message ?? String(e.reason ?? "")
      if (msg.includes("Paper Shaders") || msg.includes("WebGL")) {
        e.preventDefault()
        setUseShader(false)
      }
    }
    window.addEventListener("unhandledrejection", handler)

    const container = containerRef.current
    const on  = () => setIsActive(true)
    const off = () => setIsActive(false)
    container?.addEventListener("mouseenter", on)
    container?.addEventListener("mouseleave", off)
    return () => {
      window.removeEventListener("unhandledrejection", handler)
      container?.removeEventListener("mouseenter", on)
      container?.removeEventListener("mouseleave", off)
    }
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen w-full relative overflow-hidden">
      <svg className="absolute inset-0 w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="glass-effect" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence baseFrequency="0.005" numOctaves="1" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.3" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0.02  0 1 0 0 0.02  0 0 1 0 0.05  0 0 0 0.9 0"
              result="tint"
            />
          </filter>
          <filter id="gooey-filter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix in="blur" mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="gooey" />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>

      {useShader ? (
        <>
          <MeshGradient
            className="absolute inset-0 w-full h-full"
            colors={["#000000", "#7B00FF", "#1A003A", "#00D4FF", "#FF00AA"]}
            speed={0.3}
          />
          <MeshGradient
            className="absolute inset-0 w-full h-full opacity-40"
            colors={["#000000", "#9D00FF", "#00D4FF", "#000000"]}
            speed={0.15}
            distortion={0.6}
            swirl={0.3}
          />
        </>
      ) : (
        <GradientFallback />
      )}

      {children}
    </div>
  )
}

export function PulsingCircle() {
  return (
    <div className="absolute bottom-8 right-8 z-30">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <PulsingBorder
          colors={["#9D00FF", "#00D4FF", "#FF00AA", "#00FF88", "#7B00FF"]}
          colorBack="#00000000"
          speed={1.5}
          roundness={1}
          thickness={0.1}
          softness={0.2}
          intensity={5}
          spots={5}
          spotSize={0.1}
          pulse={0.1}
          smoke={0.5}
          smokeSize={4}
          scale={0.65}
          rotation={0}
          frame={9161408.251009725}
          style={{ width: "60px", height: "60px", borderRadius: "50%" }}
        />
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transform: "scale(1.6)" }}
          aria-hidden="true"
        >
          <defs>
            <path id="circle" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
          </defs>
          <text fontSize="8" fill="rgba(255,255,255,0.7)">
            <textPath href="#circle" startOffset="0%">
              DEPRESSLOGIA • DARK PSYTRANCE • STEMS •{" "}
            </textPath>
          </text>
        </motion.svg>
      </div>
    </div>
  )
}

export function HeroContent() {
  return (
    <main className="absolute bottom-8 left-8 z-20 max-w-lg">
      <div className="text-left">
        <div
          className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm mb-6 relative"
          style={{ filter: "url(#glass-effect)" }}
        >
          <div className="absolute top-0 left-1 right-1 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent rounded-full" />
          <span className="text-white/80 text-xs font-light relative z-10 tracking-widest font-mono uppercase">
            ◈ Official Stems Store
          </span>
        </div>

        {/* Logo as H1 */}
        <h1 className="mb-4">
          <Image
            src="/logo-white.png"
            alt="DEPRESSLOGIA"
            width={420}
            height={84}
            className="w-72 md:w-96 h-auto"
            priority
          />
        </h1>

        <p className="text-sm font-light text-white/60 mb-6 leading-relaxed font-mono tracking-wide uppercase">
          Dark Psytrance Stems
        </p>

        <p className="text-xs font-light text-white/70 mb-6 leading-relaxed max-w-sm">
          The exact sounds that build the darkness — ripped straight from real productions.
          Build your next dark psy track from the inside.
        </p>

        <div className="flex items-center gap-3 flex-wrap">
          <a
            href="#pack"
            className="px-7 py-3 rounded-full text-white font-bold text-xs transition-all duration-200 hover:opacity-90 cursor-pointer font-mono tracking-widest uppercase"
            style={{ background: "linear-gradient(135deg, #7B00FF, #9D00FF)" }}
          >
            Get The Pack
          </a>
          <a
            href="#about"
            className="px-7 py-3 rounded-full bg-transparent border border-white/20 text-white/80 font-normal text-xs transition-all duration-200 hover:bg-white/5 hover:border-white/40 cursor-pointer font-mono tracking-widest uppercase"
          >
            About
          </a>
        </div>
      </div>
    </main>
  )
}

export function Header() {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5">
      <a href="/" aria-label="DEPRESSLOGIA home">
        <Image
          src="/logo-white.png"
          alt="DEPRESSLOGIA"
          width={180}
          height={36}
          className="h-7 w-auto"
          priority
        />
      </a>

      <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
        {[
          { label: "The Pack", href: "#pack" },
          { label: "Stems", href: "#stems" },
          { label: "About", href: "#about" },
          { label: "FAQ", href: "#faq" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-white/70 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200 font-mono tracking-wide"
          >
            {label}
          </a>
        ))}
      </nav>

      <div
        className="relative flex items-center group"
        style={{ filter: "url(#gooey-filter)" }}
      >
        <button
          className="absolute right-0 px-2.5 py-2 rounded-full text-white font-normal text-xs transition-all duration-300 cursor-pointer h-8 flex items-center justify-center -translate-x-10 group-hover:-translate-x-20 z-0"
          style={{ background: "linear-gradient(135deg, #9D00FF, #00D4FF)" }}
          aria-label="Arrow"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </button>
        <a
          href="#pack"
          className="px-5 py-2 rounded-full text-white font-bold text-xs transition-all duration-300 hover:opacity-90 cursor-pointer h-8 flex items-center z-10 font-mono tracking-widest uppercase"
          style={{ background: "linear-gradient(135deg, #7B00FF, #9D00FF)" }}
        >
          Buy Now
        </a>
      </div>
    </header>
  )
}
