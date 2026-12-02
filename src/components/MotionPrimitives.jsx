import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Play, X } from '@phosphor-icons/react'
import { CALENDLY_URL, LOOM_DEMO_EMBED } from '../constants.js'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

/* ---------- MMH Solid Pill with Vertical Text Roll ---------- */
export function RollButton({
  label,
  href,
  to,
  onClick,
  size = 'md',
  className = '',
  external = true,
  type = 'button',
  disabled = false,
}) {
  const heightCls = size === 'sm' ? 'h-10 px-5 text-[14px]' : 'h-[52px] px-7 text-[15px]'
  const baseCls = `mmh-btn relative inline-flex items-center justify-center rounded-full bg-white text-black font-medium tracking-[-0.01em] whitespace-nowrap select-none transition-transform duration-300 ease-cinema active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 ${heightCls} ${className}`

  const inner = (
    <span className="mmh-roll">
      <span data-label={label}>{label}</span>
    </span>
  )

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={baseCls}>
        {inner}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        target={external && !href.startsWith('#') ? '_blank' : undefined}
        rel={external && !href.startsWith('#') ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={baseCls}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={baseCls}>
      {inner}
    </button>
  )
}

/* ---------- MMH 4x4 Ordered-Dither Dissolve Ghost Pill ---------- */
let cachedBayerFrames = null
function getBayerFrames() {
  if (cachedBayerFrames) return cachedBayerFrames
  if (typeof document === 'undefined') return []
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  cachedBayerFrames = Array.from({ length: 17 }, (_, level) => {
    const c = document.createElement('canvas')
    c.width = 32
    c.height = 32
    const g = c.getContext('2d')
    if (g) {
      g.fillStyle = '#000'
      for (let k = 0; k < 16; k += 1) {
        if (B4[k] < level) g.fillRect((k % 4) * 8, Math.floor(k / 4) * 8, 8, 8)
      }
    }
    return `url(${c.toDataURL()})`
  })
  return cachedBayerFrames
}

export function DitherGhostButton({ label, onClick, href, to, className = '', icon = null }) {
  const reduce = useReducedMotion()
  const [level, setLevel] = useState(0)
  const targetRef = useRef(0)
  const levelRef = useRef(0)
  const rafRef = useRef(0)
  const lastRef = useRef(0)

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const trigger = (nextTarget) => {
    targetRef.current = nextTarget
    if (reduce) {
      levelRef.current = nextTarget
      setLevel(nextTarget)
      return
    }
    if (rafRef.current) return
    const step = (ts) => {
      if (ts - lastRef.current >= 16) {
        lastRef.current = ts
        const diff = targetRef.current - levelRef.current
        if (diff !== 0) {
          levelRef.current += Math.sign(diff)
          setLevel(levelRef.current)
        }
      }
      if (levelRef.current !== targetRef.current) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = 0
      }
    }
    rafRef.current = requestAnimationFrame(step)
  }

  const frames = getBayerFrames()
  const maskStyle =
    level > 0 && frames[level]
      ? {
          opacity: 1,
          WebkitMaskImage: frames[level],
          maskImage: frames[level],
          WebkitMaskSize: '8px 8px',
          maskSize: '8px 8px',
        }
      : { opacity: 0 }

  const filled = level >= 9
  const cls = `relative isolate overflow-hidden inline-flex items-center justify-center gap-2 h-[52px] min-w-[152px] px-7 rounded-full text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap select-none backdrop-blur-sm transition-[color,box-shadow,transform] duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 ${
    filled
      ? 'text-black shadow-[inset_0_0_0_1px_rgba(255,255,255,1)]'
      : 'text-white bg-black/30 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.52)] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.95)]'
  } ${className}`

  const overlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-white"
      style={maskStyle}
    />
  )

  const events = {
    onPointerEnter: () => trigger(16),
    onPointerLeave: () => trigger(0),
    onFocus: () => trigger(16),
    onBlur: () => trigger(0),
  }

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={cls} {...events}>
        {overlay}
        <span>{label}</span>
        {icon}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} {...events}>
        {overlay}
        <span>{label}</span>
        {icon}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={cls} {...events}>
      {overlay}
      <span>{label}</span>
      {icon}
    </button>
  )
}

/* ---------- MMH 3x3 Spiral Opening Reveal ---------- */
export function SpiralRevealIntro({ onComplete }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reduce) {
      setDone(true)
      onComplete?.()
      return undefined
    }

    const cv = canvasRef.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) {
      setDone(true)
      onComplete?.()
      return undefined
    }

    const T0 = performance.now()
    const OPEN_AT = 500
    const STEP = 34
    const HOLD = 30
    const FADE = 190
    const ORDER = [
      [1, 1],
      [2, 1],
      [2, 0],
      [1, 0],
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 2],
    ]
    const END = OPEN_AT + (ORDER.length - 1) * STEP + HOLD + FADE
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)
    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

    let W = 0
    let H = 0
    let dpr = 1
    let raf = 0

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const finish = () => {
      setDone(true)
      onComplete?.()
    }

    const safety = setTimeout(finish, 2000)

    const frame = (now) => {
      const t = now - T0
      ctx.clearRect(0, 0, W, H)

      for (let k = 0; k < ORDER.length; k += 1) {
        const [r, c] = ORDER[k]
        const x0 = Math.round((c * W) / 3)
        const x1 = Math.round(((c + 1) * W) / 3)
        const y0 = Math.round((r * H) / 3)
        const y1 = Math.round(((r + 1) * H) / 3)
        const dt = t - (OPEN_AT + k * STEP)

        if (dt < 0) {
          ctx.fillStyle = '#000000'
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
        } else if (dt < HOLD + FADE) {
          ctx.globalAlpha = dt < HOLD ? 1 : 1 - easeOut((dt - HOLD) / FADE)
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
          ctx.globalAlpha = 1
        }
      }

      const lineAlpha =
        0.16 * easeOut(clamp01((t - 200) / 200)) * (1 - clamp01((t - OPEN_AT) / 240))
      if (lineAlpha > 0.002) {
        ctx.fillStyle = `rgba(255,255,255,${lineAlpha})`
        const hw = 1 / dpr
        for (let i = 1; i < 3; i += 1) {
          ctx.fillRect(Math.round(((i * W) / 3) * dpr) / dpr, 0, hw, H)
          ctx.fillRect(0, Math.round(((i * H) / 3) * dpr) / dpr, W, hw)
        }
      }

      if (t < OPEN_AT) {
        const grow = easeOut(clamp01(t / 280))
        const cx = W / 2
        const cy = H / 2
        const arm = Math.min(28, W * 0.04) * grow
        const thick = 3 + grow * 3
        ctx.save()
        ctx.translate(cx, cy)
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(-arm, -arm * 0.75, thick, arm * 1.5)
        ctx.fillRect(arm - thick, -arm * 0.75, thick, arm * 1.5)
        ctx.beginPath()
        ctx.moveTo(-arm, -arm * 0.75)
        ctx.lineTo(0, arm * 0.15)
        ctx.lineTo(arm, -arm * 0.75)
        ctx.lineTo(arm, -arm * 0.75 + thick * 1.1)
        ctx.lineTo(0, arm * 0.15 + thick * 1.1)
        ctx.lineTo(-arm, -arm * 0.75 + thick * 1.1)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      if (t > END + 40) {
        finish()
        return
      }
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)

    return () => {
      clearTimeout(safety)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduce, onComplete])

  if (done) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

/* ---------- Cinema Halftone / Telemetry Ambient Canvas ---------- */
export function AmbientFieldCanvas({ className = '' }) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0.5, y: 0.45 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return undefined

    let W = 0
    let H = 0
    let dpr = 1
    let raf = 0

    let seed = 17
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }

    const stars = Array.from({ length: 110 }, () => ({
      u: rnd(),
      v: rnd(),
      size: rnd() < 0.18 ? 3 : 2,
      phase: rnd() * Math.PI * 2,
      speed: 0.7 + rnd() * 1.6,
      cobalt: rnd() < 0.28,
      alpha: 0.12 + rnd() * 0.38,
    }))

    const orbitalSpecks = Array.from({ length: 165 }, (_, idx) => ({
      arm: idx % 2 === 0 ? 0 : Math.PI,
      u: 0.1 + rnd() * 0.9,
      jitter: (rnd() - 0.5) * 0.35,
      speed: 0.012 + rnd() * 0.02,
      cobalt: rnd() < 0.55,
      alpha: 0.22 + rnd() * 0.5,
    }))

    const resize = () => {
      const rect = cv.getBoundingClientRect()
      W = rect.width || window.innerWidth
      H = rect.height || window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      pointerRef.current.x = e.clientX / (window.innerWidth || 1)
      pointerRef.current.y = e.clientY / (window.innerHeight || 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const start = performance.now()
    const draw = (now) => {
      const t = (now - start) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const px = (pointerRef.current.x - 0.5) * 24
      const py = (pointerRef.current.y - 0.5) * 16
      const cx = W * 0.5 + px
      const cy = H * 0.48 + py
      const unit = Math.min(W, H) * 0.44
      const cell = Math.max(2, Math.round(Math.min(W, H) / 280))
      const snap = (v) => Math.round(v / cell) * cell

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * 1.25)
      grad.addColorStop(0, 'rgba(77, 107, 255, 0.20)')
      grad.addColorStop(0.45, 'rgba(77, 107, 255, 0.07)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)

      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase)
        ctx.globalAlpha = s.alpha * tw
        ctx.fillStyle = s.cobalt ? '#7a92ff' : '#ffffff'
        ctx.fillRect(snap(s.u * W + px * 0.3), snap(s.v * H + py * 0.3), s.size, s.size)
      }

      const tilt = -0.22
      const cs = Math.cos(tilt)
      const sn = Math.sin(tilt)
      const spin = t * 0.06

      for (const p of orbitalSpecks) {
        const u = ((p.u + t * p.speed) % 0.95) + 0.08
        const angle = p.arm + 2.1 * Math.log(u / 0.1) + p.jitter + spin
        const rx = u * unit * Math.cos(angle)
        const ry = u * unit * Math.sin(angle) * 0.44
        const x = cx + rx * cs - ry * sn
        const y = cy + rx * sn + ry * cs
        if (x < -8 || y < -8 || x > W + 8 || y > H + 8) continue
        const edgeFade = Math.min(1, (1.03 - u) / 0.2) * Math.min(1, (u - 0.08) / 0.12)
        ctx.globalAlpha = p.alpha * edgeFade
        ctx.fillStyle = p.cobalt ? '#4d6bff' : '#e5ebff'
        ctx.fillRect(snap(x), snap(y), cell * 1.15, cell * 1.15)
      }

      for (let rIdx = 0; rIdx < 2; rIdx += 1) {
        const phase = (t * 0.18 + rIdx * 0.5) % 1
        const radius = unit * (0.28 + phase * 0.72)
        const count = Math.round((Math.PI * 2 * radius) / (cell * 4.5))
        ctx.globalAlpha = (1 - phase) * 0.25
        ctx.fillStyle = rIdx === 0 ? '#4d6bff' : '#ffffff'
        for (let k = 0; k < count; k += 1) {
          const a = (k / count) * Math.PI * 2 + spin * 0.5
          const x = cx + Math.cos(a) * radius
          const y = cy + Math.sin(a) * radius * 0.44
          ctx.fillRect(snap(x), snap(y), cell, cell)
        }
      }

      ctx.globalAlpha = 1
      if (!reduce) {
        raf = requestAnimationFrame(draw)
      }
    }

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />
}

/* ---------- Live Loom Video Theater Modal ---------- */
export function LoomTheaterModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="AI Voice Receptionist Walkthrough"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_CINEMA }}
          onClick={onClose}
          className="fixed inset-0 z-[80] grid place-items-center bg-black/92 backdrop-blur-md p-4 md:p-10"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="fixed top-5 right-5 z-[85] inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Close</span>
            <X size={14} weight="bold" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.35, ease: EASE_CINEMA }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[920px]"
          >
            <div className="relative w-full aspect-video rounded-[6px] overflow-hidden bg-black border border-white/15 shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
              <iframe
                src={LOOM_DEMO_EMBED}
                title="AI Voice Receptionist Walkthrough"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-medium text-white">AI Voice Receptionist Walkthrough</p>
                <p className="text-sm text-white/70">
                  Demonstration of inbound call handling, FAQ answers, and calendar booking sync.
                </p>
              </div>
              <RollButton label="Book a call" href={CALENDLY_URL} size="sm" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- Full-Screen Editorial Case Study Drawer ---------- */
export function CaseStudyDrawer({ project, onClose, backLabel = 'All work' }) {
  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Case Study`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.45, ease: EASE_CINEMA }}
          className="fixed inset-0 z-[75] overflow-y-auto bg-[#030305] text-white"
        >
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <picture>
              <source srcSet={project.imageWebp} type="image/webp" />
              <img
                src={project.imagePng}
                alt=""
                aria-hidden="true"
                className="absolute top-0 right-0 h-full w-full md:w-[68%] object-cover object-top opacity-25 mmh-scene-img"
              />
            </picture>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(3,3,5,0.96) 0%, rgba(3,3,5,0.84) 48%, rgba(3,3,5,0.62) 100%), linear-gradient(180deg, rgba(3,3,5,0.7) 0%, rgba(3,3,5,0.4) 35%, rgba(3,3,5,0.96) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-10 pb-24">
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 py-5 bg-gradient-to-b from-[#030305]/95 via-[#030305]/80 to-transparent">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md text-white text-sm font-medium border border-white/20 transition-colors"
              >
                <ArrowLeft size={14} weight="regular" />
                <span>{backLabel}</span>
              </button>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <span>Visit live site</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>

            <div className="pt-12 md:pt-20 pb-14 border-b border-white/12">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {project.type}
                </span>
                <span className="px-3 py-1 rounded-full border border-white/25 text-[11px] uppercase tracking-[0.12em] text-white/85">
                  {project.category}
                </span>
              </div>
              <h2 className="display-section text-white max-w-[18ch] text-balance">
                {project.headline}
              </h2>
              <div className="mt-8 flex flex-wrap items-baseline gap-4">
                <span className="font-medium text-2xl md:text-3xl tracking-[-0.03em] text-white">
                  {project.focusLabel}
                </span>
                <span className="text-sm md:text-base text-white/70 max-w-[46ch]">
                  {project.focusDesc}
                </span>
              </div>
            </div>

            <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-10 md:gap-16 border-b border-white/12 items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
                  Project context
                </p>
                <p className="text-xl md:text-2xl font-medium tracking-[-0.025em] leading-[1.3] text-white/90 text-pretty">
                  {project.problem}
                </p>
              </div>
              <div className="pl-5 border-l-2 border-accent">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
                  Implementation
                </p>
                <p className="text-base md:text-lg leading-relaxed text-white/80 text-pretty">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="py-14 md:py-20 border-b border-white/12">
              <div className="overflow-hidden rounded-[6px] border border-white/15 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <picture>
                  <source srcSet={project.imageWebp} type="image/webp" />
                  <img
                    src={project.imagePng}
                    alt={`${project.name} website interface screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-[620px] object-cover object-top"
                  />
                </picture>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-white/75 max-w-[60ch]">{project.description}</p>
                <span className="font-mono text-xs text-white/65">{project.linkText}</span>
              </div>
            </div>

            <div className="pt-14 md:pt-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65 mb-4">
                  Technology stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 font-mono text-xs text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <RollButton label="Let's Connect" to="/contact" onClick={onClose} />
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 h-[52px] px-6 rounded-full border border-white/25 text-white text-sm font-medium hover:border-white/70 transition-colors"
                >
                  <ArrowLeft size={14} weight="regular" />
                  <span>{backLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function WatchDemoPill({ onClick, label = 'Watch walkthrough' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors"
    >
      <span className="w-6 h-6 rounded-full bg-accent text-white inline-flex items-center justify-center group-hover:scale-105 transition-transform">
        <Play size={11} weight="fill" />
      </span>
      <span>{label}</span>
    </button>
  )
}
