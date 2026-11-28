import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight } from 'lucide-react'
import Scene3D from './Scene3D'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro entrance
      gsap.from('.hero-reveal', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
      })

      // Scroll outro: 3D canvas zooms slightly & fades out
      gsap.to(canvasWrapRef.current, {
        opacity: 0,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Scroll outro: Foreground lifts & fades out
      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom 25%',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Layer 0: Interactive 3D Spatial Canvas */}
      <div
        ref={canvasWrapRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Scene3D />
      </div>

      {/* Layer 1: Subtle radial glow + bottom fade into #030712 */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_20%,#030712_85%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 bg-gradient-to-t from-[#030712] to-transparent" />

      {/* Layer 2: Foreground Content */}
      <div
        ref={contentRef}
        className="pointer-events-none relative z-10 flex max-w-5xl flex-col items-center gap-6"
      >
        <div className="hero-reveal glass-panel font-mono-tech inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs tracking-widest text-[#38BDF8] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
          Software Engineer &amp; Creative Developer
        </div>

        <h1 className="hero-reveal text-5xl font-bold tracking-tight text-white drop-shadow-[0_12px_32px_rgba(3,7,18,0.9)] sm:text-7xl md:text-8xl">
          Nadiv{' '}
          <span className="bg-gradient-to-r from-[#38BDF8] via-[#00E5FF] to-[#818CF8] bg-clip-text text-transparent">
            Gunawardana
          </span>
        </h1>

        <p className="hero-reveal max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Computer Science undergraduate building high-craft web applications,
          interactive 3D experiences, and resilient software systems.
        </p>

        <div className="hero-reveal pointer-events-auto mt-2 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#030712] transition hover:bg-[#00E5FF] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]"
          >
            Explore Work <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#about"
            className="glass-panel rounded-full px-6 py-3 text-sm font-semibold text-white"
          >
            About Me
          </a>
        </div>
      </div>
    </section>
  )
}