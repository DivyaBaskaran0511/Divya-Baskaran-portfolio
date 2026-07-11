import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react'
import { profile, stats } from '../data/content.js'
import ParticleBackground from './ParticleBackground.jsx'
import TypingText from './TypingText.jsx'
import AnimatedCounter from './AnimatedCounter.jsx'

const stack = [
  { label: 'Frontend', detail: 'React · Tailwind CSS', color: 'from-primary-500 to-primary-400', offset: '0' },
  { label: 'Backend', detail: 'Java · Spring Boot', color: 'from-secondary-500 to-secondary-400', offset: '8' },
  { label: 'Database', detail: 'SQL · MySQL', color: 'from-accent-500 to-accent-400', offset: '16' }
]

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const auroraRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !auroraRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(auroraRef.current, {
        y: 120,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6
        }
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div ref={auroraRef} className="absolute inset-0 -z-20 bg-aurora" />
      <div
        className="absolute inset-0 -z-20 bg-grid-soft bg-[length:44px_44px]"
        style={{ maskImage: 'radial-gradient(ellipse 60% 60% at 50% 0%, black, transparent)', WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 0%, black, transparent)' }}
      />
      <div className="absolute inset-0 -z-10 opacity-70">
        <ParticleBackground />
      </div>

      <div className="container-px relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow mb-6 inline-flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            Available for opportunities · {profile.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I'm {profile.name.split(' ')[0]}
            <br />
            <span className="text-gradient bg-[length:200%_auto] animate-gradient-x">
              {profile.tagline}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 font-mono text-base text-accent-400 sm:text-lg"
          >
            <TypingText
              strings={['Java Full Stack Developer', 'React Developer', 'Frontend Engineer']}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-muted mt-6 max-w-lg leading-relaxed"
          >
            I design and build full stack web applications — from Spring Boot
            services on the backend to polished, responsive React interfaces
            on the front. Currently based in {profile.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="focus-ring group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-primary transition hover:brightness-110"
            >
              View My Work
            </a>
            <a
              href="/Divya_Baskaran_Resume.pdf"
              download
              className="focus-ring glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:border-accent-400/60"
            >
              <Download size={16} /> Resume
            </a>
            <div className="flex items-center gap-3 pl-1">
              {[
                { icon: Github, href: profile.github, label: 'GitHub' },
                { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-accent-400 hover:text-accent-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold sm:text-3xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 2 : 0} />
                </dd>
                <dd className="text-muted mt-1 text-xs leading-snug">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="glass shadow-glass rounded-2xl p-5 font-mono text-xs leading-relaxed sm:text-sm">
            <div className="mb-4 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="text-muted ml-3 text-[11px]">Engineer.java</span>
            </div>
            <p><span className="text-secondary-400">public class</span> <span className="text-accent-400">Engineer</span> {'{'}</p>
            <p className="pl-4"><span className="text-secondary-400">String</span> name = <span className="text-primary-400">"Divya Baskaran"</span>;</p>
            <p className="pl-4"><span className="text-secondary-400">String</span> stack = <span className="text-primary-400">"Java + React"</span>;</p>
            <p className="pl-4"><span className="text-secondary-400">boolean</span> shipsCleanCode = <span className="text-accent-400">true</span>;</p>
            <p></p>
            <p className="pl-4"><span className="text-secondary-400">void</span> <span className="text-accent-400">solve</span>(Problem p) {'{'}</p>
            <p className="pl-8">understand(p);</p>
            <p className="pl-8">design(architecture);</p>
            <p className="pl-8">ship(withCare);</p>
            <p className="pl-4">{'}'}</p>
            <p>{'}'}</p>
          </div>

          <div className="mt-6 space-y-3">
            {stack.map((layer, i) => (
              <motion.div
                key={layer.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
                className="glass flex items-center justify-between rounded-xl px-4 py-3 animate-float"
                style={{ animationDelay: `${layer.offset}00ms` }}
              >
                <div>
                  <div className="text-sm font-semibold">{layer.label}</div>
                  <div className="text-muted text-xs">{layer.detail}</div>
                </div>
                <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${layer.color}`} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  )
}
