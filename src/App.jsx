import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#030712] text-[#F4F4F6]">
      <Hero />
      {/* Temporary spacer so you can test the 3D scroll-out transition */}
      <section id="about" className="flex min-h-screen items-center justify-center">
        <p className="font-mono-tech text-sm tracking-widest text-slate-500 uppercase">
          01 // Next: Floating Navbar &amp; About Bento Grid
        </p>
      </section>
    </main>
  )
}