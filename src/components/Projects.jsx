import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, Layers3, ShieldAlert, Lightbulb, Sparkles } from 'lucide-react'
import { projects } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className="glass shadow-glass overflow-hidden rounded-2xl"
    >
      <div className="grid gap-0 lg:grid-cols-[1fr_1.3fr]">
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-primary-500/15 via-secondary-500/10 to-accent-500/15 p-7">
          <div className="absolute inset-0 bg-grid-soft bg-[length:28px_28px] opacity-40" />
          <div className="relative">
            <span className="font-mono text-xs uppercase tracking-widest text-accent-400">
              {project.period}
            </span>
            <h3 className="font-display mt-2 text-xl font-semibold leading-snug">{project.title}</h3>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full bg-ink-900/30 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="p-7">
          <p className="text-muted leading-relaxed">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold transition hover:border-accent-400/60 hover:text-accent-400"
            >
              <Github size={14} /> View Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className="focus-ring ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-accent-400"
            >
              {open ? 'Hide details' : 'Case study'}
              <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-400">
                      <Layers3 size={14} /> Architecture
                    </div>
                    <p className="text-muted text-sm leading-relaxed">{project.architecture}</p>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-400">
                      <Sparkles size={14} /> Key Features
                    </div>
                    <ul className="text-muted space-y-1 text-sm">
                      {project.features.map((f) => (
                        <li key={f}>· {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-400">
                      <ShieldAlert size={14} /> Challenges
                    </div>
                    <ul className="text-muted space-y-1 text-sm">
                      {project.challenges.map((c) => (
                        <li key={c}>· {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-400">
                      <Lightbulb size={14} /> Solutions
                    </div>
                    <ul className="text-muted space-y-1 text-sm">
                      {project.solutions.map((s) => (
                        <li key={s}>· {s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="container-px py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Case studies from academic research and professional practice — architecture, trade-offs, and what shipped."
        />
        <div className="space-y-6">
          {projects.map((p, i) => (
            <ProjectCard project={p} index={i} key={p.id} />
          ))}
        </div>
      </div>
    </section>
  )
}
